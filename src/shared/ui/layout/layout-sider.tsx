import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cls, mergeStyle } from "../../lib";
import { useLayoutSiderContext } from "./layout-context";
import {
  getBreakpointMinWidth,
  normalizeWidth,
  type LayoutBreakpoint,
  type LayoutPartComponent,
} from "./layout-utils";

export type LayoutSiderCollapseType = "clickTrigger" | "responsive";

export type LayoutSiderProps = HTMLAttributes<HTMLElement> & {
  children?: ReactNode;
  width?: number | string;
  collapsedWidth?: number | string;
  collapsible?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  reverseArrow?: boolean;
  theme?: "light" | "dark";
  trigger?: ReactNode | null;
  breakpoint?: LayoutBreakpoint;
  zeroWidthTriggerStyle?: CSSProperties;
  style?: CSSProperties;
  onCollapse?: (collapsed: boolean, type: LayoutSiderCollapseType) => void;
  onBreakpoint?: (broken: boolean) => void;
};

function DefaultTrigger({
  collapsed,
  reverseArrow,
  onClick,
}: {
  collapsed: boolean;
  reverseArrow?: boolean;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  const pointsRight = reverseArrow ? !collapsed : collapsed;

  return (
    <button
      type="button"
      className="dmc-layout-sider-trigger-btn"
      aria-label={collapsed ? "Развернуть боковую панель" : "Свернуть боковую панель"}
      onClick={onClick}
    >
      <span
        className={cls(
          "dmc-layout-sider-trigger-arrow",
          pointsRight ? "dmc-layout-sider-trigger-arrow--right" : undefined,
        )}
        aria-hidden
      />
    </button>
  );
}

function useLayoutBreakpoint(
  breakpoint: LayoutBreakpoint | undefined,
  onBreakpoint?: (broken: boolean) => void,
) {
  const [broken, setBroken] = useState(false);
  const onBreakpointRef = useRef(onBreakpoint);
  onBreakpointRef.current = onBreakpoint;

  useEffect(() => {
    if (breakpoint == null || typeof window === "undefined") {
      setBroken(false);
      return undefined;
    }

    const minWidth = getBreakpointMinWidth(breakpoint);
    const query = `(max-width: ${minWidth - 1}px)`;
    const mql = window.matchMedia(query);

    const apply = (matches: boolean) => {
      setBroken(matches);
      onBreakpointRef.current?.(matches);
    };

    apply(mql.matches);

    const onChange = (event: MediaQueryListEvent) => {
      apply(event.matches);
    };

    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [breakpoint]);

  return broken;
}

function LayoutSider({
  children,
  width = 200,
  collapsedWidth = 80,
  collapsible = false,
  collapsed,
  defaultCollapsed = false,
  reverseArrow = false,
  theme = "dark",
  trigger,
  breakpoint,
  zeroWidthTriggerStyle,
  style,
  className,
  onCollapse,
  onBreakpoint,
  ...rest
}: LayoutSiderProps) {
  const broken = useLayoutBreakpoint(breakpoint, onBreakpoint);
  const collapsedControlled = collapsed !== undefined;
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const wasBrokenRef = useRef(broken);
  const siderHook = useLayoutSiderContext();
  const siderId = useId();

  useEffect(() => {
    if (!siderHook) {
      return undefined;
    }
    siderHook.addSider(siderId);
    return () => siderHook.removeSider(siderId);
  }, [siderHook, siderId]);

  const userCollapsed = collapsedControlled ? collapsed : internalCollapsed;
  const effectiveCollapsed = broken || userCollapsed;

  useEffect(() => {
    const wasBroken = wasBrokenRef.current;
    if (broken && !wasBroken) {
      onCollapse?.(true, "responsive");
    } else if (!broken && wasBroken && !collapsedControlled) {
      setInternalCollapsed(defaultCollapsed);
      onCollapse?.(defaultCollapsed, "responsive");
    }
    wasBrokenRef.current = broken;
  }, [broken, collapsedControlled, defaultCollapsed, onCollapse]);

  const setCollapsed = useCallback(
    (next: boolean, type: LayoutSiderCollapseType) => {
      if (!collapsedControlled) {
        setInternalCollapsed(next);
      }
      onCollapse?.(next, type);
    },
    [collapsedControlled, onCollapse],
  );

  const handleTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (broken) {
      return;
    }
    setCollapsed(!userCollapsed, "clickTrigger");
  };

  const expandedWidth = normalizeWidth(width, 200);
  const narrowWidth = normalizeWidth(collapsedWidth, 80);
  const isZeroWidth = effectiveCollapsed && (collapsedWidth === 0 || narrowWidth === "0px");

  const triggerNode =
    trigger === null
      ? null
      : (trigger ?? (
          <DefaultTrigger
            collapsed={effectiveCollapsed}
            reverseArrow={reverseArrow}
            onClick={handleTriggerClick}
          />
        ));

  return (
    <aside
      className={cls(
        "dmc-layout-sider",
        effectiveCollapsed ? "dmc-layout-sider--collapsed" : undefined,
        reverseArrow ? "dmc-layout-sider--reverse" : undefined,
        isZeroWidth ? "dmc-layout-sider--zero-width" : undefined,
        className,
      )}
      data-dmc-sider-theme={theme}
      data-collapsed={effectiveCollapsed ? "true" : "false"}
      style={mergeStyle(
        {
          width: effectiveCollapsed ? narrowWidth : expandedWidth,
          flexBasis: effectiveCollapsed ? narrowWidth : expandedWidth,
        },
        style,
      )}
      {...rest}
    >
      <div className="dmc-layout-sider-children">{children}</div>
      {collapsible && triggerNode && !isZeroWidth ? (
        <div className="dmc-layout-sider-trigger">{triggerNode}</div>
      ) : null}
      {collapsible && triggerNode && isZeroWidth ? (
        <div className="dmc-layout-sider-zero-trigger" style={zeroWidthTriggerStyle}>
          {triggerNode}
        </div>
      ) : null}
    </aside>
  );
}
(LayoutSider as LayoutPartComponent).__DMC_LAYOUT_PART = "sider";

export { LayoutSider };

