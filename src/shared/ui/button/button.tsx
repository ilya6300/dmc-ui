import type { ButtonHTMLAttributes, CSSProperties, MouseEvent, ReactNode } from "react";
import { Sections, Unstyled } from "../../internal";
import { cls } from "../../lib";
import "./button.css";

export type ButtonVariant = "filled" | "outline" | "tonal" | "text" | "plain" | "link";
/** Значения `variant` из legacy API (`primary`, `error`, `outline`, `green`). */
export type ButtonLegacyVariant = "primary" | "green";
export type ButtonVariantProp = ButtonVariant | ButtonLegacyVariant | "error";
export type ButtonColor = "primary" | "error" | "warning" | "secondary" | "success";
export type ButtonSize = "s" | "m" | "l";
export type ButtonShape = "default" | "round" | "rounded" | "square";

const LEGACY_VARIANT_MAP: Record<
  ButtonLegacyVariant | "error",
  { variant: ButtonVariant; color: ButtonColor }
> = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" },
};

function resolveButtonAppearance(
  variantProp: ButtonVariantProp | undefined,
  colorProp: ButtonColor,
): { variant: ButtonVariant; color: ButtonColor } {
  if (variantProp == null) {
    return { variant: "filled", color: colorProp };
  }
  const legacy = LEGACY_VARIANT_MAP[variantProp as keyof typeof LEGACY_VARIANT_MAP];
  if (legacy) {
    return { variant: legacy.variant, color: legacy.color };
  }
  if (variantProp === "outline") {
    return { variant: "outline", color: colorProp };
  }
  return { variant: variantProp as ButtonVariant, color: colorProp };
}

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "type"> & {
  children?: ReactNode;
  variant?: ButtonVariantProp;
  color?: ButtonColor;
  size?: ButtonSize;
  shape?: ButtonShape;
  block?: boolean;
  flat?: boolean;
  loading?: boolean;
  disabled?: boolean;
  active?: boolean;
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  type?: "button" | "submit" | "reset";
  style?: CSSProperties;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

/** Кнопка на Unstyled и Sections. Цвета и состояния — в button.css, токены `--dmc-button-`. */
export function Button({
  children,
  variant: variantProp = "filled",
  color: colorProp = "primary",
  size = "m",
  shape = "default",
  block = false,
  flat = false,
  loading = false,
  disabled = false,
  active = false,
  leftSection,
  rightSection,
  type = "button",
  style,
  onClick,
  className,
  ...rest
}: ButtonProps) {
  const { variant, color } = resolveButtonAppearance(variantProp, colorProp);
  const locked = disabled || loading;
  const iconOnly = !children && !!leftSection !== !!rightSection;
  const compact = iconOnly || shape === "round";

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (locked) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <Unstyled
      as="button"
      type={type}
      prefix="button"
      d="inline-flex"
      align="center"
      justify="center"
      pos="relative"
      p={compact ? 0 : size}
      {...rest}
      data-dmc-size={size}
      data-color={color}
      className={cls(
        "dmc-button",
        `size-${size}`,
        `dmc-button--${variant}`,
        shape !== "default" ? `dmc-button--${shape}` : undefined,
        block ? "dmc-button--block" : undefined,
        flat ? "dmc-button--flat" : undefined,
        loading ? "dmc-button--loading" : undefined,
        active ? "dmc-button--active" : undefined,
        iconOnly ? "dmc-button--icon" : undefined,
        className,
      )}
      style={style}
      disabled={locked}
      aria-busy={loading || undefined}
      aria-pressed={active || undefined}
      onClick={handleClick}
    >
      <Sections
        row
        noWrap
        align="center"
        justify="center"
        leftSection={leftSection}
        rightSection={rightSection}
        style={{ padding: 0, borderRadius: 0 }}
      >
        {children}
      </Sections>
    </Unstyled>
  );
}
