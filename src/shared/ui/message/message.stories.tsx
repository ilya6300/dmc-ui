import type { Meta, StoryObj } from "@storybook/react-vite";
import { Message, message, useMessage } from "./index";
import { Button } from "../button/button";
import { importBlock, ROOT_NOTE } from "../../../stories/docsFragments";

function MessageDemo() {
  const msg = useMessage();

  return (
    <div style={{ padding: 24, display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Button type="button" onClick={() => message.success("Сохранено")}>
        message.success
      </Button>
      <Button type="button" variant="outline" onClick={() => msg.info("Через useMessage")}>
        useMessage.info
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          const instance = msg.loading("Загрузка…");
          window.setTimeout(() => instance.destroy(), 2000);
        }}
      >
        message.loading
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => message.success("Снизу", { placement: "bottom" })}
      >
        placement bottom
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => message.info("Слева по центру", { placement: "centerLeft" })}
      >
        placement centerLeft
      </Button>
      <Button type="button" variant="outline" onClick={() => message.destroy()}>
        message.destroy all
      </Button>
    </div>
  );
}

const meta = {
  title: "Design System/Message",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Компонент \`Message\` — компактный toast: surface, тень, акцент слева, иконка по \`color\`.

Imperative \`message\` и \`useMessage\` (как antd): \`success\` / \`error\` / \`info\` / \`warning\`, \`loading\` + \`destroy\`, \`open\`, \`config\`, \`destroy(key?)\`.
По умолчанию один toast (\`maxCount: 1\`); хост в \`ThemeProvider\`.

**Позиция:** \`placement\` — \`top\` | \`bottom\` | \`center\` | \`centerLeft\` | \`centerRight\`; \`message.config({ placement, top, bottom, maxCount, duration })\`. Отступы \`top\` / \`bottom\` (px) — только для \`top\` и \`bottom\`, не для \`center*\`.

${ROOT_NOTE}

${importBlock("ThemeProvider", "message", "useMessage", "Button")}
        `,
      },
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Imperative API",
  render: () => <MessageDemo />,
};

export const ComponentPreview: Story = {
  name: "Компонент",
  render: () => (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 10, maxWidth: 400 }}>
      <Message color="success">Сохранено успешно</Message>
      <Message color="error">Не удалось выполнить операцию</Message>
      <Message color="warning" loading>
        Загрузка…
      </Message>
    </div>
  ),
};