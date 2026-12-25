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

/** Генерация блока `@theme inline` для Tailwind 4 из цветовых токенов `--dmc-color-*`. */
export function generateTailwindThemeCss(): string {
  const lines = Object.values(COLOR_KEY_TO_CSS_VAR)
    .filter((cssVar) => cssVar.startsWith(DMC_COLOR_VAR_PREFIX))
    .map((cssVar) => {
      const name = cssVar.slice(DMC_COLOR_VAR_PREFIX.length);
      return `  --color-dmc-${name}: var(${cssVar});`;
    });
  return block("@theme inline", lines);
}

export type { ThemeColorKey, ThemeId, SizeKey, SizeTokenKey };