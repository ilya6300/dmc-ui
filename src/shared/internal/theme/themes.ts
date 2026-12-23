/** Палитры тем для useTheme().colors — из src/shared/tokens/colors.ts. */

import { THEME_PALETTES, type ThemeId } from "../../tokens/colors";

const CARD_SHADOW_OFFSET_Y = 4;

export type ThemeName = ThemeId;
export type ThemeChoice = ThemeName;

type SemanticColors = {
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  inputTextPrimary?: string;
  inputTextMuted?: string;
  border: string;
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  error: string;
  mastBlue: string;
  mastYellow: string;
  cardShadowColor: string;
  focusBg: string;
  toggleTrackOff: string;
  knob: string;
};

export type ThemeColors = Omit<SemanticColors, "inputTextPrimary" | "inputTextMuted"> & {
  cardShadow: string;
  mainBlue1: string;
  textMain: string;
  textMuted: string;
  bgCard: string;
  borderLight: string;
  lightGrey: string;
  borderInput: string;
  inputTextPrimary: string;
  inputTextMuted: string;
};

/** `shadow` — blur тени карточки в px; 0 — без тени. */
export function getCardShadow(
  colors: Pick<ThemeColors, "cardShadowColor">,
  shadow = 12,
): string {
  if (shadow === 0) return "none";
  const color = colors.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${CARD_SHADOW_OFFSET_Y}px ${shadow}px ${color}`;
}

function paletteToSemantic(themeId: ThemeId): SemanticColors {
  const palette = THEME_PALETTES[themeId];
  return {
    background: palette.background,
    surface: palette.surface,
    textPrimary: palette.textPrimary,
    textSecondary: palette.textSecondary,
    inputTextPrimary: palette.inputTextPrimary,
    inputTextMuted: palette.inputTextMuted,
    border: palette.border,
    primary: palette.primary,
    secondary: palette.secondary,
    success: palette.success,
    warning: palette.warning,
    error: palette.error,
    mastBlue: palette.secondary,
    mastYellow: palette.warning,
    cardShadowColor: palette.cardShadowColor,
    focusBg: palette.focusBg,
    toggleTrackOff: palette.toggleTrackOff,
    knob: palette.knob,
  };
}

function withLegacyAliases(semantic: SemanticColors): ThemeColors {
  return {
    ...semantic,
    cardShadow: getCardShadow(semantic, 12),
    mainBlue1: semantic.primary,
    textMain: semantic.textPrimary,
    textMuted: semantic.textSecondary,
    bgCard: semantic.surface,
    borderLight: `1px solid ${semantic.border}`,
    lightGrey: THEME_PALETTES.light.border,
    borderInput: semantic.border,
    inputTextPrimary: semantic.inputTextPrimary ?? semantic.textPrimary,
    inputTextMuted: semantic.inputTextMuted ?? semantic.textSecondary,
  };
}

function buildThemes(): Record<ThemeName, ThemeColors> {
  const out = {} as Record<ThemeName, ThemeColors>;
  for (const themeId of Object.keys(THEME_PALETTES) as ThemeId[]) {
    out[themeId] = withLegacyAliases(paletteToSemantic(themeId));
  }
  return out;
}

export const themes = buildThemes();

export const MAST_BLUE = themes.light?.primary ?? "#2196f3";
export const LIGHT_GREY = themes.light?.border ?? "#e2e8f0";

export const THEME_OPTIONS: { value: ThemeChoice; label: string }[] = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" },
];

export function getThemeColors(theme?: string): ThemeColors {
  if (theme && Object.hasOwn(themes, theme)) {
    return themes[theme as ThemeName];
  }
  return themes.light;
}