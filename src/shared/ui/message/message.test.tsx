import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { ThemeProvider } from "../theme-context";
import { Notification } from "../notification/notification";
import { Message } from "./message";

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

describe("toast components", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("Message renders dmc-message root", () => {
    const view = mount(<Message color="success">OK</Message>);
    expect(view.container.querySelector(".dmc-message")).toBeTruthy();
    view.unmount();
  });

  it("Notification renders dmc-notification root", () => {
    const view = mount(
      <Notification title="T" color="primary">
        Body
      </Notification>,
    );
    expect(view.container.querySelector(".dmc-notification")).toBeTruthy();
    view.unmount();
  });
});