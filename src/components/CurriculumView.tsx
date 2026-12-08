import React, { useState } from 'react';
import { Chapter, Lesson } from '../types/math.ts';
import {
  Search,
  ChevronDown,
  ChevronRight,
  Play,
  FileQuestion,
  PlusCircle,
  Link2,
  Check,
} from 'lucide-react';
import { buildLessonShareUrl, copyTextToClipboard } from '../lib/lessonLink.ts';

interface CurriculumViewProps {
  chapters: Chapter[];
  userRole?: 'admin' | 'student';
  onStartQuiz: (lesson: Lesson) => void;
  onViewLessonQuestions: (lesson: Lesson) => void;
  onAddQuestionToLesson: (lesson: Lesson) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  chapters,
  userRole = 'student',
  onStartQuiz,
  onViewLessonQuestions,
  onAddQuestionToLesson,
}) => {
  const [expandedChapters, setExpandedChapters] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {};
    chapters.forEach((c) => {
      init[c.id] = true;
    });
    return init;
  });

  const [selectedChapterId, setSelectedChapterId] = useState<number | 'ALL'>('ALL');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [copiedLessonId, setCopiedLessonId] = useState<number | null>(null);
  const isAdmin = userRole === 'admin';

  const handleCopyLessonLink = async (lesson: Lesson) => {
    const shareUrl = buildLessonShareUrl(lesson);
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedLessonId(lesson.id);
      window.setTimeout(() => {
        setCopiedLessonId((curr) => (curr === lesson.id ? null : curr));
      }, 2400);
    }
  };

  const toggleChapter = (id: number) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredChapters = chapters
    .filter((chap) => selectedChapterId === 'ALL' || chap.id === selectedChapterId)
    .map((chap) => {
      if (!searchKeyword.trim()) return chap;

      const q = searchKeyword.toLowerCase();
      const matchedLessons = chap.lessons.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          (l.summary && l.summary.toLowerCase().includes(q))
      );

      const matchesChapter = chap.title.toLowerCase().includes(q);

      if (matchesChapter) return chap;
      if (matchedLessons.length > 0) {
        return {
          ...chap,
          lessons: matchedLessons,
        };
      }
      return null;
    })
    .filter(Boolean) as Chapter[];

  return (
    <div className="space-y-5">
      {/* Thanh tìm kiếm & lọc chương */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="Tìm kiếm bài học Toán 12 (đơn điệu, cực trị, tiệm cận, nguyên hàm, tích phân, Oxyz, mặt cầu, xác suất có điều kiện...)"
              className="w-full pl-10 pr-14 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-hidden bg-slate-50/70 transition-colors"
            />
            {searchKeyword && (
              <button
                type="button"
                onClick={() => setSearchKeyword('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Xóa
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => {
                const allOpen: Record<number, boolean> = {};
                chapters.forEach((c) => (allOpen[c.id] = true));
                setExpandedChapters(allOpen);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-white hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mở tất cả
            </button>
            <button
              type="button"
              onClick={() => setExpandedChapters({})}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-white hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Thu gọn
            </button>
          </div>
        </div>

        {/* Bộ lọc nhanh theo từng Chương */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedChapterId('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedChapterId === 'ALL'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            Tất cả chương
          </button>
          {chapters.map((chap, idx) => (
            <button
              key={chap.id}
              type="button"
              onClick={() => {
                setSelectedChapterId(chap.id);
                setExpandedChapters((prev) => ({ ...prev, [chap.id]: true }));
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedChapterId === chap.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              Chương {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Danh sách chương & bài học */}
      {filteredChapters.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-slate-200/80">
          <p className="text-sm font-semibold text-slate-700">Không tìm thấy bài học phù hợp</p>
          <p className="text-xs text-slate-500 mt-1">
            Thử xóa từ khóa tìm kiếm hoặc chọn "Tất cả chương" để xem lại toàn bộ danh sách.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredChapters.map((chap) => {
            const chapterIdx = chapters.findIndex((c) => c.id === chap.id);
            const displayIdx = chapterIdx >= 0 ? chapterIdx + 1 : 1;
            const isExpanded = expandedChapters[chap.id] ?? true;

            return (
              <section
                key={chap.id}
                className="rounded-2xl border border-slate-200/80 bg-white shadow-xs overflow-hidden transition-colors hover:border-slate-300"
              >
                {/* Tiêu đề chương */}
                <button
                  type="button"
                  onClick={() => toggleChapter(chap.id)}
                  className="w-full text-left flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-slate-50/70 hover:bg-slate-100/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-slate-900 text-white font-mono tabular-nums font-bold text-xs flex items-center justify-center shrink-0">
                      {String(displayIdx).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 truncate">
                        {chap.title}
                      </h2>
                      {chap.description && (
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{chap.description}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
                      {chap.lessons.length} bài học · {chap.totalQuestions} câu
                    </span>
                    <span className="text-slate-400">
                      {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </span>
                  </div>
                </button>

                {/* Danh sách bài học */}
                {isExpanded && (
                  <div className="divide-y divide-slate-100">
                    {chap.lessons.map((les) => (
                      <div
                        key={les.id}
                        className="px-5 sm:px-6 py-4 hover:bg-slate-50/60 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-mono tabular-nums font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {les.lessonNumber}
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-sm sm:text-base font-bold text-slate-900">
                              {les.title}
                            </h3>
                            {les.summary && (
                              <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
                                {les.summary}
                              </p>
                            )}

                            {/* Thống kê mức độ dạng văn bản gọn gàng (Zero-pill) */}
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2 text-xs text-slate-500 tabular-nums">
                              <span className="font-semibold text-blue-700">
                                {les.questionCount} câu hỏi
                              </span>
                              {les.difficultyStats && les.questionCount > 0 && (
                                <>
                                  {les.difficultyStats.nhanBiet > 0 && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span>{les.difficultyStats.nhanBiet} Nhận biết</span>
                                    </>
                                  )}
                                  {les.difficultyStats.thongHieu > 0 && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span>{les.difficultyStats.thongHieu} Thông hiểu</span>
                                    </>
                                  )}
                                  {les.difficultyStats.vanDung > 0 && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span>{les.difficultyStats.vanDung} Vận dụng</span>
                                    </>
                                  )}
                                  {les.difficultyStats.vanDungCao > 0 && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span>{les.difficultyStats.vanDungCao} Vận dụng cao</span>
                                    </>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Nút hành động */}
                        <div className="flex flex-wrap items-center gap-2 self-end md:self-center shrink-0">
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => onViewLessonQuestions(les)}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              title="Xem danh sách câu hỏi (Admin)"
                            >
                              <FileQuestion className="w-3.5 h-3.5" />
                              Xem câu hỏi
                            </button>
                          )}

                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => onAddQuestionToLesson(les)}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              title="Thêm câu hỏi mới vào bài này (Admin)"
                            >
                              <PlusCircle className="w-3.5 h-3.5 text-blue-600" />
                              Thêm câu
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleCopyLessonLink(les)}
                            title={`Sao chép link bài ${les.lessonNumber} để giao bài tập (?bai=${les.lessonNumber})`}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              copiedLessonId === les.id
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                                : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            {copiedLessonId === les.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                Đã chép link
                              </>
                            ) : (
                              <>
                                <Link2 className="w-3.5 h-3.5 text-slate-500" />
                                Lấy link
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => onStartQuiz(les)}
                            disabled={les.questionCount === 0}
                            title="Làm đề ngẫu nhiên 22 câu chuẩn Bộ GD&ĐT"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-semibold transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            Luyện tập bài này
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CurriculumView;
