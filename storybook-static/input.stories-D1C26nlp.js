import { jsx as e, jsxs as m } from "react/jsx-runtime";
import "./alert-BIhfmdx0.js";
import { I as R } from "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import "./toggle-BkWbCfMf.js";
import { M as $ } from "./main-Cv0WK8wb.js";
import { u as P } from "./iframe-BKayGo9D.js";
import "react";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as G, i as J } from "./docsFragments-DB6oRpCz.js";
const Q = ["default", "primary", "secondary", "success", "error", "warning"], h = [{
  key: "standard",
  label: "standart",
  props: {}
}, {
  key: "filled",
  label: "filled",
  props: {
    filled: !0
  }
}, {
  key: "outline",
  label: "outline",
  props: {
    outline: !0
  }
}, {
  key: "underlined",
  label: "underlined",
  props: {
    underlined: !0
  }
}];
function U({
  size: r,
  dense: j,
  disabled: H,
  type: _
}) {
  const {
    colors: d
  } = P(), b = {
    padding: 12,
    border: `1px solid ${d.border}`,
    verticalAlign: "middle",
    minWidth: 160
  }, p = {
    ...b,
    color: d.textSecondary,
    fontSize: 12,
    fontWeight: 600,
    textAlign: "center"
  };
  return /* @__PURE__ */ e("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16,
      color: d.textPrimary
    },
    children: /* @__PURE__ */ m("table", {
      style: {
        borderCollapse: "collapse",
        width: "100%"
      },
      children: [/* @__PURE__ */ e("thead", {
        children: /* @__PURE__ */ m("tr", {
          children: [/* @__PURE__ */ e("th", {
            style: {
              ...p,
              textAlign: "left",
              width: 112
            },
            children: "color"
          }), h.map((a) => /* @__PURE__ */ e("th", {
            style: p,
            children: a.label
          }, a.key))]
        })
      }), /* @__PURE__ */ e("tbody", {
        children: Q.map((a) => /* @__PURE__ */ m("tr", {
          children: [/* @__PURE__ */ e("th", {
            style: {
              ...p,
              textAlign: "left"
            },
            children: a
          }), h.map((y) => /* @__PURE__ */ e("td", {
            style: b,
            children: /* @__PURE__ */ e(R, {
              ...y.props,
              type: _,
              size: r,
              color: a === "default" ? void 0 : a,
              dense: j,
              disabled: H,
              label: "Label",
              placeholder: "Placeholder",
              defaultValue: ""
            })
          }, y.key))]
        }, a))
      })]
    })
  });
}
const ce = {
  title: "Design System/Input",
  component: R,
  tags: ["autodocs"],
  decorators: [(r) => /* @__PURE__ */ e($, {
    style: {
      padding: 24
    },
    children: /* @__PURE__ */ e(r, {})
  })],
  parameters: {
    docs: {
      description: {
        component: `
Поле ввода с floating/stack label, секциями и вариантами оформления. Семантический \`type\`: \`text\`, \`number\`, \`key\` (поле + цифровая клавиатура).

${G}

${J("Input", "Main")}

**Состав:** опционально \`label\`, \`placeholder\`, \`type\` (\`text\` | \`number\` | \`key\`), \`color\` (\`primary\` | \`secondary\` | \`success\` | \`error\` | \`warning\`), \`size\` (\`xs\`–\`xl\`, по умолчанию \`m\`), \`value\` / \`defaultValue\`, \`onChange\`, \`disabled\`, \`readOnly\`, \`required\`, \`error\`, \`msg\`, \`hint\`, \`hideHint\`, \`hideMessage\`, \`leftSection\` / \`rightSection\`, \`before\` / \`after\`, флаги \`outline\` / \`filled\` / \`underlined\` / \`square\` / \`stackLabel\` / \`dense\`, \`style\`, \`inputStyle\`.

Для \`number\` и \`key\`: по умолчанию \`min={0}\`; \`max\` опционален; \`step\` (по умолчанию 1) задаёт шаг стрелок/колеса. \`wheel\` включает изменение значения колесом мыши в фокусе. У \`key\` скрыты native-стрелки, клавиатура появляется при фокусе поверх разметки (\`position: absolute\`); нажатие вызывает \`onChange\` (в том числе в controlled-режиме).

\`\`\`jsx
<Input label="Версия" type="key" placeholder="..." value={v} onChange={(e) => setV(e.target.value)} />
<Input label="Email" outline color="primary" hint="Рабочий адрес" />
\`\`\`
        `
      }
    }
  },
  argTypes: {
    type: {
      options: ["text", "number", "key"],
      control: "radio",
      description: "Семантический тип поля."
    },
    color: {
      options: ["primary", "secondary", "success", "error", "warning"],
      control: "select",
      description: "Акцент рамки и filled-фона."
    },
    label: {
      description: "Подпись; без stackLabel — floating."
    },
    placeholder: {
      description: "Подсказка в поле."
    },
    value: {
      control: "text"
    },
    disabled: {
      control: "boolean"
    },
    readOnly: {
      control: "boolean"
    },
    required: {
      control: "boolean"
    },
    error: {
      control: "boolean",
      description: "Состояние ошибки: красная рамка."
    },
    msg: {
      control: "text",
      description: "Сообщение об ошибке; видно при error."
    },
    hint: {
      control: "text",
      description: "Подсказка под полем."
    },
    outline: {
      control: "boolean"
    },
    filled: {
      control: "boolean"
    },
    underlined: {
      control: "boolean"
    },
    square: {
      control: "boolean"
    },
    stackLabel: {
      control: "boolean"
    },
    dense: {
      control: "boolean"
    },
    step: {
      control: "number",
      description: "Шаг для number/key и для wheel. По умолчанию 1."
    },
    wheel: {
      control: "boolean",
      description: "Колесо мыши меняет значение на step у number/key в фокусе."
    },
    min: {
      description: "Нижняя граница для number/key.",
      control: "number"
    },
    max: {
      description: "Верхняя граница для number/key.",
      control: "number"
    },
    leftSection: {
      control: !1
    },
    rightSection: {
      control: !1
    },
    before: {
      control: !1
    },
    after: {
      control: !1
    },
    style: {
      control: !1
    },
    inputStyle: {
      control: !1
    },
    size: {
      options: ["xs", "s", "m", "l", "xl"],
      control: "select",
      description: "Шкала размера. По умолчанию m."
    }
  }
}, t = {
  name: "Цвета и варианты",
  args: {
    type: "text",
    size: "m",
    dense: !1,
    disabled: !1
  },
  render: (r) => /* @__PURE__ */ e(U, {
    type: r.type,
    size: r.size,
    dense: r.dense,
    disabled: r.disabled
  })
}, n = {
  name: "Текст с подписью",
  args: {
    type: "text",
    label: "Название",
    placeholder: "...",
    defaultValue: ""
  }
}, l = {
  name: "Число",
  args: {
    type: "number",
    label: "Количество",
    placeholder: "0",
    defaultValue: ""
  }
}, o = {
  name: "Клавиатура (key)",
  args: {
    type: "key",
    label: "Версия",
    placeholder: "...",
    defaultValue: ""
  }
}, u = {
  name: "Минимальный",
  args: {
    placeholder: "..."
  }
}, s = {
  name: "Секции",
  args: {
    label: "Поиск",
    leftSection: "⌕",
    rightSection: "↵",
    placeholder: "Запрос",
    defaultValue: ""
  }
}, i = {
  name: "Подсказка",
  args: {
    label: "Логин",
    hint: "Только латиница",
    defaultValue: ""
  }
}, c = {
  name: "С ошибкой",
  args: {
    type: "text",
    label: "Email",
    placeholder: "user@example.com",
    defaultValue: "not-an-email",
    error: !0,
    msg: "Введите корректный адрес электронной почты"
  }
}, de = ["VariantsMatrix", "TextWithLabel", "NumberField", "KeyWithKeypad", "Minimal", "WithSections", "WithHint", "WithValidationError"];
var f, g, x;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(f = t.parameters) == null ? void 0 : f.docs,
    source: {
      originalSource: `{
  name: "Цвета и варианты",
  args: {
    type: "text",
    size: "m",
    dense: false,
    disabled: false
  },
  render: args => <VariantsTable type={args.type} size={args.size} dense={args.dense} disabled={args.disabled} />
}`,
      ...(x = (g = t.parameters) == null ? void 0 : g.docs) == null ? void 0 : x.source
    }
  }
};
var k, S, E;
n.parameters = {
  ...n.parameters,
  docs: {
    ...(k = n.parameters) == null ? void 0 : k.docs,
    source: {
      originalSource: `{
  name: "Текст с подписью",
  args: {
    type: "text",
    label: "Название",
    placeholder: "...",
    defaultValue: ""
  }
}`,
      ...(E = (S = n.parameters) == null ? void 0 : S.docs) == null ? void 0 : E.source
    }
  }
};
var V, A, B;
l.parameters = {
  ...l.parameters,
  docs: {
    ...(V = l.parameters) == null ? void 0 : V.docs,
    source: {
      originalSource: `{
  name: "Число",
  args: {
    type: "number",
    label: "Количество",
    placeholder: "0",
    defaultValue: ""
  }
}`,
      ...(B = (A = l.parameters) == null ? void 0 : A.docs) == null ? void 0 : B.source
    }
  }
};
var D, W, C;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(D = o.parameters) == null ? void 0 : D.docs,
    source: {
      originalSource: `{
  name: "Клавиатура (key)",
  args: {
    type: "key",
    label: "Версия",
    placeholder: "...",
    defaultValue: ""
  }
}`,
      ...(C = (W = o.parameters) == null ? void 0 : W.docs) == null ? void 0 : C.source
    }
  }
};
var z, F, T;
u.parameters = {
  ...u.parameters,
  docs: {
    ...(z = u.parameters) == null ? void 0 : z.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    placeholder: "..."
  }
}`,
      ...(T = (F = u.parameters) == null ? void 0 : F.docs) == null ? void 0 : T.source
    }
  }
};
var w, M, O;
s.parameters = {
  ...s.parameters,
  docs: {
    ...(w = s.parameters) == null ? void 0 : w.docs,
    source: {
      originalSource: `{
  name: "Секции",
  args: {
    label: "Поиск",
    leftSection: "⌕",
    rightSection: "↵",
    placeholder: "Запрос",
    defaultValue: ""
  }
}`,
      ...(O = (M = s.parameters) == null ? void 0 : M.docs) == null ? void 0 : O.source
    }
  }
};
var v, I, L;
i.parameters = {
  ...i.parameters,
  docs: {
    ...(v = i.parameters) == null ? void 0 : v.docs,
    source: {
      originalSource: `{
  name: "Подсказка",
  args: {
    label: "Логин",
    hint: "Только латиница",
    defaultValue: ""
  }
}`,
      ...(L = (I = i.parameters) == null ? void 0 : I.docs) == null ? void 0 : L.source
    }
  }
};
var q, K, N;
c.parameters = {
  ...c.parameters,
  docs: {
    ...(q = c.parameters) == null ? void 0 : q.docs,
    source: {
      originalSource: `{
  name: "С ошибкой",
  args: {
    type: "text",
    label: "Email",
    placeholder: "user@example.com",
    defaultValue: "not-an-email",
    error: true,
    msg: "Введите корректный адрес электронной почты"
  }
}`,
      ...(N = (K = c.parameters) == null ? void 0 : K.docs) == null ? void 0 : N.source
    }
  }
};
export {
  o as KeyWithKeypad,
  u as Minimal,
  l as NumberField,
  n as TextWithLabel,
  t as VariantsMatrix,
  i as WithHint,
  s as WithSections,
  c as WithValidationError,
  de as __namedExportsOrder,
  ce as default
};
