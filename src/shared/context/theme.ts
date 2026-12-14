import { buildThemeSnapshot, type ThemeStoreSnapshot } from "../internal/theme/snapshot";
import type { ThemeName } from "../internal/theme/themes";
import type { ThemeContextValue, ThemeUpdate } from "./theme-types";

type Listener = () => void;

type ThemeController = {
  controlled: boolean;
  onThemeChange?: (theme: ThemeName) => void;
};

type SyncControllerOptions = {
  theme?: ThemeName;
  defaultTheme?: ThemeName;
  onThemeChange?: (theme: ThemeName) => void;
};

const initialSnapshot = (): ThemeStoreSnapshot => ({
  theme: "light",
});

let snapshot: ThemeStoreSnapshot = initialSnapshot();
let controller: ThemeController = { controlled: false };
let cachedValue: ThemeContextValue | null = null;
const listeners = new Set<Listener>();

let uncontrolledDefaultApplied = false;
let providerCount = 0;

function emit() {
  cachedValue = null;
  for (const listener of listeners) {
    listener();
  }
}

function setThemeInternal(next: ThemeUpdate) {
  const value = typeof next === "function" ? next(snapshot.theme) : next;
  if (!controller.controlled && snapshot.theme !== value) {
    snapshot = { theme: value };
    emit();
  }
  controller.onThemeChange?.(value);
}

const stableSetTheme: ThemeContextValue["setTheme"] = (next) => {
  setThemeInternal(next);
};

function resetStoreDefaults() {
  snapshot = initialSnapshot();
  controller = { controlled: false };
  uncontrolledDefaultApplied = false;
  cachedValue = null;
}

function getBuiltSnapshot(): ThemeContextValue {
  if (!cachedValue) {
    cachedValue = buildThemeSnapshot(snapshot, stableSetTheme);
  }
  return cachedValue;
}

export const themeStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot(): ThemeContextValue {
    return getBuiltSnapshot();
  },
  getServerSnapshot(): ThemeContextValue {
    return getBuiltSnapshot();
  },
  syncController(options: SyncControllerOptions) {
    const isControlled = options.theme !== undefined;
    controller = {
      controlled: isControlled,
      onThemeChange: options.onThemeChange,
    };

    let changed = false;

    if (isControlled) {
      if (snapshot.theme !== options.theme) {
        snapshot = { theme: options.theme! };
        changed = true;
      }
      uncontrolledDefaultApplied = true;
    } else if (!uncontrolledDefaultApplied) {
      snapshot = { theme: options.defaultTheme ?? "light" };
      uncontrolledDefaultApplied = true;
      changed = true;
    }

    if (changed) {
      emit();
    }
  },
  incProvider() {
    providerCount += 1;
  },
  decProvider() {
    if (providerCount <= 0) {
      return;
    }
    providerCount -= 1;
    if (providerCount === 0) {
      resetStoreDefaults();
      emit();
    }
  },
  /** Только для unit-тестов. */
  resetForTests() {
    providerCount = 0;
    resetStoreDefaults();
    emit();
  },
};

export type { ThemeContextValue, ThemeUpdate } from "./theme-types";