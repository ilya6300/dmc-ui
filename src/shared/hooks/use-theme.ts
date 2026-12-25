import { createContext, useContext, useSyncExternalStore } from "react";
import { themeStore } from "../context/theme";
import type { ThemeContextValue } from "../context/theme-types";

/** Контекст темы. null означает: компонент находится вне любого ThemeProvider. */
export const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Подписка-заглушка: используется, когда значение берётся из React Context. */
const noopSubscribe = () => () => {};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  // Хук вызывается всегда (правила хуков). Вне ThemeProvider подписываемся на themeStore,
  // внутри ThemeProvider подписка на themeStore не нужна.
  const storeValue = useSyncExternalStore(
    ctx === null ? themeStore.subscribe : noopSubscribe,
    themeStore.getSnapshot,
    themeStore.getServerSnapshot,
  );
  return ctx ?? storeValue;
}
