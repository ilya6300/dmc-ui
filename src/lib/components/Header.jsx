import React, { useCallback, useEffect, useState } from "react";
import { joinClass } from "./joinClass";
import { mergeStyle } from "./tokens";

export const HEADER_STORAGE_KEY = "dmc-ui-header-collapsed";

function readCollapsedFromStorage(storageKey, fallback) {
  if (typeof window === "undefined" || !storageKey) {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw === "true") return true;
    if (raw === "false") return false;
  } catch {
    // Игнорируем ошибки доступа к localStorage (SSR, приватный режим)
  }
  return fallback;
}

function writeCollapsedToStorage(storageKey, value) {
  if (typeof window === "undefined" || !storageKey) {
    return;
  }
  try {
    window.localStorage.setItem(storageKey, String(Boolean(value)));
  } catch {
    // Игнорируем ошибки записи в localStorage
  }
}

function CollapseChevronIcon({ collapsed }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d={collapsed ? "M5 3l4 4-4 4" : "M9 3L5 7l4 4"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BurgerIcon({ open }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      {open ? (
        <path
          d="M5 5l10 10M15 5L5 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M3 5h14M3 10h14M3 15h14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

/**
 * Навигационный Header (боковая панель на десктопе с сохранением состояния в localStorage
 * и полноэкранный бургер-меню на мобильных устройствах).
 */
export function Header({
  logo,
  collapsedLogo,
  title,
  subtitle,
  topActions,
  items,
  children,
  footer,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  storageKey = HEADER_STORAGE_KEY,
  mobileOpen: mobileOpenProp,
  onMobileOpenChange,
  closeOnItemClick = true,
  collapseLabel = "Свернуть меню",
  expandLabel = "Развернуть меню",
  menuOpenLabel = "Открыть меню",
  menuCloseLabel = "Закрыть меню",
  className,
  style,
  ...rest
}) {
  const isCollapsedControlled = collapsedProp !== undefined;
  const [internalCollapsed, setInternalCollapsed] = useState(() =>
    readCollapsedFromStorage(storageKey, defaultCollapsed),
  );
  const collapsed = isCollapsedControlled ? collapsedProp : internalCollapsed;

  const isMobileControlled = mobileOpenProp !== undefined;
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const mobileOpen = isMobileControlled ? mobileOpenProp : internalMobileOpen;

  const setCollapsed = useCallback(
    (next) => {
      const nextValue = typeof next === "function" ? next(collapsed) : Boolean(next);
      if (!isCollapsedControlled) {
        setInternalCollapsed(nextValue);
      }
      writeCollapsedToStorage(storageKey, nextValue);
      onCollapsedChange?.(nextValue);
    },
    [collapsed, isCollapsedControlled, onCollapsedChange, storageKey],
  );

  const setMobileOpen = useCallback(
    (next) => {
      const nextValue = typeof next === "function" ? next(mobileOpen) : Boolean(next);
      if (!isMobileControlled) {
        setInternalMobileOpen(nextValue);
      }
      onMobileOpenChange?.(nextValue);
    },
    [isMobileControlled, mobileOpen, onMobileOpenChange],
  );

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, setMobileOpen]);

  const handleToggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  const handleToggleMobile = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleItemClick = (item, event) => {
    item.onClick?.(event);
    if (closeOnItemClick && mobileOpen) {
      setMobileOpen(false);
    }
  };

  const renderedLogo =
    collapsed && !mobileOpen && collapsedLogo !== undefined ? (
      collapsedLogo
    ) : logo !== undefined ? (
      logo
    ) : title || subtitle ? (
      <div className="dmc-ui-header__brand">
        {title ? <span className="dmc-ui-header__title">{title}</span> : null}
        {subtitle ? (
          <span className="dmc-ui-header__subtitle">{subtitle}</span>
        ) : null}
      </div>
    ) : null;

  return (
    <header
      className={joinClass("dmc-ui-header", className)}
      data-collapsed={collapsed ? "true" : "false"}
      data-mobile-open={mobileOpen ? "true" : "false"}
      style={mergeStyle(undefined, style)}
      {...rest}
    >
      <div className="dmc-ui-header__top">
        {renderedLogo}
        {topActions ? (
          <div className="dmc-ui-header__top-actions">{topActions}</div>
        ) : null}
        <button
          type="button"
          className="dmc-ui-header__burger"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? menuCloseLabel : menuOpenLabel}
          onClick={handleToggleMobile}
        >
          <BurgerIcon open={mobileOpen} />
        </button>
      </div>

      <nav className="dmc-ui-header__nav">
        {Array.isArray(items)
          ? items.map((item, idx) => {
              const key = item.key ?? item.href ?? item.label ?? idx;
              const Tag = item.href ? "a" : "button";
              const tagProps = item.href
                ? { href: item.href }
                : { type: "button" };
              return (
                <Tag
                  key={key}
                  {...tagProps}
                  className="dmc-ui-header__item"
                  data-active={item.active ? "true" : undefined}
                  aria-current={item.active ? "page" : undefined}
                  title={collapsed && !mobileOpen ? item.label : undefined}
                  onClick={(e) => handleItemClick(item, e)}
                >
                  {item.icon ? (
                    <span className="dmc-ui-header__item-icon">{item.icon}</span>
                  ) : null}
                  <span className="dmc-ui-header__item-label">{item.label}</span>
                  {item.badge !== undefined && item.badge !== null ? (
                    <span className="dmc-ui-header__item-badge">{item.badge}</span>
                  ) : null}
                </Tag>
              );
            })
          : null}
        {children}
      </nav>

      <div className="dmc-ui-header__bottom">
        {footer ? <div className="dmc-ui-header__footer">{footer}</div> : null}
        <div className="dmc-ui-header__collapse-row">
          <button
            type="button"
            className="dmc-ui-header__collapse-btn"
            aria-expanded={!collapsed}
            aria-label={collapsed ? expandLabel : collapseLabel}
            title={collapsed ? expandLabel : collapseLabel}
            onClick={handleToggleCollapse}
          >
            <CollapseChevronIcon collapsed={collapsed} />
          </button>
        </div>
      </div>
    </header>
  );
}
