import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { mergeStyle } from "../../lib";
import { resolveSize, useTheme, type SizeName } from "../theme-context";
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
  const { colors } = useTheme();
  const resolvedSize = resolveSize(size);

  return (
    <div
      className="dmc-ui-container-border-title"
      data-dmc-size={resolvedSize}
      style={mergeStyle({ color: colors.textPrimary }, style)}
      {...rest}
    >
      {title ? <span className="dmc-ui-container-border-title-label">{title}</span> : null}
      {children}
    </div>
  );
}