import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  PeriodicExamDetail,
  PeriodicExamQuestion,
  PeriodicExamSlug,
  PeriodicExamSubmitResult,
  PeriodicExamSummary,
} from '../types/math.ts';
import { MathView } from './MathView.tsx';
import { ExamSkeleton } from './ExamSkeleton.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useMathRender } from '../context/MathRenderContext.tsx';
import { buildPeriodicShareUrl, copyTextToClipboard } from '../lib/lessonLink.ts';
import { useExamProctoring } from '../hooks/useExamProctoring.ts';
import {
  ArrowLeft,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ClipboardList,
  Link2,
  Maximize2,
  Minimize2,
  Play,
  Printer,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  X,
  XCircle,
  AlertCircle,
  AlertTriangle,
  Lock,
} from 'lucide-react';

interface PeriodicExamsViewProps {
  initialSlug?: string | null;
  isAdmin?: boolean;
  onSlugChange?: (slug: string | null) => void;
  onSubmitted?: () => void;
  onOpenLeaderboard?: () => void;
}

type ViewStage = 'HUB' | 'SCOPE' | 'EXAM' | 'LOCKED' | 'RESULT';

const DIFFICULTY_LABELS: Record<string, string> = {
  NHAN_BIET: 'Nhận biết',
  THONG_HIEU: 'Thông hiểu',
  VAN_DUNG: 'Vận dụng',
  VAN_DUNG_CAO: 'Vận dụng cao',
};

const PART_NAMES: Record<1 | 2 | 3, string> = {
  1: 'Phần I · Trắc nghiệm nhiều lựa chọn',
  2: 'Phần II · Trắc nghiệm Đúng / Sai',
  3: 'Phần III · Trắc nghiệm trả lời ngắn',
};

