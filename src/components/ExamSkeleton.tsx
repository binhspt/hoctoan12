import React from 'react';

interface ExamSkeletonProps {
  title?: string;
  subtitle?: string;
}

/**
 * Layout-preserving 2-column skeleton matching the 22-question exam workspace
 * so loading and KaTeX font initialization never trigger vertical/horizontal jumps.
 */
export const ExamSkeleton: React.FC<ExamSkeletonProps> = ({
  title = 'Đang tải đề kiểm tra & chuẩn bị công thức toán...',
  subtitle = 'Hệ thống đang đồng bộ phông chữ KaTeX để hiển thị công thức chính xác, không xô lệch.',
}) => {
  return (
    <div className="space-y-5" aria-busy="true" aria-label={title}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left primary exam column */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          {/* Dark header matching live exam banner */}
          <div className="rounded-2xl bg-slate-950 text-white px-6 py-5 border border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <p className="text-xs text-amber-300 font-semibold">{title}</p>
                <p className="text-xs sm:text-sm text-slate-300">{subtitle}</p>
              </div>
              <div className="w-7 h-7 border-2 border-blue-400 border-t-transparent rounded-full animate-spin shrink-0" />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-800">
              <div className="h-8 w-36 rounded-lg bg-slate-800 animate-pulse" />
              <div className="h-8 w-32 rounded-lg bg-slate-800 animate-pulse" />
              <div className="h-8 w-36 rounded-lg bg-slate-800 animate-pulse" />
            </div>
          </div>

          {/* Question card matching min-h-[380px] live card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="p-6 sm:p-8 space-y-6 min-h-[420px]">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="h-6 w-24 rounded-lg bg-slate-200 animate-pulse" />
                  <div className="h-4 w-32 rounded bg-slate-100 animate-pulse" />
                </div>
                <div className="h-4 w-24 rounded bg-slate-100 animate-pulse" />
              </div>

              {/* Question stem lines */}
              <div className="space-y-3">
                <div className="h-5 w-11/12 rounded bg-slate-200/80 animate-pulse" />
                <div className="h-5 w-3/4 rounded bg-slate-200/70 animate-pulse" />
              </div>

              {/* 4 option rows */}
              <div className="grid grid-cols-1 gap-3 pt-1">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/40 flex items-center gap-3.5 min-h-[62px]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-200 animate-pulse shrink-0" />
                    <div className="h-4 w-2/5 rounded bg-slate-200/80 animate-pulse" />
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
              <div className="h-9 w-28 rounded-xl bg-slate-200/80 animate-pulse" />
              <div className="h-9 w-28 rounded-xl bg-blue-200/80 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Right sticky 22-question navigator skeleton */}
        <aside className="lg:col-span-4 xl:col-span-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs p-5 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-28 rounded bg-slate-200 animate-pulse" />
              <div className="h-3.5 w-14 rounded bg-slate-200 animate-pulse" />
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100" />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="h-3 w-28 rounded bg-slate-200 animate-pulse" />
              <div className="grid grid-cols-6 gap-1.5">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="h-9 rounded-lg bg-slate-100 animate-pulse" />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="h-3 w-24 rounded bg-slate-200 animate-pulse" />
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-9 rounded-lg bg-slate-100 animate-pulse" />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="h-3 w-28 rounded bg-slate-200 animate-pulse" />
              <div className="grid grid-cols-6 gap-1.5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-9 rounded-lg bg-slate-100 animate-pulse" />
                ))}
              </div>
            </div>
          </div>

          <div className="h-10 w-full rounded-xl bg-slate-200 animate-pulse" />
        </aside>
      </div>
    </div>
  );
};

export default ExamSkeleton;
