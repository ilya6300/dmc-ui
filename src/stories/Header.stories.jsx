import { useState } from "react";
import { Box, Header, Layout } from "../index.js";
import { importBlock, ROOT_NOTE } from "./docsFragments.js";

/** @type { import('@storybook/react-vite').Meta } */
const meta = {
  title: "Design System/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Навигационный \`Header\` (сайдбар слева на десктопе, верхняя панель с бургером на мобильных).

- На десктопе сворачивается по клику на стрелочку и сохраняет состояние в \`localStorage\` (\`storageKey\`, по умолчанию \`dmc-ui-header-collapsed\`).
- На мобильных устройствах (\`<= 768px\`) отображается сверху в виде бургера и при клике разворачивается на весь экран.

${ROOT_NOTE}

${importBlock("Header", "Layout")}
        `,
      },
    },
  },
};

export default meta;

export const Default = {
  name: "В составе Layout",
  render: () => {
    const [activeKey, setActiveKey] = useState("section-1");
    const items = [
      { key: "section-1", label: "Раздел 1", active: activeKey === "section-1", onClick: () => setActiveKey("section-1") },
      { key: "section-2", label: "Раздел 2", active: activeKey === "section-2", onClick: () => setActiveKey("section-2") },
      { key: "section-3", label: "Раздел 3", active: activeKey === "section-3", onClick: () => setActiveKey("section-3") },
    ];

    return (
      <Layout
        header={
          <Header
            title="DMC"
            subtitle="личный кабинет"
            items={items}
            footer={<div style={{ opacity: 0.8 }}>Пользователь</div>}
          />
        }
      >
        <Box title="Контент (Outlet)">
          Выбранный раздел: <strong>{activeKey}</strong>
        </Box>
      </Layout>
    );
  },
};
