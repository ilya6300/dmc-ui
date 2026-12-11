import { jsx as u, jsxs as m } from "react/jsx-runtime";
import { A as r } from "./alert-BIhfmdx0.js";
import { B as H } from "./button-D9ZpMEKj.js";
import { R as N, i as V } from "./docsFragments-DB6oRpCz.js";
import { u as _ } from "./iframe-BKayGo9D.js";
const p = ["primary", "secondary", "success", "warning", "error"], R = ["tonal", "outline", "filled"], J = {
  title: "Design System/Alert",
  component: r,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Блок обратной связи на странице: заголовок, текст, иконка, закрытие. Дефолт \`tonal\` — бледная заливка от семантического цвета и рамка (мягкий filled). Варианты — \`outline\`, \`filled\`. Toast — компоненты \`Message\` / \`Notification\`.

${N}

${V("Alert")}

**Состав:** \`children\` или \`title\` + \`children\` (описание, как antd \`description\`); \`color\`, \`variant\`, \`icon\`, \`showIcon\`, \`action\`, \`banner\`, \`closable\`, \`onClose\`, \`onClick\`, \`life\`, \`sticky\`, \`pauseOnHover\`, \`showProgress\`, \`style\`.
        `
      }
    }
  },
  argTypes: {
    title: {
      control: "text"
    },
    children: {
      control: "text"
    },
    color: {
      control: "select",
      options: p
    },
    variant: {
      control: "select",
      options: R
    },
    icon: {
      control: !1
    },
    closable: {
      control: "boolean"
    },
    life: {
      control: "number"
    },
    sticky: {
      control: "boolean"
    },
    style: {
      control: !1
    }
  }
}, t = {
  name: "Основной",
  args: {
    title: "Обратите внимание",
    children: "Краткое пояснение для пользователя.",
    color: "primary",
    variant: "tonal",
    closable: !0
  },
  render: (n) => /* @__PURE__ */ u("div", {
    style: {
      maxWidth: 420,
      padding: 16
    },
    children: /* @__PURE__ */ u(r, {
      ...n,
      icon: /* @__PURE__ */ u("span", {
        "aria-hidden": !0,
        children: "ℹ️"
      })
    })
  })
}, a = {
  name: "Минимальный",
  args: {
    children: "Только текст без заголовка.",
    color: "secondary"
  },
  render: (n) => /* @__PURE__ */ u("div", {
    style: {
      maxWidth: 360,
      padding: 16
    },
    children: /* @__PURE__ */ u(r, {
      ...n
    })
  })
};
function j() {
  const {
    colors: n
  } = _(), o = {
    padding: 8,
    verticalAlign: "top"
  };
  return /* @__PURE__ */ u("div", {
    style: {
      padding: 16,
      color: n.textPrimary
    },
    children: /* @__PURE__ */ m("table", {
      style: {
        borderCollapse: "collapse",
        width: "100%",
        maxWidth: 900
      },
      children: [/* @__PURE__ */ u("thead", {
        children: /* @__PURE__ */ m("tr", {
          children: [/* @__PURE__ */ u("th", {
            style: o
          }), p.map((e) => /* @__PURE__ */ u("th", {
            style: {
              ...o,
              fontSize: 12
            },
            children: e
          }, e))]
        })
      }), /* @__PURE__ */ u("tbody", {
        children: R.map((e) => /* @__PURE__ */ m("tr", {
          children: [/* @__PURE__ */ u("th", {
            style: {
              ...o,
              textAlign: "left",
              fontSize: 12
            },
            children: e
          }), p.map((h) => /* @__PURE__ */ u("td", {
            style: o,
            children: /* @__PURE__ */ u(r, {
              title: "Заголовок",
              color: h,
              variant: e,
              children: "Текст"
            })
          }, h))]
        }, e))
      })]
    })
  });
}
const s = {
  name: "Цвета и варианты",
  render: () => /* @__PURE__ */ u(j, {})
}, i = {
  name: "showIcon",
  render: () => /* @__PURE__ */ m("div", {
    style: {
      maxWidth: 420,
      padding: 16,
      display: "flex",
      flexDirection: "column",
      gap: 10
    },
    children: [/* @__PURE__ */ u(r, {
      title: "Успех",
      showIcon: !0,
      color: "success",
      children: "Встроенная иконка по цвету."
    }), /* @__PURE__ */ u(r, {
      showIcon: !0,
      color: "warning",
      children: "Без заголовка"
    })]
  })
}, l = {
  name: "action",
  render: () => /* @__PURE__ */ u("div", {
    style: {
      maxWidth: 420,
      padding: 16
    },
    children: /* @__PURE__ */ u(r, {
      title: "Обновление",
      showIcon: !0,
      color: "primary",
      closable: !0,
      action: /* @__PURE__ */ u(H, {
        type: "button",
        variant: "outline",
        children: "Подробнее"
      }),
      children: "Доступна новая версия."
    })
  })
}, c = {
  name: "Banner",
  render: () => /* @__PURE__ */ u(r, {
    title: "Техработы",
    banner: !0,
    showIcon: !0,
    color: "warning",
    closable: !0,
    children: "Сервис может быть недоступен до 18:00."
  })
}, d = {
  name: "Прогресс авто-скрытия",
  render: () => /* @__PURE__ */ u("div", {
    style: {
      maxWidth: 420,
      padding: 16
    },
    children: /* @__PURE__ */ u(r, {
      showIcon: !0,
      color: "primary",
      life: 8e3,
      showProgress: !0,
      pauseOnHover: !0,
      closable: !0,
      children: "Наведите курсор, чтобы приостановить таймер."
    })
  })
}, K = ["Default", "Minimal", "Matrix", "WithShowIcon", "WithAction", "Banner", "WithProgress"];
var g, y, E;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(g = t.parameters) == null ? void 0 : g.docs,
    source: {
      originalSource: `{
  name: "Основной",
  args: {
    title: "Обратите внимание",
    children: "Краткое пояснение для пользователя.",
    color: "primary",
    variant: "tonal",
    closable: true
  },
  render: args => <div style={{
    maxWidth: 420,
    padding: 16
  }}>\r
      <Alert {...args} icon={<span aria-hidden>ℹ️</span>} />\r
    </div>
}`,
      ...(E = (y = t.parameters) == null ? void 0 : y.docs) == null ? void 0 : E.source
    }
  }
};
var A, f, D;
a.parameters = {
  ...a.parameters,
  docs: {
    ...(A = a.parameters) == null ? void 0 : A.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    children: "Только текст без заголовка.",
    color: "secondary"
  },
  render: args => <div style={{
    maxWidth: 360,
    padding: 16
  }}>\r
      <Alert {...args} />\r
    </div>
}`,
      ...(D = (f = a.parameters) == null ? void 0 : f.docs) == null ? void 0 : D.source
    }
  }
};
var x, v, w;
s.parameters = {
  ...s.parameters,
  docs: {
    ...(x = s.parameters) == null ? void 0 : x.docs,
    source: {
      originalSource: `{
  name: "Цвета и варианты",
  render: () => <ColorVariantGrid />
}`,
      ...(w = (v = s.parameters) == null ? void 0 : v.docs) == null ? void 0 : w.source
    }
  }
};
var B, b, F;
i.parameters = {
  ...i.parameters,
  docs: {
    ...(B = i.parameters) == null ? void 0 : B.docs,
    source: {
      originalSource: `{
  name: "showIcon",
  render: () => <div style={{
    maxWidth: 420,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 10
  }}>\r
      <Alert title="Успех" showIcon color="success">\r
        Встроенная иконка по цвету.\r
      </Alert>\r
      <Alert showIcon color="warning">\r
        Без заголовка\r
      </Alert>\r
    </div>
}`,
      ...(F = (b = i.parameters) == null ? void 0 : b.docs) == null ? void 0 : F.source
    }
  }
};
var W, C, I;
l.parameters = {
  ...l.parameters,
  docs: {
    ...(W = l.parameters) == null ? void 0 : W.docs,
    source: {
      originalSource: `{
  name: "action",
  render: () => <div style={{
    maxWidth: 420,
    padding: 16
  }}>\r
      <Alert title="Обновление" showIcon color="primary" closable action={<Button type="button" variant="outline">\r
            Подробнее\r
          </Button>}>\r
        Доступна новая версия.\r
      </Alert>\r
    </div>
}`,
      ...(I = (C = l.parameters) == null ? void 0 : C.docs) == null ? void 0 : I.source
    }
  }
};
var S, O, P;
c.parameters = {
  ...c.parameters,
  docs: {
    ...(S = c.parameters) == null ? void 0 : S.docs,
    source: {
      originalSource: `{
  name: "Banner",
  render: () => <Alert title="Техработы" banner showIcon color="warning" closable>\r
      Сервис может быть недоступен до 18:00.\r
    </Alert>
}`,
      ...(P = (O = c.parameters) == null ? void 0 : O.docs) == null ? void 0 : P.source
    }
  }
};
var T, M, k;
d.parameters = {
  ...d.parameters,
  docs: {
    ...(T = d.parameters) == null ? void 0 : T.docs,
    source: {
      originalSource: `{
  name: "Прогресс авто-скрытия",
  render: () => <div style={{
    maxWidth: 420,
    padding: 16
  }}>\r
      <Alert showIcon color="primary" life={8000} showProgress pauseOnHover closable>\r
        Наведите курсор, чтобы приостановить таймер.\r
      </Alert>\r
    </div>
}`,
      ...(k = (M = d.parameters) == null ? void 0 : M.docs) == null ? void 0 : k.source
    }
  }
};
export {
  c as Banner,
  t as Default,
  s as Matrix,
  a as Minimal,
  l as WithAction,
  d as WithProgress,
  i as WithShowIcon,
  K as __namedExportsOrder,
  J as default
};
