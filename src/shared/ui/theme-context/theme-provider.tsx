import { useLayoutEffect, type ReactNode } from "react";
import { themeStore } from "../../context/theme";
import { FeedbackHost } from "../../feedback/feedback-host";
import { useTheme } from "../../hooks/use-theme";
import type { ThemeChoice } from "../../internal/theme/themes";

const HTML_THEME_CLASSES = ["light", "dark", "gray"] as const;

export type ThemeProviderProps = {
  children?: ReactNode;
  theme?: ThemeChoice;
  onThemeChange?: (theme: ThemeChoice) => void;
  defaultTheme?: ThemeChoice;
};

export function ThemeProvider({
  children,
  theme: themeProp,
  onThemeChange,
  defaultTheme = "light",
}: ThemeProviderProps) {
  themeStore.syncController({
    theme: themeProp,
    defaultTheme,
    onThemeChange,
  });

  const { theme } = useTheme();

  useLayoutEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    const { classList } = document.documentElement;
    for (const name of HTML_THEME_CLASSES) {
      if (name !== theme) {
        classList.remove(name);
      }
    }
    classList.add(theme);
  }, [theme]);

  useLayoutEffect(() => {
    themeStore.incProvider();
    return () => {
      themeStore.decProvider();
    };
  }, []);

  return (
    <div className="dmc-ui-root" data-dmc-theme={theme}>
      {children}
      <FeedbackHost />
    </div>
  );
}