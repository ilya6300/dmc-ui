import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cls, mergeStyle } from "../../lib";
import { useLayoutAnimateContext } from "./layout-context";
import { LAYOUT_CONTENT_STYLE, useEnterMotion } from "./layout-motion";
import type { LayoutPartComponent } from "./layout-utils";

export type LayoutHeaderProps = HTMLAttributes<HTMLElement> & {
  children?: ReactNode;
  style?: CSSProperties;
};

function LayoutHeader({ children, style, className, ...rest }: LayoutHeaderProps) {
  return (
    <header
      className={cls("dmc-layout-header", className)}
      style={style}
      {...rest}
    >
      {children}
    </header>
  );
}
(LayoutHeader as LayoutPartComponent).__DMC_LAYOUT_PART = "header";

export type LayoutFooterProps = HTMLAttributes<HTMLElement> & {
  children?: ReactNode;
  style?: CSSProperties;
};

function LayoutFooter({ children, style, className, ...rest }: LayoutFooterProps) {
  return (
    <footer
      className={cls("dmc-layout-footer", className)}
      style={style}
      {...rest}
    >
      {children}
    </footer>
  );
}
(LayoutFooter as LayoutPartComponent).__DMC_LAYOUT_PART = "footer";

export type LayoutContentProps = HTMLAttributes<HTMLElement> & {
  children?: ReactNode;
  style?: CSSProperties;
  /** Переопределяет `animate` с корневого `Layout`. */
  animate?: boolean;
};

function LayoutContent({ children, style, className, animate: animateProp, ...rest }: LayoutContentProps) {
  const { animate: animateFromContext } = useLayoutAnimateContext();
  const animate = animateProp ?? animateFromContext;
  const motionStyle = useEnterMotion(animate);

  return (
    <main
      className={cls("dmc-layout-content", "dmc-ui-layout", className)}
      style={mergeStyle(
        LAYOUT_CONTENT_STYLE,
        motionStyle,
        style,
      )}
      {...rest}
    >
      {children}
    </main>
  );
}
(LayoutContent as LayoutPartComponent).__DMC_LAYOUT_PART = "content";

export { LayoutContent, LayoutFooter, LayoutHeader };
