import { COLOR_KEY_TO_CSS_VAR, THEME_PALETTES, type ThemeColorKey, type ThemeId } from "./colors";
import {
  FONT_FAMILY,
  SIZE_KEY_TO_CSS_VAR,
  SIZE_KEYS,
  SIZE_TOKENS,
  type SizeKey,
  type SizeTokenKey,
} from "./sizes";

function declsFromRecord(
  record: Record<string, string>,
  map: Record<string, string>,
): string[] {
  return Object.entries(map).map(([key, cssVar]) => {
    const value = record[key];
    return value != null ? `  ${cssVar}: ${value};` : null;
  }).filter((line): line is string => line != null);
}

function themeDecls(themeId: ThemeId): string[] {
  const palette = THEME_PALETTES[themeId];
  return declsFromRecord(palette, COLOR_KEY_TO_CSS_VAR);
}

function sizeDecls(sizeId: SizeKey): string[] {
  const tokens = SIZE_TOKENS[sizeId];
  return declsFromRecord(tokens, SIZE_KEY_TO_CSS_VAR);
}

function block(selector: string, lines: string[]): string {
  if (lines.length === 0) return "";
  return `${selector} {\n${lines.join("\n")}\n}\n`;
}

/** Компиляция токенов темы и шкалы размеров в CSS. */
export function generateTokensCss(): string {
  const rootLines = [`  --dmc-font-family: ${FONT_FAMILY};`, ...themeDecls("light"), ...sizeDecls("m")];

  const parts: string[] = [
    block(":root", rootLines),
    block('html.light, [data-dmc-theme="light"]', themeDecls("light")),
    block('html.dark, [data-dmc-theme="dark"]', themeDecls("dark")),
    block('html.gray, [data-dmc-theme="gray"]', themeDecls("gray")),
  ];

  for (const sizeId of SIZE_KEYS) {
    if (sizeId === "m") {
      parts.push(block(':root, [data-dmc-size="m"], .size-m', sizeDecls("m")));
    } else {
      parts.push(block(`[data-dmc-size="${sizeId}"], .size-${sizeId}`, sizeDecls(sizeId)));
    }
  }

  return parts.join("\n");
}

const DMC_COLOR_VAR_PREFIX = "--dmc-color-";

/**
 * Базовые не-цветовые токены DMC → переменные темы Tailwind 4.
 * Слева — имя переменной в `@theme inline`, справа — базовая переменная `--dmc-*`,
 * значение которой задаёт `generateTokensCss()` (меняется через data-dmc-size / data-dmc-theme).
 */
const DMC_THEME_TOKEN_MAP: ReadonlyArray<readonly [themeVar: string, dmcVar: string]> = [
  ["--font-dmc", "--dmc-font-family"],
  ["--text-dmc-base", "--dmc-font-size"],
  ["--text-dmc-control", "--dmc-control-font-size"],
  ["--text-dmc-caption", "--dmc-caption-font-size"],
  ["--text-dmc-chip", "--dmc-chip-font-size"],
  ["--radius-dmc", "--dmc-border-radius"],
  ["--shadow-dmc-focus", "--dmc-focus-ring"],
  ["--spacing-dmc", "--dmc-spacing"],
  ["--spacing-dmc-padding", "--dmc-padding"],
  ["--spacing-dmc-margin", "--dmc-margin"],
  ["--spacing-dmc-gap", "--dmc-gap"],
  ["--spacing-dmc-control-h", "--dmc-control-min-height"],
  ["--spacing-dmc-control-py", "--dmc-control-padding-y"],
  ["--spacing-dmc-control-px", "--dmc-control-padding-x"],
  ["--spacing-dmc-chip-py", "--dmc-chip-padding-y"],
  ["--spacing-dmc-chip-px", "--dmc-chip-padding-x"],
  ["--spacing-dmc-chip-h", "--dmc-chip-min-height"],
  ["--spacing-dmc-icon", "--dmc-icon-size"],
  ["--spacing-dmc-toggle-w", "--dmc-toggle-track-w"],
  ["--spacing-dmc-toggle-h", "--dmc-toggle-track-h"],
  ["--spacing-dmc-toggle-knob", "--dmc-toggle-knob"],
  ["--spacing-dmc-toggle-translate", "--dmc-toggle-knob-translate"],
  ["--spacing-dmc-keypad", "--dmc-keypad-min"],
];

/** Генерация полного блока `@theme inline` для Tailwind 4 из базовых токенов DMC (цвета, шрифт, размеры, радиус, тень фокуса). */
export function generateTailwindThemeCss(): string {
  const lines = Object.values(COLOR_KEY_TO_CSS_VAR)
    .filter((cssVar) => cssVar.startsWith(DMC_COLOR_VAR_PREFIX))
    .map((cssVar) => {
      const name = cssVar.slice(DMC_COLOR_VAR_PREFIX.length);
      return `  --color-dmc-${name}: var(${cssVar});`;
    });
  for (const [themeVar, dmcVar] of DMC_THEME_TOKEN_MAP) {
    lines.push(`  ${themeVar}: var(${dmcVar});`);
  }
  return block("@theme inline", lines);
}

export type { ThemeColorKey, ThemeId, SizeKey, SizeTokenKey };