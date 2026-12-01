import React from "react";
import { mergeStyle } from "./tokens";
import { resolveSize } from "./sizes.js";

export function Toggle({
  active,
  label,
  variant = "switch",
  onClick,
  onChange,
  style,
  size,
  disabled = false,
  ariaLabel,
  trackStartIcon,
  trackEndIcon,
}) {
  const resolvedSize = resolveSize(size);

  if (variant === "text") {
    return label ? (
      <span
        className="dmc-ui-toggle"
        data-dmc-variant="text"
        data-dmc-size={resolvedSize}
        style={style}
      >
        <span className="dmc-ui-toggle-label">{label}</span>
      </span>
    ) : null;
  }

  const handleClick = (e) => {
    e.preventDefault();
    if (disabled) {
      return;
    }
    onClick?.(e);
    onChange?.(!active);
  };

  return (
    <button
      type="button"
      className="dmc-ui-toggle"
      data-dmc-size={resolvedSize}
      data-active={active ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      style={mergeStyle(undefined, style)}
      onClick={handleClick}
      aria-pressed={!!active}
      aria-label={ariaLabel || (label ? undefined : "Переключатель")}
      disabled={disabled}
    >
      <span className="dmc-ui-toggle-track" aria-hidden="true">
        {trackStartIcon || trackEndIcon ? (
          <span className="dmc-ui-toggle-track-icons">
            <span className="dmc-ui-toggle-track-icon">{trackStartIcon}</span>
            <span className="dmc-ui-toggle-track-icon">{trackEndIcon}</span>
          </span>
        ) : null}
        <span className="dmc-ui-toggle-knob" />
      </span>
      {label ? <span className="dmc-ui-toggle-label">{label}</span> : null}
    </button>
  );
}
