import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { themeStore } from "../../context/theme";
import type { ThemeContextValue } from "../../context/theme";
import { ThemeProvider } from "../../ui/theme-context";
import { useTheme } from "../use-theme";

function Probe({ onRead }: { onRead: (ctx: ThemeContextValue) => void }) {
  const ctx = useTheme();
  onRead(ctx);
  return null;
}

describe("useTheme", () => {
  beforeEach(() => {
    themeStore.resetForTests();
  });

  afterEach(() => {
    document.documentElement.classList.remove("light", "dark", "gray");
  });

  it("defaults to light without provider", () => {
    let snapshot: ThemeContextValue | undefined;
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => {
      root.render(
        <Probe
          onRead={(c) => {
            snapshot = c;
          }}
        />,
      );
    });
    expect(snapshot?.theme).toBe("light");
    expect(snapshot?.colors.background).toBe("#ffffff");
    act(() => {
      root.unmount();
    });
  });

  it("controlled provider calls onThemeChange", () => {
    const onThemeChange = vi.fn();
    let setTheme: ThemeContextValue["setTheme"] | undefined;
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => {
      root.render(
        <ThemeProvider theme="light" onThemeChange={onThemeChange}>
          <Probe
            onRead={(c) => {
              setTheme = c.setTheme;
            }}
          />
        </ThemeProvider>,
      );
    });
    act(() => {
      setTheme?.("dark");
    });
    expect(onThemeChange).toHaveBeenCalledWith("dark");
    expect(themeStore.getSnapshot().theme).toBe("light");
    act(() => {
      root.unmount();
    });
  });

  it("sets data-dmc-theme from the store", () => {
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => {
      root.render(
        <ThemeProvider defaultTheme="dark">
          <Probe onRead={() => {}} />
        </ThemeProvider>,
      );
    });
    const host = container.querySelector(".dmc-ui-root") as HTMLElement;
    expect(host.getAttribute("data-dmc-theme")).toBe("dark");
    expect(host.style.getPropertyValue("--dmc-color-primary")).toBe("");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.classList.contains("light")).toBe(false);
    expect(document.documentElement.classList.contains("gray")).toBe(false);
    act(() => {
      root.unmount();
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});