import type { StorybookConfig } from "@storybook/react-vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mergeConfig } from "vite";
import { dmcTokensCssPlugin } from "../vite.dmc-tokens-plugin.ts";

const storybookDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(storybookDir, "..");

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp",
  ],
  framework: "@storybook/react-vite",
  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: {
          "@": path.resolve(rootDir, "./src"),
          "#": path.resolve(rootDir, "."),
        },
      },
      plugins: [dmcTokensCssPlugin()],
    });
  },
};

export default config;