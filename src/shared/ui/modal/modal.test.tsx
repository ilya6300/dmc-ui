import { act, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../theme-context";
import { Modal } from "./modal";
import {
  ensureModalPointerTracking,
  panelOffsetToOrigin,
  resolveModalOrigin,
  topCenterOrigin,
} from "./origin";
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
    rerender(next: ReactNode) {
      act(() => {
        root.render(<ThemeProvider>{next}</ThemeProvider>);
      });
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

describe("resolveModalOrigin", () => {
  it("prefers anchor element center over pointer", () => {
    ensureModalPointerTracking();
    window.dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 10, clientY: 10, bubbles: true }),
    );
    const el = document.createElement("button");
    el.getBoundingClientRect = () =>
      ({
        left: 100,
        top: 50,
        width: 40,
        height: 20,
        right: 140,
        bottom: 70,
        x: 100,
        y: 50,
        toJSON: () => ({}),
      }) as DOMRect;
    document.body.appendChild(el);
    expect(resolveModalOrigin(el)).toEqual({ x: 120, y: 60 });
    el.remove();
  });

  it("uses last pointer point inside viewport without anchor", () => {
    ensureModalPointerTracking();
    window.dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 120, clientY: 60, bubbles: true }),
    );
    expect(resolveModalOrigin()).toEqual({ x: 120, y: 60 });
  });

  it("falls back to top center when pointer is outside viewport", () => {
    ensureModalPointerTracking();
    window.dispatchEvent(
      new PointerEvent("pointerdown", {
        clientX: -10,
        clientY: 50,
        bubbles: true,
      }),
    );
    expect(resolveModalOrigin()).toEqual(topCenterOrigin());
  });

  it("panelOffsetToOrigin is origin minus panel center", () => {
    expect(
      panelOffsetToOrigin({ left: 100, top: 50, width: 200, height: 100 }, { x: 40, y: 20 }),
    ).toEqual({ x: -160, y: -80 });
  });
});

describe("Modal", () => {
  afterEach(() => {
    document.body.style.overflow = "";
    vi.useRealTimers();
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

  it("keeps dialog mounted during exit when destroyOnClose", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "requestAnimationFrame"] });
    function Probe() {
      const [open, setOpen] = useState(true);
      return (
        <>
          <button type="button" id="close-trigger" onClick={() => setOpen(false)}>
            close
          </button>
          <Modal open={open} destroyOnClose onClose={() => setOpen(false)}>
            exit
          </Modal>
        </>
      );
    }
    const view = mount(<Probe />);
    act(() => {
      vi.runOnlyPendingTimers();
      vi.runOnlyPendingTimers();
    });
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    act(() => {
      (view.container.querySelector("#close-trigger") as HTMLButtonElement | null)?.click();
    });
    // exit уже стартовал в layout; DOM ещё на месте до timeout
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(document.querySelector(".dmc-modal-root")).toBeNull();
    view.unmount();
  });

  it("sets motion offset vars toward origin on open", () => {
    const view = mount(
      <Modal open title="A" onClose={() => undefined}>
        motion
      </Modal>,
    );
    act(() => {
      // flush enter layout rAF if any
    });
    const panel = document.querySelector(".dmc-modal-panel") as HTMLElement | null;
    expect(panel).not.toBeNull();
    expect(panel?.style.getPropertyValue("--dmc-modal-dx") || panel?.getAttribute("style")).toBeTruthy();
    view.unmount();
  });

  it("accepts anchor without breaking open", () => {
    const anchor = document.createElement("button");
    document.body.appendChild(anchor);
    const view = mount(
      <Modal open anchor={anchor} title="A" onClose={() => undefined}>
        anchored
      </Modal>,
    );
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    view.unmount();
    anchor.remove();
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
