import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../theme-context";
import { Modal } from "./modal";
import { ALL_RESIZE_EDGES, normalizeResizeEdges } from "./resize";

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

describe("normalizeResizeEdges", () => {
  it("returns empty for false/undefined", () => {
    expect(normalizeResizeEdges(false)).toEqual([]);
    expect(normalizeResizeEdges(undefined)).toEqual([]);
  });

  it("expands true to all edges", () => {
    expect(normalizeResizeEdges(true)).toEqual([...ALL_RESIZE_EDGES]);
  });

  it("accepts single edge and array", () => {
    expect(normalizeResizeEdges("e")).toEqual(["e"]);
    expect(normalizeResizeEdges(["e", "s", "se"])).toEqual(["e", "s", "se"]);
  });
});

describe("Modal", () => {
  afterEach(() => {
    document.body.style.overflow = "";
  });

  it("opens dialog in portal and closes via onClose", () => {
    const onClose = vi.fn();
    const view = mount(
      <Modal open title="Заголовок" onClose={onClose}>
        Контент
      </Modal>,
    );
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    expect(document.body.textContent).toContain("Контент");
    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(onClose).toHaveBeenCalledTimes(1);
    view.unmount();
  });

  it("hides when closed without destroyOnClose", () => {
    const view = mount(
      <Modal open={false} destroyOnClose={false}>
        Скрыто
      </Modal>,
    );
    const root = document.querySelector(".dmc-modal-root") as HTMLElement | null;
    expect(root).not.toBeNull();
    expect(root?.style.display).toBe("none");
    view.unmount();
  });

  it("unmounts when closed with destroyOnClose", () => {
    const view = mount(
      <Modal open={false} destroyOnClose>
        Нет
      </Modal>,
    );
    expect(document.querySelector(".dmc-modal-root")).toBeNull();
    view.unmount();
  });

  it("shows form footer only when callbacks are set", () => {
    const without = mount(
      <Modal open title="A" onClose={() => undefined}>
        x
      </Modal>,
    );
    expect(document.querySelector(".dmc-modal-footer")).toBeNull();
    without.unmount();

    const withSave = mount(
      <Modal open title="B" onClose={() => undefined} onSave={() => undefined}>
        y
      </Modal>,
    );
    const footer = document.querySelector(".dmc-modal-footer");
    expect(footer).not.toBeNull();
    expect(footer?.textContent).toContain("Сохранить");
    expect(footer?.textContent).toContain("Отменить");
    withSave.unmount();
  });

  it("locks body scroll while open", () => {
    const view = mount(
      <Modal open onClose={() => undefined}>
        scroll
      </Modal>,
    );
    expect(document.body.style.overflow).toBe("hidden");
    view.unmount();
    expect(document.body.style.overflow).not.toBe("hidden");
  });
});
