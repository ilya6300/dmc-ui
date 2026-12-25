import type { Preview } from "@storybook/react-vite";
import { useState, type ReactNode } from "react";
import { ThemeProvider } from "../src/shared/ui/theme-context";
import type { ThemeChoice } from "../src/shared/ui/theme-context";
import "../src/styles/tailwind.css";
import "virtual:dmc-tokens.css";
import "../src/styles/ds/theme.css";

type StoryThemeShellProps = {
  theme?: ThemeChoice;
  children?: ReactNode;
};

function StoryCanvas({ children }: { children?: ReactNode }) {
  return (
    <div
      className="bg-dmc-background text-dmc-text-primary"
      style={{
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
}

function StoryThemeShell({ theme: globalTheme, children }: StoryThemeShellProps) {
  const nextGlobalTheme = globalTheme ?? "light";
  const [theme, setTheme] = useState<ThemeChoice>(nextGlobalTheme);
  const [prevGlobalTheme, setPrevGlobalTheme] = useState<ThemeChoice>(nextGlobalTheme);

  // Синхронизация во время рендера (без запаздывания useEffect):
  // при смене темы в тулбаре локальная тема сразу становится темой тулбара.
  if (nextGlobalTheme !== prevGlobalTheme) {
    setPrevGlobalTheme(nextGlobalTheme);
    setTheme(nextGlobalTheme);
  }

  return (
    <ThemeProvider theme={theme} onThemeChange={setTheme}>
      <StoryCanvas>{children}</StoryCanvas>
    </ThemeProvider>
  );
}

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Светлая / тёмная / серая тема",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
          { value: "gray", title: "Gray" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => (
      <StoryThemeShell theme={context.globals.theme as ThemeChoice | undefined}>
        <Story />
      </StoryThemeShell>
    ),
  ],
  parameters: {
    options: {
      storySort: {
        order: ["Design System", ["Введение", "Box", "*"]],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      toc: true,
      /** Панель Code внизу на странице story (`?path=/story/...`). */
      codePanel: true,
      source: {
        type: "code",
        excludeDecorators: true,
      },
      canvas: {
        /** Блок исходника под превью на странице Docs. */
        sourceState: "shown",
      },
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
