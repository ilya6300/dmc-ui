import { act, useState } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { themeStore } from "../../context/theme";
import { ThemeProvider, useTheme, type ThemeChoice } from "../theme-context";
import { ThemeSelect } from "./theme-select";

function PreferenceProbe({ onRead }: { onRead: (preference: ThemeChoice) => void }) {
  const { preference } = useTheme();
  onRead(preference);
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

  it("updates store preference when provider is uncontrolled", () => {
    let preference: ThemeChoice | undefined;
    const container = document.createElement("div");
    const root = createRoot(container);
    act(() => {
      root.render(
        <ThemeProvider>
          <ThemeSelect label="Тема" />
          <PreferenceProbe
            onRead={(p) => {
              preference = p;
            }}
          />
        </ThemeProvider>,
      );
    });
    changeSelectTo(container, "gray");
    expect(preference).toBe("gray");
    expect(themeStore.getSnapshot().preference).toBe("gray");
    act(() => {
      root.unmount();
    });
  });

  it("calls ThemeProvider onThemeChange via setTheme when controlled", () => {
    const onThemeChange = vi.fn();
    function ControlledTree() {
      const [theme, setTheme] = useState<ThemeChoice>("light");
      const handleChange = (next: ThemeChoice) => {
        onThemeChange(next);
        setTheme(next);
      };
      return (
        <ThemeProvider theme={theme} onThemeChange={handleChange}>
          <ThemeSelect label="Тема" />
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
    expect(themeStore.getSnapshot().preference).toBe("gray");
    act(() => {
      root.unmount();
    });
  });
});