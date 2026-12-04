import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { mergeStyle } from "./tokens";
import { useTheme } from "./ThemeContext.jsx";
import { SiteModalHeader } from "./SiteModalHeader";

export function SideDrawerCloseButton({ onClick, title = "Закрыть", style }) {
  return (
    <button
      type="button"
      className="dmc-ui-drawer-close"
      title={title}
      aria-label={title}
      onClick={onClick}
      style={mergeStyle(undefined, style)}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M4 4l8 8M12 4l-8 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

export function SideDrawer({
  open = true,
  onClose,
  animation_background = 2,
  title,
  titleId,
  toolbar,
  headerActions,
  children,
  footer,
  w,
  style,
  layoutStyle,
  rootStyle,
  usePortal = true,
  closeOnBackdrop = true,
}) {
  const { theme } = useTheme();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!open) {
      setEntered(false);
      return undefined;
    }
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open || !onClose) {
      return undefined;
    }
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const headerToolbar = toolbar ?? headerActions;
  const backgroundAnimation =
    Number.isInteger(Number(animation_background)) &&
    Number(animation_background) >= 0 &&
    Number(animation_background) <= 5
      ? Number(animation_background)
      : 2;

  const content = (
    <div
      className="dmc-ui-modal-background"
      data-animation-background={backgroundAnimation}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="dmc-ui-drawer"
        data-dmc-theme={theme}
        data-entered={entered ? "true" : "false"}
        style={mergeStyle(w != null ? { width: w } : undefined, rootStyle)}
      >
        <div className="dmc-ui-drawer-layout" style={layoutStyle}>
          <section
            className="dmc-ui-drawer-body"
            style={style}
            aria-labelledby={titleId}
          >
            {title ? (
              <SiteModalHeader
                title={title}
                titleId={titleId}
                toolbar={headerToolbar}
              />
            ) : null}
            {children}
          </section>
          {footer ? <div className="dmc-ui-drawer-footer">{footer}</div> : null}
        </div>
      </div>
    </div>
  );

  if (usePortal) {
    return createPortal(content, document.body);
  }
  return content;
}
