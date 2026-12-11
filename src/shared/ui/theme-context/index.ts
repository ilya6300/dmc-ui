import { themes } from "../../internal/theme/themes";

export { ThemeProvider } from "./theme-provider";
export type { ThemeProviderProps } from "./theme-provider";
export { useTheme } from "../../hooks/use-theme";
export type { ThemeContextValue, ThemeUpdate } from "../../context/theme-types";

/**
 * Снимок светлой палитры (не реагирует на ThemeProvider).
 * Для текущей темы в компонентах: `useTheme().colors`.
 */
export const tokens = themes.light;

export {
  themes,
  getThemeColors,
  MAST_BLUE,
  LIGHT_GREY,
  THEME_OPTIONS,
} from "../../internal/theme/themes";
export type { ThemeChoice, ThemeColors, ThemeName } from "../../internal/theme/themes";
export { controlSizes, rootMetrics } from "../../internal/theme/metrics";
export type { ControlMetrics, RootMetrics, ScaleSizeKey, SizeScale } from "../../internal/theme/metrics";
export {
  FONT_SCALE,
  getFontScale,
  LEGACY_M_TOKENS,
  resolveSize,
  scalePx,
  SIZE_KEYS,
} from "../../internal/theme/sizes";
export type { SizeName } from "../../internal/theme/sizes";
export { mergeStyle, type StyleArg } from "../../lib/merge-style";