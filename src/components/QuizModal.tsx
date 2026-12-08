import React, { useState, useEffect } from 'react';
import { Lesson, Question, QuizSubmissionResult } from '../types/math.ts';
import { MathView } from './MathView.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useMathRender } from '../context/MathRenderContext.tsx';
import confetti from 'canvas-confetti';
import {
  X,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Send,
  RotateCcw,
  Sparkles,
  Award,
  BookOpen,
  Check,
} from 'lucide-react';

interface QuizModalProps {
  lesson: Lesson;
  onClose: () => void;
  onSubmitted?: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ lesson, onClose, onSubmitted }) => {
  const { user, getIdToken } = useAuth();
  const { isMathReady, prepareExamMath } = useMathRender();
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [partFilter, setPartFilter] = useState<'ALL' | 1 | 2 | 3>('ALL');
  const [quickMode, setQuickMode] = useState<'ALL' | 'RANDOM_20'>('ALL');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<QuizSubmissionResult | null>(null);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [reviewPage, setReviewPage] = useState(1);

  // Tải danh sách câu hỏi của bài học
  useEffect(() => {
    let timerId: any = null;

    async function fetchQuestions() {
      try {
        setLoading(true);
        const res = await fetch(`/api/lessons/${lesson.id}`);
        if (!res.ok) throw new Error('Không thể tải danh sách câu hỏi');
        const data = await res.json();
        const loaded: Question[] = data.questions || [];
        const mathStrings: string[] = [];
        for (const q of loaded) {
          if (q.content) mathStrings.push(q.content);
          if (q.optionA) mathStrings.push(q.optionA);
          if (q.optionB) mathStrings.push(q.optionB);
          if (q.optionC) mathStrings.push(q.optionC);
          if (q.optionD) mathStrings.push(q.optionD);
        }
        await prepareExamMath(mathStrings, 'Đang tải và định dạng công thức KaTeX...');
        setAllQuestions(loaded);
        setQuestions(loaded);
      } catch (err: any) {
        setError(err.message || 'Lỗi kết nối cơ sở dữ liệu');
      } finally {
        setLoading(false);
      }
    }

    fetchQuestions();

    // Đồng hồ bấm giờ
    timerId = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [lesson.id, prepareExamMath]);

  // Cập nhật danh sách câu hỏi hiển thị khi đổi bộ lọc Phần hoặc chế độ 20 câu
  const applyMode = (nextPart: 'ALL' | 1 | 2 | 3, nextQuick: 'ALL' | 'RANDOM_20') => {
    let pool = nextPart === 'ALL' ? allQuestions : allQuestions.filter((q) => q.part === nextPart);
    if (nextQuick === 'RANDOM_20' && pool.length > 20) {
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      pool = shuffled.slice(0, 20);
    }
    setPartFilter(nextPart);
    setQuickMode(nextQuick);
    setQuestions(pool);
    setCurrentIndex(0);
    setAnswers({});
    setResult(null);
    setReviewPage(1);
  };

  // Kích hoạt pháo hoa khi đạt điểm cao
  useEffect(() => {
    if (result && result.scoreOnScale10 >= 8) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [result]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (questionId: number, option: string) => {
    if (result) return; // Đã nộp bài, không cho sửa
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSelectPart2Option = (questionId: number, subLabel: string, val: boolean) => {
    if (result) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...(typeof prev[questionId] === 'object' && prev[questionId] !== null ? prev[questionId] : {}),
        [subLabel]: val,
      },
    }));
  };

  const handleInputShortAnswer = (questionId: number, val: string) => {
    if (result) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: val,
    }));
  };

  const isQuestionAnswered = (q: Question) => {
    const val = answers[q.id];
    if (q.part === 2) {
      return typeof val === 'object' && val !== null && Object.keys(val).length === 4;
    }
    if (q.part === 3) {
      return typeof val === 'string' && val.trim() !== '';
    }
    return typeof val === 'string' && val !== '';
  };

  const handleSubmit = async () => {
    setShowConfirmSubmit(false);
    setIsSubmitting(true);

    try {
      const token = await getIdToken();
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          lessonId: lesson.id,
          questionIds: questions.map((q) => q.id),
          userAnswers: answers,
          timeSpentSeconds: timeElapsed,
          guestUid: user?.uid || 'guest-student',
          guestEmail: user?.email || 'guest@math12.edu.vn',
        }),
      });

      if (!res.ok) throw new Error('Nộp bài không thành công');
      const data: QuizSubmissionResult = await res.json();
      setResult(data);
      setReviewPage(1);
      if (onSubmitted) onSubmitted();
    } catch (err: any) {
      alert(err.message || 'Lỗi khi gửi kết quả làm bài');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRestart = () => {
    setResult(null);
    setAnswers({});
    setTimeElapsed(0);
    setCurrentIndex(0);
    setReviewPage(1);
  };

  const currentQ = questions[currentIndex];
  const answeredCount = questions.filter((q) => isQuestionAnswered(q)).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                  Lớp 12
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {questions.length} câu trắc nghiệm
                </span>
              </div>
              <h2 className="text-base font-bold text-slate-800 line-clamp-1">{lesson.title}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {!result && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200/80 text-amber-700 font-mono text-sm font-semibold">
                <Clock className="w-4 h-4 animate-pulse text-amber-600" />
                <span>{formatTime(timeElapsed)}</span>
              </div>
            )}

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 rounded-xl transition"
              title="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Thanh chọn chế độ luyện tập (Toàn bộ 300 câu / 20 câu / Theo phần) */}
        {!loading && isMathReady && !result && allQuestions.length > 0 && (
          <div className="px-6 py-2.5 bg-slate-100/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => applyMode('ALL', quickMode)}
                className={`px-2.5 py-1 rounded-lg transition ${
                  partFilter === 'ALL' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                Tất cả ({allQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => applyMode(1, quickMode)}
                className={`px-2.5 py-1 rounded-lg transition ${
                  partFilter === 1 ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                Phần I ({allQuestions.filter((q) => q.part === 1).length})
              </button>
              <button
                type="button"
                onClick={() => applyMode(2, quickMode)}
                className={`px-2.5 py-1 rounded-lg transition ${
                  partFilter === 2 ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                Phần II ({allQuestions.filter((q) => q.part === 2).length})
              </button>
              <button
                type="button"
                onClick={() => applyMode(3, quickMode)}
                className={`px-2.5 py-1 rounded-lg transition ${
                  partFilter === 3 ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                Phần III ({allQuestions.filter((q) => q.part === 3).length})
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => applyMode(partFilter, 'ALL')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  quickMode === 'ALL' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                Đầy đủ ({partFilter === 'ALL' ? allQuestions.length : allQuestions.filter((q) => q.part === partFilter).length})
              </button>
              <button
                type="button"
                onClick={() => applyMode(partFilter, 'RANDOM_20')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  quickMode === 'RANDOM_20' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                Luyện nhanh 20 câu
              </button>
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {(loading || !isMathReady) && (
            <div className="space-y-4 py-4 min-h-[340px]" aria-busy="true">
              <div className="h-5 w-32 rounded bg-slate-200 animate-pulse" />
              <div className="h-6 w-11/12 rounded bg-slate-200/80 animate-pulse" />
              <div className="h-6 w-3/4 rounded bg-slate-200/70 animate-pulse" />
              <div className="grid grid-cols-1 gap-3 pt-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-14 rounded-xl bg-slate-100 animate-pulse" />
                ))}
              </div>
              <p className="text-center text-xs text-slate-500 font-medium pt-2">
                Đang tải câu hỏi &amp; chuẩn bị phông chữ công thức KaTeX...
              </p>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Đã xảy ra lỗi</p>
                <p className="text-sm mt-1">{error}</p>
              </div>
            </div>
          )}

          {!loading && isMathReady && !error && questions.length === 0 && (
            <div className="py-16 text-center">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-slate-700">Bài học này chưa có câu hỏi</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                Hãy chuyển sang tab "Kho Ngân Hàng Câu Hỏi" để thêm câu hỏi trắc nghiệm mới vào bài học này.
              </p>
            </div>
          )}

          {/* Màn hình kết quả làm bài sau khi nộp */}
          {!loading && isMathReady && result && (
            <div className="space-y-6">
              {/* Thẻ tổng kết điểm */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 rounded-full bg-white/10 blur-xl pointer-events-none" />
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                  <div className="flex items-center gap-5">
                    <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl font-extrabold border border-white/30 shadow-inner">
                      {result.scoreOnScale10}
                      <span className="text-sm font-normal text-indigo-100 ml-0.5">/10</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-amber-300" />
                        <span className="font-semibold text-indigo-100 text-sm">
                          {result.scoreOnScale10 >= 8
                            ? 'Xuất sắc!'
                            : result.scoreOnScale10 >= 6.5
                            ? 'Khá tốt!'
                            : 'Cần ôn luyện thêm'}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mt-1">Kết quả bài trắc nghiệm</h3>
                      <p className="text-indigo-100 text-sm mt-1">
                        Đúng <span className="font-bold text-white">{result.score}</span> / {result.totalQuestions} câu • Thời gian hoàn thành: {formatTime(result.timeSpentSeconds)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleRestart}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-50 transition shadow-sm text-sm"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Làm lại bài
                    </button>
                    <button
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl bg-white/20 text-white font-semibold hover:bg-white/30 transition border border-white/30 text-sm"
                    >
                      Đóng
                    </button>
                  </div>
                </div>
              </div>

              {/* Chi tiết từng câu hỏi đã giải (Phân trang 10 câu/trang) */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    Xem lại lời giải chi tiết ({questions.length} câu):
                  </h4>

                  {questions.length > 10 && (
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setReviewPage((p) => Math.max(1, p - 1))}
                        disabled={reviewPage <= 1}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40"
                      >
                        Trang trước
                      </button>
                      <span className="text-slate-600">
                        Trang {reviewPage} / {Math.ceil(questions.length / 10)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setReviewPage((p) => Math.min(Math.ceil(questions.length / 10), p + 1))}
                        disabled={reviewPage >= Math.ceil(questions.length / 10)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40"
                      >
                        Trang sau
                      </button>
                    </div>
                  )}
                </div>

                {questions.slice((reviewPage - 1) * 10, reviewPage * 10).map((q, sliceIdx) => {
                  const idx = (reviewPage - 1) * 10 + sliceIdx;
                  const detail = result.details.find((d) => d.questionId === q.id);
                  const isCorrect = detail?.isCorrect ?? false;
                  const selectedOpt = detail?.selected || 'Chưa chọn';

                  return (
                    <div
                      key={q.id}
                      className={`p-5 rounded-2xl border transition ${
                        isCorrect
                          ? 'bg-emerald-50/40 border-emerald-200'
                          : 'bg-rose-50/40 border-rose-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
                            Câu {idx + 1}
                          </span>
                          <span
                            className={`text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 ${
                              isCorrect
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" /> Đúng
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3.5 h-3.5" />{' '}
                                {q.part === 2
                                  ? 'Chưa đúng hết 4 ý'
                                  : `Sai (Bạn ${q.part === 3 ? 'điền' : 'chọn'}: ${selectedOpt})`}
                              </>
                            )}
                          </span>
                        </div>

                        {q.part !== 2 && (
                          <span className="text-xs font-medium text-slate-500">
                            Đáp án chuẩn:{' '}
                            <strong className="text-indigo-600 font-bold">
                              {q.part === 3 ? q.shortAnswer : q.correctAnswer}
                            </strong>
                          </span>
                        )}
                      </div>

                      {/* Đề bài */}
                      <div className="text-slate-800 font-medium mb-4 text-base">
                        <MathView content={q.content} />
                      </div>

                      {/* Kết quả theo từng Phần */}
                      {q.part === 2 && detail?.subDetails ? (
                        <div className="space-y-2 mb-4 text-xs">
                          {detail.subDetails.map((sub) => (
                            <div
                              key={sub.label}
                              className={`p-2.5 rounded-lg border flex items-center justify-between gap-3 ${
                                sub.isMatch
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                                  : 'bg-rose-50 border-rose-200 text-rose-950'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-bold uppercase w-5 text-center">{sub.label})</span>
                                <MathView content={sub.content} />
                              </div>
                              <div className="flex items-center gap-2 shrink-0 font-bold">
                                <span>
                                  Bạn chọn:{' '}
                                  {sub.selected === true ? 'ĐÚNG' : sub.selected === false ? 'SAI' : 'Chưa chọn'}
                                </span>
                                <span className="text-slate-400">|</span>
                                <span className="text-indigo-700">Đáp án: {sub.correct ? 'ĐÚNG' : 'SAI'}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : q.part === 3 ? (
                        <div className="mb-4 p-3 rounded-xl bg-white border border-slate-200 text-xs flex items-center gap-4 text-slate-700">
                          <div>
                            Bạn điền: <strong className="text-slate-900 font-mono">{detail?.selected || 'Chưa điền'}</strong>
                          </div>
                          <div>
                            Đáp án đúng: <strong className="text-indigo-700 font-mono">{q.shortAnswer}</strong>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4 text-sm">
                          {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                            const optKey = `option${opt}` as keyof Question;
                            const optVal = String(q[optKey] || '');
                            const isThisCorrect = q.correctAnswer === opt;
                            const isThisUserSelected = selectedOpt === opt;

                            let bgClass = 'bg-white border-slate-200 text-slate-700';
                            if (isThisCorrect) {
                              bgClass = 'bg-emerald-100/70 border-emerald-400 text-emerald-900 font-semibold';
                            } else if (isThisUserSelected && !isCorrect) {
                              bgClass = 'bg-rose-100 border-rose-300 text-rose-900 font-medium';
                            }

                            return (
                              <div
                                key={opt}
                                className={`p-3 rounded-xl border flex items-start gap-2.5 ${bgClass}`}
                              >
                                <span
                                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-xs font-bold ${
                                    isThisCorrect
                                      ? 'bg-emerald-600 text-white'
                                      : isThisUserSelected
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {opt}
                                </span>
                                <div className="flex-1">
                                  <MathView content={optVal} />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Lời giải chi tiết */}
                      {q.explanation && (
                        <div className="p-3.5 rounded-xl bg-slate-100/90 border border-slate-200/80 text-sm">
                          <p className="font-semibold text-slate-700 mb-1 flex items-center gap-1.5 text-xs uppercase tracking-wide">
                            💡 Lời giải chi tiết:
                          </p>
                          <div className="text-slate-600">
                            <MathView content={q.explanation} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Màn hình làm bài trắc nghiệm (Đang làm) */}
          {!loading && isMathReady && !result && questions.length > 0 && currentQ && (
            <div className="space-y-6">
              {/* Thanh chọn nhanh câu hỏi (tự động xuống dòng gọn cho tối đa 300 câu) */}
              <div className="flex flex-wrap items-center gap-1.5 max-h-28 overflow-y-auto p-1 pb-2 border-b border-slate-100">
                {questions.map((q, idx) => {
                  const isAnswered = isQuestionAnswered(q);
                  const isCurrent = idx === currentIndex;

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-8 h-8 shrink-0 rounded-lg font-bold text-xs transition flex items-center justify-center ${
                        isCurrent
                          ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-300'
                          : isAnswered
                          ? 'bg-indigo-50 border border-indigo-200 text-indigo-700'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Thẻ câu hỏi hiện tại */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-indigo-600 px-3 py-1 bg-indigo-50 rounded-lg">
                      Câu {currentIndex + 1} / {questions.length}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 font-semibold">
                      {currentQ.part === 2
                        ? 'Đúng / Sai'
                        : currentQ.part === 3
                        ? 'Trả lời ngắn'
                        : '4 Lựa chọn'}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-medium">
                      {currentQ.difficulty === 'NHAN_BIET'
                        ? 'Nhận biết'
                        : currentQ.difficulty === 'THONG_HIEU'
                        ? 'Thông hiểu'
                        : currentQ.difficulty === 'VAN_DUNG'
                        ? 'Vận dụng'
                        : 'Vận dụng cao'}
                    </span>
                  </div>

                  <span className="text-xs text-slate-400 font-medium">
                    {isQuestionAnswered(currentQ) ? (
                      <span className="text-emerald-600 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã trả lời
                      </span>
                    ) : (
                      'Chưa trả lời'
                    )}
                  </span>
                </div>

                {/* Nội dung đề bài */}
                <div className="text-lg font-medium text-slate-800 leading-relaxed mb-6">
                  <MathView content={currentQ.content} />
                </div>

                {/* Giao diện trả lời theo Phần I, II hoặc III */}
                {currentQ.part === 2 ? (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500 font-semibold italic">
                      Chọn Đúng hoặc Sai cho mỗi ý a), b), c), d):
                    </p>
                    {(() => {
                      let subOptions: any[] = [];
                      try {
                        subOptions =
                          typeof currentQ.subOptionsJson === 'string'
                            ? JSON.parse(currentQ.subOptionsJson)
                            : currentQ.subOptionsJson || [];
                      } catch {
                        subOptions = [];
                      }
                      const currentSubAns =
                        typeof answers[currentQ.id] === 'object' && answers[currentQ.id] !== null
                          ? answers[currentQ.id]
                          : {};

                      return subOptions.map((sub: any) => {
                        const userChoice = currentSubAns[sub.label];
                        return (
                          <div
                            key={sub.label}
                            className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="flex items-start gap-2.5 flex-1">
                              <span className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 uppercase">
                                {sub.label}
                              </span>
                              <div className="text-sm sm:text-base text-slate-800 font-medium">
                                <MathView content={sub.content} />
                              </div>
                            </div>
                            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                              <button
                                type="button"
                                onClick={() => handleSelectPart2Option(currentQ.id, sub.label, true)}
                                className={`px-3.5 py-2 rounded-lg font-bold text-xs transition border flex items-center gap-1 ${
                                  userChoice === true
                                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                                    : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" /> Đúng
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectPart2Option(currentQ.id, sub.label, false)}
                                className={`px-3.5 py-2 rounded-lg font-bold text-xs transition border flex items-center gap-1 ${
                                  userChoice === false
                                    ? 'bg-rose-600 border-rose-600 text-white shadow-xs'
                                    : 'bg-white border-slate-200 text-slate-700 hover:bg-rose-50'
                                }`}
                              >
                                <X className="w-3.5 h-3.5" /> Sai
                              </button>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                ) : currentQ.part === 3 ? (
                  <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-2.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Nhập đáp án số của bạn:
                    </label>
                    <input
                      type="text"
                      value={typeof answers[currentQ.id] === 'string' ? answers[currentQ.id] : ''}
                      onChange={(e) => handleInputShortAnswer(currentQ.id, e.target.value)}
                      placeholder="Ví dụ: 5 hoặc 0.6 hoặc -2"
                      className="w-full max-w-xs px-4 py-2.5 rounded-xl border border-indigo-300 bg-white text-lg font-mono font-bold text-indigo-900 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                      const optKey = `option${opt}` as keyof Question;
                      const optText = String(currentQ[optKey] || '');
                      const isSelected = answers[currentQ.id] === opt;

                      return (
                        <button
                          key={opt}
                          onClick={() => handleSelectOption(currentQ.id, opt)}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-50 border-indigo-500 ring-2 ring-indigo-200 text-indigo-900 shadow-xs'
                              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 font-bold text-sm transition ${
                              isSelected
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 text-slate-600'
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
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        {!loading && !result && questions.length > 0 && (
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              Câu trước
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                Đã làm <strong className="text-slate-800">{answeredCount}</strong> / {questions.length} câu
              </span>

              {currentIndex < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-sm shadow-xs"
                >
                  Câu tiếp
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setShowConfirmSubmit(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition text-sm shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  Nộp bài chấm điểm
                </button>
              )}
            </div>
          </div>
        )}

        {/* Xác nhận nộp bài Modal */}
        {showConfirmSubmit && (
          <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in duration-150">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200">
              <h3 className="text-lg font-bold text-slate-800">Xác nhận nộp bài trắc nghiệm</h3>
              <p className="text-sm text-slate-600 mt-2">
                Bạn đã trả lời <strong className="text-indigo-600">{answeredCount}</strong> / {questions.length} câu hỏi.
                {answeredCount < questions.length && (
                  <span className="block mt-1 text-amber-600 font-medium">
                    ⚠️ Còn {questions.length - answeredCount} câu chưa chọn đáp án. Bạn có chắc chắn muốn nộp ngay?
                  </span>
                )}
              </p>

              <div className="flex items-center justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowConfirmSubmit(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium text-sm transition"
                >
                  Làm tiếp
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition shadow-sm flex items-center gap-2"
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
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizModal;
