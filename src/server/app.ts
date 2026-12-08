import express from 'express';
import { requireAuth, optionalAuth, AuthRequest } from '../middleware/auth.ts';
import {
  getCurriculumWithStats,
  getLessonDetail,
  getQuestionsByLessonId,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  recordQuizAttempt,
  getUserAttempts,
  getSystemStats,
  getStandard22Exam,
  getQuestionsByIds,
  calculateStandard22Score,
  getPaginatedQuestions,
  getMemberLeaderboard,
  getUserAttemptSummary,
  createQuestionReport,
  getQuestionReports,
  updateQuestionReportStatus,
} from '../db/mathService.ts';
import { getOrCreateUser, getUserByUid, updateUserRole } from '../db/users.ts';
import { ensureDatabaseSeeded } from '../db/seedData.ts';
import {
  getPeriodicExamBySlug,
  getPeriodicExamSummaries,
  getSanitizedPeriodicExam,
  gradePeriodicExam,
} from '../db/periodicExams/index.ts';

export const apiApp = express();

apiApp.use(express.json());

// Helper kiểm tra quyền Admin thực tế qua Firebase Auth + Cloud SQL (không tin header client)
async function checkIsAdmin(req: AuthRequest): Promise<boolean> {
  if (!req.user?.uid) return false;

  const userInDb = await getUserByUid(req.user.uid);
  if (userInDb && userInDb.role === 'admin') return true;

  if (
    req.user.email &&
    (req.user.email.toLowerCase() === 'vanbinh198@gmail.com' ||
      req.user.email.toLowerCase() === 'admin@math12.edu.vn' ||
      req.user.email.toLowerCase() === 'admin@math10.edu.vn')
  ) {
    return true;
  }

  return false;
}

// 1. Health check
apiApp.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 2. Thống kê hệ thống
apiApp.get('/api/stats', async (_req, res) => {
  try {
    await ensureDatabaseSeeded();
    const stats = await getSystemStats();
    res.json(stats);
  } catch (error: any) {
    console.error('API /api/stats error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi lấy thống kê' });
  }
});

// 3. Danh sách chương và bài học
apiApp.get('/api/curriculum', async (_req, res) => {
  try {
    await ensureDatabaseSeeded();
    const data = await getCurriculumWithStats();
    res.json(data);
  } catch (error: any) {
    console.error('API /api/curriculum error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi lấy chương trình học' });
  }
});

// 4. Lấy Đề trắc nghiệm 22 câu chuẩn mới nhất của Bộ GD&ĐT (12 câu Phần I, 4 câu Phần II, 6 câu Phần III)
// Hỗ trợ ?lessonId=... để lấy ngẫu nhiên 22 câu chuẩn trong phạm vi 1 bài học
apiApp.get('/api/exam/standard-22', async (req, res) => {
  try {
    await ensureDatabaseSeeded();
    const rawLessonId = req.query.lessonId;
    let lessonId: number | undefined;
    if (rawLessonId !== undefined) {
      lessonId = Number(rawLessonId);
      if (isNaN(lessonId) || lessonId <= 0) {
        return res.status(400).json({ error: 'ID bài học không hợp lệ' });
      }
    }
    const exam = await getStandard22Exam(lessonId);
    res.json(exam);
  } catch (error: any) {
    console.error('API /api/exam/standard-22 error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi tải đề thi 22 câu' });
  }
});

