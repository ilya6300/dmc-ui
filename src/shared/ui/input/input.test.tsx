import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./input";

function mount(node: ReactNode) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(node);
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

function focusInput(container: HTMLElement) {
  const input = container.querySelector("input");
  act(() => {
    input?.focus();
  });
  return input;
}

describe("Input", () => {
  it("renders a text field with label", () => {
    const view = mount(<Input label="Имя" defaultValue="Анна" />);
    const input = view.container.querySelector("input");
    expect(input?.value).toBe("Анна");
    expect(input?.type).toBe("text");
    expect(view.container.querySelector(".dmc-input__label")?.textContent).toContain("Имя");
    view.unmount();
  });

  it("shows error message when error and msg are set", () => {
    const view = mount(<Input label="Email" error msg="Неверно" defaultValue="x" />);
    expect(view.container.querySelector(".dmc-input__error")?.textContent).toBe("Неверно");
    expect(view.container.querySelector(".dmc-input")?.className).toContain("dmc-input--error");
    view.unmount();
  });

  it("shows keypad on focus and appends digits", () => {
    const onChange = vi.fn();
    const view = mount(<Input type="key" label="Код" defaultValue="" onChange={onChange} />);
    expect(view.container.querySelector(".dmc-input__keypad")).toBeNull();

    focusInput(view.container);
    const zero = view.container.querySelector('button[aria-label="Цифра 0"]');
    expect(zero).toBeTruthy();
    act(() => {
      zero?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(view.container.querySelector("input")?.value).toBe("0");
    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange.mock.calls[0][0].target.value).toBe("0");
    view.unmount();
  });

  it("places keypad above when viewport has no room below", () => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      frames.push(callback);
      return frames.length;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

    const view = mount(<Input type="key" defaultValue="" />);
    const shell = view.container.querySelector(".dmc-input--key-shell") as HTMLElement;
    expect(shell).toBeTruthy();

    const shellRect = {
      top: 500,
      bottom: 540,
      left: 0,
      right: 120,
      width: 120,
      height: 40,
      x: 0,
      y: 500,
      toJSON() {
        return this;
      },
    } as DOMRect;
    const keypadRect = {
      top: 0,
      bottom: 180,
      left: 0,
      right: 132,
      width: 132,
      height: 180,
      x: 0,
      y: 0,
      toJSON() {
        return this;
      },
    } as DOMRect;

    vi.spyOn(shell, "getBoundingClientRect").mockReturnValue(shellRect);
    const originalInnerHeight = window.innerHeight;
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 560 });

    focusInput(view.container);

    const keypad = view.container.querySelector(".dmc-input__keypad") as HTMLElement;
    expect(keypad).toBeTruthy();
    vi.spyOn(keypad, "getBoundingClientRect").mockReturnValue(keypadRect);

    act(() => {
      window.dispatchEvent(new Event("resize"));
      frames.splice(0).forEach((callback) => callback(0));
    });

    expect(keypad.getAttribute("data-placement")).toBe("top");
    expect(keypad.className).toContain("dmc-input__keypad--above");

    Object.defineProperty(window, "innerHeight", { configurable: true, value: originalInnerHeight });
    vi.restoreAllMocks();
    view.unmount();
  });

  it("calls onChange from keypad in controlled mode", () => {
    const onChange = vi.fn();
    const view = mount(<Input type="key" value="1" onChange={onChange} />);
    focusInput(view.container);
    const two = view.container.querySelector('button[aria-label="Цифра 2"]');
    act(() => {
      two?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange.mock.calls[0][0].target.value).toBe("12");
    expect(view.container.querySelector("input")?.value).toBe("1");
    view.unmount();
  });

  it("does not show keypad when disabled", () => {
    const onChange = vi.fn();
    const view = mount(<Input type="key" disabled defaultValue="" onChange={onChange} />);
    focusInput(view.container);
    expect(view.container.querySelector(".dmc-input__keypad")).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
    view.unmount();
  });

  it("changes number value by wheel when wheel is enabled", () => {
    const onChange = vi.fn();
    const view = mount(
      <Input type="number" wheel step={2} defaultValue={4} min={0} max={10} onChange={onChange} />,
    );
    const input = focusInput(view.container);
    act(() => {
      input?.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
    });
    expect(view.container.querySelector("input")?.value).toBe("6");
    expect(onChange.mock.calls[0][0].target.value).toBe("6");
    act(() => {
      input?.dispatchEvent(new WheelEvent("wheel", { deltaY: 100, bubbles: true }));
    });
    expect(view.container.querySelector("input")?.value).toBe("4");
    view.unmount();
  });

  it("ignores wheel when the prop is off", () => {
    const onChange = vi.fn();
    const view = mount(<Input type="number" defaultValue={4} onChange={onChange} />);
    const input = focusInput(view.container);
    act(() => {
      input?.dispatchEvent(new WheelEvent("wheel", { deltaY: -100, bubbles: true }));
    });
    expect(view.container.querySelector("input")?.value).toBe("4");
    expect(onChange).not.toHaveBeenCalled();
    view.unmount();
  });

  it("applies square class and zero field radius", () => {
    const view = mount(<Input square label="Код" defaultValue="" />);
    const root = view.container.querySelector(".dmc-input");
    const field = view.container.querySelector(".dmc-input__field") as HTMLElement | null;
    expect(root?.className).toContain("dmc-input--square");
    expect(field?.style.borderRadius).toBe("0px");
    view.unmount();
  });

  it("applies square to key shell for keypad panel and buttons", () => {
    const view = mount(<Input type="key" square label="Код" defaultValue="" />);
    const shell = view.container.querySelector(".dmc-input--key-shell");
    expect(shell?.className).toContain("dmc-input--square");
    focusInput(view.container);
    expect(view.container.querySelector(".dmc-input__keypad")).not.toBeNull();
    expect(view.container.querySelector(".dmc-input__keypad-btn")).not.toBeNull();
    view.unmount();
  });

  it("default has no outline/filled/underlined modifiers", () => {
    const view = mount(<Input label="Имя" defaultValue="" />);
    const root = view.container.querySelector(".dmc-input");
    expect(root?.className).not.toContain("dmc-input--outline");
    expect(root?.className).not.toContain("dmc-input--filled");
    expect(root?.className).not.toContain("dmc-input--underlined");
    view.unmount();
  });

  it("applies outline/filled/underlined classes", () => {
    const view = mount(<Input outline filled underlined label="Имя" defaultValue="" />);
    const root = view.container.querySelector(".dmc-input");
    expect(root?.className).toContain("dmc-input--outline");
    expect(root?.className).toContain("dmc-input--filled");
    expect(root?.className).toContain("dmc-input--underlined");
    view.unmount();
  });

  it("applies dense class", () => {
    const view = mount(<Input dense label="Имя" defaultValue="" />);
    const root = view.container.querySelector(".dmc-input");
    expect(root?.className).toContain("dmc-input--dense");
    expect(root?.classList.contains("size-m")).toBe(true);
    expect(root?.getAttribute("data-dmc-size")).toBe("m");
    view.unmount();
  });
});
