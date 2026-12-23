/** Метрики шкалы размеров — из src/shared/tokens/sizes.ts. */

import { SIZE_KEYS, SIZE_TOKENS, type SizeKey } from "../../tokens/sizes";

export type ScaleSizeKey = SizeKey;

export type SizeScale = Record<"base" | ScaleSizeKey, string>;

export type ControlMetricKey =
  | "fontScale"
  | "controlMinHeight"
  | "controlPaddingY"
  | "controlPaddingX"
  | "controlFontSize"
  | "captionFontSize"
  | "chipPaddingY"
  | "chipPaddingX"
  | "chipMinHeight"
  | "chipFontSize"
  | "gap"
  | "iconSize"
  | "toggleTrackW"
  | "toggleTrackH"
  | "toggleKnob"
  | "toggleKnobTranslate"
  | "keypadMin";

export type ControlMetrics = Record<ControlMetricKey, string>;

export type RootMetrics = {
  spacing: SizeScale;
  padding: SizeScale;
  margin: SizeScale;
  radius: SizeScale;
  fontSize: SizeScale;
};

function emptySizeScale(): SizeScale {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}

function fillMetricScale(
  pick: (tokens: (typeof SIZE_TOKENS)[SizeKey]) => string,
): SizeScale {
  const scale = emptySizeScale();
  for (const key of SIZE_KEYS) {
    scale[key] = pick(SIZE_TOKENS[key]);
  }
  scale.base = scale.m;
  return scale;
}

function toControlMetrics(tokens: (typeof SIZE_TOKENS)[SizeKey]): ControlMetrics {
  return {
    fontScale: tokens.fontScale,
    controlMinHeight: tokens.controlMinHeight,
    controlPaddingY: tokens.controlPaddingY,
    controlPaddingX: tokens.controlPaddingX,
    controlFontSize: tokens.controlFontSize,
    captionFontSize: tokens.captionFontSize,
    chipPaddingY: tokens.chipPaddingY,
    chipPaddingX: tokens.chipPaddingX,
    chipMinHeight: tokens.chipMinHeight,
    chipFontSize: tokens.chipFontSize,
    gap: tokens.gap,
    iconSize: tokens.iconSize,
    toggleTrackW: tokens.toggleTrackW,
    toggleTrackH: tokens.toggleTrackH,
    toggleKnob: tokens.toggleKnob,
    toggleKnobTranslate: tokens.toggleKnobTranslate,
    keypadMin: tokens.keypadMin,
  };
}

export const rootMetrics: RootMetrics = {
  spacing: fillMetricScale((t) => t.spacing),
  padding: fillMetricScale((t) => t.padding),
  margin: fillMetricScale((t) => t.margin),
  radius: fillMetricScale((t) => t.borderRadius),
  fontSize: fillMetricScale((t) => t.fontSize),
};

export const controlSizes: Record<ScaleSizeKey, ControlMetrics> = SIZE_KEYS.reduce(
  (acc, key) => {
    acc[key] = toControlMetrics(SIZE_TOKENS[key]);
    return acc;
  },
  {} as Record<ScaleSizeKey, ControlMetrics>,
);