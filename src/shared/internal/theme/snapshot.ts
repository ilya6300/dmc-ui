import type { ThemeUpdate } from "./theme-update";
import { getThemeColors, type ThemeColors, type ThemeName } from "./themes";

export type ThemeStoreSnapshot = {
  theme: ThemeName;
};

export type BuiltThemeSnapshot = {
  theme: ThemeName;
  setTheme: (next: ThemeUpdate) => void;
  colors: ThemeColors;
};

export function buildThemeSnapshot(
  storeSnapshot: ThemeStoreSnapshot,
  setTheme: (next: ThemeUpdate) => void,
): BuiltThemeSnapshot {
  return {
    theme: storeSnapshot.theme,
    setTheme,
    colors: getThemeColors(storeSnapshot.theme),
  };
}