import React from "react";
import { mergeStyle } from "./tokens";

const VALID_DIRECTIONS = new Set(["row", "col"]);
const VALID_FLEX = new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly",
]);

function resolveDirection(direction) {
  return VALID_DIRECTIONS.has(direction) ? direction : "row";
}

function resolveFlex(key, fallback) {
  return VALID_FLEX.has(key) ? key : fallback;
}

/** Flex-строка или колонка для группировки контента (отступы и gap по умолчанию). */
export function Container({
  children,
  style,
  w,
  direction = "row",
  justify = "start",
  align = "stretch",
  gap = 10,
  ...rest
}) {
  return (
    <div
      className="dmc-ui-container"
      data-direction={resolveDirection(direction)}
      data-justify={resolveFlex(justify, "start")}
      data-align={resolveFlex(align, "stretch")}
      style={mergeStyle(
        gap !== 10 ? { gap } : undefined,
        w != null ? { width: w } : undefined,
        style,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
