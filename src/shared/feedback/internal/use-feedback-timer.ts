import { useCallback, useEffect, useRef, useState } from "react";

type UseFeedbackTimerOptions = {
  life?: number;
  sticky?: boolean;
  pauseOnHover?: boolean;
  showProgress?: boolean;
  onDismiss: () => void;
};

export function useFeedbackTimer({
  life,
  sticky = false,
  pauseOnHover = false,
  showProgress = false,
  onDismiss,
}: UseFeedbackTimerOptions) {
  const [visible, setVisible] = useState(true);
  const [progressRatio, setProgressRatio] = useState(1);
  const remainingMsRef = useRef(0);
  const timerIdRef = useRef<number | null>(null);
  const deadlineRef = useRef<number | null>(null);
  const lifeTotalRef = useRef(0);
  const pausedRef = useRef(false);

  const dismiss = useCallback(() => {
    setVisible(false);
    onDismiss();
  }, [onDismiss]);

  const clearTimer = useCallback(() => {
    if (timerIdRef.current != null) {
      window.clearTimeout(timerIdRef.current);
      timerIdRef.current = null;
    }
    deadlineRef.current = null;
  }, []);

  const scheduleDismiss = useCallback(
    (ms: number) => {
      clearTimer();
      if (ms <= 0) {
        dismiss();
        return;
      }
      remainingMsRef.current = ms;
      lifeTotalRef.current = life ?? ms;
      deadlineRef.current = Date.now() + ms;
      timerIdRef.current = window.setTimeout(() => {
        dismiss();
      }, ms);
    },
    [clearTimer, dismiss, life],
  );

  useEffect(() => {
    if (sticky || life == null || life <= 0) {
      return undefined;
    }
    remainingMsRef.current = life;
    lifeTotalRef.current = life;
    scheduleDismiss(life);
    return () => {
      clearTimer();
    };
  }, [clearTimer, life, scheduleDismiss, sticky]);

  useEffect(() => {
    if (!showProgress || sticky || life == null || life <= 0 || pausedRef.current) {
      return undefined;
    }
    let raf = 0;
    const tick = () => {
      const deadline = deadlineRef.current;
      const total = lifeTotalRef.current;
      if (deadline == null || total <= 0) {
        return;
      }
      const left = Math.max(0, deadline - Date.now());
      setProgressRatio(left / total);
      if (left > 0) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
    };
  }, [life, showProgress, sticky]);

  const handlePause = useCallback(() => {
    if (!pauseOnHover || sticky || life == null || life <= 0) {
      return;
    }
    pausedRef.current = true;
    if (deadlineRef.current != null) {
      remainingMsRef.current = Math.max(0, deadlineRef.current - Date.now());
    }
    clearTimer();
  }, [clearTimer, life, pauseOnHover, sticky]);

  const handleResume = useCallback(() => {
    if (!pauseOnHover || sticky || life == null || life <= 0) {
      return;
    }
    pausedRef.current = false;
    scheduleDismiss(remainingMsRef.current);
  }, [life, pauseOnHover, scheduleDismiss, sticky]);

  const showProgressBar = showProgress && life != null && life > 0 && !sticky;

  return {
    visible,
    dismiss,
    progressRatio,
    handlePause,
    handleResume,
    showProgressBar,
  };
}