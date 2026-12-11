import { jsx as e, jsxs as k } from "react/jsx-runtime";
import { useId as v, useState as H } from "react";
import "./alert-BIhfmdx0.js";
import "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import { S as a, a as O } from "./toggle-BkWbCfMf.js";
import { M as s } from "./main-Cv0WK8wb.js";
import { t as C } from "./iframe-BKayGo9D.js";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as E, i as I } from "./docsFragments-DB6oRpCz.js";
const i = {
  flex: 1,
  minHeight: 0
}, x = {
  color: C.textMuted,
  fontSize: 14,
  margin: 0
}, W = {
  padding: "8px 16px",
  borderRadius: 6,
  border: "none",
  background: C.mainBlue1,
  color: "#fff",
  cursor: "pointer"
}, K = {
  title: "Design System/SideDrawer",
  component: a,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Боковая панель — стили только в компоненте.

**Состав:** обязательные — контент (\`children\`); опциональные — \`open\`, \`onClose\`, \`animation_background\` / \`animationBackground\` (0–5), \`title\`, \`titleId\`, \`toolbar\` / \`headerActions\`, \`footer\`, \`w\` (ширина панели, CSS-строка), \`usePortal\`, \`closeOnBackdrop\`, \`style\`, \`layoutStyle\`, \`rootStyle\`.

${E}

${I("SideDrawer", "SideDrawerCloseButton", "Main")}
        `
      }
    }
  },
  argTypes: {
    open: {
      control: "boolean"
    },
    onClose: {
      action: "closed"
    },
    title: {},
    titleId: {},
    toolbar: {
      control: !1
    },
    children: {
      control: !1
    },
    usePortal: {
      control: "boolean"
    },
    w: {
      control: "text",
      description: "Ширина панели (CSS, например 400px или 40%). Без значения — по контенту."
    }
  }
};
function B({
  usePortal: M = !1
}) {
  const P = v(), [l, u] = H(!0);
  return /* @__PURE__ */ k(s, {
    style: {
      padding: 24,
      minHeight: 400
    },
    children: [l ? null : /* @__PURE__ */ e("button", {
      type: "button",
      style: W,
      onClick: () => u(!0),
      children: "Открыть drawer"
    }), /* @__PURE__ */ e(a, {
      open: l,
      onClose: () => u(!1),
      title: "Комментарии по лицензиям",
      titleId: P,
      usePortal: M,
      toolbar: /* @__PURE__ */ e(O, {
        onClick: () => u(!1)
      }),
      children: /* @__PURE__ */ e("div", {
        style: i,
        children: /* @__PURE__ */ e("p", {
          style: x,
          children: "Контент боковой панели."
        })
      })
    })]
  });
}
const r = {
  render: () => /* @__PURE__ */ e(B, {})
}, t = {
  name: "С portal в body",
  render: () => /* @__PURE__ */ e(B, {
    usePortal: !0
  })
}, o = {
  name: "Минимальный (без title)",
  render: () => /* @__PURE__ */ e(s, {
    style: {
      padding: 24,
      minHeight: 200
    },
    children: /* @__PURE__ */ e(a, {
      open: !0,
      usePortal: !1,
      children: /* @__PURE__ */ e("div", {
        style: i,
        children: "Только тело панели"
      })
    })
  })
}, n = {
  name: "Ширина (w)",
  render: () => /* @__PURE__ */ e(s, {
    style: {
      padding: 24,
      minHeight: 200
    },
    children: /* @__PURE__ */ e(a, {
      open: !0,
      usePortal: !1,
      w: "360px",
      title: "Узкая панель",
      children: /* @__PURE__ */ e("div", {
        style: i,
        children: /* @__PURE__ */ e("p", {
          style: x,
          children: 'Ширина задана через w="360px".'
        })
      })
    })
  })
}, L = ["Default", "WithPortal", "Minimal", "CustomWidth"];
var d, c, p;
r.parameters = {
  ...r.parameters,
  docs: {
    ...(d = r.parameters) == null ? void 0 : d.docs,
    source: {
      originalSource: `{
  render: () => <DrawerDemo />
}`,
      ...(p = (c = r.parameters) == null ? void 0 : c.docs) == null ? void 0 : p.source
    }
  }
};
var m, y, f;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(m = t.parameters) == null ? void 0 : m.docs,
    source: {
      originalSource: `{
  name: "С portal в body",
  render: () => <DrawerDemo usePortal />
}`,
      ...(f = (y = t.parameters) == null ? void 0 : y.docs) == null ? void 0 : f.source
    }
  }
};
var S, h, D;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(S = o.parameters) == null ? void 0 : S.docs,
    source: {
      originalSource: `{
  name: "Минимальный (без title)",
  render: () => <Main style={{
    padding: 24,
    minHeight: 200
  }}>\r
      <SideDrawer open usePortal={false}>\r
        <div style={bodyStyle}>Только тело панели</div>\r
      </SideDrawer>\r
    </Main>
}`,
      ...(D = (h = o.parameters) == null ? void 0 : h.docs) == null ? void 0 : D.source
    }
  }
};
var g, w, b;
n.parameters = {
  ...n.parameters,
  docs: {
    ...(g = n.parameters) == null ? void 0 : g.docs,
    source: {
      originalSource: `{
  name: "Ширина (w)",
  render: () => <Main style={{
    padding: 24,
    minHeight: 200
  }}>\r
      <SideDrawer open usePortal={false} w="360px" title="Узкая панель">\r
        <div style={bodyStyle}>\r
          <p style={muted}>Ширина задана через w=&quot;360px&quot;.</p>\r
        </div>\r
      </SideDrawer>\r
    </Main>
}`,
      ...(b = (w = n.parameters) == null ? void 0 : w.docs) == null ? void 0 : b.source
    }
  }
};
export {
  n as CustomWidth,
  r as Default,
  o as Minimal,
  t as WithPortal,
  L as __namedExportsOrder,
  K as default
};
