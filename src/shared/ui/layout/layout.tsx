import { useMemo, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cls, mergeStyle } from "../../lib";
import { LayoutAnimateContext, LayoutSiderContext } from "./layout-context";
import { LAYOUT_CONTENT_STYLE, useEnterMotion } from "./layout-motion";
import { LayoutContent, LayoutFooter, LayoutHeader } from "./layout-parts";
import { LayoutSider } from "./layout-sider";
import { childrenHaveLayoutPart, childrenHaveSider, type LayoutRootComponent } from "./layout-utils";
import "./layout.css";

export type LayoutProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  /** Боковая колонка (меню): на десктопе слева, на узком экране сверху. Не путать с `Layout.Header`. */
  header?: ReactNode;
  /** Контент вместо `children` (как React Router `Outlet`). */
  outlet?: ReactNode;
  style?: CSSProperties;
  /** Стили колонки контента при переданном `header`. */
  contentStyle?: CSSProperties;
  animate?: boolean;
  /** Как antd: горизонтальная раскладка при наличии `Layout.Sider`; иначе вычисляется из `children`. */
  hasSider?: boolean;
};

const COMPOUND_ROOT_STYLE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box",
};

function LegacyFlatLayout({
  children,
  outlet,
  style,
  animate = false,
  className,
  ...rest
}: LayoutProps) {
  const motionStyle = useEnterMotion(animate);
  const content = outlet !== undefined ? outlet : children;

  return (
    <div
      className={cls("dmc-ui-layout", className)}
      style={mergeStyle(LAYOUT_CONTENT_STYLE, motionStyle, style)}
      {...rest}
    >
      {content}
    </div>
  );
}

function LegacyShellLayout({
  children,
  header,
  outlet,
  style,
  contentStyle,
  animate = false,
  className,
  ...rest
}: LayoutProps & { header: ReactNode }) {
  const motionStyle = useEnterMotion(animate);
  const content = outlet !== undefined ? outlet : children;

  return (
    <div className={cls("dmc-ui-layout-shell", className)} style={style} {...rest}>
      <div className="dmc-ui-layout-header">{header}</div>
      <main
        className="dmc-ui-layout dmc-ui-layout-content"
        style={mergeStyle(LAYOUT_CONTENT_STYLE, motionStyle, contentStyle)}
      >
        {content}
      </main>
    </div>
  );
}

function CompoundLayout({
  children,
  style,
  animate = false,
  hasSider: hasSiderProp,
  className,
  ...rest
}: LayoutProps) {
  const [siderIds, setSiderIds] = useState<string[]>([]);
  const siderHook = useMemo(
    () => ({
      addSider: (id: string) => {
        setSiderIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      },
      removeSider: (id: string) => {
        setSiderIds((prev) => prev.filter((item) => item !== id));
      },
    }),
    [],
  );
  const hasSider = hasSiderProp ?? (childrenHaveSider(children) || siderIds.length > 0);

  return (
    <LayoutSiderContext.Provider value={siderHook}>
      <LayoutAnimateContext.Provider value={{ animate }}>
        <div
          className={cls("dmc-layout", hasSider ? "dmc-layout--has-sider" : undefined, className)}
          style={mergeStyle(
            COMPOUND_ROOT_STYLE,
            hasSider ? { flexDirection: "row", alignItems: "stretch" } : null,
            style,
          )}
          {...rest}
        >
          {children}
        </div>
      </LayoutAnimateContext.Provider>
    </LayoutSiderContext.Provider>
  );
}

/** Колонка контента страницы / flex-оболочка (antd) с опциональной входной анимацией. */
function LayoutComponent({
  children,
  header,
  outlet,
  style,
  contentStyle,
  animate = false,
  hasSider,
  className,
  ...rest
}: LayoutProps) {
  if (header) {
    return (
      <LegacyShellLayout
        header={header}
        outlet={outlet}
        style={style}
        contentStyle={contentStyle}
        animate={animate}
        className={className}
        {...rest}
      >
        {children}
      </LegacyShellLayout>
    );
  }

  const compound = childrenHaveLayoutPart(children);
  if (compound) {
    return (
      <CompoundLayout
        animate={animate}
        hasSider={hasSider}
        style={style}
        className={className}
        {...rest}
      >
        {children}
      </CompoundLayout>
    );
  }

  return (
    <LegacyFlatLayout
      outlet={outlet}
      style={style}
      animate={animate}
      className={className}
      {...rest}
    >
      {children}
    </LegacyFlatLayout>
  );
}

(LayoutComponent as LayoutRootComponent).__DMC_LAYOUT_ROOT = true;

export const Layout = Object.assign(LayoutComponent, {
  Header: LayoutHeader,
  Sider: LayoutSider,
  Content: LayoutContent,
  Footer: LayoutFooter,
});

export type { LayoutContentProps, LayoutFooterProps, LayoutHeaderProps } from "./layout-parts";
export type { LayoutSiderCollapseType, LayoutSiderProps } from "./layout-sider";
export type { LayoutBreakpoint, LayoutPartName } from "./layout-utils";

