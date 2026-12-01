import React, { useEffect, useState } from "react";
import { mergeStyle } from "./tokens";

/** Колонка контента страницы с опциональной входной анимацией. */
export function Layout({ children, style, animate = false, ...rest }) {
  const [entered, setEntered] = useState(!animate);

  useEffect(() => {
    if (!animate) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      setEntered(true);
      return;
    }

    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  const animateState = animate ? (entered ? "entered" : "entering") : undefined;

  return (
    <div
      className="dmc-ui-layout"
      data-animate={animateState}
      style={mergeStyle(undefined, style)}
      {...rest}
    >
      {children}
    </div>
  );
}
