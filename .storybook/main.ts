import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";
import viteConfig from "../vite.config.ts";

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
    // Только define и alias — полный viteConfig дублирует @vitejs/plugin-react и ломает preview.
    return mergeConfig(config, {
      define: viteConfig.define,
      resolve: viteConfig.resolve,
    });
  },
};

export default config;