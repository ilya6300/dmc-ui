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

const AREA: Record<
  "header" | "sider" | "siderRight" | "siderLight" | "content" | "footer" | "legacyHeader",
  CSSProperties
> = {
  header: { background: "#4096ff", color: "#fff" },
  sider: { background: "#1677ff", color: "#fff" },
  siderRight: { background: "#0ea5e9", color: "#fff" },
  siderLight: { background: "#fef3c7", color: "#0f172a" },
  content: { background: "#dbeafe", color: "#0f172a" },
  footer: { background: "#69b1ff", color: "#fff" },
  legacyHeader: {
    width: 200,
    minHeight: "100%",
    padding: 16,
    background: "#1e293b",
    color: "#f8fafc",
    boxSizing: "border-box",
  },
};

const BAR_STYLE: CSSProperties = {
  padding: "0 24px",
  minHeight: 48,
  display: "flex",
  alignItems: "center",
};

export const Default: Story = {
  name: "С анимацией",
  render: () => (
    <Main style={{ minHeight: 320, background: "#e2e8f0" }}>
      <Layout animate style={AREA.content}>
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
        header={<nav style={AREA.legacyHeader}>Меню</nav>}
        contentStyle={AREA.content}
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
      <Layout style={AREA.content}>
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
        <Header style={{ ...bar, ...AREA.header }}>Шапка приложения</Header>
        <Layout>
          <Sider width={200} theme="dark" style={AREA.sider}>
            Пункты меню
          </Sider>
          <Content style={AREA.content}>
            <Box title="Раздел">Основной контент</Box>
          </Content>
        </Layout>
        <Footer style={{ ...bar, ...AREA.footer, fontSize: 13 }}>Подвал</Footer>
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
            style={AREA.siderLight}
          >
            <div style={{ fontSize: 14 }}>Навигация</div>
          </Sider>
          <Content style={AREA.content}>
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
          <Sider breakpoint="lg" width={200} theme="dark" style={AREA.sider}>
            Сужайте окно ниже lg (992px)
          </Sider>
          <Content style={AREA.content}>Контент</Content>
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
        <Header style={{ ...AREA.header, background: "#334155", minHeight: 48 }}>Header</Header>
        <Layout>
          <Sider width={160} theme="dark" style={AREA.sider}>
            Side
          </Sider>
          <Content style={AREA.content}>
            <Box title="Анимация">Только Content с translateX</Box>
          </Content>
        </Layout>
      </Layout>
    </Main>
  ),
};

export const HeaderContentFooter: Story = {
  name: "Пример: шапка, контент, подвал",
  render: () => (
    <Main className="bg-dmc-surface" style={{ minHeight: 320 }}>
      <Layout style={{ minHeight: 320 }}>
        <Header style={{ ...BAR_STYLE, ...AREA.header }}>Шапка</Header>
        <Content style={AREA.content}>
          <Box title="Контент">Классическая раскладка без боковых панелей</Box>
        </Content>
        <Footer style={{ ...BAR_STYLE, ...AREA.footer, fontSize: 13 }}>Подвал</Footer>
      </Layout>
    </Main>
  ),
};

export const SiderFullHeight: Story = {
  name: "Пример: сайдбар на всю высоту",
  render: () => (
    <Main className="bg-dmc-surface" style={{ minHeight: 360 }}>
      <Layout style={{ minHeight: 360 }}>
        <Sider collapsible width={200} theme="dark" style={AREA.sider}>
          Навигация
        </Sider>
        <Layout>
          <Header style={{ ...BAR_STYLE, ...AREA.header }}>Шапка рабочей области</Header>
          <Content style={AREA.content}>
            <Box title="Раздел">Сайдбар занимает всю высоту, справа — вложенный Layout</Box>
          </Content>
          <Footer style={{ ...BAR_STYLE, ...AREA.footer, fontSize: 13 }}>Подвал</Footer>
        </Layout>
      </Layout>
    </Main>
  ),
};

export const RightSider: Story = {
  name: "Пример: правая боковая панель",
  render: () => (
    <Main className="bg-dmc-surface" style={{ minHeight: 360 }}>
      <Layout style={{ minHeight: 360 }}>
        <Header style={{ ...BAR_STYLE, ...AREA.header }}>Шапка</Header>
        <Layout>
          <Content style={AREA.content}>
            <Box title="Основная область">Контент слева, сворачиваемая панель справа</Box>
          </Content>
          <Sider collapsible reverseArrow width={220} theme="dark" style={AREA.siderRight}>
            Правая панель
          </Sider>
        </Layout>
        <Footer style={{ ...BAR_STYLE, ...AREA.footer, fontSize: 13 }}>Подвал</Footer>
      </Layout>
    </Main>
  ),
};

export const TwoSiders: Story = {
  name: "Пример: две боковые панели",
  render: () => (
    <Main className="bg-dmc-surface" style={{ minHeight: 360 }}>
      <Layout style={{ minHeight: 360 }}>
        <Header style={{ ...BAR_STYLE, ...AREA.header }}>Шапка приложения</Header>
        <Layout>
          <Sider collapsible width={200} theme="dark" style={AREA.sider}>
            Левая панель (меню)
          </Sider>
          <Content style={AREA.content}>
            <Box title="Рабочая область">
              Контент между двумя боковыми панелями — обе можно сворачивать независимо
            </Box>
          </Content>
          <Sider collapsible reverseArrow width={220} theme="dark" style={AREA.siderRight}>
            Правая панель (детали)
          </Sider>
        </Layout>
        <Footer style={{ ...BAR_STYLE, ...AREA.footer, fontSize: 13 }}>Подвал</Footer>
      </Layout>
    </Main>
  ),
};