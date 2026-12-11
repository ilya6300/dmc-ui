import { act, useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { feedbackStore } from "../../context/feedback";
import { ThemeProvider } from "../../ui/theme-context";
import { message, useMessage } from "../message";

function MessageProbe({ onReady }: { onReady: (api: ReturnType<typeof useMessage>) => void }) {
  const api = useMessage();
  useEffect(() => {
    onReady(api);
  }, [api, onReady]);
  return null;
}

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

describe("useMessage", () => {
  afterEach(() => {
    feedbackStore.resetForTests();
    vi.useRealTimers();
  });

  it("renders center placement stack class", () => {
    feedbackStore.setHostReady(true);
    let api: ReturnType<typeof useMessage> | null = null;
    const view = mount(
      <MessageProbe
        onReady={(next) => {
          api = next;
        }}
      />,
    );
    act(() => {
      api?.success("По центру", { placement: "center" });
    });
    expect(
      document.querySelector(".dmc-feedback-host--message.dmc-feedback-host--message-center"),
    ).not.toBeNull();
    view.unmount();
  });

  it("shows compact alert under ThemeProvider", () => {
    feedbackStore.setHostReady(true);
    let api: ReturnType<typeof useMessage> | null = null;
    const view = mount(
      <MessageProbe
        onReady={(next) => {
          api = next;
        }}
      />,
    );
    act(() => {
      api?.success("Готово");
    });
    expect(document.querySelectorAll(".dmc-feedback-host--message .dmc-message")).toHaveLength(1);
    view.unmount();
  });

  it("loading destroy removes alert", () => {
    feedbackStore.setHostReady(true);
    let api: ReturnType<typeof useMessage> | null = null;
    let instance: ReturnType<ReturnType<typeof useMessage>["loading"]> | null = null;
    const view = mount(
      <MessageProbe
        onReady={(next) => {
          api = next;
        }}
      />,
    );
    act(() => {
      instance = api?.loading("Подождите") ?? null;
    });
    expect(document.querySelectorAll(".dmc-feedback-host--message .dmc-message")).toHaveLength(1);
    act(() => {
      instance?.destroy();
    });
    expect(document.querySelectorAll(".dmc-feedback-host--message .dmc-message")).toHaveLength(0);
    view.unmount();
  });

  it("replaces previous toast like antd maxCount 1", () => {
    feedbackStore.setHostReady(true);
    const view = mount(null);
    act(() => {
      message.success("Первое");
      message.success("Второе");
    });
    const alerts = document.querySelectorAll(".dmc-feedback-host--message .dmc-message");
    expect(alerts).toHaveLength(1);
    expect(alerts[0]?.textContent).toContain("Второе");
    view.unmount();
  });
});