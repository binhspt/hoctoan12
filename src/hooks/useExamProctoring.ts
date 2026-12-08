import { useState, useEffect, useRef, useCallback } from 'react';

export interface UseExamProctoringOptions {
  active: boolean;
  maxExits?: number;
  onDisqualified: (exitCount: number, reason: string) => void;
}

export interface UseExamProctoringReturn {
  exitCount: number;
  maxExits: number;
  warningOpen: boolean;
  isLocked: boolean;
  lockReason: string | null;
  lastTriggerLabel: string;
  isFullscreen: boolean;
  fullscreenSupported: boolean;
  acknowledgeWarning: () => void;
  resetProctoring: () => void;
  toggleFullscreen: () => Promise<void>;
  exitFullscreenSafely: () => Promise<void>;
}

export function useExamProctoring({
  active,
  maxExits = 2,
  onDisqualified,
}: UseExamProctoringOptions): UseExamProctoringReturn {
  const [exitCount, setExitCount] = useState(0);
  const [warningOpen, setWarningOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [lockReason, setLockReason] = useState<string | null>(null);
  const [lastTriggerLabel, setLastTriggerLabel] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeRef = useRef(active);
  const exitCountRef = useRef(0);
  const lastEventTimeRef = useRef(0);
  const suppressUntilRef = useRef(0);
  const disqualifiedRef = useRef(false);
  const wasFullscreenRef = useRef(false);
  const onDisqualifiedRef = useRef(onDisqualified);
  const blurTimerRef = useRef<number | null>(null);

  activeRef.current = active;
  onDisqualifiedRef.current = onDisqualified;

  const fullscreenSupported =
    typeof document !== 'undefined' &&
    typeof document.documentElement?.requestFullscreen === 'function';

  const registerExit = useCallback(
    (reasonLabel: string) => {
      if (!activeRef.current || disqualifiedRef.current) return;
      const now = Date.now();
      if (now < suppressUntilRef.current) return;
      // Gộp các sự kiện trùng (vd blur + visibilitychange cùng lúc) trong 1.5 giây
      if (now - lastEventTimeRef.current < 1500) return;

      lastEventTimeRef.current = now;
      const nextCount = exitCountRef.current + 1;
      exitCountRef.current = nextCount;
      setExitCount(nextCount);
      setLastTriggerLabel(reasonLabel);

      if (nextCount < maxExits) {
        setWarningOpen(true);
      } else {
        disqualifiedRef.current = true;
        setWarningOpen(false);
        const fullReason = `Hệ thống đã tự động khóa và hủy bài thi do thoát màn hình lần thứ ${nextCount} (${reasonLabel}). Bài thi không được tính điểm.`;
        setIsLocked(true);
        setLockReason(fullReason);
        onDisqualifiedRef.current(nextCount, fullReason);
      }
    },
    [maxExits]
  );

  const resetProctoring = useCallback(() => {
    if (blurTimerRef.current !== null) {
      window.clearTimeout(blurTimerRef.current);
      blurTimerRef.current = null;
    }
    exitCountRef.current = 0;
    lastEventTimeRef.current = 0;
    suppressUntilRef.current = 0;
    disqualifiedRef.current = false;
    wasFullscreenRef.current = Boolean(typeof document !== 'undefined' && document.fullscreenElement);
    setExitCount(0);
    setWarningOpen(false);
    setIsLocked(false);
    setLockReason(null);
    setLastTriggerLabel('');
  }, []);

  const acknowledgeWarning = useCallback(() => {
    suppressUntilRef.current = Date.now() + 300;
    setWarningOpen(false);
  }, []);

  const exitFullscreenSafely = useCallback(async () => {
    suppressUntilRef.current = Date.now() + 1200;
    wasFullscreenRef.current = false;
    try {
      if (typeof document !== 'undefined' && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Bỏ qua nếu trình duyệt/iframe không cho phép
    }
    setIsFullscreen(false);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        suppressUntilRef.current = Date.now() + 1000;
        await document.documentElement.requestFullscreen();
        wasFullscreenRef.current = true;
        setIsFullscreen(true);
      } else {
        await exitFullscreenSafely();
      }
    } catch {
      // Trong một số môi trường nhúng iframe, requestFullscreen có thể bị hạn chế
    }
  }, [exitFullscreenSafely]);

  useEffect(() => {
    if (!active) {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
      return;
    }

    wasFullscreenRef.current = Boolean(document.fullscreenElement);
    setIsFullscreen(Boolean(document.fullscreenElement));

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        registerExit('chuyển sang tab hoặc cửa sổ khác');
      }
    };

    const handleWindowBlur = () => {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
      }
      blurTimerRef.current = window.setTimeout(() => {
        if (!activeRef.current) return;
        if (document.visibilityState === 'hidden' || !document.hasFocus()) {
          registerExit('rời khỏi màn hình làm bài');
        }
      }, 150);
    };

    const handleWindowFocus = () => {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
    };

    const handleFullscreenChange = () => {
      const nowFull = Boolean(document.fullscreenElement);
      setIsFullscreen(nowFull);
      if (wasFullscreenRef.current && !nowFull) {
        wasFullscreenRef.current = false;
        registerExit('thoát chế độ toàn màn hình');
      } else if (nowFull) {
        wasFullscreenRef.current = true;
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!activeRef.current || disqualifiedRef.current) return;
      e.preventDefault();
      e.returnValue = '';
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [active, registerExit]);

  return {
    exitCount,
    maxExits,
    warningOpen,
    isLocked,
    lockReason,
    lastTriggerLabel,
    isFullscreen,
    fullscreenSupported,
    acknowledgeWarning,
    resetProctoring,
    toggleFullscreen,
    exitFullscreenSafely,
  };
}
