import type { CSSProperties } from "react";

export type StyleArg = CSSProperties | false | null | undefined;

export function mergeStyle(...styles: StyleArg[]): CSSProperties {
  return Object.assign({}, ...styles.filter(Boolean));
}