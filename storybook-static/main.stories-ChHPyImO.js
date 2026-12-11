import { jsx as n, jsxs as p } from "react/jsx-runtime";
import "./alert-BIhfmdx0.js";
import { B as c } from "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import "./toggle-BkWbCfMf.js";
import { M as o } from "./main-Cv0WK8wb.js";
import "./iframe-BKayGo9D.js";
import "react";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as d, i as g } from "./docsFragments-DB6oRpCz.js";
const C = {
  title: "Design System/Main",
  component: o,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Обёртка страницы — только \`style\`.

${d}

${g("Main", "Box")}

\`\`\`jsx
<Main style={{ minHeight: "100vh", padding: 24 }}>
  <Box title="Раздел">…</Box>
</Main>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    children: {
      control: !1
    },
    style: {
      description: "Inline-стили корня.",
      control: !1
    }
  }
}, e = {
  name: "Страница со скроллом",
  render: () => /* @__PURE__ */ n(o, {
    style: {
      height: 320,
      overflow: "auto",
      background: "#e2e8f0",
      padding: 24
    },
    children: Array.from({
      length: 8
    }, (B, a) => /* @__PURE__ */ p(c, {
      style: {
        marginBottom: 10
      },
      children: ["Блок ", a + 1]
    }, a))
  })
}, r = {
  name: "Минимальный",
  render: () => /* @__PURE__ */ n(o, {
    style: {
      padding: 16
    },
    children: /* @__PURE__ */ n("p", {
      style: {
        margin: 0,
        fontSize: 12
      },
      children: "Main без вложенного Box"
    })
  })
}, O = ["ScrollablePage", "Minimal"];
var t, i, u;
e.parameters = {
  ...e.parameters,
  docs: {
    ...(t = e.parameters) == null ? void 0 : t.docs,
    source: {
      originalSource: `{
  name: "Страница со скроллом",
  render: () => <Main style={{
    height: 320,
    overflow: "auto",
    background: "#e2e8f0",
    padding: 24
  }}>\r
      {Array.from({
      length: 8
    }, (_, i) => <Box key={i} style={{
      marginBottom: 10
    }}>\r
          Блок {i + 1}\r
        </Box>)}\r
    </Main>
}`,
      ...(u = (i = e.parameters) == null ? void 0 : i.docs) == null ? void 0 : u.source
    }
  }
};
var s, m, l;
r.parameters = {
  ...r.parameters,
  docs: {
    ...(s = r.parameters) == null ? void 0 : s.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  render: () => <Main style={{
    padding: 16
  }}>\r
      <p style={{
      margin: 0,
      fontSize: 12
    }}>Main без вложенного Box</p>\r
    </Main>
}`,
      ...(l = (m = r.parameters) == null ? void 0 : m.docs) == null ? void 0 : l.source
    }
  }
};
export {
  r as Minimal,
  e as ScrollablePage,
  O as __namedExportsOrder,
  C as default
};
