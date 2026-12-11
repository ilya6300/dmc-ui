import { jsx as e, jsxs as S } from "react/jsx-runtime";
import "./alert-BIhfmdx0.js";
import "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import { I as o, T as k } from "./toggle-BkWbCfMf.js";
import { M as C } from "./main-Cv0WK8wb.js";
import "./iframe-BKayGo9D.js";
import "react";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as D, i as z } from "./docsFragments-DB6oRpCz.js";
function y({
  style: r
}) {
  return /* @__PURE__ */ e("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    style: r,
    "aria-hidden": "true",
    children: /* @__PURE__ */ e("circle", {
      cx: "12",
      cy: "12",
      r: "5",
      fill: "currentColor"
    })
  });
}
function E({
  style: r
}) {
  return /* @__PURE__ */ e("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    style: r,
    "aria-hidden": "true",
    children: /* @__PURE__ */ e("path", {
      d: "M14 3a7 7 0 1 0 0 14 9 9 0 0 1 0-14z",
      fill: "currentColor"
    })
  });
}
const b = {
  title: "Design System/Icon",
  component: o,
  tags: ["autodocs"],
  decorators: [(r) => /* @__PURE__ */ S(C, {
    style: {
      padding: 24
    },
    children: [/* @__PURE__ */ e(k, {}), /* @__PURE__ */ e("div", {
      style: {
        marginTop: 16
      },
      children: /* @__PURE__ */ e(r, {})
    })]
  })],
  parameters: {
    docs: {
      description: {
        component: `
Иконка с поддержкой тёмной темы: \`src\` / \`darkSrc\` для img или \`component\` / \`darkComponent\` для SVG как React-компонентов.

${D}

${z("Icon", "ThemeProvider", "ThemeSelect")}
        `
      }
    }
  },
  argTypes: {
    src: {
      description: "URL изображения (светлая тема)."
    },
    darkSrc: {
      description: "URL для тёмной темы; если нет — используется src."
    },
    alt: {
      description: "Обязателен для ветки img."
    },
    component: {
      control: !1
    },
    darkComponent: {
      control: !1
    },
    size: {
      options: ["xs", "s", "m", "l", "xl"],
      control: "select",
      description: "Шкала размера, если не заданы width и height. По умолчанию m."
    }
  }
}, t = {
  name: "Img с darkSrc",
  args: {
    size: "m",
    alt: "Демо"
  },
  render: (r) => /* @__PURE__ */ e(o, {
    ...r,
    src: "https://placehold.co/32x32/2196f3/ffffff?text=L",
    darkSrc: "https://placehold.co/32x32/2196f3/121212?text=D",
    alt: "Демо"
  })
}, a = {
  name: "Img без darkSrc",
  args: {
    size: "m",
    alt: "Одна картинка"
  },
  render: (r) => /* @__PURE__ */ e(o, {
    ...r,
    src: "https://placehold.co/32x32/2196f3/ffffff?text=1",
    alt: "Одна картинка"
  })
}, n = {
  name: "React-компоненты",
  args: {
    size: "m"
  },
  render: (r) => /* @__PURE__ */ e(o, {
    ...r,
    component: y,
    darkComponent: E,
    style: {
      color: "#2196f3",
      ...r.style
    }
  })
}, s = {
  name: "Минимальный",
  args: {
    size: "m",
    alt: ""
  },
  render: (r) => /* @__PURE__ */ e(o, {
    ...r,
    src: "https://placehold.co/24x24/000000/ffffff?text=i",
    alt: ""
  })
}, j = ["ImagePair", "ImageFallback", "ComponentPair", "Minimal"];
var c, m, i;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(c = t.parameters) == null ? void 0 : c.docs,
    source: {
      originalSource: `{
  name: "Img с darkSrc",
  args: {
    size: "m",
    alt: "Демо"
  },
  render: args => <Icon {...args} src="https://placehold.co/32x32/2196f3/ffffff?text=L" darkSrc="https://placehold.co/32x32/2196f3/121212?text=D" alt="Демо" />
}`,
      ...(i = (m = t.parameters) == null ? void 0 : m.docs) == null ? void 0 : i.source
    }
  }
};
var u, l, p;
a.parameters = {
  ...a.parameters,
  docs: {
    ...(u = a.parameters) == null ? void 0 : u.docs,
    source: {
      originalSource: `{
  name: "Img без darkSrc",
  args: {
    size: "m",
    alt: "Одна картинка"
  },
  render: args => <Icon {...args} src="https://placehold.co/32x32/2196f3/ffffff?text=1" alt="Одна картинка" />
}`,
      ...(p = (l = a.parameters) == null ? void 0 : l.docs) == null ? void 0 : p.source
    }
  }
};
var d, f, g;
n.parameters = {
  ...n.parameters,
  docs: {
    ...(d = n.parameters) == null ? void 0 : d.docs,
    source: {
      originalSource: `{
  name: "React-компоненты",
  args: {
    size: "m"
  },
  render: args => <Icon {...args} component={SunIcon} darkComponent={MoonIcon} style={{
    color: "#2196f3",
    ...args.style
  }} />
}`,
      ...(g = (f = n.parameters) == null ? void 0 : f.docs) == null ? void 0 : g.source
    }
  }
};
var h, x, I;
s.parameters = {
  ...s.parameters,
  docs: {
    ...(h = s.parameters) == null ? void 0 : h.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    size: "m",
    alt: ""
  },
  render: args => <Icon {...args} src="https://placehold.co/24x24/000000/ffffff?text=i" alt="" />
}`,
      ...(I = (x = s.parameters) == null ? void 0 : x.docs) == null ? void 0 : I.source
    }
  }
};
export {
  n as ComponentPair,
  a as ImageFallback,
  t as ImagePair,
  s as Minimal,
  j as __namedExportsOrder,
  b as default
};
