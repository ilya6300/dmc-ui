import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Main, Modal, modal, useTheme } from "../../../index";
import { importBlock, ROOT_NOTE } from "../../../stories/docsFragments";

const meta = {
  title: "Design System/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Центрированный диалог: маска, Escape, scroll lock; опционально resize/drag и автофутер формы.

**Состав:** для демо достаточно \`open\` + \`children\`. Опционально — \`title\`, \`onClose\`, \`footer\`, \`onSave\` / \`onApply\` / \`onCancel\`, \`resize\`, \`draggable\`, \`mask\` / \`maskClosable\` / \`keyboard\`, \`width\` / \`height\`, \`destroyOnClose\`, \`confirmLoading\`, \`style\` / \`bodyStyle\` / \`maskStyle\` / \`wrapStyle\`. Можно заменить футер слотом \`footer\`.

Imperative API: \`modal.confirm\` / \`info\` / \`success\` / \`error\` / \`warning\` / \`open\` / \`destroy\` (нужен \`ThemeProvider\` / FeedbackHost).

${ROOT_NOTE}

${importBlock("Modal", "modal", "Button", "Main")}
        `,
      },
    },
  },
  argTypes: {
    open: { control: "boolean", description: "Открыт ли диалог." },
    title: { description: "Заголовок." },
    onClose: { description: "Закрытие (Escape, маска, крестик)." },
    footer: { control: false, description: "Полная замена автофутера." },
    onSave: { description: "Кнопка «Сохранить» в автофутере." },
    onApply: { description: "Кнопка «Применить» в автофутере." },
    onCancel: { description: "Кнопка «Отменить»; иначе при onSave/onApply — onClose." },
    okText: { description: "Текст кнопки Save." },
    applyText: { description: "Текст кнопки Apply." },
    cancelText: { description: "Текст кнопки Cancel." },
    confirmLoading: { description: "Loading/disabled на Save/Apply." },
    width: { description: "Ширина панели (число px или CSS)." },
    height: { description: "Высота панели." },
    centered: { description: "Вертикальное центрирование." },
    mask: { description: "Показывать маску." },
    maskClosable: { description: "Клик по маске закрывает." },
    keyboard: { description: "Escape → onClose." },
    destroyOnClose: { description: "Размонтировать children при закрытии." },
    zIndex: { description: "z-index корня (выше SideDrawer)." },
    resize: { description: "false | true | ребро | массив рёбер." },
    draggable: { description: "Перетаскивание за заголовок." },
    children: { control: false },
  },
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

function OpenButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button type="button" onClick={onClick}>
      {label}
    </Button>
  );
}

export const Default: Story = {
  render: function DefaultStory() {
    const { colors } = useTheme();
    const [open, setOpen] = useState(true);
    return (
      <Main style={{ padding: 24, minHeight: 320 }}>
        {!open ? <OpenButton label="Открыть Modal" onClick={() => setOpen(true)} /> : null}
        <Modal open={open} title="Диалог" onClose={() => setOpen(false)}>
          <p style={{ margin: 0, color: colors.textSecondary }}>Контент модального окна.</p>
        </Modal>
      </Main>
    );
  },
};

export const Minimal: Story = {
  name: "Minimal",
  render: function MinimalStory() {
    const { colors } = useTheme();
    const [open, setOpen] = useState(true);
    return (
      <Main style={{ padding: 24, minHeight: 240 }}>
        {!open ? <OpenButton label="Открыть" onClick={() => setOpen(true)} /> : null}
        <Modal open={open} onClose={() => setOpen(false)}>
          <p style={{ margin: 0, color: colors.textPrimary }}>Только обязательное для демо.</p>
        </Modal>
      </Main>
    );
  },
};

export const FormFooter: Story = {
  render: function FormFooterStory() {
    const { colors } = useTheme();
    const [open, setOpen] = useState(true);
    return (
      <Main style={{ padding: 24, minHeight: 320 }}>
        {!open ? <OpenButton label="Открыть форму" onClick={() => setOpen(true)} /> : null}
        <Modal
          open={open}
          title="Редактирование"
          onClose={() => setOpen(false)}
          onSave={() => setOpen(false)}
          onApply={() => undefined}
          onCancel={() => setOpen(false)}
        >
          <p style={{ margin: 0, color: colors.textSecondary }}>Автофутер Save / Apply / Cancel.</p>
        </Modal>
      </Main>
    );
  },
};

export const Resizable: Story = {
  render: function ResizableStory() {
    const { colors } = useTheme();
    const [open, setOpen] = useState(true);
    return (
      <Main style={{ padding: 24, minHeight: 360 }}>
        {!open ? <OpenButton label="Открыть" onClick={() => setOpen(true)} /> : null}
        <Modal
          open={open}
          title="Resize"
          onClose={() => setOpen(false)}
          resize
          height={280}
        >
          <p style={{ margin: 0, color: colors.textSecondary }}>Тяните за края и углы панели.</p>
        </Modal>
      </Main>
    );
  },
};

export const Draggable: Story = {
  render: function DraggableStory() {
    const { colors } = useTheme();
    const [open, setOpen] = useState(true);
    return (
      <Main style={{ padding: 24, minHeight: 360 }}>
        {!open ? <OpenButton label="Открыть" onClick={() => setOpen(true)} /> : null}
        <Modal open={open} title="Перетащите заголовок" onClose={() => setOpen(false)} draggable>
          <p style={{ margin: 0, color: colors.textSecondary }}>Drag за область заголовка.</p>
        </Modal>
      </Main>
    );
  },
};

export const ImperativeConfirm: Story = {
  render: function ImperativeConfirmStory() {
    const { colors } = useTheme();
    return (
      <Main style={{ padding: 24, minHeight: 240, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Button
          type="button"
          onClick={() =>
            modal.confirm({
              title: "Удалить запись?",
              content: "Действие нельзя отменить.",
              onOk: () => undefined,
            })
          }
        >
          modal.confirm
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            modal.info({
              title: "Информация",
              content: <span style={{ color: colors.textSecondary }}>Только OK.</span>,
            })
          }
        >
          modal.info
        </Button>
        <Button type="button" variant="outline" onClick={() => modal.destroy()}>
          modal.destroy
        </Button>
      </Main>
    );
  },
};
