import React from "react";
import { mergeStyle } from "./tokens";
import { useTheme } from "./ThemeContext.jsx";
import { resolveSize } from "./sizes.js";

/** Контейнер с рамкой и заголовком поверх верхней акцентной границы. */
export function ContainerBorderTitle({
  title,
  children,
  size,
  style,
  ...rest
}) {
  const { colors } = useTheme();
  const resolvedSize = resolveSize(size);

  return (
    <div
      className="dmc-ui-container-border-title"
      data-dmc-size={resolvedSize}
      style={mergeStyle({ color: colors.textPrimary }, style)}
      {...rest}
    >
      {title ? (
        <span className="dmc-ui-container-border-title-label">{title}</span>
      ) : null}
      {children}
    </div>
  );
}
