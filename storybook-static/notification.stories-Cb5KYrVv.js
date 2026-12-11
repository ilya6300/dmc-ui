import { jsxs as l, jsx as o, Fragment as k } from "react/jsx-runtime";
import { f as p, N as d } from "./iframe-BKayGo9D.js";
import { n as E } from "./map-level-D6iNdwhs.js";
import { B as i } from "./button-D9ZpMEKj.js";
import { R as N, i as w } from "./docsFragments-DB6oRpCz.js";
const s = /* @__PURE__ */ new Map(), f = 3e3;
function x(t) {
  if (typeof t != "string")
    return !0;
  const e = Date.now(), n = s.get(t);
  return n != null && e - n < f ? !1 : (s.set(t, e), setTimeout(() => {
    s.delete(t);
  }, f), !0);
}
function D(t) {
  !t.key && !x(t.message) || p.pushNotification(E(t), {
    placement: t.placement,
    key: t.key
  });
}
function r(t, e, n, C) {
  D({
    ...C,
    title: n ? e : void 0,
    message: n || e,
    type: t
  });
}
const u = {
  /** Как antd `notification.open`. */
  open: (t) => {
    D(t);
  },
  error: (t, e, n) => {
    r("error", t, e, n);
  },
  success: (t, e, n) => {
    r("success", t, e, n);
  },
  info: (t, e, n) => {
    r("info", t, e, n);
  },
  warning: (t, e, n) => {
    r("warning", t, e, n);
  },
  /** Алиас lk-client. */
  danger: (t, e, n) => {
    r("warning", t, e, n);
  },
  /** Алиас lk-client (= `info`). */
  alert: (t, e, n) => {
    r("info", t, e, n);
  },
  /** Как antd `notification.config` — влияет на следующие вызовы. */
  config: (t) => {
    p.patchNotificationConfig(t);
  },
  /** Как antd `notification.destroy`. Без `key` — закрыть все. */
  destroy: (t) => {
    p.destroyNotification(t);
  }
};
function F() {
  return /* @__PURE__ */ l("div", {
    style: {
      padding: 24,
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    },
    children: [/* @__PURE__ */ o(i, {
      type: "button",
      onClick: () => u.success("Успех", "Операция выполнена"),
      children: "notification.success"
    }), /* @__PURE__ */ o(i, {
      type: "button",
      variant: "outline",
      onClick: () => u.error("Ошибка", "Не удалось сохранить"),
      children: "notification.error"
    }), /* @__PURE__ */ o(i, {
      type: "button",
      variant: "outline",
      onClick: () => u.open({
        message: "Снизу слева",
        type: "info",
        placement: "bottomLeft"
      }),
      children: "bottomLeft"
    }), /* @__PURE__ */ o(i, {
      type: "button",
      variant: "outline",
      onClick: () => u.open({
        title: "По центру сверху",
        message: "placement top",
        placement: "top",
        showProgress: !0
      }),
      children: "placement top"
    }), /* @__PURE__ */ o(i, {
      type: "button",
      variant: "outline",
      onClick: () => u.open({
        message: "По центру экрана",
        type: "success",
        placement: "center"
      }),
      children: "placement center"
    }), /* @__PURE__ */ o(i, {
      type: "button",
      variant: "outline",
      onClick: () => {
        const t = "demo-key";
        u.open({
          key: t,
          title: "С ключом",
          message: "destroy(key) закроет",
          actions: /* @__PURE__ */ o(i, {
            type: "button",
            variant: "outline",
            onClick: () => u.destroy(t),
            children: "Закрыть"
          })
        });
      },
      children: "key + actions"
    }), /* @__PURE__ */ o(i, {
      type: "button",
      variant: "outline",
      onClick: () => {
        u.config({
          placement: "topLeft",
          maxCount: 2
        }), u.success("Config", "Следующие — topLeft");
      },
      children: "notification.config"
    }), /* @__PURE__ */ o(i, {
      type: "button",
      variant: "outline",
      onClick: () => u.destroy(),
      children: "destroy all"
    })]
  });
}
const T = {
  title: "Design System/Notification",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Компонент \`Notification\` — карточка toast: surface, тень, акцент слева, заголовок, \`action\`, close.

Imperative \`notification\` (как antd): \`open\`, \`success\` / \`error\` / \`info\` / \`warning\`, \`config\`, \`destroy(key?)\`.
Хост в \`ThemeProvider\` (\`FeedbackHost\`); состояние — \`feedbackStore\`.

**Позиция:** \`placement\` в payload — \`top\` | \`topLeft\` | \`topRight\` | \`bottom\` | \`bottomLeft\` | \`bottomRight\` | \`center\` | \`centerLeft\` | \`centerRight\`; \`notification.config({ placement, top, bottom, maxCount, duration })\`. \`top\` / \`bottom\` из config — для краёв с префиксом \`top\` / \`bottom\`, не для \`center*\`.

${N}

${w("ThemeProvider", "notification", "Button")}
        `
      }
    }
  }
}, a = {
  name: "Imperative API",
  render: () => /* @__PURE__ */ o(F, {})
}, c = {
  name: "Компонент",
  render: () => /* @__PURE__ */ l("div", {
    style: {
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 12,
      maxWidth: 420
    },
    children: [/* @__PURE__ */ o(d, {
      title: "Обновление",
      color: "primary",
      children: "Доступна новая версия приложения."
    }), /* @__PURE__ */ o(d, {
      title: "Подтвердите действие",
      color: "warning",
      action: /* @__PURE__ */ l(k, {
        children: [/* @__PURE__ */ o(i, {
          type: "button",
          variant: "outline",
          children: "Отмена"
        }), /* @__PURE__ */ o(i, {
          type: "button",
          children: "Подтвердить"
        })]
      }),
      children: "Изменения нельзя отменить."
    })]
  })
}, R = ["Default", "ComponentPreview"];
var m, y, g;
a.parameters = {
  ...a.parameters,
  docs: {
    ...(m = a.parameters) == null ? void 0 : m.docs,
    source: {
      originalSource: `{
  name: "Imperative API",
  render: () => <NotificationDemo />
}`,
      ...(g = (y = a.parameters) == null ? void 0 : y.docs) == null ? void 0 : g.source
    }
  }
};
var h, b, v;
c.parameters = {
  ...c.parameters,
  docs: {
    ...(h = c.parameters) == null ? void 0 : h.docs,
    source: {
      originalSource: `{
  name: "Компонент",
  render: () => <div style={{
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    maxWidth: 420
  }}>\r
      <Notification title="Обновление" color="primary">\r
        Доступна новая версия приложения.\r
      </Notification>\r
      <Notification title="Подтвердите действие" color="warning" action={<>\r
            <Button type="button" variant="outline">\r
              Отмена\r
            </Button>\r
            <Button type="button">Подтвердить</Button>\r
          </>}>\r
        Изменения нельзя отменить.\r
      </Notification>\r
    </div>
}`,
      ...(v = (b = c.parameters) == null ? void 0 : b.docs) == null ? void 0 : v.source
    }
  }
};
export {
  c as ComponentPreview,
  a as Default,
  R as __namedExportsOrder,
  T as default
};