// 5. Nộp bài và chấm điểm Đề thi / Luyện tập 22 câu theo chuẩn mới
apiApp.post('/api/exam/standard-22/submit', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const {
      lessonId,
      questionIds,
      userAnswers,
      timeSpentSeconds,
      guestUid,
      guestEmail,
      exitViolations,
      disqualified,
      disqualificationReason,
    } = req.body;
    // userAnswers: { part1: Record<number, string>, part2: Record<number, Record<string, boolean>>, part3: Record<number, string> }

    let allQuestions: any[] = [];
    if (Array.isArray(questionIds) && questionIds.length > 0) {
      const validIds = questionIds.map((id: any) => Number(id)).filter((id: number) => !isNaN(id));
      allQuestions = await getQuestionsByIds(validIds);
    }

    if (!allQuestions.length) {
      const exam = await getStandard22Exam(lessonId ? Number(lessonId) : undefined);
      allQuestions = [...exam.part1, ...exam.part2, ...exam.part3];
    }

    const parsedExits = Number(exitViolations) || 0;
    const isDisqualified = Boolean(disqualified) || parsedExits >= 2;

    if (isDisqualified) {
      let memberSummary = null;
      if (req.user?.uid) {
        try {
          memberSummary = await getUserAttemptSummary(req.user.uid);
        } catch (summaryErr) {
          console.warn('Could not load memberSummary:', summaryErr);
        }
      }

      return res.json({
        locked: true,
        scored: false,
        disqualified: true,
        exitViolations: parsedExits || 2,
        disqualificationReason:
          disqualificationReason ||
          'Hệ thống đã tự động khóa và hủy bài thi do thoát màn hình lần thứ 2. Bài thi không được tính điểm.',
        totalScore: 0,
        totalCorrectItems: 0,
        partScores: { part1: 0, part2: 0, part3: 0 },
        details: [],
        attemptId: null,
        timeSpentSeconds: timeSpentSeconds || 0,
        memberSummary,
      });
    }

    const rawScoreResult = calculateStandard22Score(allQuestions, userAnswers || {});
    const scoreResult = {
      ...rawScoreResult,
      locked: false,
      scored: true,
      disqualified: false,
      exitViolations: parsedExits,
      disqualificationReason: null,
    };

    // Lưu kết quả vào DB
    const uid = req.user?.uid || guestUid || 'anonymous-student';
    const email = req.user?.email || guestEmail || 'student@math12.edu.vn';
    const displayName = req.user?.name || 'Học sinh Toán 12';
    const parsedLessonId = lessonId ? Number(lessonId) : undefined;

    let attemptRecord = null;
    try {
      attemptRecord = await recordQuizAttempt({
        uid,
        email,
        displayName,
        lessonId: parsedLessonId && !isNaN(parsedLessonId) ? parsedLessonId : undefined,
        examType: parsedLessonId ? 'LESSON' : 'STANDARD_22',
        score: scoreResult.totalCorrectItems,
        totalQuestions: allQuestions.length || 22,
        scoreScale10: scoreResult.totalScore.toFixed(2),
        timeSpentSeconds: timeSpentSeconds || 0,
        answersJson: JSON.stringify(scoreResult),
      });
    } catch (saveError) {
      console.warn('Could not record standard-22 attempt:', saveError);
    }

    let memberSummary = null;
    if (req.user?.uid) {
      try {
        memberSummary = await getUserAttemptSummary(req.user.uid);
      } catch (summaryErr) {
        console.warn('Could not load updated memberSummary:', summaryErr);
      }
    }

    res.json({
      ...scoreResult,
      attemptId: attemptRecord?.id,
      timeSpentSeconds,
      memberSummary,
    });
  } catch (error: any) {
    console.error('API /api/exam/standard-22/submit error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi chấm điểm đề 22 câu' });
  }
});

// 6. Chi tiết bài học và danh sách câu hỏi
apiApp.get('/api/lessons/:id', async (req, res) => {
  try {
    const lessonId = parseInt(req.params.id, 10);
    if (isNaN(lessonId)) {
      return res.status(400).json({ error: 'ID bài học không hợp lệ' });
    }

    const lesson = await getLessonDetail(lessonId);
    if (!lesson) {
      return res.status(404).json({ error: 'Không tìm thấy bài học' });
    }

    const questions = await getQuestionsByLessonId(lessonId);
    res.json({
      lesson,
      questions,
    });
  } catch (error: any) {
    console.error(`API /api/lessons/${req.params.id} error:`, error);
    res.status(500).json({ error: error.message || 'Lỗi khi tải bài học' });
  }
});

// 6b. Lấy danh sách câu hỏi phân trang & lọc trên server (CHỈ QUẢN TRỊ VIÊN ĐÃ ĐĂNG NHẬP)
apiApp.get('/api/questions', requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return res.status(403).json({
        error: 'Quyền hạn bị từ chối: Chỉ Quản trị viên mới được phép xem ngân hàng câu hỏi.',
      });
    }
    const part = req.query.part && req.query.part !== 'ALL' ? Number(req.query.part) : undefined;
    const chapterId =
      req.query.chapterId && req.query.chapterId !== 'ALL' ? Number(req.query.chapterId) : undefined;
    const lessonId =
      req.query.lessonId && req.query.lessonId !== 'ALL' ? Number(req.query.lessonId) : undefined;
    const difficulty =
      req.query.difficulty && req.query.difficulty !== 'ALL'
        ? String(req.query.difficulty)
        : undefined;
    const rawSearch = req.query.q ?? req.query.search;
    const search = rawSearch ? String(rawSearch) : undefined;
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 20;

    const result = await getPaginatedQuestions({
      part,
      chapterId,
      lessonId,
      difficulty,
      search,
      page,
      limit,
    });
    res.json(result);
  } catch (error: any) {
    console.error('API GET /api/questions error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi tải danh sách câu hỏi' });
  }
});

