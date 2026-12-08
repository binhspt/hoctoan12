import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import { MathRenderProvider, GlobalMathLoadingBar } from './context/MathRenderContext.tsx';
import { Chapter, Lesson, Question, UserAttemptSummary } from './types/math.ts';
import { CurriculumView } from './components/CurriculumView.tsx';
import { QuestionBankView } from './components/QuestionBankView.tsx';
import { HistoryView } from './components/HistoryView.tsx';
import { LeaderboardView } from './components/LeaderboardView.tsx';
import { PeriodicExamsView } from './components/PeriodicExamsView.tsx';
import { Standard22ExamModal } from './components/Standard22ExamModal.tsx';
import { QuestionEditorModal } from './components/QuestionEditorModal.tsx';
import { findLessonFromCurrentUrl, findPeriodicSlugFromCurrentUrl } from './lib/lessonLink.ts';
import heroMathImg from './assets/images/hero_math_geometry_1794584352644.jpg';
import {
  BookOpen,
  ClipboardCheck,
  FileQuestion,
  History,
  PlusCircle,
  LogIn,
  LogOut,
  ShieldCheck,
  ArrowDown,
  Trophy,
} from 'lucide-react';

function MainApp() {
  const { user, isAdmin, getIdToken, signInWithGoogle, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'curriculum' | 'periodic' | 'leaderboard' | 'bank' | 'history'>('curriculum');
  const [periodicSlug, setPeriodicSlug] = useState<string | null>(() => findPeriodicSlugFromCurrentUrl());

  const currentRole: 'admin' | 'student' = isAdmin ? 'admin' : 'student';

  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loadingCurriculum, setLoadingCurriculum] = useState(true);
  const [heroImgError, setHeroImgError] = useState(false);
  const [stats, setStats] = useState<{
    chaptersCount: number;
    lessonsCount: number;
    questionsCount: number;
    attemptsCount: number;
    openReportsCount?: number;
  }>({
    chaptersCount: 6,
    lessonsCount: 19,
    questionsCount: 5700,
    attemptsCount: 0,
    openReportsCount: 0,
  });

  const [activeQuizLesson, setActiveQuizLesson] = useState<Lesson | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [editorDefaultLessonId, setEditorDefaultLessonId] = useState<number | undefined>(undefined);
  const [bankInitialLessonId, setBankInitialLessonId] = useState<number | null>(null);

  const loadCurriculum = async () => {
    try {
      setLoadingCurriculum(true);
      const res = await fetch('/api/curriculum');
      if (res.ok) {
        const data = await res.json();
        setChapters(data);

        let totalQ = 0;
        let totalL = 0;
        data.forEach((c: Chapter) => {
          totalL += c.lessons.length;
          totalQ += c.totalQuestions;
        });

        setStats((prev) => ({
          ...prev,
          chaptersCount: data.length,
          lessonsCount: totalL,
          questionsCount: totalQ,
        }));

        const matchedLesson = findLessonFromCurrentUrl(data);
        if (matchedLesson) {
          setActiveTab('curriculum');
          setActiveQuizLesson(matchedLesson);
        }
      }
    } catch (err) {
      console.error('Failed to load curriculum:', err);
    } finally {
      setLoadingCurriculum(false);
    }
  };

  const loadStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const [memberSummary, setMemberSummary] = useState<UserAttemptSummary | null>(null);

  const loadMemberSummary = async () => {
    if (!user) {
      setMemberSummary(null);
      return;
    }
    try {
      const token = await getIdToken();
      if (!token) return;
      const res = await fetch('/api/quiz/summary', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data: UserAttemptSummary = await res.json();
        setMemberSummary(data);
      }
    } catch (err) {
      console.error('Failed to load member summary:', err);
    }
  };

  useEffect(() => {
    const initialPeriodic = findPeriodicSlugFromCurrentUrl();
    if (initialPeriodic) {
      setPeriodicSlug(initialPeriodic);
      setActiveTab('periodic');
    }
    loadCurriculum();
    loadStats();
  }, []);

  useEffect(() => {
    loadMemberSummary();
  }, [user]);

  useEffect(() => {
    if (!isAdmin && activeTab === 'bank') {
      setActiveTab('curriculum');
      setBankInitialLessonId(null);
    }
  }, [isAdmin, activeTab]);

  useEffect(() => {
    const handlePopState = () => {
      const pSlug = findPeriodicSlugFromCurrentUrl();
      if (pSlug) {
        setActiveQuizLesson(null);
        setPeriodicSlug(pSlug);
        setActiveTab('periodic');
        return;
      }
      if (!chapters.length) return;
      const matched = findLessonFromCurrentUrl(chapters);
      if (matched) {
        setActiveTab('curriculum');
        setActiveQuizLesson(matched);
      } else {
        setActiveQuizLesson(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [chapters]);

  const clearLessonQueryParam = () => {
    const url = new URL(window.location.href);
    if (
      url.searchParams.has('bai') ||
      url.searchParams.has('lesson') ||
      url.searchParams.has('lessonNumber') ||
      url.searchParams.has('lessonId') ||
      url.searchParams.has('kiem-tra') ||
      url.searchParams.has('exam')
    ) {
      url.searchParams.delete('bai');
      url.searchParams.delete('lesson');
      url.searchParams.delete('lessonNumber');
      url.searchParams.delete('lessonId');
      url.searchParams.delete('kiem-tra');
      url.searchParams.delete('exam');
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
    }
  };

  const handlePeriodicSlugChange = (slug: string | null) => {
    setPeriodicSlug(slug);
    const url = new URL(window.location.href);
    url.search = '';
    if (slug) {
      url.searchParams.set('kiem-tra', slug);
      window.history.pushState({ kiemTra: slug }, '', `${url.pathname}${url.search}`);
    } else {
      window.history.pushState({}, '', `${url.pathname}`);
    }
  };

  const handleStartQuiz = (lesson: Lesson) => {
    setActiveTab('curriculum');
    setActiveQuizLesson(lesson);
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('bai', String(lesson.lessonNumber));
    window.history.pushState({ bai: lesson.lessonNumber }, '', `${url.pathname}${url.search}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseQuiz = () => {
    setActiveQuizLesson(null);
    clearLessonQueryParam();
  };

  const handleViewLessonQuestions = (lesson: Lesson) => {
    if (!isAdmin) return;
    setBankInitialLessonId(lesson.id);
    setActiveQuizLesson(null);
    clearLessonQueryParam();
    setActiveTab('bank');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddQuestion = (lesson?: Lesson) => {
    if (!isAdmin) {
      alert('Chức năng thêm câu hỏi chỉ dành cho Quản trị viên. Vui lòng đăng nhập bằng tài khoản Quản trị viên.');
      return;
    }
    setEditingQuestion(null);
    setEditorDefaultLessonId(lesson?.id);
    setIsEditorOpen(true);
  };

  const handleEditQuestion = (q: Question) => {
    if (!isAdmin) {
      alert('Chức năng sửa câu hỏi chỉ dành cho Quản trị viên.');
      return;
    }
    setEditingQuestion(q);
    setEditorDefaultLessonId(q.lessonId);
    setIsEditorOpen(true);
  };

  const scrollToCurriculum = () => {
    const el = document.getElementById('curriculum-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isInExamMode = activeTab === 'curriculum' && activeQuizLesson !== null;

  return (
    <div className="min-h-screen flex flex-col text-slate-900">
      <GlobalMathLoadingBar />
      {/* Header 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('curriculum');
              setActiveQuizLesson(null);
              clearLessonQueryParam();
              setBankInitialLessonId(null);
            }}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded-lg"
          >
            <span className="w-8 h-8 rounded-lg bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center tracking-tight">
              ∑12
            </span>
            <span className="font-display font-extrabold text-slate-900 tracking-tight text-base whitespace-nowrap">
              TOÁN 12 · THẦY BÌNH
            </span>
          </button>

          {/* Zone 2: Clean Text Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 h-full">
            <button
              type="button"
              onClick={() => {
                setActiveTab('curriculum');
                setActiveQuizLesson(null);
                clearLessonQueryParam();
                setBankInitialLessonId(null);
              }}
              className={`h-full flex items-center gap-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'curriculum'
                  ? 'border-blue-600 text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Bài học
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('periodic');
                setActiveQuizLesson(null);
                setPeriodicSlug(null);
                clearLessonQueryParam();
              }}
              className={`h-full flex items-center gap-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'periodic'
                  ? 'border-blue-600 text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" />
              Kiểm tra định kỳ
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('bank');
                  setActiveQuizLesson(null);
                  clearLessonQueryParam();
                }}
                className={`h-full flex items-center gap-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'bank'
                    ? 'border-blue-600 text-slate-950'
                    : 'border-transparent text-slate-600 hover:text-slate-950'
                }`}
              >
                <FileQuestion className="w-4 h-4" />
                Ngân hàng câu hỏi ({stats.questionsCount.toLocaleString('vi-VN')})
                {(stats.openReportsCount ?? 0) > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-rose-600 text-white font-mono text-[10px] font-bold leading-none">
                    {stats.openReportsCount} lỗi
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setActiveTab('leaderboard');
                setActiveQuizLesson(null);
                clearLessonQueryParam();
              }}
              className={`h-full flex items-center gap-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'leaderboard'
                  ? 'border-blue-600 text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Bảng xếp hạng
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('history');
                setActiveQuizLesson(null);
                clearLessonQueryParam();
              }}
              className={`h-full flex items-center gap-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'history'
                  ? 'border-blue-600 text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              <History className="w-4 h-4" />
              Lịch sử làm bài
            </button>
          </nav>

          {/* Zone 3: Primary Auth / Account Action */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 text-right">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Người dùng'}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full border border-slate-200 object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                      {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="text-xs leading-tight max-w-[140px] truncate">
                    <div className="font-semibold text-slate-900 truncate">
                      {user.displayName || user.email}
                    </div>
                    {isAdmin && (
                      <div className="text-[11px] text-blue-700 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        Quản trị viên
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  title="Đăng xuất"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Đăng xuất</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                Đăng nhập
              </button>
            )}
          </div>
        </div>

        {/* Mobile Compact Nav Row */}
        <div className="md:hidden flex items-center justify-around border-t border-slate-100 bg-white px-2 h-11 text-xs font-semibold overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              setActiveTab('curriculum');
              setActiveQuizLesson(null);
              clearLessonQueryParam();
              setBankInitialLessonId(null);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'curriculum' ? 'text-blue-700 font-bold' : 'text-slate-600'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Bài học
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('periodic');
              setActiveQuizLesson(null);
              setPeriodicSlug(null);
              clearLessonQueryParam();
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'periodic' ? 'text-blue-700 font-bold' : 'text-slate-600'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            Kiểm tra
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setActiveTab('bank');
                setActiveQuizLesson(null);
                clearLessonQueryParam();
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 ${
                activeTab === 'bank' ? 'text-blue-700 font-bold' : 'text-slate-600'
              }`}
            >
              <FileQuestion className="w-3.5 h-3.5" />
              Ngân hàng
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setActiveTab('leaderboard');
              setActiveQuizLesson(null);
              clearLessonQueryParam();
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'leaderboard' ? 'text-blue-700 font-bold' : 'text-slate-600'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            Xếp hạng
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('history');
              setActiveQuizLesson(null);
              clearLessonQueryParam();
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'history' ? 'text-blue-700 font-bold' : 'text-slate-600'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            Lịch sử
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Hero Split + KPI Strip (chỉ hiển thị ngoài chế độ đang làm bài thi) */}
        {!isInExamMode && activeTab === 'curriculum' && (
          <section className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-2xl overflow-hidden bg-slate-950 text-white border border-slate-800 shadow-lg">
              {/* Left Editorial Content */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3.5">
                  <p className="text-xs sm:text-sm text-slate-300 font-medium tracking-wide">
                    Kết nối tri thức với cuộc sống · Chuẩn cấu trúc đề thi trắc nghiệm mới nhất
                  </p>

                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15] [text-wrap:balance]">
                    Đề Thi Trắc Nghiệm Toán 12
                  </h1>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                    Luyện tập trực tiếp theo từng bài học trong chương trình SGK Toán 12 (GDPT 2018).
                    Mỗi lượt làm bài trích xuất ngẫu nhiên 22 câu hỏi chuẩn 3 định dạng Bộ GD&ĐT.
                  </p>

                  <p className="text-xs sm:text-sm text-amber-300 font-semibold tracking-wide">
                    Toán Thầy Bình · Liên hệ: 0942392557
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={scrollToCurriculum}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Chọn bài luyện tập
                    <ArrowDown className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('periodic');
                      setPeriodicSlug(null);
                      clearLessonQueryParam();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    4 đề kiểm tra định kỳ
                  </button>

                  {currentRole === 'admin' && (
                    <button
                      type="button"
                      onClick={() => handleAddQuestion()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Thêm câu hỏi mới
                    </button>
                  )}
                </div>
              </div>

              {/* Right Visual Geometry Stage */}
              <div className="lg:col-span-5 relative min-h-[210px] lg:min-h-full bg-slate-900 overflow-hidden">
                {!heroImgError ? (
                  <img
                    src={heroMathImg}
                    alt="Minh họa đồ thị hàm số, tích phân và hình học không gian Oxyz trong chương trình Toán 12"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 bg-slate-900">
                    <svg viewBox="0 0 320 200" className="w-full h-full opacity-80" aria-hidden="true">
                      <defs>
                        <pattern id="hero-fallback-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="1" />
                        </pattern>
                      </defs>
                      <rect width="320" height="200" fill="url(#hero-fallback-grid)" />
                      <line x1="20" y1="120" x2="300" y2="120" stroke="#eab308" strokeWidth="1.5" />
                      <line x1="160" y1="15" x2="160" y2="185" stroke="#eab308" strokeWidth="1.5" />
                      <path d="M 85 20 Q 160 220 235 20" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                      <ellipse cx="160" cy="120" rx="85" ry="45" fill="none" stroke="#eab308" strokeWidth="2" />
                    </svg>
                  </div>
                )}
                <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Full-Width 4-Column KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="px-5 py-4">
                <div className="font-mono tabular-nums text-2xl font-bold text-slate-900">
                  {String(stats.chaptersCount).padStart(2, '0')}
                </div>
                <div className="text-xs font-semibold text-slate-700 mt-0.5">Chương học</div>
                <div className="text-[11px] text-slate-500 mt-0.5">SGK Kết nối tri thức</div>
              </div>

              <div className="px-5 py-4">
                <div className="font-mono tabular-nums text-2xl font-bold text-slate-900">
                  {stats.lessonsCount}
                </div>
                <div className="text-xs font-semibold text-slate-700 mt-0.5">Bài học</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Giải tích · Hình học Oxyz · Xác suất</div>
              </div>

              <div className="px-5 py-4">
                <div className="font-mono tabular-nums text-2xl font-bold text-blue-700">
                  {stats.questionsCount.toLocaleString('vi-VN')}
                </div>
                <div className="text-xs font-semibold text-slate-700 mt-0.5">Câu hỏi chuẩn hóa</div>
                <div className="text-[11px] text-slate-500 mt-0.5">LaTeX, đồ thị & bảng biến thiên</div>
              </div>

              <div className="px-5 py-4">
                <div className="font-mono tabular-nums text-2xl font-bold text-emerald-700">
                  22 câu
                </div>
                <div className="text-xs font-semibold text-slate-700 mt-0.5">Đề ngẫu nhiên mỗi lượt</div>
                <div className="text-[11px] text-slate-500 mt-0.5">12 I · 4 II · 6 III (10.0 điểm)</div>
              </div>
            </div>
            {/* Thanh tóm tắt điểm trung bình cá nhân khi đã đăng nhập */}
            {user && memberSummary && memberSummary.totalAttempts > 0 && (
              <div className="rounded-2xl bg-white border border-slate-200/80 shadow-xs px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-600 tabular-nums">
                  <span className="font-semibold text-slate-900">
                    Thành tích của {user.displayName || user.email}:
                  </span>
                  <span>
                    Điểm trung bình toàn bộ{' '}
                    <strong className="font-mono text-blue-700 text-sm sm:text-base">
                      {memberSummary.averageScore.toFixed(2)} / 10
                    </strong>
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>
                    Điểm XH{' '}
                    <strong className="font-mono text-amber-700">
                      {memberSummary.rankingScore.toFixed(1)}
                    </strong>
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>{memberSummary.totalAttempts} lần thi</span>
                  {memberSummary.rank && (
                    <>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span>
                        Xếp hạng <strong className="font-mono text-amber-700">#{memberSummary.rank}</strong> / {memberSummary.totalRankedMembers}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('history')}
                    className="text-xs font-semibold text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Chi tiết lịch sử
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('leaderboard')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    Bảng xếp hạng
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Tab Content */}
        {loadingCurriculum ? (
          <div className="py-24 text-center">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <h3 className="text-base font-bold text-slate-800">Đang đồng bộ dữ liệu Toán 12...</h3>
          </div>
        ) : (
          <div id="curriculum-section">
            {activeTab === 'curriculum' &&
              (activeQuizLesson ? (
                <Standard22ExamModal
                  key={activeQuizLesson.id}
                  lesson={activeQuizLesson}
                  onClose={handleCloseQuiz}
                  onSubmitted={() => {
                    loadStats();
                    loadMemberSummary();
                  }}
                  onOpenLeaderboard={() => {
                    setActiveQuizLesson(null);
                    clearLessonQueryParam();
                    setActiveTab('leaderboard');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              ) : (
                <CurriculumView
                  chapters={chapters}
                  userRole={currentRole}
                  onStartQuiz={handleStartQuiz}
                  onViewLessonQuestions={handleViewLessonQuestions}
                  onAddQuestionToLesson={handleAddQuestion}
                />
              ))}

            {activeTab === 'periodic' && (
              <PeriodicExamsView
                initialSlug={periodicSlug}
                isAdmin={isAdmin}
                onSlugChange={handlePeriodicSlugChange}
                onSubmitted={() => {
                  loadStats();
                  loadMemberSummary();
                }}
                onOpenLeaderboard={() => {
                  setPeriodicSlug(null);
                  clearLessonQueryParam();
                  setActiveTab('leaderboard');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'leaderboard' && (
              <LeaderboardView
                onStartPractice={() => {
                  setActiveTab('curriculum');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'bank' && isAdmin && (
              <QuestionBankView
                chapters={chapters}
                initialLessonFilter={bankInitialLessonId}
                userRole={currentRole}
                openReportsCount={stats.openReportsCount}
                onAddNew={() => handleAddQuestion()}
                onEdit={handleEditQuestion}
                onRefreshNeeded={() => {
                  loadCurriculum();
                  loadStats();
                }}
              />
            )}

            {activeTab === 'history' && (
              <HistoryView
                onOpenLeaderboard={() => {
                  setActiveTab('leaderboard');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-auto border-t border-slate-200/80 bg-white py-5 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 Toán Thầy Bình · Ôn thi trắc nghiệm Toán 12 theo bài học (0942392557)</p>
          <p className="text-slate-400 tabular-nums">
            Phần I: 12 câu (3.0đ) · Phần II: 4 câu Đúng/Sai (4.0đ) · Phần III: 6 câu Trả lời ngắn (3.0đ)
          </p>
        </div>
      </footer>

      {/* Modal Thêm / Chỉnh sửa câu hỏi (Admin) */}
      {isEditorOpen && (
        <QuestionEditorModal
          chapters={chapters}
          question={editingQuestion}
          defaultLessonId={editorDefaultLessonId}
          userRole={currentRole}
          onClose={() => {
            setIsEditorOpen(false);
            setEditingQuestion(null);
          }}
          onSaved={() => {
            loadCurriculum();
            loadStats();
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <MathRenderProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </MathRenderProvider>
  );
}
