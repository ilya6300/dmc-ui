import { jsx as s } from "react/jsx-runtime";
import { useState as d } from "react";
import "./alert-BIhfmdx0.js";
import "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import { R as p } from "./toggle-BkWbCfMf.js";
import { M as v } from "./main-Cv0WK8wb.js";
import "./iframe-BKayGo9D.js";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as g, i as f } from "./docsFragments-DB6oRpCz.js";
function B({
  size: e
}) {
  const [o, i] = d("more");
  return /* @__PURE__ */ s(p, {
    items: [{
      name: "Меньше",
      active: o === "less",
      action: () => i("less")
    }, {
      name: "Равно",
      active: o === "equal",
      action: () => i("equal")
    }, {
      name: "Больше",
      active: o === "more",
      action: () => i("more")
    }],
    size: e
  });
}
const _ = {
  title: "Design System/RadioBtn",
  component: p,
  tags: ["autodocs"],
  decorators: [(e) => /* @__PURE__ */ s(v, {
    style: {
      padding: 24
    },
    children: /* @__PURE__ */ s(e, {})
  })],
  parameters: {
    docs: {
      description: {
        component: `
Горизонтальная группа chip-кнопок (кастомные «радио»). Состояние \`active\` и обработчик \`action\` задаются в каждом элементе \`items\`; взаимоисключение — на стороне родителя.

${g}

${f("RadioBtn", "Main")}

\`\`\`jsx
const [value, setValue] = useState("more");

<RadioBtn
  items={[
    { name: "Меньше", active: value === "less", action: () => setValue("less") },
    { name: "Равно", active: value === "equal", action: () => setValue("equal") },
    { name: "Больше", active: value === "more", action: () => setValue("more") },
  ]}
/>
\`\`\`

**Состав:** обязательно \`items\` (\`name\`, \`active\`, \`action\`); опционально \`size\` (\`xs\` | \`s\` | \`m\` | \`l\` | \`xl\`, по умолчанию \`m\`) и \`style\` на обёртке группы.
        `
      }
    }
  },
  argTypes: {
    items: {
      description: "Массив вариантов: name (подпись), active (выбран), action (клик).",
      control: !1
    },
    style: {
      description: "Стили корневой обёртки.",
      control: !1
    },
    size: {
      options: ["xs", "s", "m", "l", "xl"],
      control: "select",
      description: "Шкала размера. По умолчанию m."
    }
  }
}, a = {
  name: "Сравнение (Меньше / Равно / Больше)",
  args: {
    size: "m",
    items: []
  },
  render: (e) => /* @__PURE__ */ s(B, {
    size: e.size
  })
}, t = {
  name: "Минимальный",
  args: {
    items: [{
      name: "A",
      active: !0,
      action: () => {
      }
    }, {
      name: "B",
      active: !1,
      action: () => {
      }
    }]
  }
}, h = ["Comparison", "Minimal"];
var n, r, m;
a.parameters = {
  ...a.parameters,
  docs: {
    ...(n = a.parameters) == null ? void 0 : n.docs,
    source: {
      originalSource: `{
  name: "Сравнение (Меньше / Равно / Больше)",
  args: {
    size: "m",
    items: []
  },
  render: args => <ComparisonDemo size={args.size} />
}`,
      ...(m = (r = a.parameters) == null ? void 0 : r.docs) == null ? void 0 : m.source
    }
  }
};
var u, c, l;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(u = t.parameters) == null ? void 0 : u.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    items: [{
      name: "A",
      active: true,
      action: () => {}
    }, {
      name: "B",
      active: false,
      action: () => {}
    }]
  }
}`,
      ...(l = (c = t.parameters) == null ? void 0 : c.docs) == null ? void 0 : l.source
    }
  }
};
export {
  a as Comparison,
  t as Minimal,
  h as __namedExportsOrder,
  _ as default
};