// 7. Thêm mới câu hỏi trắc nghiệm (CHỈ QUẢN TRỊ VIÊN ĐÃ ĐĂNG NHẬP)
apiApp.post('/api/questions', requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return res.status(403).json({
        error: 'Quyền hạn bị từ chối: Chỉ Quản trị viên mới được phép thêm câu hỏi vào ngân hàng.',
      });
    }

    const {
      lessonId,
      part,
      content,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
      subOptionsJson,
      shortAnswer,
      explanation,
      difficulty,
    } = req.body;

    if (!lessonId || !content) {
      return res.status(400).json({ error: 'Vui lòng cung cấp bài học và nội dung câu hỏi' });
    }

    const questionPart = Number(part) || 1;

    // Validate theo từng phần
    if (questionPart === 1) {
      if (!optionA || !optionB || !optionC || !optionD || !correctAnswer) {
        return res.status(400).json({ error: 'Phần 1 yêu cầu đủ 4 phương án A, B, C, D và đáp án đúng' });
      }
    } else if (questionPart === 2) {
      if (!subOptionsJson) {
        return res.status(400).json({ error: 'Phần 2 yêu cầu danh sách các ý a, b, c, d với đáp án Đúng/Sai' });
      }
    } else if (questionPart === 3) {
      if (!shortAnswer) {
        return res.status(400).json({ error: 'Phần 3 yêu cầu đáp án ngắn dạng số' });
      }
    }

    const createdBy = req.user?.name || req.user?.email || 'Quản trị viên';

    const newQuestion = await createQuestion({
      lessonId: Number(lessonId),
      part: questionPart,
      content,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
      subOptionsJson,
      shortAnswer,
      explanation,
      difficulty,
      createdBy,
    });

    res.status(201).json(newQuestion);
  } catch (error: any) {
    console.error('API POST /api/questions error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi tạo câu hỏi' });
  }
});

// 8. Cập nhật câu hỏi trắc nghiệm (CHỈ QUẢN TRỊ VIÊN ĐÃ ĐĂNG NHẬP)
apiApp.put('/api/questions/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return res.status(403).json({
        error: 'Quyền hạn bị từ chối: Chỉ Quản trị viên mới được phép chỉnh sửa câu hỏi.',
      });
    }

    const questionId = parseInt(req.params.id, 10);
    if (isNaN(questionId)) {
      return res.status(400).json({ error: 'ID câu hỏi không hợp lệ' });
    }

    const updated = await updateQuestion(questionId, req.body);
    res.json(updated);
  } catch (error: any) {
    console.error(`API PUT /api/questions/${req.params.id} error:`, error);
    res.status(500).json({ error: error.message || 'Lỗi khi cập nhật câu hỏi' });
  }
});

// 9. Xóa câu hỏi trắc nghiệm (CHỈ QUẢN TRỊ VIÊN ĐÃ ĐĂNG NHẬP)
apiApp.delete('/api/questions/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return res.status(403).json({
        error: 'Quyền hạn bị từ chối: Chỉ Quản trị viên mới được phép xóa câu hỏi khỏi ngân hàng.',
      });
    }

    const questionId = parseInt(req.params.id, 10);
    if (isNaN(questionId)) {
      return res.status(400).json({ error: 'ID câu hỏi không hợp lệ' });
    }

    await deleteQuestion(questionId);
    res.json({ success: true, message: 'Đã xóa câu hỏi thành công' });
  } catch (error: any) {
    console.error(`API DELETE /api/questions/${req.params.id} error:`, error);
    res.status(500).json({ error: error.message || 'Lỗi khi xóa câu hỏi' });
  }
});

