import { useSyncExternalStore } from "react";
import { themeStore } from "../context/theme";

export function useTheme() {
  return useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    themeStore.getServerSnapshot,
  );
}