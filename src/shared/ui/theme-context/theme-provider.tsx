import { useLayoutEffect, useMemo, type ReactNode } from "react";
import { themeStore } from "../../context/theme";
import { FeedbackHost } from "../../feedback/feedback-host";
import { useTheme } from "../../hooks/use-theme";
import { buildRootCssVars } from "../../internal/theme/theme-css-vars";
import type { ThemeChoice, ThemeColors } from "../../internal/theme/themes";

export type ThemeProviderProps = {
  children?: ReactNode;
  theme?: ThemeChoice;
  onThemeChange?: (theme: ThemeChoice) => void;
  defaultTheme?: ThemeChoice;
  /** Переопределение цветов темы (CSS vars на корне + useTheme().colors). */
  colors?: Partial<ThemeColors>;
};

export function ThemeProvider({
  children,
  theme: themeProp,
  onThemeChange,
  defaultTheme = "light",
  colors: colorsOverride,
}: ThemeProviderProps) {
  themeStore.syncController({
    theme: themeProp,
    defaultTheme,
    onThemeChange,
    colors: colorsOverride,
  });

  const { theme, preference } = useTheme();
  const colorOverride = themeStore.getColorOverride();

  useLayoutEffect(() => {
    themeStore.incProvider();
    return () => {
      themeStore.decProvider();
    };
  }, []);

  useLayoutEffect(() => {
    if (preference !== "system") {
      return undefined;
    }
    themeStore.ensureSystemListener();
    return () => {
      themeStore.releaseSystemListener();
    };
  }, [preference]);

  const rootStyle = useMemo(
    () => buildRootCssVars(colorOverride),
    [theme, colorOverride],
  );

  return (
    <div className="dmc-root" data-dmc-theme={theme} style={rootStyle}>
      {children}
      <FeedbackHost />
    </div>
  );
}