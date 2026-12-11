import { useId, type CSSProperties, type ChangeEvent } from "react";
import { THEME_OPTIONS, useTheme, type ThemeChoice } from "../theme-context";
import { mergeStyle } from "../../lib";

const SELECT_BASE: CSSProperties = {
  fontSize: 13,
  lineHeight: 1.35,
  minHeight: 37,
  padding: "7px 28px 7px 11px",
  borderRadius: 6,
  borderWidth: 1,
  borderStyle: "solid",
  cursor: "pointer",
  maxWidth: "100%",
};

export type ThemeOption = {
  value: ThemeChoice;
  label: string;
};

export type ThemeSelectProps = {
  label?: string;
  options?: ThemeOption[];
  disabled?: boolean;
  style?: CSSProperties;
  id?: string;
};

export function ThemeSelect({
  label = "Тема",
  options = THEME_OPTIONS,
  disabled = false,
  style,
  id: idProp,
}: ThemeSelectProps) {
  const { preference, setTheme, colors } = useTheme();
  const selectId = idProp ?? useId();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setTheme(event.target.value as ThemeChoice);
  };

  const selectStyle = mergeStyle(
    SELECT_BASE,
    {
      color: colors.textPrimary,
      backgroundColor: colors.surface,
      borderColor: colors.border,
    },
    style,
  );

  return (
    <label
      htmlFor={selectId}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: 4,
        color: colors.textPrimary,
        fontSize: 13,
      }}
    >
      {label ? <span style={{ fontSize: 12, color: colors.textSecondary }}>{label}</span> : null}
      <select
        id={selectId}
        value={preference}
        onChange={handleChange}
        disabled={disabled}
        aria-label={label || "Выбор темы"}
        style={selectStyle}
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