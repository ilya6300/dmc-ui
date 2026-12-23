export const SIZE_KEYS = ["xs", "s", "m", "l", "xl"] as const;

export type SizeKey = (typeof SIZE_KEYS)[number];

export const FONT_FAMILY = '"Montserrat", sans-serif';

export type SizeTokenKey =
  | "spacing"
  | "padding"
  | "margin"
  | "borderRadius"
  | "fontSize"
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

export const SIZE_KEY_TO_CSS_VAR: Record<SizeTokenKey, string> = {
  spacing: "--dmc-spacing",
  padding: "--dmc-padding",
  margin: "--dmc-margin",
  borderRadius: "--dmc-border-radius",
  fontSize: "--dmc-font-size",
  fontScale: "--dmc-font-scale",
  controlMinHeight: "--dmc-control-min-height",
  controlPaddingY: "--dmc-control-padding-y",
  controlPaddingX: "--dmc-control-padding-x",
  controlFontSize: "--dmc-control-font-size",
  captionFontSize: "--dmc-caption-font-size",
  chipPaddingY: "--dmc-chip-padding-y",
  chipPaddingX: "--dmc-chip-padding-x",
  chipMinHeight: "--dmc-chip-min-height",
  chipFontSize: "--dmc-chip-font-size",
  gap: "--dmc-gap",
  iconSize: "--dmc-icon-size",
  toggleTrackW: "--dmc-toggle-track-w",
  toggleTrackH: "--dmc-toggle-track-h",
  toggleKnob: "--dmc-toggle-knob",
  toggleKnobTranslate: "--dmc-toggle-knob-translate",
  keypadMin: "--dmc-keypad-min",
};

export type SizeTokenSet = Record<SizeTokenKey, string>;

export const SIZE_TOKENS: Record<SizeKey, SizeTokenSet> = {
  xs: {
    spacing: "8px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "4px",
    fontSize: "14px",
    fontScale: "0.85",
    controlMinHeight: "34px",
    controlPaddingY: "7px",
    controlPaddingX: "10px",
    controlFontSize: "12px",
    captionFontSize: "10px",
    chipPaddingY: "7px",
    chipPaddingX: "12px",
    chipMinHeight: "26px",
    chipFontSize: "12px",
    gap: "7px",
    iconSize: "17px",
    toggleTrackW: "31px",
    toggleTrackH: "17px",
    toggleKnob: "13px",
    toggleKnobTranslate: "14px",
    keypadMin: "31px",
  },
  s: {
    spacing: "12px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "6px",
    fontSize: "14px",
    fontScale: "0.92",
    controlMinHeight: "37px",
    controlPaddingY: "7px",
    controlPaddingX: "11px",
    controlFontSize: "13px",
    captionFontSize: "11px",
    chipPaddingY: "7px",
    chipPaddingX: "13px",
    chipMinHeight: "28px",
    chipFontSize: "13px",
    gap: "7px",
    iconSize: "18px",
    toggleTrackW: "33px",
    toggleTrackH: "18px",
    toggleKnob: "14px",
    toggleKnobTranslate: "15px",
    keypadMin: "33px",
  },
  m: {
    spacing: "16px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "8px",
    fontSize: "16px",
    fontScale: "1",
    controlMinHeight: "40px",
    controlPaddingY: "8px",
    controlPaddingX: "12px",
    controlFontSize: "14px",
    captionFontSize: "12px",
    chipPaddingY: "8px",
    chipPaddingX: "14px",
    chipMinHeight: "30px",
    chipFontSize: "14px",
    gap: "8px",
    iconSize: "20px",
    toggleTrackW: "36px",
    toggleTrackH: "20px",
    toggleKnob: "16px",
    toggleKnobTranslate: "16px",
    keypadMin: "36px",
  },
  l: {
    spacing: "24px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "12px",
    fontSize: "18px",
    fontScale: "1.08",
    controlMinHeight: "43px",
    controlPaddingY: "9px",
    controlPaddingX: "13px",
    controlFontSize: "15px",
    captionFontSize: "13px",
    chipPaddingY: "9px",
    chipPaddingX: "15px",
    chipMinHeight: "32px",
    chipFontSize: "15px",
    gap: "9px",
    iconSize: "22px",
    toggleTrackW: "39px",
    toggleTrackH: "22px",
    toggleKnob: "18px",
    toggleKnobTranslate: "17px",
    keypadMin: "39px",
  },
  xl: {
    spacing: "32px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "16px",
    fontSize: "20px",
    fontScale: "1.16",
    controlMinHeight: "46px",
    controlPaddingY: "9px",
    controlPaddingX: "14px",
    controlFontSize: "16px",
    captionFontSize: "14px",
    chipPaddingY: "9px",
    chipPaddingX: "16px",
    chipMinHeight: "35px",
    chipFontSize: "16px",
    gap: "9px",
    iconSize: "23px",
    toggleTrackW: "42px",
    toggleTrackH: "23px",
    toggleKnob: "19px",
    toggleKnobTranslate: "19px",
    keypadMin: "42px",
  },
};