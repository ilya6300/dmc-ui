import { useId, type CSSProperties, type ChangeEvent } from "react";
import { mergeStyle } from "../../lib";
import { THEME_OPTIONS, useTheme, type ThemeChoice } from "../theme-context";
import "./theme-select.css";

export type ThemeOption = {
  value: ThemeChoice;
  label: string;
};

export type ThemeSelectProps = {
  theme?: ThemeChoice;
  onThemeChange?: (theme: ThemeChoice) => void;
  label?: string;
  options?: ThemeOption[];
  disabled?: boolean;
  style?: CSSProperties;
  id?: string;
};

export function ThemeSelect({
  theme: themeProp,
  onThemeChange,
  label = "Тема",
  options = THEME_OPTIONS,
  disabled = false,
  style,
  id: idProp,
}: ThemeSelectProps) {
  const { theme: storeTheme, setTheme } = useTheme();
  const theme = themeProp ?? storeTheme;
  const isControlled = themeProp !== undefined && onThemeChange !== undefined;
  const selectId = idProp ?? useId();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const next = event.target.value as ThemeChoice;
    if (isControlled) {
      onThemeChange(next);
      return;
    }
    setTheme(next);
  };

  return (
    <label htmlFor={selectId} className="dmc-theme-select">
      {label ? <span className="dmc-theme-select-label">{label}</span> : null}
      <select
        id={selectId}
        value={theme}
        onChange={handleChange}
        disabled={disabled}
        aria-label={label || "Выбор темы"}
        className="dmc-theme-select-control"
        style={mergeStyle(style)}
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