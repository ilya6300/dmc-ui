import type { ControlMetrics, ScaleSizeKey, SizeScale } from "./metrics";
import { controlSizes, rootMetrics } from "./metrics";
import { resolveTheme } from "./resolve-theme";
import type { ThemeUpdate } from "./theme-update";
import { getThemeColors, type ThemeChoice, type ThemeColors, type ThemeName } from "./themes";

export type ThemeStoreSnapshot = {
  preference: ThemeChoice;
  systemTheme: "light" | "dark";
  colorOverride: Partial<ThemeColors> | undefined;
};

export type BuiltThemeSnapshot = {
  theme: ThemeName;
  preference: ThemeChoice;
  setTheme: (next: ThemeUpdate) => void;
  colors: ThemeColors;
  spacing: SizeScale;
  padding: SizeScale;
  margin: SizeScale;
  radius: SizeScale;
  fontSize: SizeScale;
  sizes: Record<ScaleSizeKey, ControlMetrics>;
};

export function buildThemeSnapshot(
  storeSnapshot: ThemeStoreSnapshot,
  setTheme: (next: ThemeUpdate) => void,
): BuiltThemeSnapshot {
  const theme = resolveTheme(storeSnapshot.preference, storeSnapshot.systemTheme);
  const baseColors = getThemeColors(theme);
  return {
    theme,
    preference: storeSnapshot.preference,
    setTheme,
    colors: storeSnapshot.colorOverride
      ? { ...baseColors, ...storeSnapshot.colorOverride }
      : baseColors,
    spacing: rootMetrics.spacing,
    padding: rootMetrics.padding,
    margin: rootMetrics.margin,
    radius: rootMetrics.radius,
    fontSize: rootMetrics.fontSize,
    sizes: controlSizes,
  };
}