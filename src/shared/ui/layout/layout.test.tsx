import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { ThemeProvider } from "../theme-context";
import { Layout } from "./layout";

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

function installMatchMediaMock(
  listenerMap: Map<string, Set<(event: MediaQueryListEvent) => void>>,
  getMatches: () => boolean,
) {
  window.matchMedia = vi.fn((query: string) => {
    const mql = {
      media: query,
      get matches() {
        return getMatches();
      },
      addEventListener: (_: string, handler: (event: MediaQueryListEvent) => void) => {
        if (!listenerMap.has(query)) {
          listenerMap.set(query, new Set());
        }
        listenerMap.get(query)?.add(handler);
      },
      removeEventListener: (_: string, handler: (event: MediaQueryListEvent) => void) => {
        listenerMap.get(query)?.delete(handler);
      },
    } as MediaQueryList;
    return mql;
  }) as typeof window.matchMedia;
}

describe("Layout", () => {
  it("legacy flat applies motion styles when animate is true", () => {
    const motionListeners = new Map<string, Set<(event: MediaQueryListEvent) => void>>();
    installMatchMediaMock(motionListeners, () => false);
    const view = mount(
      <Layout animate>
        <p>Контент</p>
      </Layout>,
    );
    const column = view.container.querySelector(".dmc-ui-layout");
    expect(column).toBeTruthy();
    expect((column as HTMLElement).style.transform).toBe("translateX(100%)");
    expect((column as HTMLElement).style.transition).toContain("0.6s");
    view.unmount();
  });

  it("legacy shell renders sidebar wrapper when header prop is set", () => {
    const view = mount(
      <Layout header={<nav>Меню</nav>}>
        <p>Страница</p>
      </Layout>,
    );
    expect(view.container.querySelector(".dmc-ui-layout-shell")).toBeTruthy();
    expect(view.container.querySelector(".dmc-ui-layout-header")?.textContent).toBe("Меню");
    const content = view.container.querySelector(".dmc-ui-layout-content");
    expect(content).toBeTruthy();
    expect(content?.tagName).toBe("MAIN");
    view.unmount();
  });

  it("compound layout with sider uses horizontal root class", () => {
    const view = mount(
      <Layout>
        <Layout.Sider width={180}>Nav</Layout.Sider>
        <Layout.Content>Main</Layout.Content>
      </Layout>,
    );
    const root = view.container.querySelector(".dmc-layout--has-sider") as HTMLElement;
    expect(root).toBeTruthy();
    expect(root.style.flexDirection).toBe("row");
    expect(view.container.querySelector(".dmc-layout-sider")).toBeTruthy();
    expect(view.container.querySelector(".dmc-layout-content")?.textContent).toContain("Main");
    view.unmount();
  });

  it("wrapped sider still enables horizontal layout via registration", () => {
    const view = mount(
      <Layout>
        <Layout.Header>Шапка</Layout.Header>
        <div>
          <Layout.Sider width={180}>Nav</Layout.Sider>
        </div>
        <Layout.Content>Main</Layout.Content>
      </Layout>,
    );
    expect(view.container.querySelector(".dmc-layout--has-sider")).toBeTruthy();
    view.unmount();
  });

  it("hasSider prop overrides automatic detection", () => {
    const view = mount(
      <Layout hasSider={false}>
        <Layout.Sider width={180}>Nav</Layout.Sider>
        <Layout.Content>Main</Layout.Content>
      </Layout>,
    );
    expect(view.container.querySelector(".dmc-layout--has-sider")).toBeNull();
    view.unmount();
  });

  it("sider collapses on trigger click", () => {
    const onCollapse = vi.fn();
    const view = mount(
      <Layout>
        <Layout.Sider collapsible width={200} onCollapse={onCollapse}>
          Nav
        </Layout.Sider>
        <Layout.Content>Main</Layout.Content>
      </Layout>,
    );
    const sider = view.container.querySelector(".dmc-layout-sider") as HTMLElement;
    expect(sider.getAttribute("data-collapsed")).toBe("false");
    const trigger = view.container.querySelector(".dmc-layout-sider-trigger-btn") as HTMLButtonElement;
    act(() => {
      trigger.click();
    });
    expect(sider.getAttribute("data-collapsed")).toBe("true");
    expect(onCollapse).toHaveBeenCalledWith(true, "clickTrigger");
    view.unmount();
  });

  describe("breakpoint", () => {
    const listeners = new Map<string, Set<(event: MediaQueryListEvent) => void>>();
    let matches = false;

    beforeEach(() => {
      listeners.clear();
      matches = false;
      installMatchMediaMock(listeners, () => matches);
    });

    it("collapses sider when viewport is below breakpoint", () => {
      const onBreakpoint = vi.fn();
      const view = mount(
        <Layout>
          <Layout.Sider breakpoint="lg" onBreakpoint={onBreakpoint}>
            Nav
          </Layout.Sider>
          <Layout.Content>Main</Layout.Content>
        </Layout>,
      );
      expect(onBreakpoint).toHaveBeenCalledWith(false);
      const query = "(max-width: 991px)";
      matches = true;
      act(() => {
        listeners.get(query)?.forEach((handler) => {
          handler({ matches: true } as MediaQueryListEvent);
        });
      });
      const sider = view.container.querySelector(".dmc-layout-sider");
      expect(sider?.getAttribute("data-collapsed")).toBe("true");
      expect(onBreakpoint).toHaveBeenCalledWith(true);
      view.unmount();
    });
  });
});