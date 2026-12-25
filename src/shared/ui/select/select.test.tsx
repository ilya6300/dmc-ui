import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { Select } from "./select";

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

const OPTIONS = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];

describe("Select", () => {
  it("shows placeholder when no value is selected", () => {
    const view = mount(<Select options={OPTIONS} placeholder="Pick one" />);
    expect(view.container.textContent).toContain("Pick one");
    view.unmount();
  });

  it("opens list on trigger click", () => {
    const view = mount(<Select options={OPTIONS} placeholder="Pick" />);
    const trigger = view.container.querySelector(".dmc-ui-select-trigger") as HTMLButtonElement;
    act(() => {
      trigger.click();
    });
    expect(view.container.querySelector('[data-open="true"]')).not.toBeNull();
    expect(view.container.querySelector(".dmc-ui-select-dropdown")).not.toBeNull();
    view.unmount();
  });

  it("calls onChange when an option is selected", () => {
    const onChange = vi.fn();
    const view = mount(<Select options={OPTIONS} onChange={onChange} placeholder="Pick" />);
    const trigger = view.container.querySelector(".dmc-ui-select-trigger") as HTMLButtonElement;
    act(() => {
      trigger.click();
    });
    const option = view.container.querySelector(".dmc-ui-select-option") as HTMLLIElement;
    act(() => {
      option.click();
    });
    expect(onChange).toHaveBeenCalledWith("a", expect.objectContaining({ value: "a", label: "Alpha" }));
    view.unmount();
  });

  it("does not open when disabled", () => {
    const view = mount(<Select options={OPTIONS} disabled placeholder="Pick" />);
    const trigger = view.container.querySelector(".dmc-ui-select-trigger") as HTMLButtonElement;
    act(() => {
      trigger.click();
    });
    expect(view.container.querySelector('[data-open="true"]')).toBeNull();
    view.unmount();
  });

  it("shows error message when error and msg are set", () => {
    const view = mount(
      <Select options={OPTIONS} error msg="Обязательное поле" placeholder="Pick" />,
    );
    expect(view.container.querySelector(".dmc-ui-select-error")?.textContent).toBe("Обязательное поле");
    expect(view.container.querySelector('[data-error="true"]')).not.toBeNull();
    view.unmount();
  });

  it("sets size-* class alongside data-dmc-size", () => {
    const view = mount(<Select options={OPTIONS} size="s" placeholder="Pick" />);
    const root = view.container.querySelector(".dmc-ui-select");
    expect(root?.getAttribute("data-dmc-size")).toBe("s");
    expect(root?.classList.contains("size-s")).toBe(true);
    view.unmount();
  });
});