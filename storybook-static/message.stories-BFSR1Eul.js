import { jsxs as h, jsx as s } from "react/jsx-runtime";
import { f as t, D as k, M as l } from "./iframe-BKayGo9D.js";
import { useMemo as E } from "react";
import { m as b } from "./map-level-D6iNdwhs.js";
import { B as a } from "./button-D9ZpMEKj.js";
import { R as w, i as A } from "./docsFragments-DB6oRpCz.js";
const T = { destroy: () => {
} };
function B(o) {
  return { placement: o.placement, key: o.key };
}
function v() {
  const o = (e) => {
    const n = b(e), u = B(e), C = t.getConfigSnapshot().message.maxCount ?? k;
    if (e.type === "loading") {
      const D = t.showMessage(n, u);
      return {
        destroy: () => {
          t.removeMessage(D);
        }
      };
    }
    if (C === 1 && !e.key) {
      t.replaceMessage(n, u);
      return;
    }
    const x = t.showMessage(n, u);
    return e.key ? {
      destroy: () => {
        t.destroyMessage(e.key);
      }
    } : {
      destroy: () => {
        t.removeMessage(x);
      }
    };
  }, r = (e) => (n, u) => {
    o({ ...u, content: n, type: e });
  };
  return {
    open: o,
    success: r("success"),
    error: r("error"),
    info: r("info"),
    warning: r("warning"),
    loading: (e, n) => o({ ...n, content: e, type: "loading" }) ?? T,
    config: (e) => {
      t.patchMessageConfig(e);
    },
    destroy: (e) => {
      t.destroyMessage(e);
    }
  };
}
const i = v();
function I() {
  return E(() => v(), []);
}
function P() {
  const o = I();
  return /* @__PURE__ */ h("div", {
    style: {
      padding: 24,
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    },
    children: [/* @__PURE__ */ s(a, {
      type: "button",
      onClick: () => i.success("Сохранено"),
      children: "message.success"
    }), /* @__PURE__ */ s(a, {
      type: "button",
      variant: "outline",
      onClick: () => o.info("Через useMessage"),
      children: "useMessage.info"
    }), /* @__PURE__ */ s(a, {
      type: "button",
      variant: "outline",
      onClick: () => {
        const r = o.loading("Загрузка…");
        window.setTimeout(() => r.destroy(), 2e3);
      },
      children: "message.loading"
    }), /* @__PURE__ */ s(a, {
      type: "button",
      variant: "outline",
      onClick: () => i.success("Снизу", {
        placement: "bottom"
      }),
      children: "placement bottom"
    }), /* @__PURE__ */ s(a, {
      type: "button",
      variant: "outline",
      onClick: () => i.info("Слева по центру", {
        placement: "centerLeft"
      }),
      children: "placement centerLeft"
    }), /* @__PURE__ */ s(a, {
      type: "button",
      variant: "outline",
      onClick: () => i.destroy(),
      children: "message.destroy all"
    })]
  });
}
const W = {
  title: "Design System/Message",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Компонент \`Message\` — компактный toast: surface, тень, акцент слева, иконка по \`color\`.

Imperative \`message\` и \`useMessage\` (как antd): \`success\` / \`error\` / \`info\` / \`warning\`, \`loading\` + \`destroy\`, \`open\`, \`config\`, \`destroy(key?)\`.
По умолчанию один toast (\`maxCount: 1\`); хост в \`ThemeProvider\`.

**Позиция:** \`placement\` — \`top\` | \`bottom\` | \`center\` | \`centerLeft\` | \`centerRight\`; \`message.config({ placement, top, bottom, maxCount, duration })\`. Отступы \`top\` / \`bottom\` (px) — только для \`top\` и \`bottom\`, не для \`center*\`.

${w}

${A("ThemeProvider", "message", "useMessage", "Button")}
        `
      }
    }
  }
}, c = {
  name: "Imperative API",
  render: () => /* @__PURE__ */ s(P, {})
}, m = {
  name: "Компонент",
  render: () => /* @__PURE__ */ h("div", {
    style: {
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 10,
      maxWidth: 400
    },
    children: [/* @__PURE__ */ s(l, {
      color: "success",
      children: "Сохранено успешно"
    }), /* @__PURE__ */ s(l, {
      color: "error",
      children: "Не удалось выполнить операцию"
    }), /* @__PURE__ */ s(l, {
      color: "warning",
      loading: !0,
      children: "Загрузка…"
    })]
  })
}, j = ["Default", "ComponentPreview"];
var d, p, g;
c.parameters = {
  ...c.parameters,
  docs: {
    ...(d = c.parameters) == null ? void 0 : d.docs,
    source: {
      originalSource: `{
  name: "Imperative API",
  render: () => <MessageDemo />
}`,
      ...(g = (p = c.parameters) == null ? void 0 : p.docs) == null ? void 0 : g.source
    }
  }
};
var y, f, M;
m.parameters = {
  ...m.parameters,
  docs: {
    ...(y = m.parameters) == null ? void 0 : y.docs,
    source: {
      originalSource: `{
  name: "Компонент",
  render: () => <div style={{
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    maxWidth: 400
  }}>\r
      <Message color="success">Сохранено успешно</Message>\r
      <Message color="error">Не удалось выполнить операцию</Message>\r
      <Message color="warning" loading>\r
        Загрузка…\r
      </Message>\r
    </div>
}`,
      ...(M = (f = m.parameters) == null ? void 0 : f.docs) == null ? void 0 : M.source
    }
  }
};
export {
  m as ComponentPreview,
  c as Default,
  j as __namedExportsOrder,
  W as default
};
