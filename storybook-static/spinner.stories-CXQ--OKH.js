import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { M as w } from "./main-Cv0WK8wb.js";
import { S as C, u as z } from "./iframe-BKayGo9D.js";
import { R as O, i as b } from "./docsFragments-DB6oRpCz.js";
import { S as $, a as v, b as R, c as B, d as D, e as I, f as M, g as P, h as j } from "./spinner-radio-CDdLXIZp.js";
const G = [{
  name: "SpinnerPie",
  View: $
}, {
  name: "SpinnerIos",
  View: v
}, {
  name: "SpinnerCube",
  View: R
}, {
  name: "SpinnerGrid",
  View: B
}, {
  name: "SpinnerOval",
  View: D
}, {
  name: "SpinnerRadio",
  View: I
}, {
  name: "SpinnerClock",
  View: M
}, {
  name: "SpinnerComment",
  View: P
}, {
  name: "SpinnerHourglass",
  View: j
}];
function T({
  size: n,
  color: r,
  thickness: c
}) {
  const {
    colors: i
  } = z(), p = {
    display: "flex",
    alignItems: "center",
    gap: 16,
    padding: "8px 0",
    borderBottom: `1px solid ${i.border}`,
    color: i.textPrimary
  }, m = {
    margin: 0,
    padding: "8px 12px",
    borderRadius: 6,
    background: i.focusBg,
    color: i.textPrimary,
    fontSize: 13,
    fontFamily: "source-code-pro, Menlo, Monaco, Consolas, monospace"
  };
  return /* @__PURE__ */ t("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      maxWidth: 720
    },
    children: [/* @__PURE__ */ t("div", {
      style: p,
      children: [/* @__PURE__ */ e("div", {
        style: {
          width: 56,
          display: "flex",
          justifyContent: "center"
        },
        children: /* @__PURE__ */ e(C, {
          size: n,
          color: r,
          thickness: c
        })
      }), /* @__PURE__ */ e("pre", {
        style: m,
        children: `<Spinner size={${JSON.stringify(n)}} color="${r ?? ""}" thickness={${c ?? ""}} />`
      })]
    }), G.map(({
      name: l,
      View: k
    }) => /* @__PURE__ */ t("div", {
      style: p,
      children: [/* @__PURE__ */ e("div", {
        style: {
          width: 56,
          display: "flex",
          justifyContent: "center"
        },
        children: /* @__PURE__ */ e(k, {
          size: n,
          color: r
        })
      }), /* @__PURE__ */ e("pre", {
        style: m,
        children: `<${l} size={${JSON.stringify(n)}} color="${r ?? ""}" />`
      })]
    }, l))]
  });
}
const J = {
  title: "Design System/Spinner",
  component: C,
  tags: ["autodocs"],
  decorators: [(n) => /* @__PURE__ */ e(w, {
    style: {
      padding: 24
    },
    children: /* @__PURE__ */ e(n, {})
  })],
  parameters: {
    docs: {
      description: {
        component: `
Индикаторы загрузки: базовый Material-spinner и набор SVG-вариантов.

${O}

${b("Spinner", "SpinnerIos", "SpinnerPie")}

**Состав:** \`size\` (по умолчанию \`1em\`), \`thickness\` (у \`Spinner\`), \`color\` (\`primary\` | \`secondary\` | \`success\` | \`error\` | \`warning\`).

Варианты: \`Spinner\`, \`SpinnerIos\`, \`SpinnerPie\`, \`SpinnerCube\`, \`SpinnerGrid\`, \`SpinnerOval\`, \`SpinnerRadio\`, \`SpinnerClock\`, \`SpinnerComment\`, \`SpinnerHourglass\`.

\`\`\`jsx
<Spinner color="primary" size={32} thickness={4} />
<SpinnerIos color="secondary" size="3em" />
\`\`\`
        `
      }
    }
  },
  argTypes: {
    size: {
      control: "text",
      description: "Ширина и высота SVG."
    },
    thickness: {
      control: "number",
      description: "Толщина дуги у Spinner."
    },
    color: {
      options: ["primary", "secondary", "success", "error", "warning"],
      control: "select"
    }
  }
}, s = {
  name: "Базовый",
  args: {
    size: "2em",
    thickness: 5,
    color: "primary"
  }
}, o = {
  name: "Варианты",
  args: {
    size: "3em",
    thickness: 5,
    color: "primary"
  },
  render: (n) => /* @__PURE__ */ e(T, {
    ...n
  })
}, a = {
  name: "Минимальный",
  args: {
    size: "1em",
    thickness: 5
  }
}, L = ["Default", "Variants", "Minimal"];
var d, u, S;
s.parameters = {
  ...s.parameters,
  docs: {
    ...(d = s.parameters) == null ? void 0 : d.docs,
    source: {
      originalSource: `{
  name: "Базовый",
  args: {
    size: "2em",
    thickness: 5,
    color: "primary"
  }
}`,
      ...(S = (u = s.parameters) == null ? void 0 : u.docs) == null ? void 0 : S.source
    }
  }
};
var y, g, f;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(y = o.parameters) == null ? void 0 : y.docs,
    source: {
      originalSource: `{
  name: "Варианты",
  args: {
    size: "3em",
    thickness: 5,
    color: "primary"
  },
  render: args => <VariantsList {...args} />
}`,
      ...(f = (g = o.parameters) == null ? void 0 : g.docs) == null ? void 0 : f.source
    }
  }
};
var h, x, V;
a.parameters = {
  ...a.parameters,
  docs: {
    ...(h = a.parameters) == null ? void 0 : h.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    size: "1em",
    thickness: 5
  }
}`,
      ...(V = (x = a.parameters) == null ? void 0 : x.docs) == null ? void 0 : V.source
    }
  }
};
export {
  s as Default,
  a as Minimal,
  o as Variants,
  L as __namedExportsOrder,
  J as default
};
