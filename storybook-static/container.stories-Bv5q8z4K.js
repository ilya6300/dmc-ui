import { jsxs as s, jsx as r } from "react/jsx-runtime";
import "./alert-BIhfmdx0.js";
import { B as h } from "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import { C as o } from "./toggle-BkWbCfMf.js";
import { M as j } from "./main-Cv0WK8wb.js";
import { t as S } from "./iframe-BKayGo9D.js";
import "react";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as A, i as D } from "./docsFragments-DB6oRpCz.js";
const c = {
  control: "select",
  options: ["start", "end", "center", "stretch", "between", "around", "evenly"]
}, W = {
  title: "Design System/Container",
  component: o,
  tags: ["autodocs"],
  decorators: [(a) => /* @__PURE__ */ r(j, {
    style: {
      padding: 24,
      background: "#e2e8f0"
    },
    children: /* @__PURE__ */ r(a, {})
  })],
  parameters: {
    docs: {
      description: {
        component: `
Flex-обёртка: по умолчанию строка (\`direction="row"\`), колонка — \`direction="col"\`. Выравнивание по главной и поперечной оси — ключи \`start\`, \`end\`, \`center\`, \`between\` (распределение по сторонам) и др.

${A}

${D("Container", "Main")}

**Состав:** \`children\` — содержимое; опционально \`direction\` (\`row\` | \`col\`, по умолчанию \`row\`), \`justify\`, \`align\`, \`gap\`, \`w\`, \`style\`.

\`\`\`jsx
<Container direction="row" justify="between" gap={12}>
  <Box w="120px">A</Box>
  <Box w="120px">B</Box>
</Container>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    direction: {
      description: "Главная ось: `row` (строка, по умолчанию) или `col` (колонка).",
      control: "select",
      options: ["row", "col"]
    },
    justify: {
      description: "Выравнивание по главной оси (`justify-content`).",
      ...c
    },
    align: {
      description: "Выравнивание по поперечной оси (`align-items`).",
      ...c
    },
    gap: {
      description: "Расстояние между детьми (px или CSS-строка)."
    },
    w: {
      description: "Ширина контейнера; по умолчанию `100%`."
    },
    children: {
      control: !1
    },
    style: {
      control: !1
    }
  }
}, e = (a) => /* @__PURE__ */ r(h, {
  w: "auto",
  style: {
    padding: 12,
    minWidth: 72
  },
  children: /* @__PURE__ */ r("span", {
    style: {
      fontSize: 14,
      color: S.textMuted
    },
    children: a
  })
}), n = {
  name: "Строка",
  render: () => /* @__PURE__ */ s(o, {
    children: [e("1"), e("2")]
  })
}, t = {
  name: "Колонка",
  render: () => /* @__PURE__ */ s(o, {
    direction: "col",
    children: [e("1"), e("2")]
  })
}, i = {
  name: "Строка, расход по сторонам",
  render: () => /* @__PURE__ */ s(o, {
    direction: "row",
    justify: "between",
    children: [e("Слева"), e("Справа")]
  })
}, u = {
  name: "Минимальный",
  render: () => /* @__PURE__ */ r(o, {
    children: "Только текст"
  })
}, q = ["Default", "Column", "RowBetween", "Minimal"];
var d, m, p;
n.parameters = {
  ...n.parameters,
  docs: {
    ...(d = n.parameters) == null ? void 0 : d.docs,
    source: {
      originalSource: `{
  name: "Строка",
  render: () => <Container>\r
      {demoBox("1")}\r
      {demoBox("2")}\r
    </Container>
}`,
      ...(p = (m = n.parameters) == null ? void 0 : m.docs) == null ? void 0 : p.source
    }
  }
};
var l, x, C;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(l = t.parameters) == null ? void 0 : l.docs,
    source: {
      originalSource: `{
  name: "Колонка",
  render: () => <Container direction="col">\r
      {demoBox("1")}\r
      {demoBox("2")}\r
    </Container>
}`,
      ...(C = (x = t.parameters) == null ? void 0 : x.docs) == null ? void 0 : C.source
    }
  }
};
var w, B, f;
i.parameters = {
  ...i.parameters,
  docs: {
    ...(w = i.parameters) == null ? void 0 : w.docs,
    source: {
      originalSource: `{
  name: "Строка, расход по сторонам",
  render: () => <Container direction="row" justify="between">\r
      {demoBox("Слева")}\r
      {demoBox("Справа")}\r
    </Container>
}`,
      ...(f = (B = i.parameters) == null ? void 0 : B.docs) == null ? void 0 : f.source
    }
  }
};
var g, y, E;
u.parameters = {
  ...u.parameters,
  docs: {
    ...(g = u.parameters) == null ? void 0 : g.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  render: () => <Container>Только текст</Container>
}`,
      ...(E = (y = u.parameters) == null ? void 0 : y.docs) == null ? void 0 : E.source
    }
  }
};
export {
  t as Column,
  n as Default,
  u as Minimal,
  i as RowBetween,
  q as __namedExportsOrder,
  W as default
};
