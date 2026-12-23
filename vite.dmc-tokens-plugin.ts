import type { Plugin } from "vite";
import { generateTokensCss } from "./src/shared/tokens/to-css";

export const VIRTUAL_DMC_TOKENS_CSS = "virtual:dmc-tokens.css";
const RESOLVED_VIRTUAL_ID = "\0virtual:dmc-tokens.css";

export function dmcTokensCssPlugin(): Plugin {
  return {
    name: "dmc-tokens-css",
    resolveId(source) {
      if (source === VIRTUAL_DMC_TOKENS_CSS) {
        return RESOLVED_VIRTUAL_ID;
      }
      return undefined;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        return generateTokensCss();
      }
      return undefined;
    },
  };
}