// 10. Nộp bài trắc nghiệm theo bài học
apiApp.post('/api/quiz/submit', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { lessonId, userAnswers, timeSpentSeconds, guestUid, guestEmail, questionIds } = req.body;

    if (!lessonId || !userAnswers) {
      return res.status(400).json({ error: 'Thiếu thông tin nộp bài' });
    }

    let questionsList = await getQuestionsByLessonId(Number(lessonId));
    if (Array.isArray(questionIds) && questionIds.length > 0) {
      const allowedSet = new Set(questionIds.map((id: any) => Number(id)));
      questionsList = questionsList.filter((q) => allowedSet.has(q.id));
    }

    if (!questionsList.length) {
      return res.status(400).json({ error: 'Bài học không có câu hỏi để chấm' });
    }

    let correctCount = 0;
    let totalEarnedRatio = 0;
    const gradedDetails: any[] = [];

    for (const q of questionsList) {
      const qPart = q.part || 1;

      if (qPart === 2) {
        let subOptions: any[] = [];
        try {
          subOptions =
            typeof q.subOptionsJson === 'string' ? JSON.parse(q.subOptionsJson) : q.subOptionsJson || [];
        } catch {
          subOptions = [];
        }

        const rawUserSub = userAnswers[q.id];
        const userSubAnswers =
          typeof rawUserSub === 'object' && rawUserSub !== null ? rawUserSub : {};

        let subCorrectCount = 0;
        const subDetails = subOptions.map((sub: any) => {
          const userChoice = userSubAnswers[sub.label];
          const isMatch = userChoice !== undefined && userChoice === sub.isCorrect;
          if (isMatch) subCorrectCount++;
          return {
            label: sub.label,
            content: sub.content,
            selected: userChoice,
            correct: sub.isCorrect,
            isMatch,
          };
        });

        const isCorrect = subOptions.length > 0 && subCorrectCount === subOptions.length;
        const ratio =
          subCorrectCount === 4
            ? 1
            : subCorrectCount === 3
            ? 0.75
            : subCorrectCount === 2
            ? 0.5
            : subCorrectCount === 1
            ? 0.25
            : 0;

        if (isCorrect) correctCount++;
        totalEarnedRatio += ratio;

        gradedDetails.push({
          questionId: q.id,
          part: 2,
          selected: userSubAnswers,
          correct: subOptions,
          isCorrect,
          subDetails,
          explanation: q.explanation,
        });
      } else if (qPart === 3) {
        const rawUserAns = String(userAnswers[q.id] || '').trim();
        const rawExpectedAns = (q.shortAnswer || '').trim();
        const cleanUser = rawUserAns.replace(',', '.');
        const cleanExpected = rawExpectedAns.replace(',', '.');
        const numUser = parseFloat(cleanUser);
        const numExpected = parseFloat(cleanExpected);

        let isCorrect = false;
        if (!isNaN(numUser) && !isNaN(numExpected)) {
          isCorrect = Math.abs(numUser - numExpected) < 0.001;
        } else if (cleanExpected) {
          isCorrect = cleanUser.toLowerCase() === cleanExpected.toLowerCase();
        }

        if (isCorrect) {
          correctCount++;
          totalEarnedRatio += 1;
        }

        gradedDetails.push({
          questionId: q.id,
          part: 3,
          selected: rawUserAns,
          correct: q.shortAnswer,
          isCorrect,
          explanation: q.explanation,
        });
      } else {
        const selected = String(userAnswers[q.id] || '').trim().toUpperCase();
        const isCorrect = selected === (q.correctAnswer || '').toUpperCase();
        if (isCorrect) {
          correctCount++;
          totalEarnedRatio += 1;
        }

        gradedDetails.push({
          questionId: q.id,
          part: 1,
          selected,
          correct: q.correctAnswer,
          isCorrect,
          explanation: q.explanation,
        });
      }
    }

    const totalQuestions = questionsList.length;
    const scoreOnScale10 = Math.round((totalEarnedRatio / totalQuestions) * 100) / 10;

    const uid = req.user?.uid || guestUid || 'anonymous-student';
    const email = req.user?.email || guestEmail || 'student@math12.edu.vn';
    const displayName = req.user?.name || 'Học sinh Toán 12';

    let attemptRecord = null;
    try {
      attemptRecord = await recordQuizAttempt({
        uid,
        email,
        displayName,
        lessonId: Number(lessonId),
        examType: 'LESSON',
        score: correctCount,
        totalQuestions,
        scoreScale10: scoreOnScale10.toString(),
        timeSpentSeconds: timeSpentSeconds || 0,
        answersJson: JSON.stringify({
          details: gradedDetails,
          scoreOnScale10,
        }),
      });
    } catch (saveError) {
      console.warn('Could not record quiz attempt to DB:', saveError);
    }

    let memberSummary = null;
    if (req.user?.uid) {
      try {
        memberSummary = await getUserAttemptSummary(req.user.uid);
      } catch (summaryErr) {
        console.warn('Could not load updated memberSummary:', summaryErr);
      }
    }

    res.json({
      score: correctCount,
      totalQuestions,
      scoreOnScale10,
      timeSpentSeconds,
      details: gradedDetails,
      attemptId: attemptRecord?.id,
      memberSummary,
    });
  } catch (error: any) {
    console.error('API POST /api/quiz/submit error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi nộp bài trắc nghiệm' });
  }
});

