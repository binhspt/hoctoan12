import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Lesson, Question, QuestionReportReason, Standard22Exam } from '../types/math.ts';
import { MathView } from './MathView.tsx';
import { ExamSkeleton } from './ExamSkeleton.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useMathRender } from '../context/MathRenderContext.tsx';
import { useExamProctoring } from '../hooks/useExamProctoring.ts';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Send,
  RotateCcw,
  Award,
  Check,
  Link2,
  Maximize2,
  Minimize2,
  ShieldAlert,
  Trophy,
  Lock,
  Flag,
} from 'lucide-react';
import { buildLessonShareUrl, copyTextToClipboard } from '../lib/lessonLink.ts';

interface Standard22ExamModalProps {
  lesson?: Lesson | null;
  onClose: () => void;
  onSubmitted?: () => void;
  onOpenLeaderboard?: () => void;
}

export const Standard22ExamModal: React.FC<Standard22ExamModalProps> = ({
  lesson,
  onClose,
  onSubmitted,
  onOpenLeaderboard,
}) => {
  const { user, getIdToken } = useAuth();
  const { isMathReady, prepareExamMath } = useMathRender();
  const [exam, setExam] = useState<Standard22Exam | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activePart, setActivePart] = useState<1 | 2 | 3>(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [part1Answers, setPart1Answers] = useState<Record<number, string>>({});
  const [part2Answers, setPart2Answers] = useState<Record<number, Record<string, boolean>>>({});
  const [part3Answers, setPart3Answers] = useState<Record<number, string>>({});

  const [timeElapsed, setTimeElapsed] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(() => (lesson ? 45 : 90) * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [lockedExam, setLockedExam] = useState<{ exitViolations: number; reason: string } | null>(null);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'ALL' | 'CORRECT' | 'WRONG'>('ALL');
  const [copiedLink, setCopiedLink] = useState(false);

  const [reportingTarget, setReportingTarget] = useState<{
    questionId: number;
    number: number;
    part: 1 | 2 | 3;
    content: string;
  } | null>(null);
  const [reportReason, setReportReason] = useState<QuestionReportReason>('DISPLAY_ERROR');
  const [reportDescription, setReportDescription] = useState('');
  const [submittingReport, setSubmittingReport] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportedMap, setReportedMap] = useState<Record<number, QuestionReportReason>>({});
  const [reportToast, setReportToast] = useState<string | null>(null);

  const examRef = useRef(exam);
  const part1Ref = useRef(part1Answers);
  const part2Ref = useRef(part2Answers);
  const part3Ref = useRef(part3Answers);
  const timeElapsedRef = useRef(timeElapsed);
  const autoSubmittedRef = useRef(false);

  examRef.current = exam;
  part1Ref.current = part1Answers;
  part2Ref.current = part2Answers;
  part3Ref.current = part3Answers;
  timeElapsedRef.current = timeElapsed;

  const handleCopyAssignmentLink = async () => {
    if (!lesson) return;
    const shareUrl = buildLessonShareUrl(lesson);
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }
  };

  const openReportModal = (target: {
    questionId: number;
    number: number;
    part: 1 | 2 | 3;
    content: string;
  }) => {
    setReportingTarget(target);
    setReportReason(reportedMap[target.questionId] || 'DISPLAY_ERROR');
    setReportDescription('');
    setReportError(null);
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportingTarget || submittingReport) return;

    try {
      setSubmittingReport(true);
      setReportError(null);
      const token = await getIdToken();
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch('/api/question-reports', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          questionId: reportingTarget.questionId,
          lessonId: lesson?.id ?? null,
          reasonType: reportReason,
          description: reportDescription.trim() || null,
          guestUid: user?.uid || 'guest-student',
          guestEmail: user?.email || 'guest@math12.edu.vn',
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Không thể gửi báo cáo lỗi');
      }

      const reportedNum = reportingTarget.number;
      setReportedMap((prev) => ({
        ...prev,
        [reportingTarget.questionId]: reportReason,
      }));
      setReportingTarget(null);
      setReportDescription('');
      setReportToast(`Đã gửi báo cáo lỗi Câu ${reportedNum} tới Quản trị viên.`);
      window.setTimeout(() => setReportToast(null), 4000);
    } catch (err: any) {
      setReportError(err.message || 'Lỗi khi gửi báo cáo');
    } finally {
      setSubmittingReport(false);
    }
  };

  const fetchExam = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const url = lesson ? `/api/exam/standard-22?lessonId=${lesson.id}` : '/api/exam/standard-22';
      const res = await fetch(url);
      if (!res.ok) throw new Error('Không thể tải đề 22 câu');
      const data: Standard22Exam = await res.json();

      const mathStrings: string[] = [];
      for (const q of [...data.part1, ...data.part2, ...data.part3]) {
        if (q.content) mathStrings.push(q.content);
        if (q.optionA) mathStrings.push(q.optionA);
        if (q.optionB) mathStrings.push(q.optionB);
        if (q.optionC) mathStrings.push(q.optionC);
        if (q.optionD) mathStrings.push(q.optionD);
        if (q.explanation) mathStrings.push(q.explanation);
        if (q.subOptionsJson) {
          try {
            const subs = typeof q.subOptionsJson === 'string' ? JSON.parse(q.subOptionsJson) : q.subOptionsJson;
            if (Array.isArray(subs)) {
              for (const s of subs) {
                if (s?.content) mathStrings.push(String(s.content));
              }
            }
          } catch {
            // ignore parse failure during prewarm
          }
        }
      }
      await prepareExamMath(mathStrings, 'Đang chuẩn bị phông chữ và công thức KaTeX cho đề 22 câu...');

      const durationSec = (data.durationMinutes || (lesson ? 45 : 90)) * 60;
      setSecondsLeft(durationSec);
      setTimeElapsed(0);
      autoSubmittedRef.current = false;
      setExam(data);
    } catch (err: any) {
      setError(err.message || 'Lỗi tải đề thi');
    } finally {
      setLoading(false);
    }
  }, [lesson, prepareExamMath]);

  useEffect(() => {
    fetchExam();
  }, [fetchExam]);

  useEffect(() => {
    if (loading || !isMathReady || result || lockedExam || !exam || isSubmitting) return;
    const timerId = window.setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, [loading, isMathReady, result, lockedExam, exam, isSubmitting]);

  useEffect(() => {
    if (result && !result.disqualified && result.totalScore >= 8) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      });
    }
  }, [result]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectPart1 = (questionId: number, opt: string) => {
    if (result || lockedExam) return;
    setPart1Answers((prev) => ({ ...prev, [questionId]: opt }));
  };

  const handleSelectPart2 = (questionId: number, subLabel: string, val: boolean) => {
    if (result || lockedExam) return;
    setPart2Answers((prev) => ({
      ...prev,
      [questionId]: {
        ...(prev[questionId] || {}),
        [subLabel]: val,
      },
    }));
  };

  const handleInputPart3 = (questionId: number, val: string) => {
    if (result || lockedExam) return;
    setPart3Answers((prev) => ({ ...prev, [questionId]: val }));
  };

  const submitExamWithOptions = useCallback(
    async (disqualifyOpts?: {
      disqualified: boolean;
      exitViolations: number;
      disqualificationReason: string;
    }) => {
      setShowConfirmSubmit(false);
      setShowLeaveConfirm(false);
      setIsSubmitting(true);
      await proctoringExitFullscreenRef.current();

      try {
        const token = await getIdToken();
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const currentExam = examRef.current;
        const questionIds = currentExam
          ? [...currentExam.part1, ...currentExam.part2, ...currentExam.part3].map((q) => q.id)
          : [];

        const res = await fetch('/api/exam/standard-22/submit', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            lessonId: lesson?.id,
            questionIds,
            userAnswers: {
              part1: part1Ref.current,
              part2: part2Ref.current,
              part3: part3Ref.current,
            },
            timeSpentSeconds: timeElapsedRef.current,
            guestUid: user?.uid || 'guest-student',
            guestEmail: user?.email || 'guest@math12.edu.vn',
            ...(disqualifyOpts
              ? {
                  disqualified: disqualifyOpts.disqualified,
                  exitViolations: disqualifyOpts.exitViolations,
                  disqualificationReason: disqualifyOpts.disqualificationReason,
                }
              : {}),
          }),
        });

        if (!res.ok) throw new Error('Nộp bài không thành công');
        const data = await res.json();
        setResult(data);
        setReviewFilter('ALL');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (onSubmitted) onSubmitted();
      } catch (err: any) {
        setError(err.message || 'Lỗi khi gửi bài thi');
      } finally {
        setIsSubmitting(false);
      }
    },
    [getIdToken, lesson?.id, user?.uid, user?.email, onSubmitted]
  );

  const isQuizLoading = loading || !isMathReady;

  useEffect(() => {
    if (
      secondsLeft === 0 &&
      !isQuizLoading &&
      exam &&
      !result &&
      !lockedExam &&
      !isSubmitting &&
      !autoSubmittedRef.current
    ) {
      autoSubmittedRef.current = true;
      submitExamWithOptions();
    }
  }, [secondsLeft, isQuizLoading, exam, result, lockedExam, isSubmitting, submitExamWithOptions]);

  const proctoring = useExamProctoring({
    active: !isQuizLoading && !result && !lockedExam && Boolean(exam) && !isSubmitting,
    maxExits: 2,
    onDisqualified: (exitCount, reason) => {
      setShowConfirmSubmit(false);
      setShowLeaveConfirm(false);
      proctoringExitFullscreenRef.current();
      setLockedExam({
        exitViolations: exitCount,
        reason,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  });

  const proctoringResetRef = useRef(proctoring.resetProctoring);
  const proctoringExitFullscreenRef = useRef(proctoring.exitFullscreenSafely);
  proctoringResetRef.current = proctoring.resetProctoring;
  proctoringExitFullscreenRef.current = proctoring.exitFullscreenSafely;

  const handleSubmit = () => {
    if (lockedExam) return;
    submitExamWithOptions();
  };

  const handleRestart = () => {
    proctoring.resetProctoring();
    autoSubmittedRef.current = false;
    setLockedExam(null);
    setResult(null);
    setPart1Answers({});
    setPart2Answers({});
    setPart3Answers({});
    setTimeElapsed(0);
    setSecondsLeft((exam?.durationMinutes || (lesson ? 45 : 90)) * 60);
    setActivePart(1);
    setCurrentQuestionIndex(0);
    setReviewFilter('ALL');
    setShowConfirmSubmit(false);
    setShowLeaveConfirm(false);
    fetchExam();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isQuestionDone = (part: 1 | 2 | 3, qId: number) => {
    if (part === 1) return Boolean(part1Answers[qId]);
    if (part === 2) return Object.keys(part2Answers[qId] || {}).length === 4;
    return Boolean(part3Answers[qId] && part3Answers[qId].trim());
  };

  const p1Answered = exam ? exam.part1.filter((q) => isQuestionDone(1, q.id)).length : 0;
  const p2Answered = exam ? exam.part2.filter((q) => isQuestionDone(2, q.id)).length : 0;
  const p3Answered = exam ? exam.part3.filter((q) => isQuestionDone(3, q.id)).length : 0;
  const totalAnswered = p1Answered + p2Answered + p3Answered;
  const progressPercent = Math.round((totalAnswered / 22) * 100);

  const currentQuestionsList =
    activePart === 1 ? exam?.part1 || [] : activePart === 2 ? exam?.part2 || [] : exam?.part3 || [];
  const currentQuestion = currentQuestionsList[currentQuestionIndex];

  const globalNumber =
    activePart === 1
      ? currentQuestionIndex + 1
      : activePart === 2
      ? 12 + currentQuestionIndex + 1
      : 16 + currentQuestionIndex + 1;

  const filteredResultDetails =
    result?.details?.filter((item: any) => {
      if (reviewFilter === 'CORRECT') return item.isCorrect;
      if (reviewFilter === 'WRONG') return !item.isCorrect;
      return true;
    }) || [];

  const correctCount = result?.details?.filter((item: any) => item.isCorrect).length || 0;
  const wrongCount = (result?.details?.length || 0) - correctCount;

  return (
    <div className="space-y-5">
      {/* Thông báo gửi báo cáo thành công */}
      {reportToast && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-medium flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{reportToast}</span>
          </div>
          <button
            type="button"
            onClick={() => setReportToast(null)}
            className="text-emerald-700 hover:text-emerald-950 p-1 cursor-pointer"
            aria-label="Đóng thông báo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Modal Báo cáo lỗi câu hỏi */}
      {reportingTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitReport}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Flag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                    Báo cáo lỗi · Câu {reportingTarget.number} (Phần {reportingTarget.part === 1 ? 'I' : reportingTarget.part === 2 ? 'II' : 'III'})
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Thông báo sẽ được gửi trực tiếp tới Quản trị viên để kiểm tra và chỉnh sửa.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReportingTarget(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 max-h-24 overflow-y-auto">
              <MathView content={reportingTarget.content} />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                Loại lỗi bạn gặp phải *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(
                  [
                    { value: 'DISPLAY_ERROR', label: 'Lỗi hiển thị công thức / hình vẽ' },
                    { value: 'WRONG_ANSWER', label: 'Đáp án / lời giải chưa chính xác' },
                    { value: 'TYPO_OR_LATEX', label: 'Sai chính tả / thiếu dữ kiện đề' },
                    { value: 'OTHER', label: 'Lỗi khác' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setReportReason(opt.value)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                      reportReason === opt.value
                        ? 'bg-rose-50 border-rose-500 text-rose-900 ring-2 ring-rose-500/15'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Mô tả chi tiết (không bắt buộc)
              </label>
              <textarea
                rows={3}
                maxLength={1000}
                value={reportDescription}
                onChange={(e) => setReportDescription(e.target.value)}
                placeholder="Ví dụ: Đáp án đúng phải là B, hoặc công thức phân số bị lỗi hiển thị..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-hidden"
              />
            </div>

            {reportError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {reportError}
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setReportingTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={submittingReport}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5" />
                {submittingReport ? 'Đang gửi...' : 'Gửi báo cáo lỗi'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Cảnh báo thoát màn hình lần 1 */}
      {proctoring.warningOpen && !lockedExam && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-amber-300 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Cảnh báo thoát màn hình (Lần {proctoring.exitCount} / {proctoring.maxExits})
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Hệ thống đã ghi nhận lần thoát màn hình <strong>1/2</strong> ({proctoring.lastTriggerLabel || 'rời màn hình'}). Nhắc nhở: nếu thoát thêm <strong>1 lần nữa</strong>, bài thi sẽ bị <strong className="text-rose-700">hủy bài</strong>, hệ thống sẽ tự động khóa và không tính điểm bài thi.
                </p>
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={proctoring.acknowledgeWarning}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Tôi đã hiểu, tiếp tục làm bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Xác nhận thoát bài thi khi bấm nút Quay lại */}
      {showLeaveConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Bạn đang trong thời gian làm bài
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Bạn đã làm <strong>{totalAnswered}/22</strong> câu. Bạn có thể tiếp tục làm bài, nộp bài ngay để chấm điểm, hoặc thoát khỏi bài luyện tập.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowLeaveConfirm(false)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Tiếp tục làm bài
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Nộp bài ngay
              </button>
              <button
                type="button"
                onClick={() => {
                  proctoring.exitFullscreenSafely();
                  proctoring.resetProctoring();
                  onClose();
                }}
                className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Thoát bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Thanh điều hướng quay lại */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (!isQuizLoading && !result && !lockedExam && exam) {
                setShowLeaveConfirm(true);
              } else {
                proctoring.exitFullscreenSafely();
                onClose();
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách bài học
          </button>

          {lesson && (
            <button
              type="button"
              onClick={handleCopyAssignmentLink}
              title={`Sao chép link giao bài (?bai=${lesson.lessonNumber})`}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                copiedLink
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Đã sao chép link giao bài
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4 text-blue-600" />
                  Sao chép link giao bài
                </>
              )}
            </button>
          )}

          {!isQuizLoading && !result && !lockedExam && exam && proctoring.fullscreenSupported && (
            <button
              type="button"
              onClick={proctoring.toggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {proctoring.isFullscreen ? (
                <>
                  <Minimize2 className="w-4 h-4 text-blue-600" />
                  Đang toàn màn hình
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 text-slate-600" />
                  Toàn màn hình
                </>
              )}
            </button>
          )}
        </div>

        {!isQuizLoading && !result && !lockedExam && exam && (
          <div className="flex flex-wrap items-center justify-end gap-2.5 ml-auto">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-mono tabular-nums text-xs sm:text-sm font-semibold shadow-xs ${
                proctoring.exitCount >= 1
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
              title="Lần 1 cảnh báo (1/2); lần 2 hệ thống tự động khóa và không tính điểm bài thi"
            >
              <ShieldAlert className={`w-4 h-4 ${proctoring.exitCount >= 1 ? 'text-amber-600' : 'text-slate-500'}`} />
              <span>Thoát màn hình: {proctoring.exitCount}/2</span>
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Nộp bài ({totalAnswered}/22)
            </button>

            <div
              role="timer"
              aria-live="off"
              aria-label={`Thời gian còn lại ${formatTime(secondsLeft)}`}
              title={`Thời gian làm bài thực tế: ${exam.durationMinutes || (lesson ? 45 : 90)} phút (tự động nộp bài khi hết giờ)`}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-mono tabular-nums text-xs sm:text-sm font-bold shadow-xs transition-colors ${
                secondsLeft <= 60
                  ? 'bg-rose-50 border-rose-400 text-rose-700 ring-2 ring-rose-500/20'
                  : secondsLeft <= 300
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : secondsLeft <= 600
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <Clock
                className={`w-4 h-4 shrink-0 ${
                  secondsLeft <= 60
                    ? 'text-rose-600 animate-pulse'
                    : secondsLeft <= 300
                    ? 'text-rose-600'
                    : 'text-amber-600'
                }`}
              />
              <span className="text-[11px] sm:text-xs font-sans font-semibold opacity-75">Còn lại</span>
              <span className="text-sm sm:text-base tracking-tight">{formatTime(secondsLeft)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Loading State: Layout-preserving 2-column skeleton while API & KaTeX settle */}
      {isQuizLoading && (
        <ExamSkeleton
          title="Đang khởi tạo đề ngẫu nhiên 22 câu chuẩn Bộ GD&ĐT..."
          subtitle="Đang tải phông chữ và định dạng công thức KaTeX để hiển thị ổn định, không xô lệch."
        />
      )}

      {/* Error State */}
      {error && (
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
          <div>
            <p className="font-bold text-sm">Không thể tải đề luyện tập</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Màn hình Khóa bài thi tự động khi thoát lần 2 */}
      {!isQuizLoading && lockedExam && (
        <section className="rounded-2xl bg-white border border-rose-200 shadow-sm overflow-hidden">
          <div className="bg-slate-950 text-white px-6 py-7 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-b border-slate-800">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-400/30 text-rose-400 flex items-center justify-center shrink-0">
                <Lock className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                  Vi phạm thoát màn hình ({lockedExam.exitViolations} / 2 lần)
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Bài thi đã tự động khóa · Không tính điểm
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {lockedExam.reason}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200/80">
                <div className="text-xs font-semibold text-rose-700">Trạng thái bài thi</div>
                <div className="text-base font-bold text-rose-950 mt-1">Đã khóa tự động</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-semibold text-slate-500">Số lần thoát màn hình</div>
                <div className="font-mono text-base font-bold text-slate-900 mt-1">
                  {lockedExam.exitViolations} / 2 lần
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-semibold text-slate-500">Kết quả chấm điểm</div>
                <div className="text-base font-bold text-rose-700 mt-1">Hủy bài · Không tính điểm</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Do bạn đã thoát màn hình làm bài lần thứ 2 sau khi đã nhận cảnh báo lần 1/2, hệ thống tự động khóa đề thi hiện tại, hủy lượt làm bài và không ghi nhận điểm vào lịch sử hay bảng xếp hạng.
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại danh sách bài học
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Màn hình Kết quả */}
      {!isQuizLoading && !lockedExam && result && (
        <div className="space-y-6">
          {result.disqualified && (
            <div className="p-5 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 flex items-start gap-3.5 shadow-xs">
              <ShieldAlert className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-base font-bold text-rose-950">
                  Vi phạm quy chế phòng thi · Tính 0,00 điểm
                </h3>
                <p className="text-xs sm:text-sm text-rose-800 mt-1 leading-relaxed">
                  {result.disqualificationReason ||
                    'Bài kiểm tra bị tính 0,00 điểm do vi phạm thoát màn hình 2 lần sau cảnh báo trong quá trình làm bài.'}
                </p>
              </div>
            </div>
          )}

          <section className="rounded-2xl bg-slate-950 text-white border border-slate-800 shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div
                  className={`w-24 h-24 rounded-2xl border flex flex-col items-center justify-center shrink-0 ${
                    result.disqualified
                      ? 'bg-rose-950/60 border-rose-500/40'
                      : 'bg-white/10 border-white/15'
                  }`}
                >
                  <span
                    className={`font-mono tabular-nums text-3xl font-extrabold ${
                      result.disqualified ? 'text-rose-400' : 'text-white'
                    }`}
                  >
                    {Number(result.totalScore).toFixed(2)}
                  </span>
                  <span className="text-[11px] text-slate-300 font-medium mt-0.5">/ 10.0 điểm</span>
                </div>

                <div className="space-y-1">
                  <div
                    className={`flex items-center gap-2 text-xs sm:text-sm font-semibold ${
                      result.disqualified ? 'text-rose-400' : 'text-amber-300'
                    }`}
                  >
                    <Award className="w-4 h-4" />
                    <span>
                      {result.disqualified
                        ? 'Hủy kết quả (Thoát màn hình 2 lần)'
                        : result.totalScore >= 8
                        ? 'Xuất sắc'
                        : result.totalScore >= 6.5
                        ? 'Khá tốt'
                        : 'Cần ôn luyện thêm'}
                    </span>
                    <span className="text-slate-500">·</span>
                    <span className="font-mono tabular-nums text-slate-300">
                      Thời gian: {formatTime(result.timeSpentSeconds)}
                    </span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {lesson ? `Kết quả: ${lesson.title}` : 'Kết quả Đề thi chuẩn 22 câu'}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-300 tabular-nums">
                    {result.disqualified ? (
                      <>
                        Vi phạm thoát màn hình{' '}
                        <strong className="text-rose-400">{result.exitViolations || 2} / 2 lần</strong> · Lời giải bên dưới chỉ dùng để tham khảo
                      </>
                    ) : (
                      <>Hoàn thành đúng hoàn toàn {correctCount} / 22 câu · Chấm điểm theo quy chế Bộ GD&ĐT</>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Làm đề ngẫu nhiên mới
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold border border-white/15 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Quay lại bài học
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-800 border-t border-slate-800 bg-slate-900/60">
              <div className="px-6 py-4">
                <div className="text-xs text-slate-400">Phần I · Nhiều lựa chọn (12 câu)</div>
                <div className="font-mono tabular-nums text-xl font-bold text-white mt-1">
                  {result.partScores?.part1} / 3.0 đ
                </div>
              </div>
              <div className="px-6 py-4">
                <div className="text-xs text-slate-400">Phần II · Đúng / Sai (4 câu)</div>
                <div className="font-mono tabular-nums text-xl font-bold text-white mt-1">
                  {result.partScores?.part2} / 4.0 đ
                </div>
              </div>
              <div className="px-6 py-4">
                <div className="text-xs text-slate-400">Phần III · Trả lời ngắn (6 câu)</div>
                <div className="font-mono tabular-nums text-xl font-bold text-white mt-1">
                  {result.partScores?.part3} / 3.0 đ
                </div>
              </div>
            </div>

            {result.memberSummary && result.memberSummary.totalAttempts > 0 && (
              <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-300 tabular-nums">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                    <Trophy className="w-4 h-4" />
                    Điểm trung bình tích lũy:
                  </span>
                  <strong className="font-mono text-white text-base">
                    {Number(result.memberSummary.averageScore).toFixed(2)} / 10
                  </strong>
                  <span className="text-slate-500">·</span>
                  <span>
                    Điểm XH:{' '}
                    <strong className="font-mono text-amber-300">
                      {Number(result.memberSummary.rankingScore).toFixed(1)}
                    </strong>
                  </span>
                  <span className="text-slate-500">·</span>
                  <span>Trên {result.memberSummary.totalAttempts} lần thi</span>
                  {result.memberSummary.rank && (
                    <>
                      <span className="text-slate-500">·</span>
                      <span>
                        Hạng <strong className="text-emerald-400">#{result.memberSummary.rank}</strong> / {result.memberSummary.totalRankedMembers}
                      </span>
                    </>
                  )}
                </div>
                {onOpenLeaderboard && (
                  <button
                    type="button"
                    onClick={onOpenLeaderboard}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
                  >
                    Xem bảng xếp hạng →
                  </button>
                )}
              </div>
            )}
          </section>

          {/* Bộ lọc kết quả chi tiết */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Lời giải chi tiết & đối chiếu đáp án
            </h3>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setReviewFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  reviewFilter === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả ({result.details?.length || 22})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('CORRECT')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  reviewFilter === 'CORRECT' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Đúng ({correctCount})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('WRONG')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  reviewFilter === 'WRONG' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Cần xem lại ({wrongCount})
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredResultDetails.map((item: any) => {
              const originalIndex = result.details.findIndex((d: any) => d.questionId === item.questionId);
              const qNum = originalIndex >= 0 ? originalIndex + 1 : 1;
              const isPart1 = item.part === 1;
              const isPart2 = item.part === 2;
              const sourceQuestion = exam
                ? [...exam.part1, ...exam.part2, ...exam.part3].find((q) => q.id === item.questionId)
                : undefined;

              return (
                <article
                  key={item.questionId || qNum}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2 text-xs text-slate-600 tabular-nums">
                      <span className="font-mono font-bold text-slate-900">Câu {qNum}</span>
                      <span aria-hidden="true">·</span>
                      <span>{isPart1 ? 'Phần I' : isPart2 ? 'Phần II' : 'Phần III'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-blue-700">
                        Đạt {item.earnedScore} / {item.maxScore} điểm
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      {item.isCorrect ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Đúng hoàn toàn
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                          <XCircle className="w-4 h-4 text-rose-600" />
                          Chưa chính xác
                        </span>
                      )}

                      {sourceQuestion && (
                        <button
                          type="button"
                          onClick={() =>
                            openReportModal({
                              questionId: sourceQuestion.id,
                              number: qNum,
                              part: (item.part === 2 ? 2 : item.part === 3 ? 3 : 1) as 1 | 2 | 3,
                              content: sourceQuestion.content,
                            })
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                            reportedMap[sourceQuestion.id]
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                              : 'bg-white border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-600 hover:text-rose-700'
                          }`}
                          title="Báo cáo lỗi hiển thị hoặc đáp án sai cho Quản trị viên"
                        >
                          <Flag className="w-3.5 h-3.5" />
                          {reportedMap[sourceQuestion.id] ? 'Đã báo lỗi' : 'Báo cáo lỗi'}
                        </button>
                      )}
                    </div>
                  </div>

                  {sourceQuestion?.content && (
                    <div className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                      <MathView content={sourceQuestion.content} />
                    </div>
                  )}

                  {isPart2 && item.subDetails && (
                    <div className="space-y-2 text-xs sm:text-sm">
                      {item.subDetails.map((sub: any) => (
                        <div
                          key={sub.label}
                          className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                            sub.isMatch
                              ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                              : 'bg-rose-50/70 border-rose-200 text-rose-950'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <span className="font-mono font-bold uppercase w-5 shrink-0">{sub.label})</span>
                            <MathView content={sub.content} />
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0 text-xs font-semibold self-end sm:self-center">
                            <span>
                              Chọn: {sub.selected === true ? 'ĐÚNG' : sub.selected === false ? 'SAI' : 'Chưa chọn'}
                            </span>
                            <span className="text-slate-400">·</span>
                            <span className="text-blue-700">Đáp án: {sub.correct ? 'ĐÚNG' : 'SAI'}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {!isPart2 && (
                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-700">
                      <span>
                        Bạn trả lời:{' '}
                        <strong className="font-mono text-slate-900">{item.selected || 'Chưa làm'}</strong>
                      </span>
                      <span className="text-slate-300">·</span>
                      <span>
                        Đáp án đúng: <strong className="font-mono text-emerald-700">{item.correct}</strong>
                      </span>
                    </div>
                  )}

                  {item.explanation && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700">
                      <p className="font-bold text-slate-900 mb-1.5">Hướng dẫn giải chi tiết</p>
                      <MathView content={item.explanation} />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Giao diện làm bài thi 2 cột trực tiếp trên trang chủ */}
      {!isQuizLoading && !lockedExam && !result && exam && currentQuestion && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Cột chính (Trái): Đề thi & Câu hỏi hiện tại */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            {/* Đầu đề bài thi */}
            <div className="rounded-2xl bg-slate-950 text-white px-6 py-5 border border-slate-800 shadow-sm">
              <p className="text-xs text-slate-300 font-medium">
                Luyện tập theo bài học · Đề ngẫu nhiên 22 câu · Thời gian {exam.durationMinutes || (lesson ? 45 : 90)} phút · Thang điểm 10.0
              </p>
              <h1 className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                {lesson ? lesson.title : exam.title}
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-300 mt-1">
                Lưu ý: Lần thoát màn hình thứ 1 ghi nhận 1/2 và cảnh báo; lần thoát thứ 2 hệ thống tự động khóa và không tính điểm bài thi.
              </p>

              {/* Thanh chuyển 3 phần */}
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setActivePart(1);
                    setCurrentQuestionIndex(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePart === 1
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                  }`}
                >
                  Phần I: 4 lựa chọn ({p1Answered}/12)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActivePart(2);
                    setCurrentQuestionIndex(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePart === 2
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                  }`}
                >
                  Phần II: Đúng / Sai ({p2Answered}/4)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActivePart(3);
                    setCurrentQuestionIndex(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePart === 3
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                  }`}
                >
                  Phần III: Trả lời ngắn ({p3Answered}/6)
                </button>
              </div>
            </div>

            {/* Thẻ câu hỏi hiện tại */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-6 sm:p-8 space-y-6 min-h-[420px]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono tabular-nums text-xs font-bold px-3 py-1 rounded-lg bg-slate-900 text-white">
                      CÂU {globalNumber} / 22
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {activePart === 1
                        ? 'Phần I · 0.25 điểm'
                        : activePart === 2
                        ? 'Phần II · Tối đa 1.0 điểm'
                        : 'Phần III · 0.5 điểm'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-semibold text-blue-700 tabular-nums">
                      Câu {currentQuestionIndex + 1} / {currentQuestionsList.length} trong phần
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        openReportModal({
                          questionId: currentQuestion.id,
                          number: globalNumber,
                          part: activePart,
                          content: currentQuestion.content,
                        })
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        reportedMap[currentQuestion.id]
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-white border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-600 hover:text-rose-700'
                      }`}
                      title="Báo cáo lỗi hiển thị hoặc đáp án sai cho Quản trị viên"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      {reportedMap[currentQuestion.id] ? 'Đã báo lỗi' : 'Báo cáo lỗi'}
                    </button>
                  </div>
                </div>

                {/* Nội dung đề bài + đồ thị */}
                <div className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
                  <MathView content={currentQuestion.content} />
                </div>

                {/* PHẦN I: 4 Phương án A, B, C, D */}
                {activePart === 1 && (
                  <div className="grid grid-cols-1 gap-3 pt-1">
                    {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                      const optKey = `option${opt}` as keyof Question;
                      const optText = String(currentQuestion[optKey] || '');
                      const isSelected = part1Answers[currentQuestion.id] === opt;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectPart1(currentQuestion.id, opt)}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 min-h-[62px] cursor-pointer ${
                            isSelected
                              ? 'bg-blue-50/80 border-blue-600 ring-2 ring-blue-600/15 text-slate-950'
                              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-mono font-bold text-sm transition-colors ${
                              isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {opt}
                          </span>
                          <div className="flex-1 pt-0.5 text-base">
                            <MathView content={optText} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* PHẦN II: 4 Ý Đúng / Sai */}
                {activePart === 2 && (
                  <div className="space-y-3 pt-1">
                    <p className="text-xs text-slate-500 font-medium">
                      Chọn Đúng hoặc Sai cho mỗi ý a), b), c), d):
                    </p>

                    {(() => {
                      let subOptions = [];
                      try {
                        subOptions =
                          typeof currentQuestion.subOptionsJson === 'string'
                            ? JSON.parse(currentQuestion.subOptionsJson)
                            : currentQuestion.subOptionsJson || [];
                      } catch {
                        subOptions = [];
                      }

                      return subOptions.map((sub: any) => {
                        const userChoice = part2Answers[currentQuestion.id]?.[sub.label];

                        return (
                          <div
                            key={sub.label}
                            className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div className="flex items-start gap-3 flex-1">
                              <span className="w-7 h-7 rounded-lg bg-slate-200/80 text-slate-900 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 uppercase">
                                {sub.label}
                              </span>
                              <div className="text-sm sm:text-base text-slate-900 font-medium pt-0.5">
                                <MathView content={sub.content} />
                              </div>
                            </div>

                            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                              <button
                                type="button"
                                onClick={() => handleSelectPart2(currentQuestion.id, sub.label, true)}
                                className={`px-4 py-2 rounded-lg font-semibold text-xs transition-colors border inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                                  userChoice === true
                                    ? 'bg-emerald-600 border-emerald-600 text-white'
                                    : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-200'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" />
                                Đúng
                              </button>

                              <button
                                type="button"
                                onClick={() => handleSelectPart2(currentQuestion.id, sub.label, false)}
                                className={`px-4 py-2 rounded-lg font-semibold text-xs transition-colors border inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                                  userChoice === false
                                    ? 'bg-rose-600 border-rose-600 text-white'
                                    : 'bg-white border-slate-200 text-slate-700 hover:bg-rose-50 hover:border-rose-200'
                                }`}
                              >
                                <X className="w-3.5 h-3.5" />
                                Sai
                              </button>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                )}

                {/* PHẦN III: Trả lời ngắn */}
                {activePart === 3 && (
                  <div className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <label className="block text-xs font-bold text-slate-700">
                      Điền kết quả dạng số (số nguyên, số thập phân hoặc phân số):
                    </label>

                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        type="text"
                        value={part3Answers[currentQuestion.id] || ''}
                        onChange={(e) => handleInputPart3(currentQuestion.id, e.target.value)}
                        placeholder="Ví dụ: 3, 0.5 hoặc -12"
                        className="px-4 py-3 rounded-xl border border-slate-300 bg-white text-lg font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-hidden w-full max-w-xs"
                      />
                      <span className="text-xs text-slate-500">
                        Nhập giá trị số, không ghi thêm đơn vị hoặc chữ cái
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Xác nhận nộp bài nội tuyến */}
              {showConfirmSubmit && (
                <div className="mx-6 mb-5 p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      Xác nhận nộp bài kiểm tra 22 câu
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1 tabular-nums">
                      Bạn đã hoàn thành <strong>{totalAnswered}</strong> / 22 câu hỏi.
                      {totalAnswered < 22 && (
                        <span className="ml-1 text-amber-800 font-medium">
                          (Còn {22 - totalAnswered} câu chưa hoàn thành đủ các ý)
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowConfirmSubmit(false)}
                      className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Làm tiếp
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Đang chấm điểm...
                        </>
                      ) : (
                        'Nộp bài ngay'
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Footer Điều hướng câu hỏi */}
              <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (currentQuestionIndex > 0) {
                      setCurrentQuestionIndex(currentQuestionIndex - 1);
                    } else if (activePart > 1) {
                      const prevPart = (activePart - 1) as 1 | 2;
                      setActivePart(prevPart);
                      const prevLen = prevPart === 1 ? exam.part1.length : exam.part2.length;
                      setCurrentQuestionIndex(prevLen - 1);
                    }
                  }}
                  disabled={activePart === 1 && currentQuestionIndex === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Câu trước
                </button>

                <div className="flex items-center gap-2.5">
                  {activePart === 3 && currentQuestionIndex === exam.part3.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setShowConfirmSubmit(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Nộp bài thi 22 câu
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (currentQuestionIndex < currentQuestionsList.length - 1) {
                          setCurrentQuestionIndex(currentQuestionIndex + 1);
                        } else if (activePart < 3) {
                          setActivePart((activePart + 1) as 2 | 3);
                          setCurrentQuestionIndex(0);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Câu tiếp
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải (Sticky): Bảng điều hướng 22 câu & tiến độ */}
          <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 rounded-2xl bg-white border border-slate-200/80 shadow-xs p-5 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700">Tiến độ làm bài</span>
                <span className="font-mono tabular-nums text-blue-700">{totalAnswered} / 22 câu</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-200 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Danh sách câu theo từng Phần */}
            <div className="space-y-4">
              <div>
                <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center justify-between">
                  <span>Phần I · 4 lựa chọn</span>
                  <span className="font-mono tabular-nums">{p1Answered}/12</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {exam.part1.map((q, idx) => {
                    const isCurrent = activePart === 1 && currentQuestionIndex === idx;
                    const done = isQuestionDone(1, q.id);
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setActivePart(1);
                          setCurrentQuestionIndex(idx);
                        }}
                        className={`h-9 rounded-lg font-mono tabular-nums text-xs font-bold transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-blue-600 text-white ring-2 ring-blue-600/25'
                            : done
                            ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center justify-between">
                  <span>Phần II · Đúng / Sai</span>
                  <span className="font-mono tabular-nums">{p2Answered}/4</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {exam.part2.map((q, idx) => {
                    const isCurrent = activePart === 2 && currentQuestionIndex === idx;
                    const done = isQuestionDone(2, q.id);
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setActivePart(2);
                          setCurrentQuestionIndex(idx);
                        }}
                        className={`h-9 rounded-lg font-mono tabular-nums text-xs font-bold transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-blue-600 text-white ring-2 ring-blue-600/25'
                            : done
                            ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {13 + idx}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center justify-between">
                  <span>Phần III · Trả lời ngắn</span>
                  <span className="font-mono tabular-nums">{p3Answered}/6</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {exam.part3.map((q, idx) => {
                    const isCurrent = activePart === 3 && currentQuestionIndex === idx;
                    const done = isQuestionDone(3, q.id);
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setActivePart(3);
                          setCurrentQuestionIndex(idx);
                        }}
                        className={`h-9 rounded-lg font-mono tabular-nums text-xs font-bold transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-blue-600 text-white ring-2 ring-blue-600/25'
                            : done
                            ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {17 + idx}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Chú thích trạng thái */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-blue-600" />
                Đang xem
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-emerald-100 border border-emerald-400" />
                Đã làm
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-200" />
                Chưa làm
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Nộp bài kiểm tra
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Standard22ExamModal;
