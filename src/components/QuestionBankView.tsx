import React, { useState, useEffect, useCallback } from 'react';
import { Chapter, Question, QuestionReport, QuestionReportStatus } from '../types/math.ts';
import { MathView } from './MathView.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useMathRender } from '../context/MathRenderContext.tsx';
import {
  Search,
  PlusCircle,
  Edit2,
  Trash2,
  HelpCircle,
  Lock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Flag,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface QuestionBankViewProps {
  chapters: Chapter[];
  initialLessonFilter?: number | null;
  userRole?: 'admin' | 'student';
  openReportsCount?: number;
  onAddNew: () => void;
  onEdit: (q: Question) => void;
  onRefreshNeeded: () => void;
}

const REPORT_REASON_LABELS: Record<string, string> = {
  DISPLAY_ERROR: 'Lỗi hiển thị công thức / hình vẽ',
  WRONG_ANSWER: 'Đáp án / lời giải chưa chính xác',
  TYPO_OR_LATEX: 'Sai chính tả / thiếu dữ kiện',
  OTHER: 'Lỗi khác',
};

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  chapters,
  initialLessonFilter,
  userRole = 'student',
  openReportsCount = 0,
  onAddNew,
  onEdit,
  onRefreshNeeded,
}) => {
  const { getIdToken } = useAuth();
  const { isMathReady, prepareExamMath } = useMathRender();
  const [selectedPart, setSelectedPart] = useState<'ALL' | 1 | 2 | 3>('ALL');
  const [selectedChapterId, setSelectedChapterId] = useState<number | 'ALL'>('ALL');
  const [selectedLessonId, setSelectedLessonId] = useState<number | 'ALL'>(initialLessonFilter || 'ALL');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedExplanation, setExpandedExplanation] = useState<Record<number, boolean>>({});

  const [activeSection, setActiveSection] = useState<'QUESTIONS' | 'REPORTS'>('QUESTIONS');
  const [reports, setReports] = useState<QuestionReport[]>([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [reportStatusFilter, setReportStatusFilter] = useState<'ALL' | QuestionReportStatus>('ALL');
  const [reportsPage, setReportsPage] = useState(1);
  const [reportsTotalPages, setReportsTotalPages] = useState(1);
  const [reportsTotal, setReportsTotal] = useState(0);
  const [openReportsTotal, setOpenReportsTotal] = useState(openReportsCount);
  const [updatingReportId, setUpdatingReportId] = useState<number | null>(null);

  const isAdmin = userRole === 'admin';
  const PAGE_SIZE = 20;

  useEffect(() => {
    setOpenReportsTotal(openReportsCount);
  }, [openReportsCount]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (initialLessonFilter) {
      setSelectedLessonId(initialLessonFilter);
      setPage(1);
      for (const ch of chapters) {
        if (ch.lessons.some((l) => l.id === initialLessonFilter)) {
          setSelectedChapterId(ch.id);
          break;
        }
      }
    }
  }, [initialLessonFilter, chapters]);

  const fetchQuestionsPage = useCallback(async () => {
    if (!isAdmin) {
      setQuestions([]);
      setTotalCount(0);
      setTotalPages(1);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const token = await getIdToken();
      if (!token) {
        setQuestions([]);
        setTotalCount(0);
        setTotalPages(1);
        return;
      }

      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_SIZE),
      });
      if (selectedPart !== 'ALL') params.set('part', String(selectedPart));
      if (selectedChapterId !== 'ALL') params.set('chapterId', String(selectedChapterId));
      if (selectedLessonId !== 'ALL') params.set('lessonId', String(selectedLessonId));
      if (selectedDifficulty !== 'ALL') params.set('difficulty', selectedDifficulty);
      if (debouncedSearch.trim()) params.set('q', debouncedSearch.trim());

      const res = await fetch(`/api/questions?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        const items: Question[] = Array.isArray(data) ? data : data.items || [];
        const mathStrings: string[] = [];
        for (const q of items) {
          if (q.content) mathStrings.push(q.content);
          if (q.optionA) mathStrings.push(q.optionA);
          if (q.optionB) mathStrings.push(q.optionB);
          if (q.optionC) mathStrings.push(q.optionC);
          if (q.optionD) mathStrings.push(q.optionD);
          if (q.explanation) mathStrings.push(q.explanation);
        }
        await prepareExamMath(mathStrings, 'Đang định dạng công thức KaTeX cho ngân hàng câu hỏi...');

        if (Array.isArray(data)) {
          setQuestions(items);
          setTotalCount(items.length);
          setTotalPages(1);
        } else {
          setQuestions(items);
          setTotalCount(data.total || 0);
          setTotalPages(data.totalPages || 1);
        }
      }
    } catch (err) {
      console.error('Error fetching question bank:', err);
    } finally {
      setLoading(false);
    }
  }, [isAdmin, getIdToken, page, selectedPart, selectedChapterId, selectedLessonId, selectedDifficulty, debouncedSearch, prepareExamMath]);

  useEffect(() => {
    if (chapters.length > 0) {
      fetchQuestionsPage();
    }
  }, [chapters, fetchQuestionsPage]);

  const fetchReportsPage = useCallback(async () => {
    if (!isAdmin) return;
    try {
      setReportsLoading(true);
      const token = await getIdToken();
      if (!token) return;

      const params = new URLSearchParams({
        status: reportStatusFilter,
        page: String(reportsPage),
        limit: '20',
      });
      const res = await fetch(`/api/question-reports?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        const items: QuestionReport[] = data.items || [];
        const mathStrings: string[] = [];
        for (const r of items) {
          if (r.question?.content) mathStrings.push(r.question.content);
        }
        if (mathStrings.length > 0) {
          await prepareExamMath(mathStrings, 'Đang định dạng công thức câu hỏi được báo lỗi...');
        }
        setReports(items);
        setReportsTotal(data.total || 0);
        setReportsTotalPages(data.totalPages || 1);
        if (typeof data.openCount === 'number') {
          setOpenReportsTotal(data.openCount);
        }
      }
    } catch (err) {
      console.error('Error fetching question reports:', err);
    } finally {
      setReportsLoading(false);
    }
  }, [isAdmin, getIdToken, reportStatusFilter, reportsPage, prepareExamMath]);

  useEffect(() => {
    if (isAdmin && activeSection === 'REPORTS') {
      fetchReportsPage();
    }
  }, [isAdmin, activeSection, fetchReportsPage]);

  const handleUpdateReportStatus = async (reportId: number, status: QuestionReportStatus) => {
    if (!isAdmin) return;
    try {
      setUpdatingReportId(reportId);
      const token = await getIdToken();
      if (!token) return;
      const res = await fetch(`/api/question-reports/${reportId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Không thể cập nhật báo cáo');
      }
      await fetchReportsPage();
      onRefreshNeeded();
    } catch (err: any) {
      alert(err.message || 'Lỗi khi cập nhật trạng thái báo cáo');
    } finally {
      setUpdatingReportId(null);
    }
  };

  const handleDelete = async (questionId: number) => {
    if (!isAdmin) {
      alert('Chỉ Quản trị viên mới có quyền xóa câu hỏi.');
      return;
    }

    if (!window.confirm('Bạn có chắc chắn muốn xóa câu hỏi này khỏi ngân hàng dữ liệu?')) {
      return;
    }

    try {
      const token = await getIdToken();
      if (!token) {
        alert('Vui lòng đăng nhập bằng tài khoản Quản trị viên.');
        return;
      }

      const res = await fetch(`/api/questions/${questionId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Không thể xóa câu hỏi');
      }

      fetchQuestionsPage();
      onRefreshNeeded();
    } catch (err: any) {
      alert(err.message || 'Lỗi khi xóa câu hỏi');
    }
  };

  const availableLessons =
    selectedChapterId === 'ALL'
      ? chapters.flatMap((c) => c.lessons)
      : chapters.find((c) => c.id === selectedChapterId)?.lessons || [];

  const getQuestionLocation = (lessonId: number) => {
    for (const ch of chapters) {
      const les = ch.lessons.find((l) => l.id === lessonId);
      if (les) {
        return {
          chapterTitle: ch.title,
          lessonTitle: les.title,
        };
      }
    }
    return { chapterTitle: 'Toán 12', lessonTitle: `Bài ${lessonId}` };
  };

  if (!isAdmin) {
    return (
      <div className="p-12 text-center rounded-2xl bg-white border border-slate-200/80 shadow-xs">
        <Lock className="w-11 h-11 text-slate-300 mx-auto mb-3" />
        <h2 className="font-display text-base font-bold text-slate-900">
          Khu vực dành riêng cho Quản trị viên
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
          Chỉ Quản trị viên đã đăng nhập mới có quyền xem và chỉnh sửa ngân hàng câu hỏi.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Thanh chuyển đổi Ngân hàng câu hỏi & Báo cáo lỗi từ học sinh */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200/80 rounded-xl shadow-xs">
          <button
            type="button"
            onClick={() => setActiveSection('QUESTIONS')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeSection === 'QUESTIONS'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Ngân hàng câu hỏi
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('REPORTS')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeSection === 'REPORTS'
                ? 'bg-rose-600 text-white'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            Báo cáo lỗi từ học sinh
            {openReportsTotal > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded-md font-mono text-[11px] font-bold ${
                  activeSection === 'REPORTS'
                    ? 'bg-white text-rose-700'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {openReportsTotal}
              </span>
            )}
          </button>
        </div>
      </div>

      {activeSection === 'REPORTS' ? (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-wrap text-xs font-semibold">
              {(
                [
                  { value: 'ALL', label: 'Tất cả' },
                  { value: 'OPEN', label: `Chờ xử lý (${openReportsTotal})` },
                  { value: 'RESOLVED', label: 'Đã sửa' },
                  { value: 'DISMISSED', label: 'Bỏ qua' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => {
                    setReportStatusFilter(tab.value);
                    setReportsPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    reportStatusFilter === tab.value
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500 font-medium tabular-nums">
              Tổng cộng {reportsTotal} thông báo
            </span>
          </div>

          {reportsLoading ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-slate-200/80">
              <div className="w-8 h-8 border-4 border-rose-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm text-slate-600 font-medium">Đang tải báo cáo lỗi câu hỏi...</p>
            </div>
          ) : reports.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-slate-200/80">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">Không có báo cáo lỗi nào</h3>
              <p className="text-sm text-slate-500 mt-1">
                Chưa có thông báo lỗi câu hỏi nào phù hợp với bộ lọc hiện tại.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {reports.map((rep) => (
                <article
                  key={rep.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
                      <span
                        className={`px-2.5 py-0.5 rounded-md font-bold ${
                          rep.status === 'OPEN'
                            ? 'bg-rose-100 text-rose-800'
                            : rep.status === 'RESOLVED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {rep.status === 'OPEN'
                          ? 'Chờ xử lý'
                          : rep.status === 'RESOLVED'
                          ? 'Đã xử lý'
                          : 'Đã bỏ qua'}
                      </span>
                      <span className="font-semibold text-rose-700">
                        {REPORT_REASON_LABELS[rep.reasonType] || rep.reasonType}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-600">
                        Người gửi: <strong>{rep.reporterName || rep.reporterEmail || 'Học sinh'}</strong>
                      </span>
                      {rep.createdAt && (
                        <>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-500">
                            {new Date(rep.createdAt).toLocaleString('vi-VN')}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {rep.question && (
                        <button
                          type="button"
                          onClick={() => onEdit(rep.question!)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          Sửa câu hỏi
                        </button>
                      )}
                      {rep.status !== 'RESOLVED' && (
                        <button
                          type="button"
                          disabled={updatingReportId === rep.id}
                          onClick={() => handleUpdateReportStatus(rep.id, 'RESOLVED')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Đánh dấu đã sửa
                        </button>
                      )}
                      {rep.status === 'OPEN' && (
                        <button
                          type="button"
                          disabled={updatingReportId === rep.id}
                          onClick={() => handleUpdateReportStatus(rep.id, 'DISMISSED')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Bỏ qua
                        </button>
                      )}
                    </div>
                  </div>

                  {rep.description && (
                    <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-amber-950">
                      <strong>Ghi chú của học sinh:</strong> {rep.description}
                    </div>
                  )}

                  {rep.question ? (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                      <div className="text-xs text-slate-500 font-medium">
                        Câu #{rep.question.id} · Phần {rep.question.part}
                        {rep.lessonTitle ? ` · ${rep.lessonTitle}` : ''}
                      </div>
                      <div className="text-sm sm:text-base font-medium text-slate-900">
                        <MathView content={rep.question.content} />
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">Câu hỏi #{rep.questionId} không còn tồn tại.</p>
                  )}
                </article>
              ))}

              {reportsTotalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReportsPage((p) => Math.max(1, p - 1))}
                    disabled={reportsPage <= 1}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Trang trước
                  </button>
                  <span className="text-xs font-semibold text-slate-600 px-3 tabular-nums">
                    Trang {reportsPage} / {reportsTotalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setReportsPage((p) => Math.min(reportsTotalPages, p + 1))}
                    disabled={reportsPage >= reportsTotalPages}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    Trang sau <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Bộ lọc và thanh tìm kiếm */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm nội dung câu hỏi, công thức, đáp án..."
              className="w-full pl-10 pr-14 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-hidden bg-slate-50/70"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Xóa
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onAddNew}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            Thêm câu hỏi mới
          </button>
        </div>

        {/* Tab lọc theo 3 Phần chuẩn Bộ GD&ĐT */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setSelectedPart('ALL');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === 'ALL'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tất cả phần
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPart(1);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === 1
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Phần I: 4 lựa chọn
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPart(2);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === 2
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Phần II: Đúng / Sai
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPart(3);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === 3
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Phần III: Trả lời ngắn
          </button>
        </div>

        {/* Lọc theo Chương, Bài học và Độ khó */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div>
            <label className="block text-slate-500 font-semibold mb-1.5">Chương học</label>
            <select
              value={selectedChapterId}
              onChange={(e) => {
                const val = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
                setSelectedChapterId(val);
                setSelectedLessonId('ALL');
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            >
              <option value="ALL">Tất cả {chapters.length} chương</option>
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 font-semibold mb-1.5">Bài học</label>
            <select
              value={selectedLessonId}
              onChange={(e) => {
                const val = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
                setSelectedLessonId(val);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            >
              <option value="ALL">Tất cả bài học</option>
              {availableLessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 font-semibold mb-1.5">Mức độ nhận thức</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => {
                setSelectedDifficulty(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            >
              <option value="ALL">Tất cả mức độ</option>
              <option value="NHAN_BIET">Nhận biết</option>
              <option value="THONG_HIEU">Thông hiểu</option>
              <option value="VAN_DUNG">Vận dụng</option>
              <option value="VAN_DUNG_CAO">Vận dụng cao</option>
            </select>
          </div>
        </div>
      </div>

      {/* Danh sách câu hỏi */}
      {loading || !isMathReady ? (
        <div className="space-y-4" aria-busy="true" aria-label="Đang tải ngân hàng câu hỏi và công thức toán">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="h-4 w-56 rounded bg-slate-200 animate-pulse" />
                <div className="h-4 w-24 rounded bg-slate-100 animate-pulse" />
              </div>
              <div className="space-y-2">
                <div className="h-5 w-4/5 rounded bg-slate-200/80 animate-pulse" />
                <div className="h-5 w-2/3 rounded bg-slate-200/60 animate-pulse" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[0, 1, 2, 3].map((opt) => (
                  <div key={opt} className="h-12 rounded-xl bg-slate-100 animate-pulse" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : questions.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-slate-200/80">
          <HelpCircle className="w-11 h-11 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">Không tìm thấy câu hỏi phù hợp</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            Thử thay đổi tiêu chí lọc để xem các câu hỏi khác trong ngân hàng Toán 12.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              Tìm thấy <strong className="text-slate-900">{totalCount.toLocaleString('vi-VN')}</strong> câu hỏi · Trang{' '}
              <strong className="text-blue-700">{page}</strong> / {totalPages}
            </span>

            {totalPages > 1 && (
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Trước
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sau <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {questions.map((q, idx) => {
            const loc = getQuestionLocation(q.lessonId);
            const isExpOpen = expandedExplanation[q.id] ?? false;
            const globalIndex = (page - 1) * PAGE_SIZE + idx + 1;
            const partLabel =
              q.part === 2
                ? 'Phần II (Đúng/Sai)'
                : q.part === 3
                ? 'Phần III (Trả lời ngắn)'
                : 'Phần I (4 lựa chọn)';
            const diffLabel =
              q.difficulty === 'NHAN_BIET'
                ? 'Nhận biết'
                : q.difficulty === 'THONG_HIEU'
                ? 'Thông hiểu'
                : q.difficulty === 'VAN_DUNG'
                ? 'Vận dụng'
                : 'Vận dụng cao';

            return (
              <article
                key={q.id}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors"
              >
                {/* Header câu hỏi dạng văn bản gọn gàng */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-mono font-bold text-slate-900">#{globalIndex}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-blue-700">{partLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{diffLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate max-w-xs text-slate-600" title={loc.lessonTitle}>
                      {loc.lessonTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => onEdit(q)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                      title="Chỉnh sửa câu hỏi"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(q.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Xóa câu hỏi"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Xóa
                    </button>
                  </div>
                </div>

                {/* Đề bài */}
                <div className="text-base font-medium text-slate-900 mb-4 leading-relaxed">
                  <MathView content={q.content} />
                </div>

                {/* PHẦN I: 4 Đáp án */}
                {q.part === 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4 text-sm">
                    {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                      const optKey = `option${opt}` as keyof Question;
                      const optText = String(q[optKey] || '');
                      const isCorrect = q.correctAnswer === opt;

                      return (
                        <div
                          key={opt}
                          className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                            isCorrect
                              ? 'bg-emerald-50/70 border-emerald-300 font-semibold text-emerald-950'
                              : 'bg-slate-50/60 border-slate-200/80 text-slate-700'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-md font-mono font-bold text-xs flex items-center justify-center shrink-0 ${
                              isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {opt}
                          </span>
                          <div className="flex-1">
                            <MathView content={optText} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* PHẦN II: 4 Ý Đúng / Sai */}
                {q.part === 2 && q.subOptionsJson && (
                  <div className="space-y-2 mb-4 text-xs sm:text-sm">
                    {(() => {
                      try {
                        const subs =
                          typeof q.subOptionsJson === 'string'
                            ? JSON.parse(q.subOptionsJson)
                            : q.subOptionsJson;
                        return subs.map((sub: any) => (
                          <div
                            key={sub.label}
                            className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-start gap-2">
                              <span className="font-mono font-bold uppercase w-5 text-center text-slate-800 shrink-0">
                                {sub.label})
                              </span>
                              <MathView content={sub.content} />
                            </div>
                            <span
                              className={`text-xs font-bold shrink-0 ${
                                sub.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {sub.isCorrect ? 'ĐÚNG' : 'SAI'}
                            </span>
                          </div>
                        ));
                      } catch {
                        return null;
                      }
                    })()}
                  </div>
                )}

                {/* PHẦN III: Đáp án ngắn */}
                {q.part === 3 && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 font-semibold mb-4 flex items-center gap-2.5">
                    <span>Đáp án ngắn:</span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-white border border-slate-300 font-mono text-sm text-blue-700">
                      {q.shortAnswer}
                    </span>
                  </div>
                )}

                {/* Lời giải chi tiết */}
                {q.explanation && (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedExplanation((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpOpen ? 'rotate-180' : ''}`} />
                      {isExpOpen ? 'Ẩn lời giải' : 'Xem lời giải chi tiết'}
                    </button>

                    {isExpOpen && (
                      <div className="mt-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700">
                        <MathView content={q.explanation} />
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}

          {/* Bottom pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-3">
              <button
                type="button"
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={page <= 1}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Trang trước
              </button>
              <span className="text-xs font-semibold text-slate-600 px-3 tabular-nums">
                Trang {page} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={page >= totalPages}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer"
              >
                Trang sau <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
        </>
      )}
    </div>
  );
};

export default QuestionBankView;
