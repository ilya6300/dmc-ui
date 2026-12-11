import { buildThemeSnapshot, type ThemeStoreSnapshot } from "../internal/theme/snapshot";
import { COLOR_SCHEME_QUERY, readSystemTheme, sameColorOverride } from "../internal/theme/resolve-theme";
import type { ThemeChoice, ThemeColors } from "../internal/theme/themes";
import type { ThemeContextValue, ThemeUpdate } from "./theme-types";

type Listener = () => void;

type ThemeController = {
  controlled: boolean;
  onThemeChange?: (choice: ThemeChoice) => void;
};

type SyncControllerOptions = {
  theme?: ThemeChoice;
  defaultTheme?: ThemeChoice;
  onThemeChange?: (choice: ThemeChoice) => void;
  colors?: Partial<ThemeColors>;
};

const initialSnapshot = (): ThemeStoreSnapshot => ({
  preference: "light",
  systemTheme: readSystemTheme(),
  colorOverride: undefined,
});

let snapshot: ThemeStoreSnapshot = initialSnapshot();
let controller: ThemeController = { controlled: false };
let cachedValue: ThemeContextValue | null = null;
const listeners = new Set<Listener>();

let uncontrolledDefaultApplied = false;
let providerCount = 0;

let systemListenerRefs = 0;
let systemMediaQuery: MediaQueryList | null = null;
let systemHandler: (() => void) | null = null;

function emit() {
  cachedValue = null;
  for (const listener of listeners) {
    listener();
  }
}

function attachSystemMediaListener() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return;
  }
  if (systemMediaQuery) {
    return;
  }
  systemMediaQuery = window.matchMedia(COLOR_SCHEME_QUERY);
  systemHandler = () => {
    const next = systemMediaQuery!.matches ? "dark" : "light";
    if (snapshot.systemTheme !== next) {
      snapshot = { ...snapshot, systemTheme: next };
      emit();
    }
  };
  systemHandler();
  systemMediaQuery.addEventListener("change", systemHandler);
}

function detachSystemMediaListener() {
  if (systemMediaQuery && systemHandler) {
    systemMediaQuery.removeEventListener("change", systemHandler);
  }
  systemMediaQuery = null;
  systemHandler = null;
}

function setPreferenceInternal(next: ThemeUpdate) {
  const value = typeof next === "function" ? next(snapshot.preference) : next;
  if (!controller.controlled && snapshot.preference !== value) {
    snapshot = { ...snapshot, preference: value };
    emit();
  }
  controller.onThemeChange?.(value);
}

const stableSetTheme: ThemeContextValue["setTheme"] = (next) => {
  setPreferenceInternal(next);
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
  getColorOverride(): Partial<ThemeColors> | undefined {
    return snapshot.colorOverride;
  },
  syncController(options: SyncControllerOptions) {
    const isControlled = options.theme !== undefined;
    controller = {
      controlled: isControlled,
      onThemeChange: options.onThemeChange,
    };

    let changed = false;

    if (isControlled) {
      if (snapshot.preference !== options.theme) {
        snapshot = { ...snapshot, preference: options.theme! };
        changed = true;
      }
      uncontrolledDefaultApplied = true;
    } else if (!uncontrolledDefaultApplied) {
      snapshot = { ...snapshot, preference: options.defaultTheme ?? "light" };
      uncontrolledDefaultApplied = true;
      changed = true;
    }

    if (!sameColorOverride(snapshot.colorOverride, options.colors)) {
      snapshot = { ...snapshot, colorOverride: options.colors };
      changed = true;
    }

    if (changed) {
      emit();
    }
  },
  ensureSystemListener() {
    systemListenerRefs += 1;
    if (systemListenerRefs === 1) {
      attachSystemMediaListener();
    }
  },
  releaseSystemListener() {
    if (systemListenerRefs <= 0) {
      return;
    }
    systemListenerRefs -= 1;
    if (systemListenerRefs === 0) {
      detachSystemMediaListener();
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
      systemListenerRefs = 0;
      detachSystemMediaListener();
      resetStoreDefaults();
      emit();
    }
  },
  /** Только для unit-тестов. */
  resetForTests() {
    systemListenerRefs = 0;
    detachSystemMediaListener();
    providerCount = 0;
    resetStoreDefaults();
    emit();
  },
};

export type { ThemeContextValue, ThemeUpdate } from "./theme-types";