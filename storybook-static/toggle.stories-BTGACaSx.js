import { jsx as r } from "react/jsx-runtime";
import "./alert-BIhfmdx0.js";
import "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import { c as d } from "./toggle-BkWbCfMf.js";
import { M as O } from "./main-Cv0WK8wb.js";
import "./iframe-BKayGo9D.js";
import "react";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as v, i as b } from "./docsFragments-DB6oRpCz.js";
const {
  useArgs: T
} = __STORYBOOK_MODULE_PREVIEW_API__;
function f(e) {
  const [, E] = T(), {
    variant: h = "switch"
  } = e;
  return /* @__PURE__ */ r(d, {
    ...e,
    onChange: h === "text" ? e.onChange : (x) => E({
      active: x
    })
  });
}
const j = {
  title: "Design System/Toggle",
  component: d,
  tags: ["autodocs"],
  render: f,
  decorators: [(e) => /* @__PURE__ */ r(O, {
    style: {
      padding: 24
    },
    children: /* @__PURE__ */ r(e, {})
  })],
  parameters: {
    docs: {
      description: {
        component: `
Переключатель. Размер и состояния — классы \`dmc-toggle\` и шкала \`size\`. \`variant="text"\` — только подпись.

${v}

${b("Toggle", "Main")}

\`\`\`jsx
<Toggle active={on} label="Мои" onChange={setOn} />
\`\`\`
        `
      }
    }
  },
  argTypes: {
    active: {
      control: "boolean"
    },
    label: {
      description: "Подпись."
    },
    variant: {
      options: ["switch", "text"],
      control: "radio"
    },
    style: {
      description: "Стили на кнопке-обёртке.",
      control: !1
    },
    disabled: {
      control: "boolean"
    },
    size: {
      options: ["xs", "s", "m", "l", "xl"],
      control: "select",
      description: "Шкала размера. По умолчанию m."
    },
    onChange: {
      control: !1
    }
  }
}, t = {
  name: "С подписью",
  args: {
    active: !0,
    label: "Мои"
  }
}, o = {
  name: "Только switch",
  args: {
    active: !1
  }
}, a = {
  name: "Только текст",
  args: {
    variant: "text",
    label: "Подпись без переключателя"
  }
}, z = ["WithLabel", "SwitchOnly", "TextOnly"];
var n, s, u;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(n = t.parameters) == null ? void 0 : n.docs,
    source: {
      originalSource: `{
  name: "С подписью",
  args: {
    active: true,
    label: "Мои"
  }
}`,
      ...(u = (s = t.parameters) == null ? void 0 : s.docs) == null ? void 0 : u.source
    }
  }
};
var i, c, l;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(i = o.parameters) == null ? void 0 : i.docs,
    source: {
      originalSource: `{
  name: "Только switch",
  args: {
    active: false
  }
}`,
      ...(l = (c = o.parameters) == null ? void 0 : c.docs) == null ? void 0 : l.source
    }
  }
};
var m, p, g;
a.parameters = {
  ...a.parameters,
  docs: {
    ...(m = a.parameters) == null ? void 0 : m.docs,
    source: {
      originalSource: `{
  name: "Только текст",
  args: {
    variant: "text",
    label: "Подпись без переключателя"
  }
}`,
      ...(g = (p = a.parameters) == null ? void 0 : p.docs) == null ? void 0 : g.source
    }
  }
};
export {
  o as SwitchOnly,
  a as TextOnly,
  t as WithLabel,
  z as __namedExportsOrder,
  j as default
};
