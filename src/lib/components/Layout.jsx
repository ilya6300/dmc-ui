import React, { useEffect, useState } from "react";
import { joinClass } from "./joinClass";
import { mergeStyle } from "./tokens";

/**
 * Колонка контента страницы с опциональной входной анимацией и поддержкой `header` + `Outlet`.
 * На десктопе `header` располагается слева, на мобильных — сверху (бургер-меню).
 */
export function Layout({
  header,
  outlet,
  children,
  className,
  style,
  contentStyle,
  animate = false,
  ...rest
}) {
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
  const content = outlet !== undefined ? outlet : children;

  if (header) {
    return (
      <div
        className={joinClass("dmc-ui-layout-shell", className)}
        style={mergeStyle(undefined, style)}
        {...rest}
      >
        <div className="dmc-ui-layout-header">{header}</div>
        <main
          className="dmc-ui-layout dmc-ui-layout-content"
          data-animate={animateState}
          style={mergeStyle(undefined, contentStyle)}
        >
          {content}
        </main>
      </div>
    );
  }

  return (
    <div
      className={joinClass("dmc-ui-layout", className)}
      data-animate={animateState}
      style={mergeStyle(undefined, style)}
      {...rest}
    >
      {content}
    </div>
  );
}