// 11. Lịch sử làm bài trắc nghiệm
apiApp.get('/api/quiz/attempts', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user?.uid;
    if (!uid) {
      return res.status(401).json({ error: 'Chưa đăng nhập' });
    }

    const history = await getUserAttempts(uid);
    res.json(history);
  } catch (error: any) {
    console.error('API GET /api/quiz/attempts error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi lấy lịch sử làm bài' });
  }
});

// 11b. Thống kê điểm trung bình toàn bộ các lần thi của thành viên đang đăng nhập
apiApp.get('/api/quiz/summary', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user?.uid;
    if (!uid) {
      return res.status(401).json({ error: 'Chưa đăng nhập' });
    }

    const summary = await getUserAttemptSummary(uid);
    res.json(summary);
  } catch (error: any) {
    console.error('API GET /api/quiz/summary error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi tính điểm trung bình thành viên' });
  }
});

// 11c. Bảng xếp hạng điểm trung bình toàn bộ các lần thi của thành viên
apiApp.get('/api/leaderboard', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const minAttempts = req.query.minAttempts ? Number(req.query.minAttempts) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 100;
    const search = req.query.search ? String(req.query.search) : undefined;

    const data = await getMemberLeaderboard({
      currentUid: req.user?.uid,
      minAttempts: isNaN(minAttempts) ? 1 : minAttempts,
      limit: isNaN(limit) ? 100 : limit,
      search,
    });
    res.json(data);
  } catch (error: any) {
    console.error('API GET /api/leaderboard error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi tải bảng xếp hạng điểm trung bình' });
  }
});

// 12. Thông tin tài khoản & quyền hạn
apiApp.get('/api/user/me', requireAuth, async (req: AuthRequest, res) => {
  try {
    const uid = req.user?.uid;
    const email = req.user?.email;
    const name = req.user?.name;
    const picture = req.user?.picture;

    if (!uid || !email) {
      return res.status(401).json({ error: 'Thông tin tài khoản không hợp lệ' });
    }

    const userProfile = await getOrCreateUser(uid, email, name, picture);
    res.json(userProfile);
  } catch (error: any) {
    console.error('API GET /api/user/me error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi đồng bộ tài khoản' });
  }
});

// 13. Cập nhật vai trò người dùng (chỉ Quản trị viên hiện hữu mới được thao tác)
apiApp.post('/api/user/role', requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return res.status(403).json({ error: 'Chỉ Quản trị viên mới có quyền thay đổi vai trò.' });
    }

    const targetUid = req.body.targetUid || req.user?.uid;
    const { role } = req.body;
    if (!targetUid) return res.status(400).json({ error: 'Thiếu UID người dùng' });
    if (role !== 'admin' && role !== 'student') {
      return res.status(400).json({ error: 'Vai trò chỉ có thể là admin hoặc student' });
    }

    const updated = await updateUserRole(targetUid, role);
    res.json(updated);
  } catch (error: any) {
    console.error('API POST /api/user/role error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi cập nhật vai trò' });
  }
});

// 14. Danh sách 4 chủ đề Kiểm tra định kỳ (Giữa HK1, Cuối HK1, Giữa HK2, Cuối HK2)
apiApp.get('/api/periodic-exams', (_req, res) => {
  try {
    res.json(getPeriodicExamSummaries());
  } catch (error: any) {
    console.error('API GET /api/periodic-exams error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi tải danh sách bài kiểm tra định kỳ' });
  }
});

