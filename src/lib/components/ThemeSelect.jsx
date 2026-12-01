import React, { useId } from "react";
import { mergeStyle } from "./tokens.js";
import { useTheme } from "./ThemeContext.jsx";
import { THEME_OPTIONS } from "./themes.js";

export function ThemeSelect({
  theme: themeProp,
  onThemeChange,
  label = "Тема",
  options = THEME_OPTIONS,
  disabled = false,
  style,
  id: idProp,
}) {
  const generatedId = useId();
  const { theme: ctxTheme, setTheme } = useTheme();
  const theme = themeProp ?? ctxTheme;
  const isControlled = themeProp !== undefined && onThemeChange !== undefined;
  const selectId = idProp ?? generatedId;

  const handleChange = (event) => {
    const next = event.target.value;
    if (isControlled) {
      onThemeChange(next);
      return;
    }
    setTheme(next);
  };

  return (
    <label htmlFor={selectId} className="dmc-ui-theme-select">
      {label ? <span className="dmc-ui-theme-select-label">{label}</span> : null}
      <select
        id={selectId}
        value={theme}
        onChange={handleChange}
        disabled={disabled}
        aria-label={label || "Выбор темы"}
        className="dmc-ui-theme-select-control"
        style={mergeStyle(undefined, style)}
      >
        {options.map(({ value, label: optionLabel }) => (
          <option key={value} value={value}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
