import { useEffect, useState, type CSSProperties } from "react";

export const LAYOUT_CONTENT_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px",
};

const ENTER_TRANSITION = "transform 0.6s ease, opacity 0.6s ease";

const ENTER_FROM: CSSProperties = {
  transform: "translateX(100%)",
  opacity: 0.92,
};

const ENTER_TO: CSSProperties = {
  transform: "translateX(0)",
  opacity: 1,
  transition: ENTER_TRANSITION,
};

/** Входная анимация колонки контента (legacy `animation_move_list`). */
export function useEnterMotion(animate: boolean): CSSProperties | null {
  const [entered, setEntered] = useState(!animate);

  useEffect(() => {
    if (!animate) {
      return undefined;
    }

    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      setEntered(true);
      return undefined;
    }

    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  if (!animate) {
    return null;
  }
  if (!entered) {
    return { ...ENTER_FROM, transition: ENTER_TRANSITION };
  }
  return ENTER_TO;
}