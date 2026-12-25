import {
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { themeStore } from "../../context/theme";
import { FeedbackHost } from "../../feedback/feedback-host";
import { ThemeContext } from "../../hooks/use-theme";
import { buildThemeSnapshot } from "../../internal/theme/snapshot";
import type { ThemeChoice } from "../../internal/theme/themes";
import type { ThemeUpdate } from "../../internal/theme/theme-update";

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
  // Корневой = нет ThemeProvider выше по React-дереву.
  // На странице Docs Storybook каждое превью — отдельный React root,
  // поэтому ThemeProvider каждого превью корневой.
  const parentContext = useContext(ThemeContext);
  const isRoot = parentContext === null;

  const isControlled = themeProp !== undefined;
  const [uncontrolledTheme, setUncontrolledTheme] = useState<ThemeChoice>(defaultTheme);
  const theme: ThemeChoice = isControlled ? themeProp : uncontrolledTheme;

  const themeRef = useRef(theme);
  themeRef.current = theme;
  const isControlledRef = useRef(isControlled);
  isControlledRef.current = isControlled;
  const onThemeChangeRef = useRef(onThemeChange);
  onThemeChangeRef.current = onThemeChange;

  const setTheme = useCallback((next: ThemeUpdate) => {
    const value = typeof next === "function" ? next(themeRef.current) : next;
    if (!isControlledRef.current) {
      themeRef.current = value;
      setUncontrolledTheme(value);
    }
    onThemeChangeRef.current?.(value);
  }, []);

  const value = useMemo(
    () => buildThemeSnapshot({ theme }, setTheme),
    [theme, setTheme],
  );

  // Класс темы на <html> ставит только корневой провайдер.
  // При размонтировании класс НЕ снимается.
  useLayoutEffect(() => {
    if (!isRoot || typeof document === "undefined") {
      return;
    }
    const { classList } = document.documentElement;
    for (const name of HTML_THEME_CLASSES) {
      if (name !== theme) {
        classList.remove(name);
      }
    }
    classList.add(theme);
  }, [isRoot, theme]);

  // Зеркало в themeStore — только из корневого провайдера и только в эффекте,
  // никогда во время рендера. Передаём текущую тему, чтобы стор совпадал с ней.
  // onThemeChange = setTheme этого провайдера: если setTheme вызовут через themeStore
  // (useTheme() вне ThemeProvider), изменение дойдёт до корневого провайдера.
  useLayoutEffect(() => {
    if (!isRoot) {
      return;
    }
    themeStore.syncController({
      theme,
      onThemeChange: setTheme,
    });
  }, [isRoot, theme, setTheme]);

  // Счётчик провайдеров в сторе ведёт только корневой провайдер.
  useLayoutEffect(() => {
    if (!isRoot) {
      return;
    }
    themeStore.incProvider();
    return () => {
      themeStore.decProvider();
    };
  }, [isRoot]);

  return (
    <ThemeContext.Provider value={value}>
      <div className="dmc-ui-root" data-dmc-theme={theme}>
        {children}
        <FeedbackHost />
      </div>
    </ThemeContext.Provider>
  );
}
