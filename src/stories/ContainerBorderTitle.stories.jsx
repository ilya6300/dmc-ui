import React from "react";
import {
  ContainerBorderTitle,
  Main,
  SIZE_KEYS,
  ThemeProvider,
  useTheme,
} from "../index.js";
import { componentDoc, importBlock, ROOT_NOTE } from "./docsFragments.js";

function ThemedText({ children, secondary = false }) {
  const { colors } = useTheme();
  return (
    <p
      style={{
        margin: 0,
        fontSize: 14,
        color: secondary ? colors.textSecondary : colors.textPrimary,
      }}
    >
      {children}
    </p>
  );
}

/** @type { import('@storybook/react-vite').Meta } */
const meta = {
  title: "Design System/ContainerBorderTitle",
  component: ContainerBorderTitle,
  tags: ["autodocs"],
  args: {
    size: "m",
  },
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
        component: componentDoc(
          "Контейнер с рамкой, верхней акцентной границей и опциональным заголовком поверх границы. Фон заголовка зависит от активной темы (`light` | `dark` | `gray`), а размер шрифта заголовка масштабируется по `size`.",
          ROOT_NOTE,
          importBlock("ContainerBorderTitle", "Main"),
          "**Состав:** все пропсы опциональны — `title` (заголовок поверх верхней границы; при отсутствии не рендерится), `children` (содержимое, наследует `textPrimary`), `size` (`xs` | `s` | `m` | `l` | `xl`, по умолчанию `m`), `style` (объединяется последним через `mergeStyle`), `...rest` (HTML-атрибуты корневого `div`).",
          `\`\`\`jsx
<Main style={{ padding: 24 }}>
  <ContainerBorderTitle title="Параметры" size="m">
    Содержимое блока
  </ContainerBorderTitle>
</Main>
\`\`\``,
        ),
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "Заголовок поверх верхней границы; без значения не рендерится.",
    },
    children: {
      control: false,
      description: "Содержимое контейнера.",
    },
    size: {
      options: SIZE_KEYS,
      control: "select",
      description: "Размерная шкала заголовка (`xs` | `s` | `m` | `l` | `xl`); по умолчанию `m`.",
    },
    style: {
      control: false,
      description: "Дополнительные inline-стили корневого узла.",
    },
  },
};

export default meta;

export const Default = {
  name: "С заголовком",
  args: {
    title: "Основные настройки",
  },
  render: (args) => (
    <ContainerBorderTitle {...args}>
      <ThemedText>Содержимое контейнера с заголовком поверх верхней границы.</ThemedText>
    </ContainerBorderTitle>
  ),
};

export const Minimal = {
  name: "Минимальный (без title)",
  render: () => (
    <ContainerBorderTitle>
      <ThemedText secondary>Контейнер без заголовка — верхняя граница сплошная.</ThemedText>
    </ContainerBorderTitle>
  ),
};

export const SizeScale = {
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

export const Themes = {
  name: "Темы",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {["light", "dark", "gray"].map((themeName) => (
        <ThemeProvider key={themeName} theme={themeName}>
          <Main style={{ padding: 20, borderRadius: 8 }}>
            <ContainerBorderTitle title={`Тема: ${themeName}`}>
              <ThemedText>
                Фон заголовка и цвета границ адаптируются под тему {themeName}.
              </ThemedText>
            </ContainerBorderTitle>
          </Main>
        </ThemeProvider>
      ))}
    </div>
  ),
};