// 15. Lấy chi tiết đề kiểm tra định kỳ hoàn chỉnh (ẩn đáp án trước khi nộp bài)
apiApp.get('/api/periodic-exams/:slug', (req, res) => {
  try {
    const exam = getSanitizedPeriodicExam(req.params.slug);
    if (!exam) {
      return res.status(404).json({ error: 'Không tìm thấy chủ đề kiểm tra định kỳ' });
    }
    res.json(exam);
  } catch (error: any) {
    console.error(`API GET /api/periodic-exams/${req.params.slug} error:`, error);
    res.status(500).json({ error: error.message || 'Lỗi khi tải đề kiểm tra định kỳ' });
  }
});

// 16. Nộp bài kiểm tra định kỳ 22 câu chuẩn Bộ GD&ĐT và trả về kết quả + đáp án chi tiết + hướng dẫn chấm
apiApp.post('/api/periodic-exams/:slug/submit', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const {
      userAnswers,
      timeSpentSeconds,
      disqualified,
      disqualificationReason,
      exitViolations,
    } = req.body || {};
    const graded = gradePeriodicExam(
      req.params.slug,
      userAnswers || {},
      Number(timeSpentSeconds) || 0,
      {
        disqualified: Boolean(disqualified),
        disqualificationReason,
        exitViolations: Number(exitViolations) || 0,
      }
    );

    let attemptId: number | null = null;
    let memberSummary = null;

    if (req.user?.uid && req.user?.email) {
      try {
        if (!graded.disqualified && !graded.locked) {
          const attemptRecord = await recordQuizAttempt({
            uid: req.user.uid,
            email: req.user.email,
            displayName: req.user.name || 'Thành viên Toán 12',
            examType: `PERIODIC_${graded.slug.toUpperCase()}`,
            score: graded.correctCount,
            totalQuestions: graded.totalQuestions,
            scoreScale10: graded.totalScore.toFixed(2),
            timeSpentSeconds: Number(timeSpentSeconds) || 0,
            answersJson: JSON.stringify({
              slug: graded.slug,
              title: graded.title,
              part1Score: graded.part1Score,
              part2Score: graded.part2Score,
              part3Score: graded.part3Score,
              totalScore: graded.totalScore,
              disqualified: false,
              exitViolations: graded.exitViolations,
            }),
          });
          attemptId = attemptRecord?.id ?? null;
        }
        memberSummary = await getUserAttemptSummary(req.user.uid);
      } catch (saveErr) {
        console.warn('Could not save periodic exam attempt:', saveErr);
      }
    }

    res.json({
      ...graded,
      attemptId,
      memberSummary,
    });
  } catch (error: any) {
    console.error(`API POST /api/periodic-exams/${req.params.slug}/submit error:`, error);
    res.status(500).json({ error: error.message || 'Lỗi khi chấm bài kiểm tra định kỳ' });
  }
});

// 18. Xem trọn bộ đề + đáp án + hướng dẫn chấm cho Quản trị viên (Giáo viên)
apiApp.get('/api/periodic-exams/:slug/teacher-key', requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return res.status(403).json({
        error: 'Chỉ Quản trị viên / Giáo viên mới có quyền mở đáp án trước khi làm bài.',
      });
    }
    const exam = getPeriodicExamBySlug(req.params.slug);
    if (!exam) {
      return res.status(404).json({ error: 'Không tìm thấy chủ đề kiểm tra định kỳ' });
    }
    res.json(exam);
  } catch (error: any) {
    console.error(`API GET /api/periodic-exams/${req.params.slug}/teacher-key error:`, error);
    res.status(500).json({ error: error.message || 'Lỗi khi tải đáp án đề kiểm tra' });
  }
});

// 19. Học sinh gửi báo cáo lỗi câu hỏi tới Quản trị viên
const ALLOWED_REPORT_REASONS = new Set(['DISPLAY_ERROR', 'WRONG_ANSWER', 'TYPO_OR_LATEX', 'OTHER']);
const ALLOWED_REPORT_STATUSES = new Set(['OPEN', 'RESOLVED', 'DISMISSED']);