export const PeriodicExamsView: React.FC<PeriodicExamsViewProps> = ({
  initialSlug = null,
  isAdmin = false,
  onSlugChange,
  onSubmitted,
  onOpenLeaderboard,
}) => {
  const { user, getIdToken } = useAuth();
  const { isMathReady, prepareExamMath } = useMathRender();

  const [summaries, setSummaries] = useState<PeriodicExamSummary[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [stage, setStage] = useState<ViewStage>('HUB');
  const [selectedSummary, setSelectedSummary] = useState<PeriodicExamSummary | null>(null);
  const [examData, setExamData] = useState<PeriodicExamDetail | null>(null);
  const [loadingExam, setLoadingExam] = useState(false);
  const [examError, setExamError] = useState<string | null>(null);

  // Exam taking state (22 câu · 3 phần chuẩn Bộ GD&ĐT)
  const [examDisplayMode, setExamDisplayMode] = useState<'SINGLE' | 'FULL_PAPER'>('SINGLE');
  const [activePart, setActivePart] = useState<1 | 2 | 3>(1);
  const [currentPartIdx, setCurrentPartIdx] = useState(0);
  const [part1Answers, setPart1Answers] = useState<Record<string, string>>({});
  const [part2Answers, setPart2Answers] = useState<Record<string, Record<string, boolean>>>({});
  const [part3Answers, setPart3Answers] = useState<Record<string, string>>({});

  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Result & lock state
  const [result, setResult] = useState<PeriodicExamSubmitResult | null>(null);
  const [lockedExam, setLockedExam] = useState<{ exitViolations: number; reason: string } | null>(null);
  const [resultPartFilter, setResultPartFilter] = useState<'ALL' | 1 | 2 | 3>('ALL');
  const [isTeacherPreview, setIsTeacherPreview] = useState(false);

  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const examDataRef = useRef(examData);
  const part1Ref = useRef(part1Answers);
  const part2Ref = useRef(part2Answers);
  const part3Ref = useRef(part3Answers);
  const secondsLeftRef = useRef(secondsLeft);

  examDataRef.current = examData;
  part1Ref.current = part1Answers;
  part2Ref.current = part2Answers;
  part3Ref.current = part3Answers;
  secondsLeftRef.current = secondsLeft;

  const loadSummaries = useCallback(async () => {
    try {
      setLoadingList(true);
      setListError(null);
      const res = await fetch('/api/periodic-exams');
      if (!res.ok) throw new Error('Không thể tải danh sách bài kiểm tra định kỳ');
      const data: PeriodicExamSummary[] = await res.json();
      setSummaries(data);
    } catch (err: any) {
      setListError(err.message || 'Lỗi kết nối máy chủ');
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    loadSummaries();
  }, [loadSummaries]);

  const handleCopyShareLink = async (slug: string) => {
    const url = buildPeriodicShareUrl(slug);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedSlug(slug);
      window.setTimeout(() => {
        setCopiedSlug((curr) => (curr === slug ? null : curr));
      }, 2400);
    }
  };

  const resetExamInputs = () => {
    setPart1Answers({});
    setPart2Answers({});
    setPart3Answers({});
    setActivePart(1);
    setCurrentPartIdx(0);
    setExamDisplayMode('SINGLE');
    setShowConfirmSubmit(false);
    setShowLeaveConfirm(false);
    setLockedExam(null);
    setResult(null);
    setResultPartFilter('ALL');
    setIsTeacherPreview(false);
  };

  const collectPeriodicMathStrings = (questions: PeriodicExamQuestion[]): string[] => {
    const out: string[] = [];
    for (const q of questions) {
      if (q.content) out.push(q.content);
      if (q.optionA) out.push(q.optionA);
      if (q.optionB) out.push(q.optionB);
      if (q.optionC) out.push(q.optionC);
      if (q.optionD) out.push(q.optionD);
      if (q.explanation) out.push(q.explanation);
      if (Array.isArray(q.subOptions)) {
        for (const sub of q.subOptions) {
          if (sub?.content) out.push(sub.content);
        }
      }
    }
    return out;
  };

  const startExamBySlug = useCallback(
    async (slug: PeriodicExamSlug, matchedSummary?: PeriodicExamSummary) => {
      try {
        setLoadingExam(true);
        setExamError(null);
        resetExamInputs();
        if (matchedSummary) setSelectedSummary(matchedSummary);

        const res = await fetch(`/api/periodic-exams/${slug}`);
        if (!res.ok) throw new Error('Không thể tải đề kiểm tra');
        const data: PeriodicExamDetail = await res.json();

        await prepareExamMath(
          collectPeriodicMathStrings(data.questions || []),
          'Đang tải phông chữ và định dạng công thức KaTeX cho bài kiểm tra định kỳ...'
        );

        setExamData(data);
        setSelectedSummary(data);
        setSecondsLeft((data.durationMinutes || 90) * 60);
        proctoringResetRef.current();
        setStage('EXAM');
        onSlugChange?.(slug);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err: any) {
        setExamError(err.message || 'Lỗi khi tải đề kiểm tra');
      } finally {
        setLoadingExam(false);
      }
    },
    [onSlugChange, prepareExamMath]
  );

  // Sync deep-link ?kiem-tra=... once summaries load
  useEffect(() => {
    if (!initialSlug || !summaries.length) return;
    const found = summaries.find((s) => s.slug === initialSlug);
    if (found && (!selectedSummary || selectedSummary.slug !== found.slug) && stage === 'HUB') {
      setSelectedSummary(found);
      setStage('SCOPE');
    }
  }, [initialSlug, summaries, selectedSummary, stage]);

  const openScope = (summary: PeriodicExamSummary) => {
    setSelectedSummary(summary);
    setStage('SCOPE');
    onSlugChange?.(summary.slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Admin / Teacher immediate preview of full key & grading guide (22 câu = 10,0đ)
  const openTeacherKeyPreview = async (summary: PeriodicExamSummary) => {
    if (!isAdmin) return;
    try {
      setLoadingExam(true);
      setExamError(null);
      const token = await getIdToken();
      const res = await fetch(`/api/periodic-exams/${summary.slug}/teacher-key`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Không thể tải đáp án giáo viên');
      const fullExam: PeriodicExamDetail = await res.json();
      await prepareExamMath(
        collectPeriodicMathStrings(fullExam.questions || []),
        'Đang chuẩn bị công thức KaTeX cho đáp án giáo viên...'
      );
      setSelectedSummary(fullExam);
      setExamData(fullExam);

      const details = fullExam.questions.map((q) => ({
        questionId: q.id,
        number: q.number,
        part: q.part,
        difficulty: q.difficulty,
        topicRef: q.topicRef,
        content: q.content,
        maxPoints: q.points,
        earnedPoints: q.points,
        isCorrect: true,
        selected:
          q.part === 1
            ? q.correctAnswer
            : q.part === 2
            ? undefined
            : q.shortAnswer,
        correct:
          q.part === 1
            ? q.correctAnswer
            : q.part === 2
            ? (q.subOptions || []).map((s) => `${s.label}) ${s.isCorrect ? 'Đúng' : 'Sai'}`).join(' · ')
            : q.shortAnswer,
        subDetails:
          q.part === 2
            ? (q.subOptions || []).map((s) => ({
                label: s.label,
                content: s.content,
                selected: s.isCorrect,
                correct: s.isCorrect,
                isMatch: true,
              }))
            : undefined,
        explanation: q.explanation || '',
      }));

      setResult({
        slug: fullExam.slug,
        title: fullExam.title,
        timeSpentSeconds: 0,
        part1Score: 3.0,
        part2Score: 4.0,
        part3Score: 3.0,
        totalScore: 10.0,
        correctCount: fullExam.questions.length,
        totalQuestions: fullExam.questions.length,
        details,
        scoringRules: fullExam.scope.scoringRules,
      });
      setIsTeacherPreview(true);
      setResultPartFilter('ALL');
      setStage('RESULT');
      onSlugChange?.(summary.slug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setExamError(err.message || 'Lỗi khi mở đáp án');
    } finally {
      setLoadingExam(false);
    }
  };

  // Countdown timer during EXAM stage (wait until exam & KaTeX fonts are ready)
  useEffect(() => {
    if (stage !== 'EXAM' || !examData || loadingExam || !isMathReady || lockedExam) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage, examData, loadingExam, isMathReady, lockedExam]);

  // Celebratory confetti when student scores >= 8.0
  useEffect(() => {
    if (stage === 'RESULT' && result && !result.disqualified && !isTeacherPreview && result.totalScore >= 8) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      });
    }
  }, [stage, result, isTeacherPreview]);

  const formatCountdown = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const submitExamWithOptions = useCallback(
    async (disqualifyOpts?: {
      disqualified: boolean;
      exitViolations: number;
      disqualificationReason: string;
    }) => {
      const activeExam = examDataRef.current;
      if (!activeExam) return;
      setShowConfirmSubmit(false);
      setShowLeaveConfirm(false);
      setIsSubmitting(true);
      await proctoringExitFullscreenRef.current();
      try {
        const totalDurationSec = (activeExam.durationMinutes || 90) * 60;
        const spent = Math.max(1, totalDurationSec - secondsLeftRef.current);
        const token = user ? await getIdToken() : null;
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const res = await fetch(`/api/periodic-exams/${activeExam.slug}/submit`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            userAnswers: {
              part1: part1Ref.current,
              part2: part2Ref.current,
              part3: part3Ref.current,
            },
            timeSpentSeconds: spent,
            ...(disqualifyOpts
              ? {
                  disqualified: disqualifyOpts.disqualified,
                  exitViolations: disqualifyOpts.exitViolations,
                  disqualificationReason: disqualifyOpts.disqualificationReason,
                }
              : {}),
          }),
        });

        if (!res.ok) throw new Error('Nộp bài kiểm tra thất bại');
        const data: PeriodicExamSubmitResult = await res.json();
        setIsTeacherPreview(false);
        setResult(data);
        setResultPartFilter('ALL');
        setStage('RESULT');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onSubmitted?.();
      } catch (err: any) {
        setExamError(err.message || 'Lỗi khi chấm bài');
      } finally {
        setIsSubmitting(false);
      }
    },
    [user, getIdToken, onSubmitted]
  );

  const proctoring = useExamProctoring({
    active: stage === 'EXAM' && !loadingExam && isMathReady && Boolean(examData) && !isSubmitting && !result && !lockedExam,
    maxExits: 2,
    onDisqualified: (exitCount, reason) => {
      setShowConfirmSubmit(false);
      setShowLeaveConfirm(false);
      proctoringExitFullscreenRef.current();
      setLockedExam({
        exitViolations: exitCount,
        reason,
      });
      setStage('LOCKED');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  });

  const proctoringResetRef = useRef(proctoring.resetProctoring);
  const proctoringExitFullscreenRef = useRef(proctoring.exitFullscreenSafely);
  proctoringResetRef.current = proctoring.resetProctoring;
  proctoringExitFullscreenRef.current = proctoring.exitFullscreenSafely;

  const handleSubmitExam = () => {
    if (lockedExam) return;
    submitExamWithOptions();
  };

  const isQuestionAnswered = (q: PeriodicExamQuestion) => {
    if (q.part === 1) return Boolean(part1Answers[q.id]);
    if (q.part === 2) return Object.keys(part2Answers[q.id] || {}).length === 4;
    return Boolean(part3Answers[q.id] && part3Answers[q.id].trim());
  };

  const questionsByPart = useMemo(() => {
    const qs = examData?.questions || [];
    return {
      1: qs.filter((q) => q.part === 1),
      2: qs.filter((q) => q.part === 2),
      3: qs.filter((q) => q.part === 3),
    };
  }, [examData]);

  const totalQuestions = examData?.questions.length || 22;

  const totalAnswered = useMemo(() => {
    if (!examData) return 0;
    return examData.questions.filter(isQuestionAnswered).length;
  }, [examData, part1Answers, part2Answers, part3Answers]);

  const backToHub = () => {
    proctoring.exitFullscreenSafely();
    proctoring.resetProctoring();
    setStage('HUB');
    setSelectedSummary(null);
    setExamData(null);
    setResult(null);
    setLockedExam(null);
    setShowLeaveConfirm(false);
    setIsTeacherPreview(false);
    onSlugChange?.(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loadingList) {
    return (
      <div className="py-20 text-center rounded-2xl bg-white border border-slate-200/80">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm font-semibold text-slate-700">Đang tải 4 chủ đề kiểm tra định kỳ...</p>
      </div>
    );
  }

  if (listError) {
    return (
      <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
        <div>
          <p className="font-bold text-sm">Không thể tải dữ liệu kiểm tra định kỳ</p>
          <p className="text-sm mt-1">{listError}</p>
        </div>
      </div>
    );
  }

  if (loadingExam || ((stage === 'EXAM' || stage === 'RESULT') && !isMathReady)) {
    return (
      <ExamSkeleton
        title="Đang tải đề kiểm tra định kỳ & chuẩn bị công thức KaTeX..."
        subtitle="Đang đồng bộ phông chữ toán học chuẩn để nội dung đề thi và đáp án hiển thị ổn định, không xô lệch."
      />
    );
  }

  // STAGE 1: HUB (4 CHỦ ĐỀ KIỂM TRA ĐỊNH KỲ CHUẨN 22 CÂU BỘ GD&ĐT)
  if (stage === 'HUB') {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <p className="text-xs sm:text-sm text-amber-300 font-semibold">
                SGK Toán 12 – Kết nối tri thức với cuộc sống · Chuẩn 22 câu Bộ GD&amp;ĐT
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                4 Chủ Đề Kiểm Tra Định Kỳ Toán 12
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Mỗi bài kiểm tra gồm đầy đủ Phạm vi kiến thức &amp; Ma trận nhận thức (30% Nhận biết · 30% Thông hiểu · 30% Vận dụng · 10% Vận dụng cao), Đề kiểm tra 90 phút gồm 22 câu trắc nghiệm chuẩn Bộ GD&amp;ĐT (3 phần · thang điểm 10,0) cùng Đáp án chi tiết và Hướng dẫn chấm tự động ngay sau khi nộp bài.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-300 tabular-nums shrink-0 border-t lg:border-t-0 lg:border-l border-slate-800 pt-4 lg:pt-0 lg:pl-6">
              <div>
                <span className="font-mono font-bold text-white text-base">90</span> phút
              </div>
              <div>
                <span className="font-mono font-bold text-white text-base">22</span> câu · 3 phần
              </div>
              <div>
                <span className="font-mono font-bold text-blue-400 text-base">12 I · 4 II · 6 III</span>
              </div>
              <div>
                <span className="font-mono font-bold text-emerald-400 text-base">10,0</span> điểm tự động
              </div>
            </div>
          </div>
        </section>

        {examError && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{examError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {summaries.map((item) => (
            <article
              key={item.slug}
              className="rounded-2xl bg-white border border-slate-200/80 shadow-xs p-6 flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs text-slate-500 tabular-nums">
                    <span className="font-mono font-bold text-slate-900">
                      Chủ đề {String(item.orderNumber).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.semesterLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.durationMinutes} phút</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyShareLink(item.slug)}
                    title={`Sao chép link bài ${item.title}`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      copiedSlug === item.slug
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                        : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {copiedSlug === item.slug ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Đã chép
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5 text-slate-500" />
                        Lấy link
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="font-semibold text-slate-800">Phạm vi chính:</div>
                  <ul className="space-y-1">
                    {item.scope.topics.map((t, idx) => (
                      <li key={idx} className="truncate">
                        • {t.chapterTitle}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums pt-1">
                  <span>Phần I: {item.partBreakdown.part1Count} câu (3,0đ)</span>
                  <span aria-hidden="true">·</span>
                  <span>Phần II: {item.partBreakdown.part2Count} câu (4,0đ)</span>
                  <span aria-hidden="true">·</span>
                  <span>Phần III: {item.partBreakdown.part3Count} câu (3,0đ)</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => openScope(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ClipboardList className="w-3.5 h-3.5 text-slate-600" />
                  Phạm vi &amp; Ma trận
                </button>

                <button
                  type="button"
                  onClick={() => startExamBySlug(item.slug, item)}
                  disabled={loadingExam}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Làm bài kiểm tra (90p)
                </button>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => openTeacherKeyPreview(item)}
                    disabled={loadingExam}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Đáp án (GV)
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // STAGE 2: SCOPE & MATRIX VIEW
  if (stage === 'SCOPE' && selectedSummary) {
    const { scope } = selectedSummary;
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={backToHub}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại 4 chủ đề kiểm tra
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleCopyShareLink(selectedSummary.slug)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedSlug === selectedSummary.slug ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Đã sao chép link
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4 text-blue-600" />
                  Sao chép link đề thi
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => startExamBySlug(selectedSummary.slug, selectedSummary)}
              disabled={loadingExam}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Bắt đầu làm bài (90 phút)
            </button>
          </div>
        </div>

        <section className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-semibold">
            <span>Chủ đề {String(selectedSummary.orderNumber).padStart(2, '0')}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedSummary.semesterLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedSummary.textbookRef}</span>
            <span aria-hidden="true">·</span>
            <span>22 câu chuẩn Bộ GD&amp;ĐT</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Phạm vi kiến thức: {selectedSummary.title}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">{scope.overview}</p>
          <p className="text-xs text-slate-300 bg-slate-900 border border-slate-800 rounded-xl p-4 leading-relaxed">
            {scope.ppctNote}
          </p>
        </section>

        {/* Tỉ lệ nhận thức 30 - 30 - 30 - 10 */}
        <section className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-5">
            <div className="font-mono tabular-nums text-2xl font-extrabold text-slate-900">
              {scope.cognitiveSummary.nhanBiet.percent}% ({scope.cognitiveSummary.nhanBiet.points.toFixed(1)}đ)
            </div>
            <div className="text-xs font-bold text-emerald-700 mt-0.5">Nhận biết</div>
            <div className="text-xs text-slate-500 mt-1">{scope.cognitiveSummary.nhanBiet.description}</div>
          </div>
          <div className="p-5">
            <div className="font-mono tabular-nums text-2xl font-extrabold text-slate-900">
              {scope.cognitiveSummary.thongHieu.percent}% ({scope.cognitiveSummary.thongHieu.points.toFixed(1)}đ)
            </div>
            <div className="text-xs font-bold text-blue-700 mt-0.5">Thông hiểu</div>
            <div className="text-xs text-slate-500 mt-1">{scope.cognitiveSummary.thongHieu.description}</div>
          </div>
          <div className="p-5">
            <div className="font-mono tabular-nums text-2xl font-extrabold text-slate-900">
              {scope.cognitiveSummary.vanDung.percent}% ({scope.cognitiveSummary.vanDung.points.toFixed(1)}đ)
            </div>
            <div className="text-xs font-bold text-amber-700 mt-0.5">Vận dụng</div>
            <div className="text-xs text-slate-500 mt-1">{scope.cognitiveSummary.vanDung.description}</div>
          </div>
          <div className="p-5">
            <div className="font-mono tabular-nums text-2xl font-extrabold text-slate-900">
              {scope.cognitiveSummary.vanDungCao.percent}% ({scope.cognitiveSummary.vanDungCao.points.toFixed(1)}đ)
            </div>
            <div className="text-xs font-bold text-rose-700 mt-0.5">Vận dụng cao</div>
            <div className="text-xs text-slate-500 mt-1">{scope.cognitiveSummary.vanDungCao.description}</div>
          </div>
        </section>

        {/* Nội dung kiến thức & yêu cầu cần đạt */}
        <section className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70">
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Nội dung kiến thức &amp; Yêu cầu cần đạt (SGK Toán 12 KNTT)
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {scope.topics.map((topic, idx) => (
              <div key={idx} className="p-6 space-y-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">{topic.chapterTitle}</h4>
                  <p className="text-xs text-blue-700 font-medium mt-0.5">
                    {topic.lessons.join(' · ')}
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {topic.keyRequirements.map((req, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2">
                      <span className="text-slate-400 mt-0.5">•</span>
                      <MathView content={req} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Ma trận phân bổ điểm */}
        <section className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70">
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Ma trận đề kiểm tra theo 4 mức độ nhận thức
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="py-3 px-4 font-bold">Chủ đề / Chương</th>
                  <th className="py-3 px-4 font-bold">Nhận biết (30%)</th>
                  <th className="py-3 px-4 font-bold">Thông hiểu (30%)</th>
                  <th className="py-3 px-4 font-bold">Vận dụng (30%)</th>
                  <th className="py-3 px-4 font-bold">Vận dụng cao (10%)</th>
                  <th className="py-3 px-4 font-bold text-right">Tổng điểm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {scope.matrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-4 font-semibold text-slate-900">{row.topic}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.nhanBiet}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.thongHieu}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.vanDung}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.vanDungCao}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-blue-700 text-right">
                      {row.totalPoints.toFixed(2)} đ
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cấu trúc 3 phần chuẩn Bộ GD&ĐT & Thang điểm */}
        <section className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70">
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Cấu trúc đề 22 câu chuẩn Bộ GD&amp;ĐT &amp; Quy định thang điểm (Tổng 10,0 điểm)
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {scope.scoringRules.map((sr, idx) => (
              <div
                key={idx}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-900">
                    {sr.part}{' '}
                    <span className="font-normal text-slate-500">· {sr.count}</span>
                  </div>
                  <p className="text-slate-600">{sr.rule}</p>
                </div>
                <div className="font-mono tabular-nums font-bold text-blue-700 shrink-0">
                  {sr.maxPoints.toFixed(1)} điểm
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // STAGE 3: ACTIVE EXAM MODE (90 PHÚT, 3 PHẦN, 22 CÂU CHUẨN BỘ GD&ĐT)
  if (stage === 'EXAM' && examData) {
    const partList = questionsByPart[activePart] || [];
    const currentQ = partList[currentPartIdx] || examData.questions[0];

    const renderQuestionInteractive = (q: PeriodicExamQuestion, showMetaHeader = true) => (
      <div
        key={q.id}
        className={`bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-5 ${
          examDisplayMode === 'SINGLE' ? 'min-h-[400px]' : ''
        }`}
      >
        {showMetaHeader && (
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
              <span className="font-mono font-bold px-3 py-1 rounded-lg bg-slate-900 text-white">
                CÂU {q.number} / {totalQuestions}
              </span>
              <span>{PART_NAMES[q.part]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-blue-700">
                {q.part === 2 ? `Tối đa ${q.points.toFixed(2)} điểm` : `${q.points.toFixed(2)} điểm`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{DIFFICULTY_LABELS[q.difficulty] || q.difficulty}</span>
            </div>
            <span className="text-xs text-slate-500">{q.topicRef}</span>
          </div>
        )}

        <div className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
          <MathView content={q.content} />
        </div>

        {q.part === 1 && (
          <div className="grid grid-cols-1 gap-3 pt-1">
            {(['A', 'B', 'C', 'D'] as const).map((opt) => {
              const optKey = `option${opt}` as keyof PeriodicExamQuestion;
              const optText = String(q[optKey] || '');
              const isSelected = part1Answers[q.id] === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPart1Answers((prev) => ({ ...prev, [q.id]: opt }))}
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

        {q.part === 2 && (
          <div className="space-y-3 pt-1">
            <p className="text-xs text-slate-500 font-medium">
              Chọn Đúng hoặc Sai cho mỗi ý a), b), c), d):
            </p>
            {(q.subOptions || []).map((sub) => {
              const userChoice = part2Answers[q.id]?.[sub.label];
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
                      onClick={() =>
                        setPart2Answers((prev) => ({
                          ...prev,
                          [q.id]: { ...(prev[q.id] || {}), [sub.label]: true },
                        }))
                      }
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
                      onClick={() =>
                        setPart2Answers((prev) => ({
                          ...prev,
                          [q.id]: { ...(prev[q.id] || {}), [sub.label]: false },
                        }))
                      }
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
            })}
          </div>
        )}

        {q.part === 3 && (
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <label className="block text-xs font-bold text-slate-700">
              Điền kết quả dạng số (số nguyên hoặc thập phân, ví dụ 280 hoặc -2,6):
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={part3Answers[q.id] || ''}
                onChange={(e) => setPart3Answers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                placeholder="Nhập đáp án số..."
                className="px-4 py-3 rounded-xl border border-slate-300 bg-white text-lg font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-hidden w-full max-w-xs"
              />
              <span className="text-xs text-slate-500">
                Chỉ nhập giá trị số, không ghi thêm đơn vị
              </span>
            </div>
          </div>
        )}
      </div>
    );

    return (
      <div className="space-y-5">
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

        {/* Modal Xác nhận thoát bài kiểm tra khi bấm nút Thoát */}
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
                    Bạn đã làm <strong>{totalAnswered}/{totalQuestions}</strong> câu. Hãy chọn tiếp tục làm bài, nộp bài để chấm điểm các câu đã làm, hoặc thoát hẳn khỏi bài kiểm tra.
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
                  onClick={handleSubmitExam}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Nộp bài ngay
                </button>
                <button
                  type="button"
                  onClick={backToHub}
                  className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Thoát bài thi
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowLeaveConfirm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Thoát bài kiểm tra
            </button>

            {proctoring.fullscreenSupported && (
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

          <div className="flex flex-wrap items-center gap-2.5">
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

            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-mono tabular-nums text-xs sm:text-sm font-semibold shadow-xs ${
                secondsLeft <= 300
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <Clock className={`w-4 h-4 ${secondsLeft <= 300 ? 'text-rose-600' : 'text-amber-600'}`} />
              <span>Còn {formatCountdown(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Nộp bài ({totalAnswered}/{totalQuestions})
            </button>
          </div>
        </div>

        {/* Đầu đề & Chuyển chế độ hiển thị */}
        <div className="rounded-2xl bg-slate-950 text-white px-6 py-5 border border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-300 font-medium">
                {examData.semesterLabel} · {totalQuestions} câu chuẩn Bộ GD&amp;ĐT · Thời gian {examData.durationMinutes} phút · Thang điểm 10,0
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                Đề {examData.title.toLowerCase()} môn Toán 12
              </h2>
              <p className="text-[11px] sm:text-xs text-amber-300 mt-1">
                Lưu ý: Lần thoát màn hình thứ 1 ghi nhận 1/2 và cảnh báo; lần thoát thứ 2 hệ thống tự động khóa và không tính điểm bài thi.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setExamDisplayMode('SINGLE')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  examDisplayMode === 'SINGLE' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Làm từng câu
              </button>
              <button
                type="button"
                onClick={() => setExamDisplayMode('FULL_PAPER')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  examDisplayMode === 'FULL_PAPER' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Xem toàn bộ đề (3 phần)
              </button>
            </div>
          </div>

          {examDisplayMode === 'SINGLE' && (
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800">
              {([1, 2, 3] as const).map((p) => {
                const list = questionsByPart[p];
                const done = list.filter(isQuestionAnswered).length;
                const label =
                  p === 1
                    ? `Phần I: 4 lựa chọn (${done}/${list.length})`
                    : p === 2
                    ? `Phần II: Đúng / Sai (${done}/${list.length})`
                    : `Phần III: Trả lời ngắn (${done}/${list.length})`;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setActivePart(p);
                      setCurrentPartIdx(0);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePart === p
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Confirm submit */}
        {showConfirmSubmit && (
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Xác nhận nộp bài kiểm tra {totalQuestions} câu để chấm điểm &amp; xem đáp án
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 tabular-nums">
                Bạn đã hoàn thành <strong>{totalAnswered}</strong> / {totalQuestions} câu. Hệ thống sẽ chấm tự động cả 3 phần trên thang 10,0 điểm theo quy chế Bộ GD&amp;ĐT và mở đáp án chi tiết từng câu.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                Làm tiếp
              </button>
              <button
                type="button"
                onClick={handleSubmitExam}
                disabled={isSubmitting}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSubmitting ? 'Đang chấm...' : 'Nộp bài ngay'}
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Cột chính */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-5">
            {examDisplayMode === 'SINGLE' && currentQ ? (
              <>
                {renderQuestionInteractive(currentQ, true)}

                <div className="px-6 py-4 rounded-2xl border border-slate-200/80 bg-white flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (currentPartIdx > 0) {
                        setCurrentPartIdx(currentPartIdx - 1);
                      } else if (activePart > 1) {
                        const prev = (activePart - 1) as 1 | 2;
                        setActivePart(prev);
                        setCurrentPartIdx(questionsByPart[prev].length - 1);
                      }
                    }}
                    disabled={activePart === 1 && currentPartIdx === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Câu trước
                  </button>

                  {activePart === 3 && currentPartIdx === partList.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setShowConfirmSubmit(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Nộp bài kiểm tra ({totalQuestions} câu)
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (currentPartIdx < partList.length - 1) {
                          setCurrentPartIdx(currentPartIdx + 1);
                        } else if (activePart < 3) {
                          setActivePart((activePart + 1) as 2 | 3);
                          setCurrentPartIdx(0);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Câu tiếp
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-8">
                {([1, 2, 3] as const).map((p) => (
                  <section key={p} className="space-y-4">
                    <div className="px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-between">
                      <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                        {PART_NAMES[p]}
                      </h3>
                      <span className="text-xs font-mono font-bold text-blue-700">
                        {p === 1 ? '3,0 điểm' : p === 2 ? '4,0 điểm' : '3,0 điểm'}
                      </span>
                    </div>
                    <div className="space-y-4">
                      {questionsByPart[p].map((q) => renderQuestionInteractive(q, true))}
                    </div>
                  </section>
                ))}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowConfirmSubmit(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-xs cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Nộp bài kiểm tra &amp; Xem đáp án
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Cột phải: Bảng điều hướng 22 câu */}
          <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 rounded-2xl bg-white border border-slate-200/80 shadow-xs p-5 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700">Tiến độ hoàn thành</span>
                <span className="font-mono tabular-nums text-blue-700">
                  {totalAnswered} / {totalQuestions} câu
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-200 rounded-full"
                  style={{ width: `${Math.round((totalAnswered / totalQuestions) * 100)}%` }}
                />
              </div>
            </div>

            <div className="space-y-4">
              {([1, 2, 3] as const).map((p) => {
                const list = questionsByPart[p];
                return (
                  <div key={p}>
                    <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center justify-between">
                      <span>
                        {p === 1
                          ? 'Phần I · 4 lựa chọn'
                          : p === 2
                          ? 'Phần II · Đúng / Sai'
                          : 'Phần III · Trả lời ngắn'}
                      </span>
                      <span className="font-mono tabular-nums">
                        {list.filter(isQuestionAnswered).length}/{list.length}
                      </span>
                    </div>
                    <div className={`grid gap-1.5 ${p === 2 ? 'grid-cols-4' : 'grid-cols-6'}`}>
                      {list.map((q, idx) => {
                        const isCurr =
                          examDisplayMode === 'SINGLE' && activePart === p && currentPartIdx === idx;
                        const done = isQuestionAnswered(q);
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => {
                              setExamDisplayMode('SINGLE');
                              setActivePart(p);
                              setCurrentPartIdx(idx);
                            }}
                            className={`h-9 rounded-lg font-mono tabular-nums text-xs font-bold transition-colors cursor-pointer ${
                              isCurr
                                ? 'bg-blue-600 text-white ring-2 ring-blue-600/25'
                                : done
                                ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            }`}
                          >
                            {q.number}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Nộp bài kiểm tra
            </button>
          </aside>
        </div>
      </div>
    );
  }

  // STAGE 3.5: LOCKED EXAM (2nd exit -> automatically locked, no score)
  if (stage === 'LOCKED' && lockedExam) {
    return (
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
              <div className="text-xs font-semibold text-rose-700">Trạng thái bài kiểm tra</div>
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
            Do bạn đã thoát màn hình làm bài lần thứ 2 sau khi đã nhận cảnh báo lần 1/2, hệ thống tự động khóa đề kiểm tra {examData?.title ? examData.title.toLowerCase() : 'định kỳ'}, hủy lượt làm bài và không tính điểm vào kết quả hay bảng xếp hạng.
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={backToHub}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại 4 chủ đề kiểm tra
            </button>
          </div>
        </div>
      </section>
    );
  }

  // STAGE 4: RESULT + ĐÁP ÁN CHI TIẾT + HƯỚNG DẪN CHẤM & THANG ĐIỂM 22 CÂU
  if (stage === 'RESULT' && result) {
    const filteredDetails =
      resultPartFilter === 'ALL'
        ? result.details
        : result.details.filter((d) => d.part === resultPartFilter);

    const part1Count = result.details.filter((d) => d.part === 1).length;
    const part2Count = result.details.filter((d) => d.part === 2).length;
    const part3Count = result.details.filter((d) => d.part === 3).length;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={backToHub}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại 4 chủ đề kiểm tra
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {selectedSummary && (
              <button
                type="button"
                onClick={() => setStage('SCOPE')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                Phạm vi &amp; Ma trận
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              In đáp án &amp; hướng dẫn chấm
            </button>
            <button
              type="button"
              onClick={() => startExamBySlug(result.slug, selectedSummary || undefined)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại đề này
            </button>
          </div>
        </div>

        {/* Disqualification Alert Banner when penalized 0 points */}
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

        {/* Summary Score Hero */}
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
                  {result.totalScore.toFixed(2)}
                </span>
                <span className="text-[11px] text-slate-300 font-medium mt-0.5">/ 10.0 điểm</span>
              </div>

              <div className="space-y-1">
                <div
                  className={`flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold ${
                    result.disqualified ? 'text-rose-400' : 'text-amber-300'
                  }`}
                >
                  <BookOpenCheck className="w-4 h-4" />
                  <span>
                    {result.disqualified
                      ? 'Đã hủy kết quả (0 điểm do thoát màn hình 2 lần)'
                      : isTeacherPreview
                      ? 'Bản xem trước đáp án & hướng dẫn chấm (Giáo viên)'
                      : 'Đáp án chi tiết · Hướng dẫn chấm & Thang điểm Bộ GD&ĐT'}
                  </span>
                  {result.timeSpentSeconds > 0 && (
                    <>
                      <span className="text-slate-500">·</span>
                      <span className="font-mono tabular-nums text-slate-300">
                        Thời gian làm: {formatCountdown(result.timeSpentSeconds)}
                      </span>
                    </>
                  )}
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {result.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 tabular-nums">
                  {result.disqualified ? (
                    <>Số lần thoát màn hình: <strong className="text-rose-400">{result.exitViolations || 2} / 2</strong> · Đáp án chi tiết bên dưới chỉ dùng để tham khảo</>
                  ) : (
                    <>Đúng hoàn toàn <strong className="text-white">{result.correctCount} / {result.totalQuestions}</strong> câu · Chấm tự động theo quy chế 22 câu Bộ GD&amp;ĐT</>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-800 border-t border-slate-800 bg-slate-900/60">
            <div className="px-6 py-4">
              <div className="text-xs text-slate-400">Phần I · 4 lựa chọn ({part1Count} câu)</div>
              <div className="font-mono tabular-nums text-xl font-bold text-white mt-1">
                {result.part1Score.toFixed(2)} / 3,00 đ
              </div>
            </div>
            <div className="px-6 py-4">
              <div className="text-xs text-slate-400">Phần II · Đúng / Sai ({part2Count} câu)</div>
              <div className="font-mono tabular-nums text-xl font-bold text-white mt-1">
                {result.part2Score.toFixed(2)} / 4,00 đ
              </div>
            </div>
            <div className="px-6 py-4">
              <div className="text-xs text-slate-400">Phần III · Trả lời ngắn ({part3Count} câu)</div>
              <div className="font-mono tabular-nums text-xl font-bold text-white mt-1">
                {result.part3Score.toFixed(2)} / 3,00 đ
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

        {/* Bảng đáp án tổng hợp & Hướng dẫn chấm chuẩn Bộ GD&ĐT (Phần I – III) */}
        <section className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70">
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Bảng đáp án tổng hợp &amp; Hướng dẫn chấm chuẩn Bộ GD&amp;ĐT (Phần I – III)
            </h3>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <div className="text-xs font-bold text-slate-600 mb-2">
                Phần I · Trắc nghiệm nhiều lựa chọn (12 câu × 0,25đ = 3,00đ)
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-12 gap-2 tabular-nums">
                {result.details
                  .filter((d) => d.part === 1)
                  .map((d) => (
                    <div
                      key={d.questionId}
                      className={`p-2 rounded-lg border text-center text-xs ${
                        d.isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="text-[11px] text-slate-500 font-mono">C{d.number}</div>
                      <div className="font-mono font-bold text-sm">{d.correct}</div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-600">
                  Phần II · Trắc nghiệm Đúng / Sai (4 câu × 1,00đ = 4,00đ)
                </div>
                <div className="space-y-2 text-xs sm:text-sm">
                  {result.details
                    .filter((d) => d.part === 2)
                    .map((d) => (
                      <div
                        key={d.questionId}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <span className="font-mono font-bold text-slate-900 mr-2">Câu {d.number}:</span>
                          <span className="font-semibold text-blue-700">{d.correct}</span>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-bold text-slate-700 shrink-0">
                          {d.earnedPoints.toFixed(2)} / {d.maxPoints.toFixed(2)} đ
                        </span>
                      </div>
                    ))}
                </div>
                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-[11px] sm:text-xs text-slate-700 tabular-nums">
                  <strong className="text-blue-900">Quy ước điểm Phần II:</strong> Đúng 1 ý = 0,25đ · Đúng 2 ý = 0,50đ · Đúng 3 ý = 0,75đ · Đúng 4 ý = 1,00đ.
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-600">
                  Phần III · Trắc nghiệm trả lời ngắn (6 câu × 0,50đ = 3,00đ)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs sm:text-sm tabular-nums">
                  {result.details
                    .filter((d) => d.part === 3)
                    .map((d) => (
                      <div
                        key={d.questionId}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                          d.isCorrect
                            ? 'bg-emerald-50/70 border-emerald-200'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <span className="font-mono font-bold text-slate-900">Câu {d.number}:</span>
                        <span className="font-mono font-bold text-emerald-700">{d.correct}</span>
                      </div>
                    ))}
                </div>

                {result.scoringRules && result.scoringRules.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-[11px] sm:text-xs text-slate-600">
                    <div className="font-bold text-slate-800">Hướng dẫn phân bổ thang điểm:</div>
                    {result.scoringRules.map((sr, idx) => (
                      <div key={idx} className="tabular-nums">
                        • <strong>{sr.part}</strong> ({sr.count}): {sr.maxPoints.toFixed(1)}đ
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Đáp án chi tiết từng câu */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Đáp án &amp; Lời giải chi tiết {result.totalQuestions} câu
            </h3>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl self-start sm:self-auto print:hidden">
              {(['ALL', 1, 2, 3] as const).map((tab) => (
                <button
                  key={String(tab)}
                  type="button"
                  onClick={() => setResultPartFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    resultPartFilter === tab
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'ALL'
                    ? `Tất cả (${result.totalQuestions})`
                    : tab === 1
                    ? `Phần I (${part1Count})`
                    : tab === 2
                    ? `Phần II (${part2Count})`
                    : `Phần III (${part3Count})`}
                </button>
              ))}
            </div>
          </div>

          {filteredDetails.map((item) => (
            <article
              key={item.questionId}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
                  <span className="font-mono font-bold text-slate-900">Câu {item.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PART_NAMES[item.part]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{DIFFICULTY_LABELS[item.difficulty] || item.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-blue-700">
                    Đạt {item.earnedPoints.toFixed(2)} / {item.maxPoints.toFixed(2)} đ
                  </span>
                </div>

                {item.isCorrect ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Chính xác
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    Chưa đúng hoàn toàn
                  </span>
                )}
              </div>

              <div className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                <MathView content={item.content} />
              </div>

              {item.part === 2 && item.subDetails && (
                <div className="space-y-2 text-xs sm:text-sm">
                  {item.subDetails.map((sub) => (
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
                          Bạn chọn: {sub.selected === true ? 'ĐÚNG' : sub.selected === false ? 'SAI' : 'Chưa chọn'}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-blue-700">Đáp án: {sub.correct ? 'ĐÚNG' : 'SAI'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {(item.part === 1 || item.part === 3) && (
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
                  <p className="font-bold text-slate-900 mb-1.5">Đáp án &amp; Lời giải chi tiết</p>
                  <MathView content={item.explanation} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default PeriodicExamsView;
