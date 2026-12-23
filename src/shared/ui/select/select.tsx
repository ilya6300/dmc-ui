import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { mergeStyle } from "../../lib";
import { resolveSize, useTheme, type SizeName } from "../theme-context";
import "./select.css";

export type SelectOption<T = string | number> = {
  value: T;
  label?: string;
  color?: string;
  badge?: ReactNode;
  disabled?: boolean;
};

type NormalizedOption = {
  value: string | number;
  label: string;
  color?: string;
  badge?: ReactNode;
  disabled: boolean;
};

function hasBadge(badge: ReactNode): boolean {
  return badge !== undefined && badge !== null && badge !== "";
}

function normalizeOptions(options: SelectProps["options"]): NormalizedOption[] {
  if (!Array.isArray(options)) return [];
  return options.map((opt) => {
    if (opt !== null && typeof opt === "object" && "value" in opt) {
      const row = opt as SelectOption;
      return {
        ...row,
        value: row.value,
        label: row.label ?? String(row.value ?? ""),
        disabled: Boolean(row.disabled),
      };
    }
    return {
      value: opt as string | number,
      label: String(opt),
      disabled: false,
    };
  });
}

export type SelectProps = Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> & {
  options?: readonly (string | number | SelectOption)[];
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (nextValue: string | number, option: NormalizedOption) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  msg?: string;
  emptyText?: string;
  size?: SizeName;
  name?: string;
  style?: CSSProperties;
};

