import { db } from './index.ts';
import { chapters, lessons, questions, quizAttempts, users, questionReports } from './schema.ts';
import { eq, desc, and, sql, ilike, or, inArray, notInArray, count } from 'drizzle-orm';
import { getOrCreateUser } from './users.ts';

// Lấy danh sách toàn bộ chương cùng các bài học kèm số lượng câu hỏi (tối ưu với 8100+ câu)
export async function getCurriculumWithStats() {
  try {
    const allChapters = await db.select().from(chapters).orderBy(chapters.orderIndex);
    const allLessons = await db.select().from(lessons).orderBy(lessons.orderIndex);
    const questionStats = await db
      .select({
        lessonId: questions.lessonId,
        difficulty: questions.difficulty,
        part: questions.part,
        total: count(),
      })
      .from(questions)
      .groupBy(questions.lessonId, questions.difficulty, questions.part);

    const statsByLesson = new Map<
      number,
      { total: number; nhanBiet: number; thongHieu: number; vanDung: number; vanDungCao: number }
    >();

    for (const row of questionStats) {
      const curr = statsByLesson.get(row.lessonId) || {
        total: 0,
        nhanBiet: 0,
        thongHieu: 0,
        vanDung: 0,
        vanDungCao: 0,
      };
      const n = Number(row.total) || 0;
      curr.total += n;
      if (row.difficulty === 'NHAN_BIET') curr.nhanBiet += n;
      else if (row.difficulty === 'THONG_HIEU') curr.thongHieu += n;
      else if (row.difficulty === 'VAN_DUNG') curr.vanDung += n;
      else if (row.difficulty === 'VAN_DUNG_CAO') curr.vanDungCao += n;
      statsByLesson.set(row.lessonId, curr);
    }

    return allChapters.map((chap) => {
      const chapLessons = allLessons
        .filter((l) => l.chapterId === chap.id)
        .map((les) => {
          const s = statsByLesson.get(les.id) || {
            total: 0,
            nhanBiet: 0,
            thongHieu: 0,
            vanDung: 0,
            vanDungCao: 0,
          };
          return {
            ...les,
            questionCount: s.total,
            difficultyStats: {
              nhanBiet: s.nhanBiet,
              thongHieu: s.thongHieu,
              vanDung: s.vanDung,
              vanDungCao: s.vanDungCao,
            },
          };
        });

      return {
        ...chap,
        lessons: chapLessons,
        totalQuestions: chapLessons.reduce((sum, l) => sum + l.questionCount, 0),
      };
    });
  } catch (error) {
    console.error('Database query failed in getCurriculumWithStats:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy danh sách câu hỏi theo bài học
export async function getQuestionsByLessonId(lessonId: number) {
  try {
    return await db
      .select()
      .from(questions)
      .where(eq(questions.lessonId, lessonId))
      .orderBy(questions.part, questions.id);
  } catch (error) {
    console.error('Database query failed in getQuestionsByLessonId:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy câu hỏi phân trang & lọc trên server (hỗ trợ kho 8.100+ câu hỏi)
export async function getPaginatedQuestions(filter: {
  part?: number;
  chapterId?: number;
  lessonId?: number;
  difficulty?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = Math.max(1, filter.page || 1);
    const limit = Math.min(100, Math.max(1, filter.limit || 20));
    const offset = (page - 1) * limit;

    const conditions: any[] = [];
    if (filter.part) conditions.push(eq(questions.part, filter.part));
    if (filter.lessonId) {
      conditions.push(eq(questions.lessonId, filter.lessonId));
    } else if (filter.chapterId) {
      const chapLessons = await db
        .select({ id: lessons.id })
        .from(lessons)
        .where(eq(lessons.chapterId, filter.chapterId));
      const lessonIds = chapLessons.map((l) => l.id);
      if (lessonIds.length === 0) {
        return { items: [], total: 0, page, limit, totalPages: 1 };
      }
      conditions.push(inArray(questions.lessonId, lessonIds));
    }
    if (filter.difficulty) {
      conditions.push(eq(questions.difficulty, filter.difficulty));
    }
    if (filter.search && filter.search.trim()) {
      const pattern = `%${filter.search.trim()}%`;
      conditions.push(
        or(
          ilike(questions.content, pattern),
          ilike(questions.explanation, pattern),
          ilike(questions.optionA, pattern),
          ilike(questions.optionB, pattern),
          ilike(questions.optionC, pattern),
          ilike(questions.optionD, pattern)
        )
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [{ total }] = await db
      .select({ total: count() })
      .from(questions)
      .where(whereClause);

    const items = await db
      .select()
      .from(questions)
      .where(whereClause)
      .orderBy(questions.lessonId, questions.part, questions.id)
      .limit(limit)
      .offset(offset);

    const totalNum = Number(total) || 0;
    return {
      items,
      total: totalNum,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(totalNum / limit)),
    };
  } catch (error) {
    console.error('Database query failed in getPaginatedQuestions:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy toàn bộ câu hỏi (giữ tương thích)
export async function getAllQuestions(filter?: { part?: number; lessonId?: number }) {
  try {
    let query = db.select().from(questions);
    if (filter?.part) {
      query = query.where(eq(questions.part, filter.part)) as any;
    }
    return await query.orderBy(questions.part, questions.id);
  } catch (error) {
    console.error('Database query failed in getAllQuestions:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy danh sách câu hỏi theo mảng ID (giữ nguyên thứ tự)
export async function getQuestionsByIds(ids: number[]) {
  try {
    if (!ids.length) return [];
    const rows = await db.select().from(questions).where(inArray(questions.id, ids));
    const byId = new Map(rows.map((r) => [r.id, r]));
    return ids.map((id) => byId.get(id)).filter((q): q is NonNullable<typeof q> => Boolean(q));
  } catch (error) {
    console.error('Database query failed in getQuestionsByIds:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy đề thi chuẩn 22 câu mới nhất (12 câu Phần I + 4 câu Phần II + 6 câu Phần III)
// Nếu truyền lessonId, chọn ngẫu nhiên trong các câu hỏi của bài học đó; ngược lại chọn trên toàn bộ 9 chương
export async function getStandard22Exam(lessonId?: number) {
  try {
    const part1Where = lessonId
      ? and(eq(questions.part, 1), eq(questions.lessonId, lessonId))
      : eq(questions.part, 1);
    const part2Where = lessonId
      ? and(eq(questions.part, 2), eq(questions.lessonId, lessonId))
      : eq(questions.part, 2);
    const part3Where = lessonId
      ? and(eq(questions.part, 3), eq(questions.lessonId, lessonId))
      : eq(questions.part, 3);

    let lessonTitle: string | null = null;
    if (lessonId) {
      const lessonRows = await db.select().from(lessons).where(eq(lessons.id, lessonId)).limit(1);
      lessonTitle = lessonRows[0]?.title || null;
    }

    const part1Questions = await db
      .select()
      .from(questions)
      .where(part1Where)
      .orderBy(sql`RANDOM()`)
      .limit(12);

    const part2Questions = await db
      .select()
      .from(questions)
      .where(part2Where)
      .orderBy(sql`RANDOM()`)
      .limit(4);

    const part3Questions = await db
      .select()
      .from(questions)
      .where(part3Where)
      .orderBy(sql`RANDOM()`)
      .limit(6);

    return {
      id: lessonId ? `luyen-tap-bai-${lessonId}-chuan-22` : 'de-toan-12-chuan-2025',
      title: lessonTitle
        ? `Đề Luyện Tập Chuẩn 22 Câu • ${lessonTitle}`
        : 'Đề Thi Tổng Hợp Môn Toán 12 Chuẩn Mới 2025 (22 Câu)',
      description:
        'Cấu trúc chuẩn Bộ GD&ĐT (3 định dạng): 12 câu nhiều phương án lựa chọn (3.0đ), 4 câu Đúng/Sai (4.0đ) và 6 câu trả lời ngắn (3.0đ).',
      durationMinutes: lessonId ? 45 : 90,
      totalQuestions: part1Questions.length + part2Questions.length + part3Questions.length,
      part1: part1Questions,
      part2: part2Questions,
      part3: part3Questions,
    };
  } catch (error) {
    console.error('Database query failed in getStandard22Exam:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy chi tiết 1 bài học
export async function getLessonDetail(lessonId: number) {
  try {
    const lessonResult = await db.select().from(lessons).where(eq(lessons.id, lessonId)).limit(1);
    if (!lessonResult.length) return null;

    const lesson = lessonResult[0];
    const chapterResult = await db.select().from(chapters).where(eq(chapters.id, lesson.chapterId)).limit(1);

    return {
      ...lesson,
      chapter: chapterResult[0] || null,
    };
  } catch (error) {
    console.error('Database query failed in getLessonDetail:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Thêm mới câu hỏi trắc nghiệm (Hỗ trợ Part 1, 2, 3)
export async function createQuestion(data: {
  lessonId: number;
  part?: number;
  content: string;
  optionA?: string;
  optionB?: string;
  optionC?: string;
  optionD?: string;
  correctAnswer?: string;
  subOptionsJson?: string;
  shortAnswer?: string;
  explanation?: string;
  difficulty?: string;
  questionType?: string;
  createdBy?: string;
}) {
  try {
    const part = data.part || 1;
    let questionType = data.questionType || (part === 2 ? 'TRUE_FALSE' : part === 3 ? 'SHORT_ANSWER' : 'SINGLE_CHOICE');

    const result = await db
      .insert(questions)
      .values({
        lessonId: data.lessonId,
        part,
        content: data.content,
        optionA: data.optionA || null,
        optionB: data.optionB || null,
        optionC: data.optionC || null,
        optionD: data.optionD || null,
        correctAnswer: data.correctAnswer ? data.correctAnswer.toUpperCase() : null,
        subOptionsJson: data.subOptionsJson || null,
        shortAnswer: data.shortAnswer ? data.shortAnswer.trim() : null,
        explanation: data.explanation || '',
        difficulty: data.difficulty || 'THONG_HIEU',
        questionType,
        createdBy: data.createdBy || 'Quản trị viên',
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Database query failed in createQuestion:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Cập nhật câu hỏi
export async function updateQuestion(
  id: number,
  data: {
    lessonId?: number;
    part?: number;
    content?: string;
    optionA?: string;
    optionB?: string;
    optionC?: string;
    optionD?: string;
    correctAnswer?: string;
    subOptionsJson?: string;
    shortAnswer?: string;
    explanation?: string;
    difficulty?: string;
  }
) {
  try {
    const result = await db
      .update(questions)
      .set({
        ...data,
        correctAnswer: data.correctAnswer ? data.correctAnswer.toUpperCase() : undefined,
        updatedAt: new Date(),
      })
      .where(eq(questions.id, id))
      .returning();

    return result[0];
  } catch (error) {
    console.error('Database query failed in updateQuestion:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Xóa câu hỏi
export async function deleteQuestion(id: number) {
  try {
    await db.delete(questions).where(eq(questions.id, id));
    return { success: true };
  } catch (error) {
    console.error('Database query failed in deleteQuestion:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Chấm điểm bài thi 22 câu chuẩn Bộ GD&ĐT
export function calculateStandard22Score(
  questionsList: any[],
  userAnswers: {
    part1?: Record<number, string>;
    part2?: Record<number, Record<string, boolean>>; // { [questionId]: { a: true, b: false, ... } }
    part3?: Record<number, string>; // { [questionId]: "3" }
  }
) {
  let part1Earned = 0;
  let part2Earned = 0;
  let part3Earned = 0;
  let totalCorrectItems = 0;

  const details: any[] = [];

  // 1. Chấm Phần I (12 câu trắc nghiệm 4 lựa chọn, mỗi câu 0.25 điểm)
  const part1Questions = questionsList.filter((q) => q.part === 1);
  for (const q of part1Questions) {
    const selected = (userAnswers.part1?.[q.id] || '').trim().toUpperCase();
    const isCorrect = selected === (q.correctAnswer || '').toUpperCase();
    const earned = isCorrect ? 0.25 : 0;
    if (isCorrect) {
      part1Earned += 0.25;
      totalCorrectItems += 1;
    }

    details.push({
      questionId: q.id,
      part: 1,
      selected,
      correct: q.correctAnswer,
      isCorrect,
      earnedScore: earned,
      maxScore: 0.25,
      explanation: q.explanation,
    });
  }

  // 2. Chấm Phần II (4 câu Đúng/Sai, mỗi câu 4 ý: 1 ý đúng: 0.25đ; 2 ý: 0.5đ; 3 ý: 0.75đ; 4 ý: 1.0đ)
  const part2Questions = questionsList.filter((q) => q.part === 2);
  for (const q of part2Questions) {
    let subOptions = [];
    try {
      subOptions = typeof q.subOptionsJson === 'string' ? JSON.parse(q.subOptionsJson) : q.subOptionsJson || [];
    } catch {
      subOptions = [];
    }

    const userSubAnswers = userAnswers.part2?.[q.id] || {};
    let correctCountForQuestion = 0;

    const subDetails = subOptions.map((sub: any) => {
      const userChoice = userSubAnswers[sub.label];
      const isMatch = userChoice !== undefined && userChoice === sub.isCorrect;
      if (isMatch) correctCountForQuestion++;
      return {
        label: sub.label,
        content: sub.content,
        selected: userChoice,
        correct: sub.isCorrect,
        isMatch,
      };
    });

    // Công thức tính điểm thành phần Phần II (0,25 · 0,5 · 0,75 · 1,00):
    let earned = 0;
    if (correctCountForQuestion === 1) earned = 0.25;
    else if (correctCountForQuestion === 2) earned = 0.5;
    else if (correctCountForQuestion === 3) earned = 0.75;
    else if (correctCountForQuestion === 4) earned = 1.0;

    part2Earned += earned;
    if (correctCountForQuestion === 4) totalCorrectItems += 1;

    details.push({
      questionId: q.id,
      part: 2,
      isCorrect: correctCountForQuestion === 4,
      subDetails,
      correctCount: correctCountForQuestion,
      earnedScore: earned,
      maxScore: 1.0,
      explanation: q.explanation,
    });
  }

  // 3. Chấm Phần III (6 câu Trả lời ngắn, mỗi câu 0.5 điểm)
  const part3Questions = questionsList.filter((q) => q.part === 3);
  for (const q of part3Questions) {
    const rawUserAns = (userAnswers.part3?.[q.id] || '').trim();
    const rawExpectedAns = (q.shortAnswer || '').trim();

    // Chuẩn hóa số thập phân (thay thế dấu phẩy bằng dấu chấm, vd "3,5" thành "3.5")
    const cleanUser = rawUserAns.replace(',', '.');
    const cleanExpected = rawExpectedAns.replace(',', '.');

    const numUser = parseFloat(cleanUser);
    const numExpected = parseFloat(cleanExpected);

    let isCorrect = false;
    if (!isNaN(numUser) && !isNaN(numExpected)) {
      isCorrect = Math.abs(numUser - numExpected) < 0.001;
    } else {
      isCorrect = cleanUser.toLowerCase() === cleanExpected.toLowerCase();
    }

    const earned = isCorrect ? 0.5 : 0;
    if (isCorrect) {
      part3Earned += 0.5;
      totalCorrectItems += 1;
    }

    details.push({
      questionId: q.id,
      part: 3,
      selected: rawUserAns,
      correct: q.shortAnswer,
      isCorrect,
      earnedScore: earned,
      maxScore: 0.5,
      explanation: q.explanation,
    });
  }

  // Làm tròn tổng điểm thang 10 đến 2 chữ số thập phân
  const totalScore = Math.round((part1Earned + part2Earned + part3Earned) * 100) / 100;

  return {
    totalScore,
    totalCorrectItems,
    partScores: {
      part1: Math.round(part1Earned * 100) / 100,
      part2: Math.round(part2Earned * 100) / 100,
      part3: Math.round(part3Earned * 100) / 100,
    },
    details,
  };
}

// Lưu kết quả làm bài trắc nghiệm
export async function recordQuizAttempt(data: {
  uid: string;
  email: string;
  displayName?: string;
  lessonId?: number;
  examType?: string;
  score: number;
  totalQuestions: number;
  scoreScale10?: string;
  timeSpentSeconds: number;
  answersJson: string;
}) {
  try {
    const userRecord = await getOrCreateUser(data.uid, data.email, data.displayName);

    const result = await db
      .insert(quizAttempts)
      .values({
        userId: userRecord.id,
        lessonId: data.lessonId || null,
        examType: data.examType || 'LESSON',
        score: data.score,
        totalQuestions: data.totalQuestions,
        scoreScale10: data.scoreScale10 || null,
        timeSpentSeconds: data.timeSpentSeconds,
        answersJson: data.answersJson,
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Database query failed in recordQuizAttempt:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy lịch sử làm bài của học sinh
export async function getUserAttempts(uid: string) {
  try {
    const user = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    if (!user.length) return [];

    const attempts = await db
      .select({
        id: quizAttempts.id,
        score: quizAttempts.score,
        totalQuestions: quizAttempts.totalQuestions,
        examType: quizAttempts.examType,
        scoreScale10: quizAttempts.scoreScale10,
        timeSpentSeconds: quizAttempts.timeSpentSeconds,
        completedAt: quizAttempts.completedAt,
        lessonTitle: lessons.title,
        lessonNumber: lessons.lessonNumber,
        chapterTitle: chapters.title,
        chapterCode: chapters.code,
      })
      .from(quizAttempts)
      .leftJoin(lessons, eq(quizAttempts.lessonId, lessons.id))
      .leftJoin(chapters, eq(lessons.chapterId, chapters.id))
      .where(eq(quizAttempts.userId, user[0].id))
      .orderBy(desc(quizAttempts.completedAt))
      .limit(100);

    return attempts;
  } catch (error) {
    console.error('Database query failed in getUserAttempts:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

const EXCLUDED_GUEST_UIDS = ['guest-student', 'anonymous-student'];

export function computeRankingScore(averageScore: number, totalAttempts: number): number {
  return Math.round((averageScore * 50 + totalAttempts * 1) * 100) / 100;
}

// Tính bảng xếp hạng thành viên theo công thức: Điểm trung bình * 50 + Số lần làm bài * 1
export async function getMemberLeaderboard(options?: {
  currentUid?: string;
  minAttempts?: number;
  search?: string;
  limit?: number;
}) {
  try {
    const minAttempts = Math.max(1, options?.minAttempts || 1);
    const limit = Math.min(200, Math.max(1, options?.limit || 100));
    const search = options?.search?.trim().toLowerCase() || '';

    const numericScoreExpr = sql<number>`COALESCE(
      NULLIF(REPLACE(TRIM(${quizAttempts.scoreScale10}), ',', '.'), '')::double precision,
      (${quizAttempts.score}::double precision / NULLIF(${quizAttempts.totalQuestions}, 0)) * 10.0
    )`;

    const rows = await db
      .select({
        userId: users.id,
        uid: users.uid,
        email: users.email,
        displayName: users.displayName,
        photoURL: users.photoURL,
        role: users.role,
        totalAttempts: sql<number>`COUNT(${quizAttempts.id})::int`,
        averageScore: sql<number>`ROUND(AVG(${numericScoreExpr})::numeric, 2)::float8`,
        bestScore: sql<number>`ROUND(MAX(${numericScoreExpr})::numeric, 2)::float8`,
        totalTimeSeconds: sql<number>`COALESCE(SUM(${quizAttempts.timeSpentSeconds}), 0)::int`,
        lastAttemptAt: sql<string>`MAX(${quizAttempts.completedAt})`,
      })
      .from(quizAttempts)
      .innerJoin(users, eq(quizAttempts.userId, users.id))
      .where(notInArray(users.uid, EXCLUDED_GUEST_UIDS))
      .groupBy(users.id, users.uid, users.email, users.displayName, users.photoURL, users.role);

    const eligible = rows
      .filter((r) => Number(r.totalAttempts) >= minAttempts)
      .map((r) => {
        const fallbackName = r.email ? r.email.split('@')[0] : `Thành viên #${r.userId}`;
        const totalAttempts = Number(r.totalAttempts) || 0;
        const averageScore = Number(r.averageScore) || 0;
        return {
          userId: r.userId,
          uid: r.uid,
          displayName: (r.displayName && r.displayName.trim()) || fallbackName,
          photoURL: r.photoURL || null,
          role: r.role || 'student',
          totalAttempts,
          averageScore,
          rankingScore: computeRankingScore(averageScore, totalAttempts),
          bestScore: Number(r.bestScore) || 0,
          totalTimeSeconds: Number(r.totalTimeSeconds) || 0,
          lastAttemptAt: r.lastAttemptAt ? new Date(r.lastAttemptAt).toISOString() : null,
          isCurrentUser: Boolean(options?.currentUid && r.uid === options.currentUid),
        };
      });

    // Sắp xếp: Điểm xếp hạng giảm dần -> Điểm trung bình giảm dần -> Số lần thi giảm dần -> Điểm cao nhất giảm dần -> Tổng thời gian tăng dần
    eligible.sort((a, b) => {
      if (b.rankingScore !== a.rankingScore) return b.rankingScore - a.rankingScore;
      if (b.averageScore !== a.averageScore) return b.averageScore - a.averageScore;
      if (b.totalAttempts !== a.totalAttempts) return b.totalAttempts - a.totalAttempts;
      if (b.bestScore !== a.bestScore) return b.bestScore - a.bestScore;
      if (a.totalTimeSeconds !== b.totalTimeSeconds) return a.totalTimeSeconds - b.totalTimeSeconds;
      return a.userId - b.userId;
    });

    const rankedAll = eligible.map((entry, idx) => ({
      rank: idx + 1,
      userId: entry.userId,
      displayName: entry.displayName,
      photoURL: entry.photoURL,
      role: entry.role,
      totalAttempts: entry.totalAttempts,
      averageScore: entry.averageScore,
      rankingScore: entry.rankingScore,
      bestScore: entry.bestScore,
      totalTimeSeconds: entry.totalTimeSeconds,
      lastAttemptAt: entry.lastAttemptAt,
      isCurrentUser: entry.isCurrentUser,
    }));

    const currentUserEntry = rankedAll.find((e) => e.isCurrentUser) || null;
    const filtered = search
      ? rankedAll.filter((e) => e.displayName.toLowerCase().includes(search))
      : rankedAll;

    return {
      leaderboard: filtered.slice(0, limit),
      totalMembers: rankedAll.length,
      currentUserEntry,
      minAttempts,
    };
  } catch (error) {
    console.error('Database query failed in getMemberLeaderboard:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Tính điểm trung bình, điểm xếp hạng và thống kê tổng hợp trên toàn bộ các lần thi của một thành viên
export async function getUserAttemptSummary(uid: string) {
  try {
    const user = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    if (!user.length) {
      const board = await getMemberLeaderboard({ minAttempts: 1, limit: 1 });
      return {
        totalAttempts: 0,
        averageScore: 0,
        rankingScore: 0,
        bestScore: 0,
        lowestScore: 0,
        totalTimeSeconds: 0,
        rank: null,
        totalRankedMembers: board.totalMembers,
      };
    }

    const numericScoreExpr = sql<number>`COALESCE(
      NULLIF(REPLACE(TRIM(${quizAttempts.scoreScale10}), ',', '.'), '')::double precision,
      (${quizAttempts.score}::double precision / NULLIF(${quizAttempts.totalQuestions}, 0)) * 10.0
    )`;

    const [agg] = await db
      .select({
        totalAttempts: sql<number>`COUNT(${quizAttempts.id})::int`,
        averageScore: sql<number>`COALESCE(ROUND(AVG(${numericScoreExpr})::numeric, 2), 0)::float8`,
        bestScore: sql<number>`COALESCE(ROUND(MAX(${numericScoreExpr})::numeric, 2), 0)::float8`,
        lowestScore: sql<number>`COALESCE(ROUND(MIN(${numericScoreExpr})::numeric, 2), 0)::float8`,
        totalTimeSeconds: sql<number>`COALESCE(SUM(${quizAttempts.timeSpentSeconds}), 0)::int`,
      })
      .from(quizAttempts)
      .where(eq(quizAttempts.userId, user[0].id));

    const board = await getMemberLeaderboard({ currentUid: uid, minAttempts: 1, limit: 1 });
    const totalAttempts = Number(agg?.totalAttempts) || 0;
    const averageScore = Number(agg?.averageScore) || 0;

    return {
      totalAttempts,
      averageScore,
      rankingScore: totalAttempts > 0 ? computeRankingScore(averageScore, totalAttempts) : 0,
      bestScore: Number(agg?.bestScore) || 0,
      lowestScore: Number(agg?.lowestScore) || 0,
      totalTimeSeconds: Number(agg?.totalTimeSeconds) || 0,
      rank: board.currentUserEntry?.rank ?? null,
      totalRankedMembers: board.totalMembers,
    };
  } catch (error) {
    console.error('Database query failed in getUserAttemptSummary:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy thống kê tổng quan hệ thống (sử dụng COUNT SQL để nhanh với hàng nghìn câu hỏi)
export async function getSystemStats() {
  try {
    const [{ chaptersCount }] = await db.select({ chaptersCount: count() }).from(chapters);
    const [{ lessonsCount }] = await db.select({ lessonsCount: count() }).from(lessons);
    const [{ questionsCount }] = await db.select({ questionsCount: count() }).from(questions);
    const [{ usersCount }] = await db.select({ usersCount: count() }).from(users);
    const [{ attemptsCount }] = await db.select({ attemptsCount: count() }).from(quizAttempts);
    let openReportsCount = 0;
    try {
      const [{ openReports }] = await db
        .select({ openReports: count() })
        .from(questionReports)
        .where(eq(questionReports.status, 'OPEN'));
      openReportsCount = Number(openReports) || 0;
    } catch {
      openReportsCount = 0;
    }

    return {
      chaptersCount: Number(chaptersCount) || 0,
      lessonsCount: Number(lessonsCount) || 0,
      questionsCount: Number(questionsCount) || 0,
      usersCount: Number(usersCount) || 0,
      attemptsCount: Number(attemptsCount) || 0,
      openReportsCount,
    };
  } catch (error) {
    console.error('Database query failed in getSystemStats:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function updatePeriodicAttemptEssayScore(
  uid: string,
  attemptId: number,
  essayScore: number
) {
  const userRows = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
  if (!userRows.length) {
    throw new Error('Không tìm thấy tài khoản thành viên');
  }

  const attemptRows = await db
    .select()
    .from(quizAttempts)
    .where(and(eq(quizAttempts.id, attemptId), eq(quizAttempts.userId, userRows[0].id)))
    .limit(1);

  if (!attemptRows.length) {
    throw new Error('Không tìm thấy lượt làm bài hợp lệ');
  }

  const attempt = attemptRows[0];
  if (!attempt.examType || !attempt.examType.startsWith('PERIODIC_')) {
    throw new Error('Lượt làm bài này không phải bài kiểm tra định kỳ');
  }

  let parsed: any = {};
  try {
    parsed = JSON.parse(attempt.answersJson);
  } catch {
    parsed = {};
  }

  const safeEssay = Math.max(0, Math.min(3, Math.round(essayScore * 100) / 100));
  const autoObj = Number(parsed.autoObjectiveScore) || 0;
  const newTotal = Math.min(10, Math.round((autoObj + safeEssay) * 100) / 100);

  parsed.essayScore = safeEssay;
  parsed.totalScore = newTotal;

  await db
    .update(quizAttempts)
    .set({
      scoreScale10: newTotal.toFixed(2),
      answersJson: JSON.stringify(parsed),
    })
    .where(eq(quizAttempts.id, attemptId));

  const memberSummary = await getUserAttemptSummary(uid);
  return { totalScore: newTotal, essayScore: safeEssay, memberSummary };
}

// Tạo báo cáo lỗi câu hỏi từ học sinh
export async function createQuestionReport(data: {
  questionId: number;
  lessonId?: number | null;
  reporterUid: string;
  reporterEmail?: string | null;
  reporterName?: string | null;
  reasonType: string;
  description?: string | null;
}) {
  try {
    const questionRows = await db
      .select()
      .from(questions)
      .where(eq(questions.id, data.questionId))
      .limit(1);

    if (!questionRows.length) {
      throw new Error('Không tìm thấy câu hỏi cần báo lỗi');
    }

    const q = questionRows[0];
    const [created] = await db
      .insert(questionReports)
      .values({
        questionId: data.questionId,
        lessonId: data.lessonId ?? q.lessonId,
        reporterUid: data.reporterUid,
        reporterEmail: data.reporterEmail || null,
        reporterName: data.reporterName || null,
        reasonType: data.reasonType,
        description: data.description ? data.description.trim().slice(0, 1000) : null,
        status: 'OPEN',
      })
      .returning();

    return created;
  } catch (error) {
    console.error('Database query failed in createQuestionReport:', error);
    throw error instanceof Error
      ? error
      : new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Lấy danh sách báo cáo lỗi câu hỏi cho Quản trị viên
export async function getQuestionReports(filter: {
  status?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = Math.max(1, filter.page || 1);
    const limit = Math.min(50, Math.max(1, filter.limit || 20));
    const offset = (page - 1) * limit;

    const whereClause =
      filter.status && filter.status !== 'ALL'
        ? eq(questionReports.status, filter.status)
        : undefined;

    const [{ total }] = await db
      .select({ total: count() })
      .from(questionReports)
      .where(whereClause);

    const [{ openCount }] = await db
      .select({ openCount: count() })
      .from(questionReports)
      .where(eq(questionReports.status, 'OPEN'));

    const rows = await db
      .select({
        report: questionReports,
        question: questions,
        lessonTitle: lessons.title,
      })
      .from(questionReports)
      .leftJoin(questions, eq(questionReports.questionId, questions.id))
      .leftJoin(lessons, eq(questionReports.lessonId, lessons.id))
      .where(whereClause)
      .orderBy(
        sql`CASE WHEN ${questionReports.status} = 'OPEN' THEN 0 ELSE 1 END`,
        desc(questionReports.createdAt),
        desc(questionReports.id)
      )
      .limit(limit)
      .offset(offset);

    const items = rows.map((row) => ({
      ...row.report,
      lessonTitle: row.lessonTitle || null,
      question: row.question || null,
    }));

    return {
      items,
      total: Number(total) || 0,
      openCount: Number(openCount) || 0,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil((Number(total) || 0) / limit)),
    };
  } catch (error) {
    console.error('Database query failed in getQuestionReports:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// Cập nhật trạng thái xử lý báo cáo lỗi câu hỏi (Admin)
export async function updateQuestionReportStatus(
  reportId: number,
  data: {
    status: 'OPEN' | 'RESOLVED' | 'DISMISSED';
    adminNote?: string | null;
    resolvedBy?: string | null;
  }
) {
  try {
    const [updated] = await db
      .update(questionReports)
      .set({
        status: data.status,
        adminNote: data.adminNote !== undefined ? data.adminNote : undefined,
        resolvedBy: data.status === 'OPEN' ? null : data.resolvedBy || 'Quản trị viên',
        resolvedAt: data.status === 'OPEN' ? null : new Date(),
      })
      .where(eq(questionReports.id, reportId))
      .returning();

    return updated || null;
  } catch (error) {
    console.error('Database query failed in updateQuestionReportStatus:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}


