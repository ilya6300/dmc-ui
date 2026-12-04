import React, { useState } from "react";
import {
  Main,
  SIZE_KEYS,
  Select,
  ThemeProvider,
  useTheme,
} from "../index.js";
import { componentDoc, importBlock, ROOT_NOTE } from "./docsFragments.js";

const STATUS_OPTIONS = [
  { value: "new", label: "Новый", color: "#2196f3", badge: "NEW" },
  { value: "in_progress", label: "В работе", color: "#f59e0b", badge: "SLA 2ч" },
  { value: "done", label: "Завершён", color: "#22c55e" },
  { value: "archived", label: "Архив", color: "#94a3b8", badge: "OLD", disabled: true },
];

const LONG_OPTIONS = Array.from({ length: 14 }, (_, idx) => ({
  value: `item-${idx + 1}`,
  label: `Элемент списка #${idx + 1}`,
  color: ["#2196f3", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"][idx % 5],
  badge: idx % 3 === 0 ? `P${(idx % 3) + 1}` : undefined,
}));

function ThemedLabel({ children }) {
  const { colors } = useTheme();
  return (
    <span style={{ fontSize: 13, fontWeight: 500, color: colors.textSecondary }}>
      {children}
    </span>
  );
}

/** @type { import('@storybook/react-vite').Meta } */
const meta = {
  title: "Design System/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    size: "m",
    placeholder: "Выберите статус",
    options: STATUS_OPTIONS,
  },
  decorators: [
    (Story) => (
      <Main style={{ padding: 24, minHeight: 280 }}>
        <Story />
      </Main>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: componentDoc(
          "Выпадающий список с одиночным выбором в едином стиле `@dmc/ui`. Поддерживает цветные маркеры (`color`) и бейджи (`badge`) у опций, controlled/uncontrolled режимы, клавиатурную навигацию, шкалу размеров `size` и темы `light` / `dark` / `gray`.",
          ROOT_NOTE,
          importBlock("Select", "Main"),
          "**Состав:** обязательно (для выбора) `options` (массив объектов `{ value, label, color?, badge?, disabled? }` или примитивов); опционально `value`, `defaultValue`, `onChange`, `label`, `placeholder`, `disabled`, `error`, `msg`, `emptyText`, `size` (`xs` | `s` | `m` | `l` | `xl`, по умолчанию `m`), `id`, `name`, `aria-label`, `style` (объединяется последним через `mergeStyle`), `...rest`.",
          `\`\`\`jsx
import { useState } from "react";
import "@dmc/ui/styles.css";
import { Main, Select } from "@dmc/ui";

const options = [
  { value: "new", label: "Новый", color: "#2196f3", badge: "NEW" },
  { value: "in_progress", label: "В работе", color: "#f59e0b", badge: "SLA 2ч" },
  { value: "done", label: "Завершён", color: "#22c55e" },
];

export function Example() {
  const [status, setStatus] = useState("in_progress");
  return (
    <Main style={{ padding: 24 }}>
      <Select
        label="Статус задачи"
        options={options}
        value={status}
        onChange={(nextValue) => setStatus(nextValue)}
      />
    </Main>
  );
}
\`\`\``,
        ),
      },
    },
  },
  argTypes: {
    options: {
      control: "object",
      description:
        "Список опций `{ value, label, color?, badge?, disabled? }` или массив примитивов.",
    },
    value: {
      control: "text",
      description: "Controlled выбранное значение.",
    },
    defaultValue: {
      control: "text",
      description: "Uncontrolled начальное значение.",
    },
    onChange: {
      action: "changed",
      description: "Callback при выборе опции: `(nextValue, option) => void`.",
    },
    label: {
      control: "text",
      description: "Подпись над триггером.",
    },
    placeholder: {
      control: "text",
      description: "Текст при отсутствии выбранного значения.",
    },
    disabled: {
      control: "boolean",
      description: "Блокирует триггер и открытие списка.",
    },
    error: {
      control: "boolean",
      description: "Состояние ошибки (красная рамка триггера).",
    },
    msg: {
      control: "text",
      description: "Текст ошибки под триггером (отображается при `error={true}`).",
    },
    emptyText: {
      control: "text",
      description: "Текст заглушки при пустом массиве `options`.",
    },
    size: {
      options: SIZE_KEYS,
      control: "select",
      description: "Шкала размеров поля и списка (`xs` | `s` | `m` | `l` | `xl`); по умолчанию `m`.",
    },
    style: {
      control: false,
      description: "Дополнительные inline-стили корневого узла.",
    },
  },
};

export default meta;

export const Default = {
  name: "Основной (controlled)",
  render: (args) => {
    const [val, setVal] = useState("in_progress");
    return (
      <div style={{ maxWidth: 320 }}>
        <Select
          {...args}
          label="Статус обращения"
          value={val}
          onChange={(nextValue) => setVal(nextValue)}
        />
      </div>
    );
  },
};

export const Minimal = {
  name: "Минимальный",
  args: {
    options: ["Вариант 1", "Вариант 2", "Вариант 3"],
    placeholder: "Выберите вариант",
  },
  render: (args) => (
    <div style={{ maxWidth: 260 }}>
      <Select {...args} />
    </div>
  ),
};

export const ColorfulOptions = {
  name: "Цветные маркеры и бейджи",
  render: () => (
    <div style={{ maxWidth: 340 }}>
      <Select
        label="Приоритет"
        defaultValue="high"
        options={[
          { value: "critical", label: "Критичный", color: "#ef4444", badge: "P1" },
          { value: "high", label: "Высокий", color: "#f59e0b", badge: "P2" },
          { value: "normal", label: "Обычный", color: "#2196f3", badge: "P3" },
          { value: "low", label: "Низкий", color: "#22c55e" },
          { value: "frozen", label: "Заморожен", color: "#94a3b8", badge: "LOCK", disabled: true },
        ]}
      />
    </div>
  ),
};

export const States = {
  name: "Состояния",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
      <Select
        label="Ошибка валидации"
        options={STATUS_OPTIONS}
        placeholder="Выберите статус"
        error
        msg="Обязательное поле"
      />
      <Select
        label="Недоступно (disabled)"
        options={STATUS_OPTIONS}
        defaultValue="new"
        disabled
      />
      <Select
        label="Пустой список"
        options={[]}
        placeholder="Нет элементов"
        emptyText="Список пуст"
      />
      <Select
        label="Длинный список (скролл)"
        options={LONG_OPTIONS}
        defaultValue="item-3"
      />
    </div>
  ),
};

export const SizeScale = {
  name: "Размеры",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 320 }}>
      {SIZE_KEYS.map((size) => (
        <Select
          key={size}
          size={size}
          label={`size=${size}`}
          defaultValue="new"
          options={STATUS_OPTIONS}
        />
      ))}
    </div>
  ),
};

export const Themes = {
  name: "Темы",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {["light", "dark", "gray"].map((themeName) => (
        <ThemeProvider key={themeName} theme={themeName}>
          <Main style={{ padding: 20, borderRadius: 8, minHeight: 240 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 320 }}>
              <ThemedLabel>Тема: {themeName}</ThemedLabel>
              <Select
                label="Статус"
                defaultValue="in_progress"
                options={STATUS_OPTIONS}
              />
            </div>
          </Main>
        </ThemeProvider>
      ))}
    </div>
  ),
};
