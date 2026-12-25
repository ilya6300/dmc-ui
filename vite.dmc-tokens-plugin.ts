import type { Plugin } from "vite";
import { generateTailwindThemeCss, generateTokensCss } from "./src/shared/tokens/to-css";

export const VIRTUAL_DMC_TOKENS_CSS = "virtual:dmc-tokens.css";
const RESOLVED_TOKENS_ID = "\0virtual:dmc-tokens.css";

export const VIRTUAL_DMC_THEME_CSS = "virtual:dmc-theme.css";
const RESOLVED_THEME_ID = "\0virtual:dmc-theme.css";

const THEME_IMPORT_RE = /@import\s+["']virtual:dmc-theme\.css["']\s*;/g;
const TAILWIND_REF_RE = /@reference\s+["'][^"']*styles\/tailwind\.css["']\s*;/g;
const TAILWIND_REF_SHORT_RE = /@reference\s+["']\.\.\/tailwind\.css["']\s*;/g;

export function dmcTokensCssPlugin(): Plugin {
  return {
    name: "dmc-tokens-css",
    enforce: "pre",
    resolveId(source) {
      if (source === VIRTUAL_DMC_TOKENS_CSS) {
        return RESOLVED_TOKENS_ID;
      }
      if (source === VIRTUAL_DMC_THEME_CSS) {
        return RESOLVED_THEME_ID;
      }
      return undefined;
    },
    load(id) {
      if (id === RESOLVED_TOKENS_ID) {
        return generateTokensCss();
      }
      if (id === RESOLVED_THEME_ID) {
        return generateTailwindThemeCss();
      }
      return undefined;
    },
    transform(code, id) {
      if (!id.endsWith(".css")) {
        return undefined;
      }
      let next = code;
      let changed = false;
      if (THEME_IMPORT_RE.test(next)) {
        THEME_IMPORT_RE.lastIndex = 0;
        next = next.replace(THEME_IMPORT_RE, () => generateTailwindThemeCss());
        changed = true;
      }
      if (TAILWIND_REF_RE.test(next) || TAILWIND_REF_SHORT_RE.test(next)) {
        TAILWIND_REF_RE.lastIndex = 0;
        TAILWIND_REF_SHORT_RE.lastIndex = 0;
        const replacement = `@reference "tailwindcss";\n${generateTailwindThemeCss()}`;
        next = next.replace(TAILWIND_REF_RE, () => replacement);
        next = next.replace(TAILWIND_REF_SHORT_RE, () => replacement);
        changed = true;
      }
      return changed ? next : undefined;
    },
  };
}
