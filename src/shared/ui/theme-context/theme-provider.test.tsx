import { act, useState, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { themeStore } from "../../context/theme";
import { useTheme } from "../../hooks/use-theme";
import type { ThemeChoice } from "../../internal/theme/themes";
import { ThemeSelect } from "../theme-select";
import { ThemeProvider } from "./theme-provider";

const rootsToCleanup: Array<{ root: Root; container: HTMLElement }> = [];

function mountRoot(node: ReactNode) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  rootsToCleanup.push({ root, container });
  act(() => {
    root.render(node);
  });
  return {
    container,
    root,
    rerender(nextNode: ReactNode) {
      act(() => {
        root.render(nextNode);
      });
    },
  };
}

function Probe({
  testId = "probe",
  onReady,
}: {
  testId?: string;
  onReady?: (api: ReturnType<typeof useTheme>) => void;
}) {
  const api = useTheme();
  onReady?.(api);
  return <span data-testid={testId}>{api.theme}</span>;
}

function StoryShell({
  globalTheme,
  children,
}: {
  globalTheme: ThemeChoice;
  children?: ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeChoice>(globalTheme);
  const [prevGlobalTheme, setPrevGlobalTheme] = useState<ThemeChoice>(globalTheme);
  if (globalTheme !== prevGlobalTheme) {
    setPrevGlobalTheme(globalTheme);
    setTheme(globalTheme);
  }
  return (
    <ThemeProvider theme={theme} onThemeChange={setTheme}>
      {children}
    </ThemeProvider>
  );
}

function ControlledDemo() {
  const { theme: outerTheme } = useTheme();
  const [theme, setTheme] = useState<ThemeChoice>(outerTheme);
  const [prevOuterTheme, setPrevOuterTheme] = useState<ThemeChoice>(outerTheme);
  if (outerTheme !== prevOuterTheme) {
    setPrevOuterTheme(outerTheme);
    setTheme(outerTheme);
  }
  return (
    <ThemeProvider theme={theme} onThemeChange={setTheme}>
      <ThemeSelect theme={theme} onThemeChange={setTheme} />
      <p data-testid="controlled-label">Тема: {theme}</p>
    </ThemeProvider>
  );
}

function changeSelect(select: HTMLSelectElement, value: ThemeChoice) {
  act(() => {
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

describe("ThemeProvider (React Context)", () => {
  beforeEach(() => {
    themeStore.resetForTests();
    document.documentElement.classList.remove("light", "dark", "gray");
  });

  afterEach(() => {
    while (rootsToCleanup.length > 0) {
      const entry = rootsToCleanup.pop()!;
      act(() => {
        entry.root.unmount();
      });
      entry.container.remove();
    }
    document.documentElement.classList.remove("light", "dark", "gray");
    vi.restoreAllMocks();
  });

  it("handles multiple sibling root ThemeProviders without update loops (Docs model)", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const noop = () => {};

    const first = mountRoot(
      <ThemeProvider theme="light" onThemeChange={noop}>
        <Probe testId="first" />
      </ThemeProvider>,
    );
    const second = mountRoot(
      <ThemeProvider theme="light" onThemeChange={noop}>
        <Probe testId="second" />
      </ThemeProvider>,
    );

    for (const next of ["dark", "gray", "light"] as const) {
      act(() => {
        first.root.render(
          <ThemeProvider theme={next} onThemeChange={noop}>
            <Probe testId="first" />
          </ThemeProvider>,
        );
        second.root.render(
          <ThemeProvider theme={next} onThemeChange={noop}>
            <Probe testId="second" />
          </ThemeProvider>,
        );
      });

      expect(first.container.querySelector('[data-testid="first"]')?.textContent).toBe(next);
      expect(second.container.querySelector('[data-testid="second"]')?.textContent).toBe(next);
      expect(first.container.querySelector(".dmc-ui-root")?.getAttribute("data-dmc-theme")).toBe(next);
      expect(second.container.querySelector(".dmc-ui-root")?.getAttribute("data-dmc-theme")).toBe(next);
      expect(document.documentElement.classList.contains(next)).toBe(true);
      for (const other of (["light", "dark", "gray"] as const).filter((t) => t !== next)) {
        expect(document.documentElement.classList.contains(other)).toBe(false);
      }
    }

    // Разные темы в двух соседних корнях не перезаписывают друг друга
    act(() => {
      first.root.render(
        <ThemeProvider theme="dark" onThemeChange={noop}>
          <Probe testId="first" />
        </ThemeProvider>,
      );
      second.root.render(
        <ThemeProvider theme="light" onThemeChange={noop}>
          <Probe testId="second" />
        </ThemeProvider>,
      );
    });

    expect(first.container.querySelector('[data-testid="first"]')?.textContent).toBe("dark");
    expect(second.container.querySelector('[data-testid="second"]')?.textContent).toBe("light");

    const errorMessages = errorSpy.mock.calls.map((args) => args.map(String).join(" "));
    for (const msg of errorMessages) {
      expect(msg).not.toContain("Cannot update a component");
      expect(msg).not.toContain("Maximum update depth");
    }
  });

  it("isolates a nested ThemeProvider from outer provider and html class", () => {
    const onInnerChange = vi.fn();
    let innerApi: ReturnType<typeof useTheme> | undefined;

    const view = mountRoot(
      <ThemeProvider defaultTheme="light">
        <Probe testId="outer" />
        <ThemeProvider theme="dark" onThemeChange={onInnerChange}>
          <Probe
            testId="inner"
            onReady={(api) => {
              innerApi = api;
            }}
          />
        </ThemeProvider>
      </ThemeProvider>,
    );

    expect(view.container.querySelector('[data-testid="outer"]')?.textContent).toBe("light");
    expect(view.container.querySelector('[data-testid="inner"]')?.textContent).toBe("dark");

    const roots = view.container.querySelectorAll(".dmc-ui-root");
    expect(roots[0]?.getAttribute("data-dmc-theme")).toBe("light");
    expect(roots[1]?.getAttribute("data-dmc-theme")).toBe("dark");
    expect(document.documentElement.classList.contains("light")).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    act(() => {
      innerApi?.setTheme("gray");
    });

    expect(onInnerChange).toHaveBeenCalledWith("gray");
    expect(view.container.querySelector('[data-testid="outer"]')?.textContent).toBe("light");
    expect(document.documentElement.classList.contains("light")).toBe(true);
    expect(document.documentElement.classList.contains("gray")).toBe(false);
  });

  it("updates both context and themeStore mirror in uncontrolled mode", () => {
    let api: ReturnType<typeof useTheme> | undefined;
    const view = mountRoot(
      <ThemeProvider>
        <Probe
          onReady={(next) => {
            api = next;
          }}
        />
      </ThemeProvider>,
    );

    act(() => {
      api?.setTheme("gray");
    });

    expect(view.container.querySelector('[data-testid="probe"]')?.textContent).toBe("gray");
    expect(themeStore.getSnapshot().theme).toBe("gray");
  });

  it("lets useTheme outside ThemeProvider read the themeStore mirror", () => {
    mountRoot(
      <ThemeProvider defaultTheme="dark">
        <Probe testId="inside" />
      </ThemeProvider>,
    );
    const outside = mountRoot(<Probe testId="outside" />);

    expect(outside.container.querySelector('[data-testid="outside"]')?.textContent).toBe("dark");
  });

  it("supports local ThemeSelect inside StoryShell and ControlledDemo with toolbar sync", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    // Решение 3: ThemeSelect без пропсов внутри StoryShell
    const shellView = mountRoot(
      <StoryShell globalTheme="light">
        <ThemeSelect />
        <Probe testId="shell-probe" />
      </StoryShell>,
    );

    const shellSelect = shellView.container.querySelector("select") as HTMLSelectElement;
    changeSelect(shellSelect, "gray");
    expect(shellView.container.querySelector('[data-testid="shell-probe"]')?.textContent).toBe("gray");

    shellView.rerender(
      <StoryShell globalTheme="dark">
        <ThemeSelect />
        <Probe testId="shell-probe" />
      </StoryShell>,
    );
    expect(shellView.container.querySelector('[data-testid="shell-probe"]')?.textContent).toBe("dark");

    changeSelect(shellSelect, "light");
    expect(shellView.container.querySelector('[data-testid="shell-probe"]')?.textContent).toBe("light");

    // Решение 2: ControlledDemo внутри StoryShell
    const controlledView = mountRoot(
      <StoryShell globalTheme="light">
        <ControlledDemo />
      </StoryShell>,
    );

    controlledView.rerender(
      <StoryShell globalTheme="dark">
        <ControlledDemo />
      </StoryShell>,
    );
    expect(controlledView.container.querySelector('[data-testid="controlled-label"]')?.textContent).toBe("Тема: dark");
    const controlledRoots = controlledView.container.querySelectorAll(".dmc-ui-root");
    expect(controlledRoots[1]?.getAttribute("data-dmc-theme")).toBe("dark");

    const innerSelect = controlledView.container.querySelector("select") as HTMLSelectElement;
    changeSelect(innerSelect, "gray");
    expect(controlledView.container.querySelector('[data-testid="controlled-label"]')?.textContent).toBe("Тема: gray");
    expect(controlledRoots[1]?.getAttribute("data-dmc-theme")).toBe("gray");

    controlledView.rerender(
      <StoryShell globalTheme="light">
        <ControlledDemo />
      </StoryShell>,
    );
    expect(controlledView.container.querySelector('[data-testid="controlled-label"]')?.textContent).toBe("Тема: light");

    const errorMessages = errorSpy.mock.calls.map((args) => args.map(String).join(" "));
    for (const msg of errorMessages) {
      expect(msg).not.toContain("Cannot update a component");
      expect(msg).not.toContain("Maximum update depth");
    }
  });
});
