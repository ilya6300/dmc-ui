import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type CSSProperties } from "react";
import { Box, Layout, Main } from "../../../index";
import { importBlock, ROOT_NOTE } from "../../../stories/docsFragments";

const { Header, Sider, Content, Footer } = Layout;

const meta = {
  title: "Design System/Layout",
  component: Layout,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Колонка контента с отступами \`2% 4%\` и опциональной входной анимацией (сдвиг справа 0.6s).

**Два API:**
1. **Compound (как antd):** \`Layout.Header\`, \`Layout.Sider\`, \`Layout.Content\`, \`Layout.Footer\` — вложенные \`Layout\` для строки с сайдбаром. Составной Layout остаётся строкой на узком экране; сворачивание \`Sider\` — через \`breakpoint\` (\`lg\` = 992px, как у antd).
2. **Legacy:** плоская колонка (\`children\` / \`outlet\`) или оболочка с пропом \`header\` (боковое меню, не верхняя полоса). На ширине до 768px оболочка складывается в колонку, \`header\` сверху.

Проп \`animate\` на \`Layout\` задаёт анимацию для \`Layout.Content\` (compound) или для единственной колонки (legacy).

${ROOT_NOTE}

${importBlock("Layout", "Main", "Box")}

\`\`\`jsx
const { Header, Sider, Content, Footer } = Layout;

<Main style={{ minHeight: "100vh" }}>
  <Layout>
    <Header>Шапка</Header>
    <Layout>
      <Sider width={200}>Меню</Sider>
      <Content>Контент</Content>
    </Layout>
    <Footer>Подвал</Footer>
  </Layout>
</Main>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    children: { control: false },
    header: {
      control: false,
      description: "Legacy: боковое меню (слева / сверху на узком экране). Не `Layout.Header`.",
    },
    outlet: { control: false, description: "Контент вместо `children`." },
    contentStyle: { control: false, description: "Стили колонки контента при legacy `header`." },
    hasSider: { control: "boolean", description: "Горизонтальная раскладка (antd `hasSider`)." },
    animate: {
      description: "Входная анимация контентной зоны.",
      control: "boolean",
    },
    style: { control: false },
  },
} satisfies Meta<typeof Layout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "С анимацией",
  render: () => (
    <Main style={{ minHeight: 320, background: "#e2e8f0" }}>
      <Layout animate>
        <Box title="Список">Контент внутри Layout</Box>
      </Layout>
    </Main>
  ),
};

export const WithHeader: Story = {
  name: "Legacy header (боковое меню)",
  render: () => (
    <Main style={{ minHeight: 320, background: "#e2e8f0" }}>
      <Layout
        animate
        header={
          <nav style={{ width: 200, padding: 16, background: "#1e293b", color: "#f8fafc", boxSizing: "border-box" }}>
            Меню
          </nav>
        }
      >
        <Box title="Раздел">Контент справа от legacy header</Box>
      </Layout>
    </Main>
  ),
};

export const Minimal: Story = {
  name: "Минимальный",
  render: () => (
    <Main style={{ minHeight: 200, background: "#e2e8f0" }}>
      <Layout>
        <p style={{ margin: 0, fontSize: 14 }}>Только Layout без анимации</p>
      </Layout>
    </Main>
  ),
};

function AntdBasicDemo() {
  const bar: CSSProperties = { padding: "0 24px", minHeight: 48, display: "flex", alignItems: "center" };

  return (
    <Main className="bg-dmc-surface" style={{ minHeight: 360 }}>
      <Layout style={{ minHeight: 360 }}>
        <Header style={{ ...bar, color: "#fff", background: "var(--dmc-color-primary)" }}>Шапка приложения</Header>
        <Layout>
          <Sider width={200} theme="dark">
            Пункты меню
          </Sider>
          <Content>
            <Box title="Раздел">Основной контент</Box>
          </Content>
        </Layout>
        <Footer style={{ ...bar, fontSize: 13 }}>Подвал</Footer>
      </Layout>
    </Main>
  );
}

export const AntdBasic: Story = {
  name: "Antd: базовая структура",
  render: () => <AntdBasicDemo />,
};

function SiderCollapsibleDemo() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Main style={{ minHeight: 320, background: "#e2e8f0" }}>
      <Layout style={{ minHeight: 320 }}>
        <Layout>
          <Sider
            collapsible
            collapsed={collapsed}
            onCollapse={(next) => setCollapsed(next)}
            width={220}
            theme="light"
          >
            <div className="text-dmc-text-primary" style={{ fontSize: 14 }}>Навигация</div>
          </Sider>
          <Content>
            <p style={{ margin: 0 }}>Состояние: {collapsed ? "свёрнут" : "развёрнут"}</p>
          </Content>
        </Layout>
      </Layout>
    </Main>
  );
}

export const SiderCollapsible: Story = {
  name: "Sider: collapse",
  render: () => <SiderCollapsibleDemo />,
};

export const SiderBreakpoint: Story = {
  name: "Sider: breakpoint",
  render: () => (
    <Main style={{ minHeight: 320, background: "#e2e8f0" }}>
      <Layout style={{ minHeight: 320 }}>
        <Layout>
          <Sider breakpoint="lg" width={200} theme="dark">
            Сужайте окно ниже lg (992px)
          </Sider>
          <Content>Контент</Content>
        </Layout>
      </Layout>
    </Main>
  ),
};

export const CompoundAnimate: Story = {
  name: "Compound с animate",
  render: () => (
    <Main style={{ minHeight: 320, background: "#e2e8f0" }}>
      <Layout animate style={{ minHeight: 320 }}>
        <Header style={{ background: "#334155", color: "#f8fafc", minHeight: 48 }}>Header</Header>
        <Layout>
          <Sider width={160} theme="dark">
            Side
          </Sider>
          <Content>
            <Box title="Анимация">Только Content с translateX</Box>
          </Content>
        </Layout>
      </Layout>
    </Main>
  ),
};