export const BRAND_COLORS = {
  blueLg: "#2196f3",
  blue: "#236192",
  yellow: "#f0b323",
  error: "#df2727",
  green: "#3cab42",
} as const;

export type ThemeId = "light" | "dark" | "gray";

export type ThemeColorKey =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "background"
  | "surface"
  | "textPrimary"
  | "textSecondary"
  | "textSuccess"
  | "textWarning"
  | "textError"
  | "border"
  | "toggleTrackOff"
  | "knob"
  | "inputTextPrimary"
  | "inputTextMuted"
  | "focusBg"
  | "chipIdleBorder"
  | "chipIdleText"
  | "focusRing"
  | "cardShadowColor";

export const COLOR_KEY_TO_CSS_VAR: Record<ThemeColorKey, string> = {
  primary: "--dmc-color-primary",
  secondary: "--dmc-color-secondary",
  success: "--dmc-color-success",
  warning: "--dmc-color-warning",
  error: "--dmc-color-error",
  background: "--dmc-color-background",
  surface: "--dmc-color-surface",
  textPrimary: "--dmc-color-text-primary",
  textSecondary: "--dmc-color-text-secondary",
  textSuccess: "--dmc-color-text-success",
  textWarning: "--dmc-color-text-warning",
  textError: "--dmc-color-text-error",
  border: "--dmc-color-border",
  toggleTrackOff: "--dmc-color-toggle-track-off",
  knob: "--dmc-color-knob",
  inputTextPrimary: "--dmc-color-input-text-primary",
  inputTextMuted: "--dmc-color-input-text-muted",
  focusBg: "--dmc-color-focus-bg",
  chipIdleBorder: "--dmc-color-chip-idle-border",
  chipIdleText: "--dmc-color-chip-idle-text",
  focusRing: "--dmc-focus-ring",
  cardShadowColor: "--dmc-card-shadow-color",
};

const SHARED_BRAND = {
  primary: BRAND_COLORS.blueLg,
  secondary: BRAND_COLORS.blue,
  success: BRAND_COLORS.green,
  warning: BRAND_COLORS.yellow,
  error: BRAND_COLORS.error,
  knob: "#ffffff",
  textSuccess: "#ffffff",
  textWarning: "#ffffff",
  textError: "#ffffff",
} satisfies Partial<Record<ThemeColorKey, string>>;

export const THEME_PALETTES: Record<ThemeId, Record<ThemeColorKey, string>> = {
  light: {
    ...SHARED_BRAND,
    background: "#ffffff",
    surface: "#ffffff",
    textPrimary: "#1e293b",
    textSecondary: "#64748b",
    border: "#e2e8f0",
    toggleTrackOff: "#cbd5e1",
    inputTextPrimary: "#1e293b",
    inputTextMuted: "#64748b",
    focusBg: "#f0f7ff",
    chipIdleBorder: "#cbd5e1",
    chipIdleText: "#1e293b",
    focusRing: "0 0 0 3px rgba(33, 150, 243, 0.15)",
    cardShadowColor: "rgba(0, 0, 0, 0.25)",
  },
  dark: {
    ...SHARED_BRAND,
    background: "#121212",
    surface: "#1e1e1e",
    textPrimary: "rgb(233, 233, 233)",
    textSecondary: "rgb(233, 233, 233)",
    border: "#383838",
    toggleTrackOff: "#475569",
    inputTextPrimary: "#ffffff",
    inputTextMuted: "#b3b3b3",
    focusBg: "#1e3a5f",
    chipIdleBorder: "#475569",
    chipIdleText: "rgb(233, 233, 233)",
    focusRing: "0 0 0 3px rgba(33, 150, 243, 0.25)",
    cardShadowColor: "rgba(0, 0, 0, 0.45)",
  },
  gray: {
    ...SHARED_BRAND,
    background: "#3c3c3d",
    surface: "#94a3b8",
    textPrimary: "#f8fafc",
    textSecondary: "#e2e8f0",
    border: "#475569",
    toggleTrackOff: "#475569",
    inputTextPrimary: "#ffffff",
    inputTextMuted: "#cbd5e1",
    focusBg: "#334155",
    chipIdleBorder: "#475569",
    chipIdleText: "#f8fafc",
    focusRing: "0 0 0 3px rgba(33, 150, 243, 0.22)",
    cardShadowColor: "rgba(0, 0, 0, 0.35)",
  },
};