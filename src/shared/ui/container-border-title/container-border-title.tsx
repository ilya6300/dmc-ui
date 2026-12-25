import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cls } from "../../lib";
import { resolveSize, type SizeName } from "../theme-context";
import "./container-border-title.css";

export type ContainerBorderTitleProps = HTMLAttributes<HTMLDivElement> & {
  title?: ReactNode;
  children?: ReactNode;
  size?: SizeName;
  style?: CSSProperties;
};

/** Контейнер с рамкой и заголовком поверх верхней акцентной границы. */
export function ContainerBorderTitle({
  title,
  children,
  size,
  style,
  ...rest
}: ContainerBorderTitleProps) {
  const resolvedSize = resolveSize(size);

  return (
    <div
      className={cls("dmc-ui-container-border-title", `size-${resolvedSize}`)}
      data-dmc-size={resolvedSize}
      style={style}
      {...rest}
    >
      {title ? <span className="dmc-ui-container-border-title-label">{title}</span> : null}
      {children}
    </div>
  );
}