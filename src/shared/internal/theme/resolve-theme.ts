import type { ThemeChoice, ThemeColors, ThemeName } from "./themes";

export const COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)";

export function readSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia(COLOR_SCHEME_QUERY).matches ? "dark" : "light";
}

export function resolveTheme(choice: ThemeChoice, systemTheme: "light" | "dark"): ThemeName {
  if (choice === "system") {
    return systemTheme;
  }
  return choice;
}

export function sameColorOverride(
  prev: Partial<ThemeColors> | undefined,
  next: Partial<ThemeColors> | undefined,
): boolean {
  if (prev === next) {
    return true;
  }
  if (!prev || !next) {
    return false;
  }
  const prevKeys = Object.keys(prev);
  const nextKeys = Object.keys(next);
  if (prevKeys.length !== nextKeys.length) {
    return false;
  }
  for (const key of nextKeys) {
    if (prev[key as keyof ThemeColors] !== next[key as keyof ThemeColors]) {
      return false;
    }
  }
  return true;
}