import { useId, useState } from "react";
import { Main, SideDrawer, SideDrawerCloseButton, tokens } from "../index.js";
import { importBlock, ROOT_NOTE } from "./docsFragments.js";

const bodyStyle = { flex: 1, minHeight: 0 };
const muted = { color: tokens.textMuted, fontSize: 14, margin: 0 };

const openBtn = {
  padding: "8px 16px",
  borderRadius: 6,
  border: "none",
  background: tokens.mainBlue1,
  color: "#fff",
  cursor: "pointer",
};

/** @type { import('@storybook/react-vite').Meta } */
const meta = {
  title: "Design System/SideDrawer",
  component: SideDrawer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Боковая панель — стили только в компоненте.

### Анимация фона

Проп \`animation_background\` управляет появлением затемнённого фона модального окна. При отсутствии значения используется вариант \`2\`.

| Значение | Эффект |
| --- | --- |
| \`0\` | Без анимации |
| \`1\` | Fade — плавное появление прозрачности |
| \`2\` | Blur + Fade — появление с размытием фона (**по умолчанию**) |
| \`3\` | Radial Reveal — раскрытие круглой маски |
| \`4\` | Gradient — проявление градиентного затемнения |
| \`5\` | Spotlight — раскрытие круглой маски от верхней правой части |

Например: \`<SideDrawer animation_background={1} ... />\`. При системной настройке \`prefers-reduced-motion: reduce\` анимация отключается независимо от выбранного варианта.

**Состав:** обязательные — контент (\`children\`); опциональные — \`open\`, \`onClose\`, \`animation_background\`, \`title\`, \`titleId\`, \`toolbar\` / \`headerActions\`, \`footer\`, \`w\` (ширина панели, CSS-строка), \`usePortal\`, \`closeOnBackdrop\`, \`style\`, \`layoutStyle\`, \`rootStyle\`.

${ROOT_NOTE}

${importBlock("SideDrawer", "SideDrawerCloseButton", "Main")}
        `,
      },
    },
  },
  argTypes: {
    open: { control: "boolean" },
    onClose: { action: "closed" },
    animation_background: {
      control: "select",
      options: [0, 1, 2, 3, 4, 5],
      description:
        "Эффект появления затемнения: 0 — без анимации; 1 — Fade; 2 — Blur + Fade (по умолчанию); 3 — Radial Reveal; 4 — Gradient; 5 — Spotlight. Отключается при prefers-reduced-motion: reduce.",
      table: {
        defaultValue: { summary: "2" },
      },
    },
    title: {},
    titleId: {},
    toolbar: { control: false },
    children: { control: false },
    usePortal: { control: "boolean" },
    w: {
      control: "text",
      description: "Ширина панели (CSS, например 400px или 40%). Без значения — по контенту.",
    },
  },
};

export default meta;

function DrawerDemo({ usePortal = false, animation_background = 2 }) {
  const titleId = useId();
  const [open, setOpen] = useState(true);

  return (
    <Main style={{ padding: 24, minHeight: 400 }}>
      {!open ? (
        <button type="button" style={openBtn} onClick={() => setOpen(true)}>
          Открыть drawer
        </button>
      ) : null}
      <SideDrawer
        open={open}
        onClose={() => setOpen(false)}
        animation_background={animation_background}
        title="Комментарии по лицензиям"
        titleId={titleId}
        usePortal={usePortal}
        toolbar={<SideDrawerCloseButton onClick={() => setOpen(false)} />}
      >
        <div style={bodyStyle}>
          <p style={muted}>Контент боковой панели.</p>
        </div>
      </SideDrawer>
    </Main>
  );
}

export const Default = {
  render: () => <DrawerDemo />,
};

export const WithPortal = {
  name: "С portal в body",
  render: () => <DrawerDemo usePortal />,
};

export const Minimal = {
  name: "Минимальный (без title)",
  render: () => (
    <Main style={{ padding: 24, minHeight: 200 }}>
      <SideDrawer open usePortal={false}>
        <div style={bodyStyle}>Только тело панели</div>
      </SideDrawer>
    </Main>
  ),
};

export const CustomWidth = {
  name: "Ширина (w)",
  render: () => (
    <Main style={{ padding: 24, minHeight: 200 }}>
      <SideDrawer open usePortal={false} w="360px" title="Узкая панель">
        <div style={bodyStyle}>
          <p style={muted}>Ширина задана через w=&quot;360px&quot;.</p>
        </div>
      </SideDrawer>
    </Main>
  ),
};

export const NoBackgroundAnimation = {
  name: "Фон 0 — без анимации",
  render: () => <DrawerDemo animation_background={0} />,
};

export const FadeBackground = {
  name: "Фон 1 — Fade",
  render: () => <DrawerDemo animation_background={1} />,
};

export const BlurFadeBackground = {
  name: "Фон 2 — Blur + Fade",
  render: () => <DrawerDemo animation_background={2} />,
};

export const RevealBackground = {
  name: "Фон 3 — Radial Reveal",
  render: () => <DrawerDemo animation_background={3} />,
};

export const GradientBackground = {
  name: "Фон 4 — Gradient",
  render: () => <DrawerDemo animation_background={4} />,
};

export const SpotlightBackground = {
  name: "Фон 5 — Spotlight",
  render: () => <DrawerDemo animation_background={5} />,
};
