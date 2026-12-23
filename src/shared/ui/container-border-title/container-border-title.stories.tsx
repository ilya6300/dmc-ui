import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { importBlock, ROOT_NOTE } from "../../../stories/docsFragments";
import { Main } from "../main";
import { SIZE_KEYS, ThemeProvider, useTheme } from "../theme-context";
import { ContainerBorderTitle } from "./container-border-title";

function ThemedText({ children, secondary = false }: { children: ReactNode; secondary?: boolean }) {
  const { colors } = useTheme();
  return (
    <p style={{ margin: 0, fontSize: 14, color: secondary ? colors.textSecondary : colors.textPrimary }}>
      {children}
    </p>
  );
}

const meta = {
  title: "Design System/ContainerBorderTitle",
  component: ContainerBorderTitle,
  tags: ["autodocs"],
  args: { size: "m" },
  decorators: [
    (Story) => (
      <Main style={{ padding: 24 }}>
        <Story />
      </Main>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Контейнер с рамкой, акцентной верхней границей и заголовком поверх границы.

${ROOT_NOTE}

${importBlock("ContainerBorderTitle", "Main")}

**Состав:** опционально \`title\`, \`children\`, \`size\`, \`style\`, \`...rest\`.
`,
      },
    },
  },
} satisfies Meta<typeof ContainerBorderTitle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "С заголовком",
  args: { title: "Основные настройки" },
  render: (args) => (
    <ContainerBorderTitle {...args}>
      <ThemedText>Содержимое контейнера с заголовком поверх верхней границы.</ThemedText>
    </ContainerBorderTitle>
  ),
};

export const Minimal: Story = {
  name: "Минимальный (без title)",
  render: () => (
    <ContainerBorderTitle>
      <ThemedText secondary>Контейнер без заголовка.</ThemedText>
    </ContainerBorderTitle>
  ),
};

export const SizeScale: Story = {
  name: "Размеры",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {SIZE_KEYS.map((size) => (
        <ContainerBorderTitle key={size} size={size} title={`Размер ${size}`}>
          <ThemedText>Контент для size="{size}".</ThemedText>
        </ContainerBorderTitle>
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
          <Main style={{ padding: 20, borderRadius: 8 }}>
            <ContainerBorderTitle title={`Тема: ${themeName}`}>
              <ThemedText>Цвета границ и фон заголовка для темы {themeName}.</ThemedText>
            </ContainerBorderTitle>
          </Main>
        </ThemeProvider>
      ))}
    </div>
  ),
};