import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Header, HEADER_STORAGE_KEY } from "./Header.jsx";

describe("Header", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.body.style.overflow = "";
  });

  it("toggles collapsed state on arrow click and saves to localStorage", () => {
    const container = document.createElement("div");
    const root = createRoot(container);

    act(() => {
      root.render(
        <Header
          title="DMC"
          subtitle="личный кабинет"
          items={[{ key: "a", label: "Раздел A", active: true }]}
        />,
      );
    });

    const header = container.querySelector("header.dmc-ui-header");
    expect(header.getAttribute("data-collapsed")).toBe("false");

    const collapseBtn = container.querySelector(".dmc-ui-header__collapse-btn");
    act(() => {
      collapseBtn.click();
    });

    expect(header.getAttribute("data-collapsed")).toBe("true");
    expect(window.localStorage.getItem(HEADER_STORAGE_KEY)).toBe("true");

    act(() => {
      collapseBtn.click();
    });

    expect(header.getAttribute("data-collapsed")).toBe("false");
    expect(window.localStorage.getItem(HEADER_STORAGE_KEY)).toBe("false");

    act(() => {
      root.unmount();
    });
  });

  it("restores collapsed state from localStorage on mount", () => {
    window.localStorage.setItem("custom-header-key", "true");
    const container = document.createElement("div");
    const root = createRoot(container);

    act(() => {
      root.render(<Header title="DMC" storageKey="custom-header-key" />);
    });

    const header = container.querySelector("header.dmc-ui-header");
    expect(header.getAttribute("data-collapsed")).toBe("true");

    act(() => {
      root.unmount();
    });
  });

  it("opens fullscreen mobile menu on burger click and closes on item click or Escape", () => {
    const onItemClick = vi.fn();
    const container = document.createElement("div");
    const root = createRoot(container);

    act(() => {
      root.render(
        <Header
          title="DMC"
          items={[{ key: "a", label: "Раздел A", onClick: onItemClick }]}
        />,
      );
    });

    const header = container.querySelector("header.dmc-ui-header");
    const burgerBtn = container.querySelector(".dmc-ui-header__burger");
    expect(header.getAttribute("data-mobile-open")).toBe("false");

    act(() => {
      burgerBtn.click();
    });
    expect(header.getAttribute("data-mobile-open")).toBe("true");
    expect(document.body.style.overflow).toBe("hidden");

    const itemBtn = container.querySelector(".dmc-ui-header__item");
    act(() => {
      itemBtn.click();
    });
    expect(onItemClick).toHaveBeenCalledTimes(1);
    expect(header.getAttribute("data-mobile-open")).toBe("false");
    expect(document.body.style.overflow).toBe("");

    act(() => {
      burgerBtn.click();
    });
    expect(header.getAttribute("data-mobile-open")).toBe("true");

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(header.getAttribute("data-mobile-open")).toBe("false");

    act(() => {
      root.unmount();
    });
  });
});
