import type { Meta, StoryObj } from "@storybook/react-vite";
import { Main, Text, useTheme, type TextProps } from "../../../index";
import { importBlock, ROOT_NOTE } from "../../../stories/docsFragments";

const meta = {
  title: "Design System/Text",
  component: Text,
  tags: ["autodocs"],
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
Типографика: подзаголовок, заголовок, абзац, пункт списка, inline-текст. Цвет по умолчанию — основной текст темы.

${ROOT_NOTE}

${importBlock("Text", "Main")}

**Состав:** обязательно \`children\`; опционально \`variant\` (\`subt\` | \`title\` | \`p\` | \`li\` | \`span\`, по умолчанию \`span\`), \`c\` / \`color\` (синонимы, цвет через Unstyled), \`fz\` / \`size\` (синонимы, \`font-size\`), \`style\`. Без \`c\`/\`color\` — \`var(--dmc-color-text-primary)\`.

\`\`\`jsx
<Text variant="title">Заголовок</Text>
<Text variant="p" c="primary">Абзац текста.</Text>
<Text size={12}>Мелкий inline</Text>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    children: { control: "text", description: "Содержимое." },
    variant: {
      options: ["subt", "title", "p", "li", "span"],
      control: "select",
      description: "Стиль и семантический тег; по умолчанию span.",
    },
    color: {
      control: "text",
      description: "Синоним c: primary | secondary | … или CSS-цвет.",
    },
    c: {
      control: "text",
      description: "Цвет текста (Unstyled).",
    },
    size: {
      control: "text",
      description: "Синоним fz: font-size (число → px).",
    },
    fz: {
      control: "text",
      description: "font-size (Unstyled).",
    },
    style: { control: false, description: "Дополнительные inline-стили." },
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

function AllVariantsDemo({ c, color, fz, size }: TextProps) {
  const { colors } = useTheme();
  const tone = c ?? color;
  const font = fz ?? size;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Text variant="title" c={tone} fz={font}>Заголовок (title)</Text>
      <Text variant="subt" c={tone} fz={font}>Подзаголовок (subt)</Text>
      <Text variant="p" c={tone} fz={font}>Абзац (p) — основной текст блока.</Text>
      <ul className="text-dmc-text-primary" style={{ margin: 0, paddingLeft: 20 }}>
        <Text variant="li" c={tone} fz={font}>Пункт списка (li)</Text>
        <Text variant="li" c={tone} fz={font}>Второй пункт</Text>
      </ul>
      <Text variant="span" c={tone} fz={font}>Inline (span) внутри </Text>
      <Text variant="span" c={tone ?? "secondary"} fz={font}>акцентного фрагмента</Text>
    </div>
  );
}

export const Variants: Story = {
  name: "Варианты",
  args: {
    children: "Текст",
  },
  render: (args) => <AllVariantsDemo {...args} />,
};

export const Minimal: Story = {
  name: "Минимальный",
  args: {
    children: "Текст по умолчанию (span)",
  },
};
