import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { Header } from "./Header.jsx";
import { Layout } from "./Layout.jsx";

describe("Layout", () => {
  it("renders simple layout without header", () => {
    const container = document.createElement("div");
    const root = createRoot(container);

    act(() => {
      root.render(
        <Layout>
          <div data-testid="content">Content</div>
        </Layout>,
      );
    });

    expect(container.querySelector(".dmc-ui-layout")).not.toBeNull();
    expect(container.querySelector(".dmc-ui-layout-shell")).toBeNull();
    expect(container.querySelector('[data-testid="content"]')?.textContent).toBe(
      "Content",
    );

    act(() => {
      root.unmount();
    });
  });

  it("renders shell with header and outlet/children", () => {
    const container = document.createElement("div");
    const root = createRoot(container);

    act(() => {
      root.render(
        <Layout
          header={<Header title="DMC" />}
          outlet={<div data-testid="outlet">Outlet content</div>}
        />,
      );
    });

    expect(container.querySelector(".dmc-ui-layout-shell")).not.toBeNull();
    expect(
      container.querySelector(".dmc-ui-layout-header .dmc-ui-header"),
    ).not.toBeNull();
    expect(
      container.querySelector('.dmc-ui-layout-content [data-testid="outlet"]')
        ?.textContent,
    ).toBe("Outlet content");

    act(() => {
      root.unmount();
    });
  });
});