apiApp.post('/api/question-reports', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { questionId, lessonId, reasonType, description, guestUid, guestEmail } = req.body || {};

    const parsedQuestionId = Number(questionId);
    if (!Number.isInteger(parsedQuestionId) || parsedQuestionId <= 0) {
      return res.status(400).json({ error: 'ID câu hỏi không hợp lệ' });
    }

    const normalizedReason = typeof reasonType === 'string' ? reasonType.trim().toUpperCase() : '';
    if (!ALLOWED_REPORT_REASONS.has(normalizedReason)) {
      return res.status(400).json({ error: 'Loại lỗi báo cáo không hợp lệ' });
    }

    const parsedLessonId = lessonId !== undefined && lessonId !== null ? Number(lessonId) : null;
    if (parsedLessonId !== null && (!Number.isInteger(parsedLessonId) || parsedLessonId <= 0)) {
      return res.status(400).json({ error: 'ID bài học không hợp lệ' });
    }

    const safeDescription =
      typeof description === 'string' ? description.trim().slice(0, 1000) : null;

    const reporterUid =
      req.user?.uid ||
      (typeof guestUid === 'string' && guestUid.trim() ? guestUid.trim().slice(0, 128) : 'anonymous-student');
    const reporterEmail =
      req.user?.email ||
      (typeof guestEmail === 'string' && guestEmail.trim() ? guestEmail.trim().slice(0, 200) : 'student@math12.edu.vn');
    const reporterName = req.user?.name || 'Học sinh Toán 12';

    const created = await createQuestionReport({
      questionId: parsedQuestionId,
      lessonId: parsedLessonId,
      reporterUid,
      reporterEmail,
      reporterName,
      reasonType: normalizedReason,
      description: safeDescription,
    });

    res.status(201).json(created);
  } catch (error: any) {
    console.error('API POST /api/question-reports error:', error);
    const status = error?.message?.includes('Không tìm thấy câu hỏi') ? 404 : 500;
    res.status(status).json({ error: error.message || 'Lỗi khi gửi báo cáo lỗi câu hỏi' });
  }
});

// 20. Quản trị viên xem danh sách báo cáo lỗi câu hỏi từ học sinh
apiApp.get('/api/question-reports', requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return res.status(403).json({
        error: 'Quyền hạn bị từ chối: Chỉ Quản trị viên mới được xem danh sách báo cáo lỗi.',
      });
    }

    const rawStatus = req.query.status ? String(req.query.status).toUpperCase() : 'ALL';
    const status =
      rawStatus === 'ALL' || ALLOWED_REPORT_STATUSES.has(rawStatus) ? rawStatus : 'ALL';
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 20;

    const result = await getQuestionReports({
      status,
      page: isNaN(page) ? 1 : page,
      limit: isNaN(limit) ? 20 : limit,
    });
    res.json(result);
  } catch (error: any) {
    console.error('API GET /api/question-reports error:', error);
    res.status(500).json({ error: error.message || 'Lỗi khi tải danh sách báo cáo lỗi' });
  }
});

// 21. Quản trị viên cập nhật trạng thái xử lý báo cáo lỗi câu hỏi
apiApp.patch('/api/question-reports/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const isAdmin = await checkIsAdmin(req);
    if (!isAdmin) {
      return res.status(403).json({
        error: 'Quyền hạn bị từ chối: Chỉ Quản trị viên mới được xử lý báo cáo lỗi.',
      });
    }

    const reportId = parseInt(req.params.id, 10);
    if (isNaN(reportId) || reportId <= 0) {
      return res.status(400).json({ error: 'ID báo cáo không hợp lệ' });
    }

    const rawStatus = typeof req.body?.status === 'string' ? req.body.status.trim().toUpperCase() : '';
    if (!ALLOWED_REPORT_STATUSES.has(rawStatus)) {
      return res.status(400).json({ error: 'Trạng thái báo cáo không hợp lệ' });
    }

    const adminNote =
      typeof req.body?.adminNote === 'string' ? req.body.adminNote.trim().slice(0, 500) : undefined;
    const resolvedBy = req.user?.name || req.user?.email || 'Quản trị viên';

    const updated = await updateQuestionReportStatus(reportId, {
      status: rawStatus as 'OPEN' | 'RESOLVED' | 'DISMISSED',
      adminNote,
      resolvedBy,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Không tìm thấy báo cáo lỗi' });
    }

    res.json(updated);
  } catch (error: any) {
    console.error(`API PATCH /api/question-reports/${req.params.id} error:`, error);
    res.status(500).json({ error: error.message || 'Lỗi khi cập nhật trạng thái báo cáo' });
  }
});

export default apiApp;

