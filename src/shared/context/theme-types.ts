import type { ControlMetrics, ScaleSizeKey, SizeScale } from "../internal/theme/metrics";
import type { ThemeChoice, ThemeColors, ThemeName } from "../internal/theme/themes";
import type { ThemeUpdate } from "../internal/theme/theme-update";

export type { ThemeUpdate } from "../internal/theme/theme-update";

export type ThemeContextValue = {
  /** Разрешённая палитра: light, dark или gray. */
  theme: ThemeName;
  /** Выбранный пункт, включая system. */
  preference: ThemeChoice;
  setTheme: (next: ThemeUpdate) => void;
  colors: ThemeColors;
  /** Read-only из CSS (`--dmc-spacing` по data-dmc-size). */
  spacing: SizeScale;
  padding: SizeScale;
  margin: SizeScale;
  radius: SizeScale;
  fontSize: SizeScale;
  sizes: Record<ScaleSizeKey, ControlMetrics>;
};