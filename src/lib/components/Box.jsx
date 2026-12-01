import React from "react";

import { mergeStyle } from "./tokens";
import { getCardShadow } from "./themes.js";
import { useTheme } from "./ThemeContext.jsx";

/** Карточка контента. */
export function Box({ children, style, title, w, shadow = 12, ...rest }) {
  const { colors } = useTheme();

  return (
    <div
      className="dmc-ui-box"
      style={mergeStyle(
        w != null ? { width: w } : undefined,
        shadow !== 12 ? { boxShadow: getCardShadow(colors, shadow) } : undefined,
        style,
      )}
      {...rest}
    >
      {title ? <span className="dmc-ui-box-title">{title}</span> : null}
      {children}
    </div>
  );
}
