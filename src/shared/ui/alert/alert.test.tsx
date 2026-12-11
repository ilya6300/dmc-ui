import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../theme-context";
import { Alert } from "./alert";

function mount(node: ReactNode) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(<ThemeProvider>{node}</ThemeProvider>);
  });
  return {
    container,
    unmount() {
      act(() => {
        root.unmount();
      });
      container.remove();
    },
  };
}

describe("Alert", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders role alert", () => {
    const view = mount(<Alert>Текст</Alert>);
    expect(view.container.querySelector('[role="alert"]')).toBeTruthy();
    view.unmount();
  });

  it("calls onClose when close button is clicked", () => {
    const onClose = vi.fn();
    const view = mount(
      <Alert closable onClose={onClose}>
        Закрыть меня
      </Alert>,
    );
    act(() => {
      view.container.querySelector(".dmc-alert__close-btn")?.dispatchEvent(
        new MouseEvent("click", { bubbles: true }),
      );
    });
    expect(onClose).toHaveBeenCalledOnce();
    expect(view.container.querySelector(".dmc-alert")).toBeNull();
    view.unmount();
  });

  it("pauses auto dismiss on hover when pauseOnHover is true", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const view = mount(
      <Alert life={3000} pauseOnHover onClose={onClose}>
        Наведи
      </Alert>,
    );
    const root = view.container.querySelector(".dmc-alert") as HTMLElement;
    act(() => {});
    act(() => {
      root.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    });
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(onClose).not.toHaveBeenCalled();
    act(() => {
      root.dispatchEvent(new MouseEvent("mouseout", { bubbles: true }));
      vi.advanceTimersByTime(3000);
    });
    expect(onClose).toHaveBeenCalledOnce();
    view.unmount();
  });

  it("auto dismisses after life when not sticky", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const view = mount(
      <Alert life={3000} onClose={onClose}>
        Временное
      </Alert>,
    );
    expect(view.container.querySelector(".dmc-alert")).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(onClose).toHaveBeenCalledOnce();
    expect(view.container.querySelector(".dmc-alert")).toBeNull();
    view.unmount();
  });
});