import type { ThemeUpdate } from "../internal/theme/theme-update";
import type { ThemeColors, ThemeName } from "../internal/theme/themes";

export type { ThemeUpdate } from "../internal/theme/theme-update";

export type ThemeContextValue = {
  /** Палитра: light, dark или gray. */
  theme: ThemeName;
  setTheme: (next: ThemeUpdate) => void;
  colors: ThemeColors;
};