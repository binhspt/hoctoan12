import React, { useState, useEffect } from 'react';
import { QuizAttempt, UserAttemptSummary } from '../types/math.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { Award, Clock, BookOpen, AlertCircle, LogIn, Trophy, ArrowRight } from 'lucide-react';

interface HistoryViewProps {
  onOpenLeaderboard?: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ onOpenLeaderboard }) => {
  const { user, getIdToken, signInWithGoogle } = useAuth();
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [summary, setSummary] = useState<UserAttemptSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchHistory() {
      if (!user) {
        setSummary(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const token = await getIdToken();
        const headers = { Authorization: `Bearer ${token}` };

        const [attemptsRes, summaryRes] = await Promise.all([
          fetch('/api/quiz/attempts', { headers }),
          fetch('/api/quiz/summary', { headers }),
        ]);

        if (!attemptsRes.ok) throw new Error('Không thể tải lịch sử làm bài');
        const attemptsData = await attemptsRes.json();
        setAttempts(attemptsData || []);

        if (summaryRes.ok) {
          const summaryData: UserAttemptSummary = await summaryRes.json();
          setSummary(summaryData);
        }
      } catch (err: any) {
        setError(err.message || 'Lỗi khi kết nối máy chủ');
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, [user]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatTotalDuration = (totalSeconds: number) => {
    if (!totalSeconds || totalSeconds <= 0) return '0 phút';
    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    if (hours > 0) return `${hours} giờ ${mins} phút`;
    if (mins > 0) return `${mins} phút`;
    return `${totalSeconds} giây`;
  };

  const formatDate = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  if (!user) {
    return (
      <div className="p-10 sm:p-12 text-center rounded-2xl bg-white border border-slate-200/80 shadow-xs max-w-lg mx-auto my-4">
        <Award className="w-11 h-11 text-blue-600 mx-auto mb-3" />
        <h2 className="font-display text-lg font-bold text-slate-900">
          Đăng nhập để theo dõi điểm trung bình & lịch sử làm bài
        </h2>
        <p className="text-sm text-slate-500 mt-2 mb-6 leading-relaxed">
          Kết quả luyện tập Toán 12, điểm trung bình toàn bộ các lần thi và thứ hạng của bạn sẽ được lưu trữ đồng bộ theo tài khoản.
        </p>
        <button
          type="button"
          onClick={signInWithGoogle}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          <LogIn className="w-4 h-4" />
          Đăng nhập bằng Google
        </button>
      </div>
    );
  }

  const totalCount = summary?.totalAttempts ?? attempts.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">Lịch sử làm bài & Điểm trung bình</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Tài khoản: <strong className="text-slate-800">{user.displayName || user.email}</strong>
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-600 tabular-nums">
          Tổng cộng {totalCount} lượt làm bài
        </span>
      </div>

      {/* Thống kê Điểm trung bình toàn bộ các lần thi */}
      {!loading && !error && summary && summary.totalAttempts > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-5 py-4">
            <div className="font-mono tabular-nums text-2xl font-extrabold text-blue-700">
              {summary.averageScore.toFixed(2)}
              <span className="text-sm font-semibold text-slate-400"> / 10</span>
            </div>
            <div className="text-xs font-semibold text-slate-700 mt-0.5">Điểm trung bình toàn bộ</div>
            <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
              Tính trên tất cả {summary.totalAttempts} lần thi
            </div>
          </div>

          <div className="px-5 py-4">
            <div className="font-mono tabular-nums text-2xl font-bold text-slate-900">
              {summary.totalAttempts}
              <span className="text-sm font-semibold text-slate-400"> lượt</span>
            </div>
            <div className="text-xs font-semibold text-slate-700 mt-0.5">Tổng số lần thi</div>
            <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
              Tổng thời gian: {formatTotalDuration(summary.totalTimeSeconds)}
            </div>
          </div>

          <div className="px-5 py-4">
            <div className="font-mono tabular-nums text-2xl font-bold text-emerald-700">
              {summary.bestScore.toFixed(2)}
              <span className="text-sm font-semibold text-slate-400"> / 10</span>
            </div>
            <div className="text-xs font-semibold text-slate-700 mt-0.5">Điểm cao nhất</div>
            <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
              Thấp nhất: {summary.lowestScore.toFixed(2)} / 10
            </div>
          </div>

          <div className="px-5 py-4 flex flex-col justify-between">
            <div>
              <div className="font-mono tabular-nums text-2xl font-bold text-amber-700 flex items-center gap-1.5">
                <Trophy className="w-5 h-5 text-amber-600 shrink-0" />
                {summary.rank ? `#${summary.rank}` : '—'}
                {summary.rank && (
                  <span className="text-sm font-semibold text-slate-400">
                    / {summary.totalRankedMembers}
                  </span>
                )}
              </div>
              <div className="text-xs font-semibold text-slate-700 mt-0.5">
                Điểm XH: <span className="font-mono font-bold text-amber-700">{summary.rankingScore.toFixed(1)}</span>
              </div>
            </div>
            {onOpenLeaderboard && (
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:text-blue-800 cursor-pointer self-start"
              >
                Xem bảng xếp hạng
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {loading && (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium text-sm">Đang tải lịch sử làm bài...</p>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Đã xảy ra lỗi</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      )}

      {!loading && !error && attempts.length === 0 && (
        <div className="p-12 text-center rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <BookOpen className="w-11 h-11 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">Chưa có lịch sử làm bài</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            Hãy chọn một bài học ở mục "Chương trình & Bài học" để bắt đầu lượt luyện tập đầu tiên.
          </p>
        </div>
      )}

      {!loading && !error && attempts.length > 0 && (
        <div className="space-y-3">
          {summary && summary.totalAttempts > attempts.length && (
            <p className="text-xs text-slate-500 tabular-nums">
              Hiển thị {attempts.length} lần thi gần nhất (điểm trung bình được tính trên toàn bộ {summary.totalAttempts} lần thi).
            </p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {attempts.map((att) => {
            const isStandard22 = att.examType === 'STANDARD_22';
            const isPeriodic = typeof att.examType === 'string' && att.examType.startsWith('PERIODIC_');
            const periodicTitleMap: Record<string, string> = {
              'PERIODIC_GIUA-HK1': 'Kiểm tra giữa học kỳ I (90 phút)',
              'PERIODIC_CUOI-HK1': 'Kiểm tra cuối học kỳ I (90 phút)',
              'PERIODIC_GIUA-HK2': 'Kiểm tra giữa học kỳ II (90 phút)',
              'PERIODIC_CUOI-HK2': 'Kiểm tra cuối học kỳ II (90 phút)',
            };
            const scorePercent = Math.round((att.score / att.totalQuestions) * 100);
            const score10 = att.scoreScale10
              ? parseFloat(att.scoreScale10)
              : Math.round((att.score / att.totalQuestions) * 100) / 10;
            const categoryText = isPeriodic
              ? 'Kiểm tra định kỳ'
              : isStandard22
              ? 'Đề chuẩn 22 câu'
              : att.chapterCode || 'Bài học';
            const titleText = isPeriodic
              ? periodicTitleMap[att.examType] || 'Kiểm tra định kỳ Toán 12'
              : att.lessonTitle || 'Đề luyện tập Toán 12 (22 câu)';

            return (
              <div
                key={att.id}
                className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors flex items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-blue-700">{categoryText}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDate(att.completedAt)}</span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate" title={titleText}>
                    {titleText}
                  </h3>

                  <div className="flex items-center gap-2.5 text-xs text-slate-500 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {formatTime(att.timeSpentSeconds)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Đúng <strong className="text-slate-800">{att.score}</strong> / {att.totalQuestions} câu ({scorePercent}%)
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-center">
                  <div
                    className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center font-mono tabular-nums font-bold border ${
                      score10 >= 8
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : score10 >= 5
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    <span className="text-lg leading-none">{score10}</span>
                    <span className="text-[10px] font-sans font-semibold mt-1">điểm</span>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryView;
