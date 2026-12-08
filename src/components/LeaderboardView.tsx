import React, { useState, useEffect, useCallback } from 'react';
import { LeaderboardEntry, LeaderboardResponse } from '../types/math.ts';
import { useAuth } from '../context/AuthContext.tsx';
import {
  Trophy,
  Search,
  RefreshCw,
  LogIn,
  AlertCircle,
  Clock,
  Award,
  ArrowRight,
  Users,
} from 'lucide-react';

interface LeaderboardViewProps {
  onStartPractice?: () => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ onStartPractice }) => {
  const { user, getIdToken, signInWithGoogle } = useAuth();
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [minAttempts, setMinAttempts] = useState<1 | 3>(1);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedSearch(searchInput.trim()), 220);
    return () => window.clearTimeout(t);
  }, [searchInput]);

  const fetchLeaderboard = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      params.set('minAttempts', String(minAttempts));
      params.set('limit', '100');
      if (debouncedSearch) params.set('search', debouncedSearch);

      const headers: Record<string, string> = {};
      if (user) {
        const token = await getIdToken();
        if (token) headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch(`/api/leaderboard?${params.toString()}`, { headers });
      if (!res.ok) throw new Error('Không thể tải bảng xếp hạng điểm trung bình');
      const json: LeaderboardResponse = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'Lỗi khi kết nối máy chủ');
    } finally {
      setLoading(false);
    }
  }, [user, minAttempts, debouncedSearch]);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  const formatDuration = (totalSeconds: number) => {
    if (!totalSeconds || totalSeconds <= 0) return '0 phút';
    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    if (hours > 0) return `${hours}g ${mins}p`;
    if (mins > 0) return `${mins} phút`;
    return `${totalSeconds} giây`;
  };

  const formatDate = (isoString: string | null) => {
    if (!isoString) return '—';
    try {
      return new Date(isoString).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return '—';
    }
  };

  const entries = data?.leaderboard || [];
  const topThree = !debouncedSearch ? entries.slice(0, 3) : [];
  const currentUserEntry = data?.currentUserEntry || null;

  const renderAvatar = (entry: LeaderboardEntry, sizeClass = 'w-9 h-9 text-xs') => {
    if (entry.photoURL) {
      return (
        <img
          src={entry.photoURL}
          alt={entry.displayName}
          referrerPolicy="no-referrer"
          className={`${sizeClass} rounded-full border border-slate-200 object-cover shrink-0`}
        />
      );
    }
    return (
      <div
        className={`${sizeClass} rounded-full bg-slate-900 text-white font-bold flex items-center justify-center shrink-0`}
      >
        {entry.displayName.charAt(0).toUpperCase()}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            Bảng xếp hạng thành viên
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Điểm xếp hạng = Điểm trung bình các bài thi × 50 + Số lần làm bài × 1.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            {data ? `${data.totalMembers} thành viên đã xếp hạng` : 'Đang cập nhật'}
          </span>
          <button
            type="button"
            onClick={fetchLeaderboard}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Làm mới
          </button>
        </div>
      </div>

      {/* Personal Standing Banner */}
      {user ? (
        currentUserEntry ? (
          <div className="rounded-2xl bg-slate-950 text-white border border-slate-800 shadow-xs p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-center gap-4 min-w-0">
              {renderAvatar(currentUserEntry, 'w-12 h-12 text-base')}
              <div className="min-w-0">
                <div className="text-xs font-semibold text-amber-300">
                  Thành tích tích lũy của bạn
                </div>
                <div className="font-display text-lg font-bold text-white truncate">
                  {currentUserEntry.displayName}
                </div>
                <div className="text-xs text-slate-300 mt-0.5 tabular-nums">
                  Đang xếp hạng <strong className="text-white">#{currentUserEntry.rank}</strong> / {data?.totalMembers} thành viên
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-slate-800 bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden shrink-0">
              <div className="px-4 py-3 text-center">
                <div className="text-[11px] text-slate-400">Điểm xếp hạng</div>
                <div className="font-mono tabular-nums text-lg sm:text-xl font-extrabold text-amber-300 mt-0.5">
                  {currentUserEntry.rankingScore.toFixed(1)}
                </div>
              </div>
              <div className="px-4 py-3 text-center">
                <div className="text-[11px] text-slate-400">Điểm TB</div>
                <div className="font-mono tabular-nums text-lg sm:text-xl font-extrabold text-emerald-400 mt-0.5">
                  {currentUserEntry.averageScore.toFixed(2)}
                </div>
              </div>
              <div className="px-4 py-3 text-center">
                <div className="text-[11px] text-slate-400">Số lần thi</div>
                <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-white mt-0.5">
                  {currentUserEntry.totalAttempts}
                </div>
              </div>
              <div className="px-4 py-3 text-center">
                <div className="text-[11px] text-slate-400">Cao nhất</div>
                <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-slate-200 mt-0.5">
                  {currentUserEntry.bestScore.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">
                {minAttempts > 1
                  ? 'Bạn chưa đủ điều kiện lọc (từ 3 lần thi trở lên) hoặc chưa có bài thi nào'
                  : 'Bạn chưa có lượt làm bài nào để xếp hạng'}
              </h3>
              <p className="text-xs text-slate-500">
                Hoàn thành bài luyện tập 22 câu để hệ thống tính điểm trung bình toàn bộ các lần thi và ghi danh vào bảng xếp hạng.
              </p>
            </div>
            {onStartPractice && (
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Luyện tập ngay
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )
      ) : (
        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Đăng nhập để lưu điểm trung bình và tham gia bảng xếp hạng
            </h3>
            <p className="text-xs text-slate-500">
              Chỉ những thành viên đã đăng nhập mới được lưu lịch sử dài hạn và tính điểm trung bình trên toàn bộ các lần thi.
            </p>
          </div>
          <button
            type="button"
            onClick={signInWithGoogle}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            Đăng nhập bằng Google
          </button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Tìm thành viên theo tên..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMinAttempts(1)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              minAttempts === 1
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tất cả thành viên
          </button>
          <button
            type="button"
            onClick={() => setMinAttempts(3)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              minAttempts === 3
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Từ 3 lần thi trở lên
          </button>
        </div>
      </div>

      {/* Loading / Error / Empty */}
      {loading && (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium text-sm">Đang tính toán bảng xếp hạng...</p>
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

      {!loading && !error && entries.length === 0 && (
        <div className="p-12 text-center rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <Users className="w-11 h-11 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">
            {debouncedSearch
              ? 'Không tìm thấy thành viên phù hợp'
              : 'Chưa có dữ liệu xếp hạng'}
          </h3>
          <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
            {debouncedSearch
              ? 'Hãy thử tìm kiếm với từ khóa khác hoặc bỏ bộ lọc.'
              : 'Khi các thành viên hoàn thành bài thi, điểm trung bình toàn bộ các lần thi sẽ hiển thị tại đây.'}
          </p>
        </div>
      )}

      {/* Top 3 Showcase */}
      {!loading && !error && topThree.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topThree.map((entry) => {
            const rankMeta =
              entry.rank === 1
                ? {
                    label: 'Hạng 1 · Dẫn đầu',
                    cardCls: 'bg-white border-amber-300 ring-1 ring-amber-200/60',
                    rankCls: 'bg-amber-50 text-amber-800 border-amber-200',
                  }
                : entry.rank === 2
                ? {
                    label: 'Hạng 2 · Á quân',
                    cardCls: 'bg-white border-slate-300',
                    rankCls: 'bg-slate-100 text-slate-800 border-slate-200',
                  }
                : {
                    label: 'Hạng 3 · Top 3',
                    cardCls: 'bg-white border-orange-200',
                    rankCls: 'bg-orange-50 text-orange-800 border-orange-200',
                  };

            return (
              <div
                key={entry.userId}
                className={`rounded-2xl border p-5 shadow-xs space-y-4 ${rankMeta.cardCls}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold ${rankMeta.rankCls}`}>
                    <Trophy className="w-3.5 h-3.5" />
                    {rankMeta.label}
                  </span>
                  {entry.isCurrentUser && (
                    <span className="text-xs font-bold text-blue-700">Bạn</span>
                  )}
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  {renderAvatar(entry, 'w-11 h-11 text-sm')}
                  <div className="min-w-0">
                    <div className="font-display font-bold text-slate-900 truncate">
                      {entry.displayName}
                    </div>
                    <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                      {entry.totalAttempts} lần thi · Gần nhất {formatDate(entry.lastAttemptAt)}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-slate-200 pt-3 border-t border-slate-100">
                  <div className="pr-2.5">
                    <div className="text-[11px] font-medium text-slate-500">Điểm xếp hạng</div>
                    <div className="font-mono tabular-nums text-xl font-extrabold text-amber-700 mt-0.5">
                      {entry.rankingScore.toFixed(1)}
                    </div>
                  </div>
                  <div className="px-2.5">
                    <div className="text-[11px] font-medium text-slate-500">Điểm TB</div>
                    <div className="font-mono tabular-nums text-xl font-bold text-blue-700 mt-0.5">
                      {entry.averageScore.toFixed(2)}
                    </div>
                  </div>
                  <div className="pl-2.5">
                    <div className="text-[11px] font-medium text-slate-500">Cao nhất</div>
                    <div className="font-mono tabular-nums text-xl font-bold text-slate-900 mt-0.5">
                      {entry.bestScore.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Leaderboard Table */}
      {!loading && !error && entries.length > 0 && (
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4 w-20 text-center">Hạng</th>
                  <th className="py-3.5 px-4">Thành viên</th>
                  <th className="py-3.5 px-4 text-right">Điểm XH</th>
                  <th className="py-3.5 px-4 text-right">Điểm TB</th>
                  <th className="py-3.5 px-4 text-right">Số lần thi</th>
                  <th className="py-3.5 px-4 text-right hidden sm:table-cell">Cao nhất</th>
                  <th className="py-3.5 px-4 text-right hidden md:table-cell">Tổng thời gian</th>
                  <th className="py-3.5 px-4 text-right hidden lg:table-cell">Lần thi gần nhất</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {entries.map((entry) => (
                  <tr
                    key={entry.userId}
                    className={`transition-colors ${
                      entry.isCurrentUser ? 'bg-blue-50/70' : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <td className="py-3.5 px-4 text-center font-mono tabular-nums font-bold">
                      {entry.rank <= 3 ? (
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold ${
                            entry.rank === 1
                              ? 'bg-amber-100 text-amber-800'
                              : entry.rank === 2
                              ? 'bg-slate-200 text-slate-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}
                        >
                          #{entry.rank}
                        </span>
                      ) : (
                        <span className="text-slate-500">#{entry.rank}</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3 min-w-0">
                        {renderAvatar(entry, 'w-8 h-8 text-xs')}
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900 truncate flex items-center gap-2">
                            <span className="truncate">{entry.displayName}</span>
                            {entry.isCurrentUser && (
                              <span className="text-[11px] font-bold text-blue-700 shrink-0">
                                (Bạn)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-extrabold text-amber-700 text-base">
                      {entry.rankingScore.toFixed(1)}
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-bold text-blue-700">
                      {entry.averageScore.toFixed(2)}
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-700">
                      {entry.totalAttempts}
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-emerald-700 hidden sm:table-cell">
                      <span className="inline-flex items-center gap-1 justify-end">
                        <Award className="w-3.5 h-3.5 text-emerald-600" />
                        {entry.bestScore.toFixed(2)}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-xs text-slate-500 hidden md:table-cell">
                      <span className="inline-flex items-center gap-1 justify-end">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {formatDuration(entry.totalTimeSeconds)}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right tabular-nums text-xs text-slate-500 hidden lg:table-cell">
                      {formatDate(entry.lastAttemptAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaderboardView;