/** Выпадающий список (одиночный выбор) с поддержкой цветных маркеров и бейджей опций. */
export function Select({
  options = [],
  value,
  defaultValue,
  onChange,
  label,
  placeholder = "Выберите значение",
  disabled = false,
  error = false,
  msg,
  emptyText = "Нет вариантов",
  size,
  id: idProp,
  name,
  "aria-label": ariaLabel,
  style,
  ...rest
}: SelectProps) {
  const { colors } = useTheme();
  const resolvedSize = resolveSize(size);
  const generatedId = useId();
  const triggerId = idProp ?? generatedId;
  const labelId = `${triggerId}-label`;
  const listboxId = `${triggerId}-listbox`;
  const errorMessageId = `${triggerId}-error`;

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const normalizedOptions = normalizeOptions(options);
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const selectedIndex =
    currentValue !== undefined && currentValue !== null
      ? normalizedOptions.findIndex((opt) => opt.value === currentValue)
      : -1;
  const selectedOption = selectedIndex >= 0 ? normalizedOptions[selectedIndex] : null;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const showErrorMsg = Boolean(error && msg);
  const isOpen = open && !disabled;
  const activeOptionId =
    isOpen && activeIndex >= 0 && activeIndex < normalizedOptions.length
      ? `${listboxId}-option-${activeIndex}`
      : undefined;

  useEffect(() => {
    if (disabled && open) {
      setOpen(false);
    }
  }, [disabled, open]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  const findFirstEnabledIndex = () => normalizedOptions.findIndex((opt) => !opt.disabled);

  const findLastEnabledIndex = () => {
    for (let i = normalizedOptions.length - 1; i >= 0; i -= 1) {
      if (!normalizedOptions[i].disabled) return i;
    }
    return -1;
  };

  const findStepEnabledIndex = (fromIndex: number, step: number) => {
    if (normalizedOptions.length === 0) return -1;
    if (fromIndex < 0 || fromIndex >= normalizedOptions.length) {
      return step > 0 ? findFirstEnabledIndex() : findLastEnabledIndex();
    }
    let idx = fromIndex + step;
    while (idx >= 0 && idx < normalizedOptions.length) {
      if (!normalizedOptions[idx].disabled) return idx;
      idx += step;
    }
    return fromIndex;
  };

  const openDropdown = (preferredDirection = 1) => {
    if (disabled) return;
    let initialIndex = -1;
    if (selectedIndex >= 0 && !normalizedOptions[selectedIndex].disabled) {
      initialIndex = selectedIndex;
    } else {
      initialIndex =
        preferredDirection < 0 ? findLastEnabledIndex() : findFirstEnabledIndex();
    }
    setActiveIndex(initialIndex);
    setOpen(true);
  };

  const selectOption = (option: NormalizedOption | undefined) => {
    if (!option || option.disabled) return;
    if (!isControlled) {
      setInternalValue(option.value);
    }
    onChange?.(option.value, option);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerClick = () => {
    if (disabled) return;
    if (isOpen) {
      setOpen(false);
    } else {
      openDropdown(1);
    }
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    switch (event.key) {
      case "Enter":
      case " ": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown(1);
        } else if (activeIndex >= 0 && activeIndex < normalizedOptions.length) {
          selectOption(normalizedOptions[activeIndex]);
        } else {
          setOpen(false);
        }
        break;
      }
      case "ArrowDown": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown(1);
        } else {
          setActiveIndex((prev) => findStepEnabledIndex(prev, 1));
        }
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown(-1);
        } else {
          setActiveIndex((prev) => findStepEnabledIndex(prev, -1));
        }
        break;
      }
      case "Home": {
        if (isOpen) {
          event.preventDefault();
          setActiveIndex(findFirstEnabledIndex());
        }
        break;
      }
      case "End": {
        if (isOpen) {
          event.preventDefault();
          setActiveIndex(findLastEnabledIndex());
        }
        break;
      }
      case "Escape": {
        if (isOpen) {
          event.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
        }
        break;
      }
      case "Tab": {
        if (isOpen) {
          setOpen(false);
        }
        break;
      }
      default:
        break;
    }
  };

  return (
    <div
      ref={rootRef}
      className="dmc-ui-select"
      data-dmc-size={resolvedSize}
      data-open={isOpen ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      data-error={error ? "true" : "false"}
      style={mergeStyle({ color: colors.textPrimary }, style)}
      {...rest}
    >
      {label ? (
        <label
          id={labelId}
          htmlFor={triggerId}
          className="dmc-ui-select-caption"
          style={{ color: colors.textSecondary }}
        >
          {label}
        </label>
      ) : null}

      {name ? <input type="hidden" name={name} value={currentValue ?? ""} /> : null}

      <div className="dmc-ui-select-control">
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          className="dmc-ui-select-trigger"
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          aria-labelledby={label ? labelId : undefined}
          aria-label={!label ? ariaLabel || placeholder || "Выбор значения" : undefined}
          aria-invalid={error || undefined}
          aria-describedby={showErrorMsg ? errorMessageId : undefined}
          disabled={disabled}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
        >
          <span className="dmc-ui-select-value">
            {selectedOption ? (
              <>
                {selectedOption.color ? (
                  <span
                    className="dmc-ui-select-dot"
                    style={{ backgroundColor: selectedOption.color }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="dmc-ui-select-label">{selectedOption.label}</span>
                {hasBadge(selectedOption.badge) ? (
                  <span
                    className="dmc-ui-select-badge"
                    data-colored={selectedOption.color ? "true" : undefined}
                    style={
                      selectedOption.color
                        ? ({ "--dmc-select-badge-color": selectedOption.color } as CSSProperties)
                        : undefined
                    }
                  >
                    {selectedOption.badge}
                  </span>
                ) : null}
              </>
            ) : (
              <span
                className="dmc-ui-select-placeholder"
                style={{ color: colors.textSecondary }}
              >
                {placeholder}
              </span>
            )}
          </span>
          <span className="dmc-ui-select-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        {isOpen ? (
          <ul
            id={listboxId}
            className="dmc-ui-select-dropdown"
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
          >
            {normalizedOptions.length === 0 ? (
              <li className="dmc-ui-select-empty" role="presentation" style={{ color: colors.textSecondary }}>
                {emptyText}
              </li>
            ) : (
              normalizedOptions.map((opt, index) => {
                const isSelected = selectedIndex === index;
                const isActive = index === activeIndex;
                return (
                  <li
                    key={String(opt.value)}
                    id={`${listboxId}-option-${index}`}
                    role="option"
                    className="dmc-ui-select-option"
                    aria-selected={isSelected}
                    aria-disabled={opt.disabled || undefined}
                    data-selected={isSelected ? "true" : "false"}
                    data-active={isActive ? "true" : "false"}
                    data-disabled={opt.disabled ? "true" : "false"}
                    onMouseEnter={() => {
                      if (!opt.disabled) setActiveIndex(index);
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                    }}
                    onClick={() => selectOption(opt)}
                  >
                    {opt.color ? (
                      <span
                        className="dmc-ui-select-dot"
                        style={{ backgroundColor: opt.color }}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="dmc-ui-select-option-label">{opt.label}</span>
                    {hasBadge(opt.badge) ? (
                      <span
                        className="dmc-ui-select-badge"
                        data-colored={opt.color ? "true" : undefined}
                        style={
                          opt.color
                            ? ({ "--dmc-select-badge-color": opt.color } as CSSProperties)
                            : undefined
                        }
                      >
                        {opt.badge}
                      </span>
                    ) : null}
                    {isSelected ? (
                      <span className="dmc-ui-select-check" aria-hidden="true">
                        ✓
                      </span>
                    ) : null}
                  </li>
                );
              })
            )}
          </ul>
        ) : null}
      </div>

      {showErrorMsg ? (
        <span id={errorMessageId} className="dmc-ui-select-error">
          {msg}
        </span>
      ) : null}
    </div>
  );
}