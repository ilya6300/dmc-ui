import React from "react";
import { mergeStyle } from "./tokens";

/** Обёртка страницы; оформление можно дополнить через `style`. */
export function Main({ children, style, ...rest }) {
  return (
    <div
      className="dmc-ui-main"
      style={mergeStyle(undefined, style)}
      {...rest}
    >
      {children}
    </div>
  );
}
