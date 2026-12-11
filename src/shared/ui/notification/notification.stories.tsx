import type { Meta, StoryObj } from "@storybook/react-vite";
import { Notification, notification } from "./index";
import { Button } from "../button/button";
import { importBlock, ROOT_NOTE } from "../../../stories/docsFragments";

function NotificationDemo() {
  return (
    <div style={{ padding: 24, display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Button type="button" onClick={() => notification.success("Успех", "Операция выполнена")}>
        notification.success
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => notification.error("Ошибка", "Не удалось сохранить")}
      >
        notification.error
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() =>
          notification.open({
            message: "Снизу слева",
            type: "info",
            placement: "bottomLeft",
          })
        }
      >
        bottomLeft
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() =>
          notification.open({
            title: "По центру сверху",
            message: "placement top",
            placement: "top",
            showProgress: true,
          })
        }
      >
        placement top
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() =>
          notification.open({
            message: "По центру экрана",
            type: "success",
            placement: "center",
          })
        }
      >
        placement center
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          const key = "demo-key";
          notification.open({
            key,
            title: "С ключом",
            message: "destroy(key) закроет",
            actions: (
              <Button type="button" variant="outline" onClick={() => notification.destroy(key)}>
                Закрыть
              </Button>
            ),
          });
        }}
      >
        key + actions
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          notification.config({ placement: "topLeft", maxCount: 2 });
          notification.success("Config", "Следующие — topLeft");
        }}
      >
        notification.config
      </Button>
      <Button type="button" variant="outline" onClick={() => notification.destroy()}>
        destroy all
      </Button>
    </div>
  );
}

const meta = {
  title: "Design System/Notification",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Компонент \`Notification\` — карточка toast: surface, тень, акцент слева, заголовок, \`action\`, close.

Imperative \`notification\` (как antd): \`open\`, \`success\` / \`error\` / \`info\` / \`warning\`, \`config\`, \`destroy(key?)\`.
Хост в \`ThemeProvider\` (\`FeedbackHost\`); состояние — \`feedbackStore\`.

**Позиция:** \`placement\` в payload — \`top\` | \`topLeft\` | \`topRight\` | \`bottom\` | \`bottomLeft\` | \`bottomRight\` | \`center\` | \`centerLeft\` | \`centerRight\`; \`notification.config({ placement, top, bottom, maxCount, duration })\`. \`top\` / \`bottom\` из config — для краёв с префиксом \`top\` / \`bottom\`, не для \`center*\`.

${ROOT_NOTE}

${importBlock("ThemeProvider", "notification", "Button")}
        `,
      },
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Imperative API",
  render: () => <NotificationDemo />,
};

export const ComponentPreview: Story = {
  name: "Компонент",
  render: () => (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12, maxWidth: 420 }}>
      <Notification title="Обновление" color="primary">
        Доступна новая версия приложения.
      </Notification>
      <Notification
        title="Подтвердите действие"
        color="warning"
        action={
          <>
            <Button type="button" variant="outline">
              Отмена
            </Button>
            <Button type="button">Подтвердить</Button>
          </>
        }
      >
        Изменения нельзя отменить.
      </Notification>
    </div>
  ),
};