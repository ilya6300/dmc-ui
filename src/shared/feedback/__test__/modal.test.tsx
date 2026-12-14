import { act, useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { feedbackStore } from "../../context/feedback";
import { ThemeProvider } from "../../ui/theme-context";
import { modal, useModal } from "../modal";

function ModalProbe({ onReady }: { onReady: (api: ReturnType<typeof useModal>) => void }) {
  const api = useModal();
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

describe("modal API", () => {
  afterEach(() => {
    feedbackStore.resetForTests();
  });

  it("confirm renders dialog and destroy removes it", () => {
    feedbackStore.setHostReady(true);
    const view = mount(null);
    let instance: ReturnType<typeof modal.confirm> | null = null;
    act(() => {
      instance = modal.confirm({
        title: "Удалить?",
        content: "Подтвердите",
      });
    });
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    expect(document.body.textContent).toContain("Подтвердите");
    act(() => {
      instance?.destroy();
    });
    expect(document.querySelector('[role="dialog"]')).toBeNull();
    view.unmount();
  });

  it("modal.destroy() closes all static modals", () => {
    feedbackStore.setHostReady(true);
    const view = mount(null);
    act(() => {
      modal.info({ content: "A" });
      modal.warning({ content: "B" });
    });
    expect(document.querySelectorAll('[role="dialog"]')).toHaveLength(2);
    act(() => {
      modal.destroy();
    });
    expect(document.querySelectorAll('[role="dialog"]')).toHaveLength(0);
    view.unmount();
  });

  it("useModal matches modal static methods", () => {
    feedbackStore.setHostReady(true);
    let api: ReturnType<typeof useModal> | null = null;
    const view = mount(
      <ModalProbe
        onReady={(next) => {
          api = next;
        }}
      />,
    );
    act(() => {
      api?.success({ content: "Готово" });
    });
    expect(document.body.textContent).toContain("Готово");
    act(() => {
      api?.destroy();
    });
    expect(document.querySelector('[role="dialog"]')).toBeNull();
    view.unmount();
  });

  it("update patches title", () => {
    feedbackStore.setHostReady(true);
    const view = mount(null);
    let instance: ReturnType<typeof modal.open> | null = null;
    act(() => {
      instance = modal.open({ title: "Было", content: "x" });
    });
    expect(document.body.textContent).toContain("Было");
    act(() => {
      instance?.update({ title: "Стало" });
    });
    expect(document.body.textContent).toContain("Стало");
    act(() => {
      instance?.destroy();
    });
    view.unmount();
  });
});
