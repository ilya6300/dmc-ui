import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

export type LayoutPartName = "header" | "sider" | "content" | "footer";

export type LayoutPartComponent = {
  __DMC_LAYOUT_PART?: LayoutPartName;
};

export type LayoutRootComponent = {
  __DMC_LAYOUT_ROOT?: boolean;
};

/** Breakpoints aligned with antd Layout.Sider (min-width). */
export const LAYOUT_BREAKPOINTS = {
  xs: 480,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600,
  xxxl: 1920,
} as const;

export type LayoutBreakpoint = keyof typeof LAYOUT_BREAKPOINTS;

export function getBreakpointMinWidth(breakpoint: LayoutBreakpoint): number {
  return LAYOUT_BREAKPOINTS[breakpoint];
}

function getElementType(child: ReactElement): LayoutPartComponent & LayoutRootComponent {
  return child.type as LayoutPartComponent & LayoutRootComponent;
}

export function isLayoutPartChild(child: ReactNode): child is ReactElement {
  if (!isValidElement(child)) {
    return false;
  }
  return getElementType(child).__DMC_LAYOUT_PART != null;
}

export function isNestedLayoutChild(child: ReactNode): boolean {
  if (!isValidElement(child)) {
    return false;
  }
  return getElementType(child).__DMC_LAYOUT_ROOT === true;
}

export function childrenHaveLayoutPart(children: ReactNode): boolean {
  return Children.toArray(children).some((child) => isLayoutPartChild(child) || isNestedLayoutChild(child));
}

export function childrenHaveSider(children: ReactNode): boolean {
  return Children.toArray(children).some((child) => {
    if (!isValidElement(child)) {
      return false;
    }
    return getElementType(child).__DMC_LAYOUT_PART === "sider";
  });
}

export function normalizeWidth(value: number | string | undefined, fallback: number | string): string {
  if (value == null) {
    return typeof fallback === "number" ? `${fallback}px` : fallback;
  }
  return typeof value === "number" ? `${value}px` : value;
}