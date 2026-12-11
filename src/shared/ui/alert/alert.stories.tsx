import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { importBlock, ROOT_NOTE } from "../../../stories/docsFragments";
import { useTheme } from "../theme-context";
import { Button } from "../button/button";
import { Alert, type AlertColor, type AlertVariant } from "./alert";

const COLORS: AlertColor[] = ["primary", "secondary", "success", "warning", "error"];
const VARIANTS: AlertVariant[] = ["tonal", "outline", "filled"];

const meta = {
  title: "Design System/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Блок обратной связи на странице: заголовок, текст, иконка, закрытие. Дефолт \`tonal\` — бледная заливка от семантического цвета и рамка (мягкий filled). Варианты — \`outline\`, \`filled\`. Toast — компоненты \`Message\` / \`Notification\`.

${ROOT_NOTE}

${importBlock("Alert")}

**Состав:** \`children\` или \`title\` + \`children\` (описание, как antd \`description\`); \`color\`, \`variant\`, \`icon\`, \`showIcon\`, \`action\`, \`banner\`, \`closable\`, \`onClose\`, \`onClick\`, \`life\`, \`sticky\`, \`pauseOnHover\`, \`showProgress\`, \`style\`.
        `,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    children: { control: "text" },
    color: { control: "select", options: COLORS },
    variant: { control: "select", options: VARIANTS },
    icon: { control: false },
    closable: { control: "boolean" },
    life: { control: "number" },
    sticky: { control: "boolean" },
    style: { control: false },
  },
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Основной",
  args: {
    title: "Обратите внимание",
    children: "Краткое пояснение для пользователя.",
    color: "primary",
    variant: "tonal",
    closable: true,
  },
  render: (args) => (
    <div style={{ maxWidth: 420, padding: 16 }}>
      <Alert
        {...args}
        icon={<span aria-hidden>ℹ️</span>}
      />
    </div>
  ),
};

export const Minimal: Story = {
  name: "Минимальный",
  args: {
    children: "Только текст без заголовка.",
    color: "secondary",
  },
  render: (args) => (
    <div style={{ maxWidth: 360, padding: 16 }}>
      <Alert {...args} />
    </div>
  ),
};

function ColorVariantGrid() {
  const { colors } = useTheme();
  const cell: CSSProperties = { padding: 8, verticalAlign: "top" };

  return (
    <div style={{ padding: 16, color: colors.textPrimary }}>
      <table style={{ borderCollapse: "collapse", width: "100%", maxWidth: 900 }}>
        <thead>
          <tr>
            <th style={cell} />
            {COLORS.map((color) => (
              <th key={color} style={{ ...cell, fontSize: 12 }}>
                {color}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {VARIANTS.map((variant) => (
            <tr key={variant}>
              <th style={{ ...cell, textAlign: "left", fontSize: 12 }}>{variant}</th>
              {COLORS.map((color) => (
                <td key={color} style={cell}>
                  <Alert title="Заголовок" color={color} variant={variant}>
                    Текст
                  </Alert>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Matrix: Story = {
  name: "Цвета и варианты",
  render: () => <ColorVariantGrid />,
};

export const WithShowIcon: Story = {
  name: "showIcon",
  render: () => (
    <div style={{ maxWidth: 420, padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
      <Alert title="Успех" showIcon color="success">
        Встроенная иконка по цвету.
      </Alert>
      <Alert showIcon color="warning">
        Без заголовка
      </Alert>
    </div>
  ),
};

export const WithAction: Story = {
  name: "action",
  render: () => (
    <div style={{ maxWidth: 420, padding: 16 }}>
      <Alert
        title="Обновление"
        showIcon
        color="primary"
        closable
        action={
          <Button type="button" variant="outline">
            Подробнее
          </Button>
        }
      >
        Доступна новая версия.
      </Alert>
    </div>
  ),
};

export const Banner: Story = {
  name: "Banner",
  render: () => (
    <Alert title="Техработы" banner showIcon color="warning" closable>
      Сервис может быть недоступен до 18:00.
    </Alert>
  ),
};

export const WithProgress: Story = {
  name: "Прогресс авто-скрытия",
  render: () => (
    <div style={{ maxWidth: 420, padding: 16 }}>
      <Alert showIcon color="primary" life={8000} showProgress pauseOnHover closable>
        Наведите курсор, чтобы приостановить таймер.
      </Alert>
    </div>
  ),
};