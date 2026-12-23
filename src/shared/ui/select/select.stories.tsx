import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactNode } from "react";
import { importBlock, ROOT_NOTE } from "../../../stories/docsFragments";
import { Main } from "../main";
import { SIZE_KEYS, ThemeProvider, useTheme } from "../theme-context";
import { Select } from "./select";

const STATUS_OPTIONS = [
  { value: "new", label: "Новый", color: "#2196f3", badge: "NEW" },
  { value: "in_progress", label: "В работе", color: "#f59e0b", badge: "SLA 2ч" },
  { value: "done", label: "Завершён", color: "#22c55e" },
  { value: "archived", label: "Архив", color: "#94a3b8", badge: "OLD", disabled: true },
];

function ThemedLabel({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  return (
    <span style={{ fontSize: 13, fontWeight: 500, color: colors.textSecondary }}>{children}</span>
  );
}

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
        component: `
Выпадающий список с одиночным выбором: цветные маркеры и бейджи опций, клавиатура, \`size\`, темы.

${ROOT_NOTE}

${importBlock("Select", "Main")}

**Состав:** \`options\`; опционально \`value\`, \`defaultValue\`, \`onChange\`, \`label\`, \`placeholder\`, \`disabled\`, \`error\`, \`msg\`, \`emptyText\`, \`size\`, \`id\`, \`name\`, \`aria-label\`, \`style\`, \`...rest\`.
`,
      },
    },
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Основной (controlled)",
  render: (args) => {
    const [val, setVal] = useState("in_progress");
    return (
      <div style={{ maxWidth: 320 }}>
        <Select {...args} label="Статус обращения" value={val} onChange={(next) => setVal(String(next))} />
      </div>
    );
  },
};

export const Minimal: Story = {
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

export const States: Story = {
  name: "Состояния",
  parameters: { controls: { disable: true } },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 20,
      }}
    >
      <Select label="Ошибка" options={STATUS_OPTIONS} error msg="Обязательное поле" />
      <Select label="Disabled" options={STATUS_OPTIONS} defaultValue="new" disabled />
      <Select label="Пустой список" options={[]} emptyText="Список пуст" />
    </div>
  ),
};

export const SizeScale: Story = {
  name: "Размеры",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 320 }}>
      {SIZE_KEYS.map((size) => (
        <Select key={size} size={size} label={`size=${size}`} defaultValue="new" options={STATUS_OPTIONS} />
      ))}
    </div>
  ),
};

export const Themes: Story = {
  name: "Темы",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {(["light", "dark", "gray"] as const).map((themeName) => (
        <ThemeProvider key={themeName} theme={themeName}>
          <Main style={{ padding: 20, borderRadius: 8, minHeight: 240 }}>
            <ThemeRow themeName={themeName} />
          </Main>
        </ThemeProvider>
      ))}
    </div>
  ),
};

function ThemeRow({ themeName }: { themeName: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 320 }}>
      <ThemedLabel>Тема: {themeName}</ThemedLabel>
      <Select label="Статус" defaultValue="in_progress" options={STATUS_OPTIONS} />
    </div>
  );
}