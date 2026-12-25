import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { ContainerBorderTitle } from "./container-border-title";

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

describe("ContainerBorderTitle", () => {
  it("renders title label when title is provided", () => {
    const view = mount(<ContainerBorderTitle title="Параметры">content</ContainerBorderTitle>);
    expect(view.container.querySelector(".dmc-ui-container-border-title-label")?.textContent).toBe(
      "Параметры",
    );
    view.unmount();
  });

  it("does not render label element without title", () => {
    const view = mount(<ContainerBorderTitle>content</ContainerBorderTitle>);
    expect(view.container.querySelector(".dmc-ui-container-border-title-label")).toBeNull();
    view.unmount();
  });

  it("sets data-dmc-size and size-* class on root", () => {
    const view = mount(
      <ContainerBorderTitle title="T" size="l">
        content
      </ContainerBorderTitle>,
    );
    const root = view.container.querySelector(".dmc-ui-container-border-title");
    expect(root?.getAttribute("data-dmc-size")).toBe("l");
    expect(root?.classList.contains("size-l")).toBe(true);
    view.unmount();
  });
});