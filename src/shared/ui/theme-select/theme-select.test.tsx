import { act, useState } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { themeStore } from "../../context/theme";
import { ThemeProvider, useTheme, type ThemeChoice } from "../theme-context";
import { ThemeSelect } from "./theme-select";

function ThemeProbe({ onRead }: { onRead: (theme: ThemeChoice) => void }) {
  const { theme } = useTheme();
  onRead(theme);
  return null;
}

function changeSelectTo(container: HTMLElement, value: string) {
  const select = container.querySelector("select");
  if (!select) {
    throw new Error("select not found");
  }
  act(() => {
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

describe("ThemeSelect", () => {
  beforeEach(() => {
    themeStore.resetForTests();
  });

  it("updates store theme when provider is uncontrolled", () => {
    let theme: ThemeChoice | undefined;
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => {
      root.render(
        <ThemeProvider>
          <ThemeSelect label="Тема" />
          <ThemeProbe
            onRead={(next) => {
              theme = next;
            }}
          />
        </ThemeProvider>,
      );
    });
    changeSelectTo(container, "gray");
    expect(theme).toBe("gray");
    expect(themeStore.getSnapshot().theme).toBe("gray");
    act(() => {
      root.unmount();
    });
  });

  it("calls onThemeChange when the select is controlled", () => {
    const onThemeChange = vi.fn();
    function ControlledTree() {
      const [theme, setTheme] = useState<ThemeChoice>("light");
      return (
        <ThemeProvider theme={theme} onThemeChange={setTheme}>
          <ThemeSelect theme={theme} onThemeChange={onThemeChange} label="Тема" />
        </ThemeProvider>
      );
    }
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => {
      root.render(<ControlledTree />);
    });
    changeSelectTo(container, "gray");
    expect(onThemeChange).toHaveBeenCalledWith("gray");
    expect(themeStore.getSnapshot().theme).toBe("light");
    act(() => {
      root.unmount();
    });
  });
});