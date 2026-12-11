import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const styleCssText = readFileSync(path.join(rootDir, "style.css"), "utf8");
const scaleCssText = readFileSync(path.join(rootDir, "src/styles/ds/scale.css"), "utf8");

export default defineConfig({
  define: {
    __DMC_STYLE_CSS__: JSON.stringify(styleCssText),
    __DMC_SCALE_CSS__: JSON.stringify(scaleCssText),
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(rootDir, "./src"),
      "#": path.resolve(rootDir, "."),
    },
  },
  build: {
    lib: {
      entry: path.resolve(rootDir, "src/index.ts"),
      name: "DmcUi",
      fileName: "index",
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
    },
  },
});
