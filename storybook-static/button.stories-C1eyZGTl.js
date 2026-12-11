import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { R as D, i as T } from "./docsFragments-DB6oRpCz.js";
import { u as v } from "./iframe-BKayGo9D.js";
import { B } from "./button-D9ZpMEKj.js";
const V = ["filled", "outline", "tonal", "text", "plain", "link"], u = ["primary", "secondary", "success", "error", "warning"];
function R({
  size: e,
  shape: C,
  disabled: S,
  loading: z,
  flat: A,
  block: O
}) {
  const {
    colors: l
  } = v(), d = {
    padding: "12px 16px",
    border: `1px solid ${l.border}`,
    textAlign: "center",
    verticalAlign: "middle"
  }, s = {
    ...d,
    color: l.textSecondary,
    fontSize: 12,
    fontWeight: 600
  };
  return /* @__PURE__ */ i("table", {
    style: {
      borderCollapse: "collapse",
      color: l.textPrimary
    },
    children: [/* @__PURE__ */ r("thead", {
      children: /* @__PURE__ */ i("tr", {
        children: [/* @__PURE__ */ r("th", {
          style: {
            ...s,
            textAlign: "left"
          },
          children: "Вариант"
        }), u.map((a) => /* @__PURE__ */ r("th", {
          style: s,
          children: a
        }, a))]
      })
    }), /* @__PURE__ */ r("tbody", {
      children: V.map((a) => /* @__PURE__ */ i("tr", {
        children: [/* @__PURE__ */ r("th", {
          style: {
            ...s,
            textAlign: "left"
          },
          children: a
        }), u.map((c) => /* @__PURE__ */ r("td", {
          style: d,
          children: /* @__PURE__ */ r(B, {
            variant: a,
            color: c,
            size: e,
            shape: C,
            disabled: S,
            loading: z,
            flat: A,
            block: O,
            children: "Кнопка"
          })
        }, c))]
      }, a))
    })]
  });
}
const q = {
  title: "Design System/Button",
  component: B,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Кнопка действия. Внешний вид (заливка, контур, тон, текст, ссылка, форма) задаётся в компоненте.

${D}

${T("Button")}

**Состав:** \`children\` — подпись. Опционально \`variant\` (\`filled\` по умолчанию, \`outline\`, \`tonal\`, \`text\`, \`plain\`, \`link\`), \`color\` (\`primary\`, \`error\`, \`warning\`), \`size\` (\`s\`, \`m\`, \`l\`), \`shape\` (\`default\`, \`round\`, \`rounded\`, \`square\`), \`block\`, \`flat\`, \`loading\`, \`disabled\`, \`active\`, \`leftSection\`, \`rightSection\`, \`style\`.

Цвета берутся из переменных темы \`--dmc-color-*\`. \`loading\` и \`disabled\` не вызывают \`onClick\`.

\`\`\`jsx
<Button variant="filled">Сохранить</Button>
<Button variant="outline" color="error">Удалить</Button>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    children: {
      description: "Подпись или содержимое кнопки."
    },
    variant: {
      description: "filled — заливка; outline — контур; tonal — лёгкий фон; text и plain — без заливки; link — ссылка без верхнего регистра."
    },
    color: {
      description: "primary — основной синий темы; error; warning."
    },
    size: {
      description: "s, m (по умолчанию) или l."
    },
    shape: {
      description: "default — скругление 4px; round — круг; rounded — капсула; square — без скругления."
    },
    block: {
      description: "Растянуть на всю ширину родителя."
    },
    flat: {
      description: "Без тени у filled и outline."
    },
    loading: {
      description: "Блокирует нажатие и снижает непрозрачность."
    },
    disabled: {
      description: "Неактивная кнопка."
    },
    active: {
      description: "Нажатый вид без клика."
    },
    leftSection: {
      control: !1,
      description: "Узел слева от подписи."
    },
    rightSection: {
      control: !1,
      description: "Узел справа от подписи."
    },
    style: {
      control: !1
    },
    onClick: {
      control: !1
    }
  }
}, n = {
  name: "Заливка",
  args: {
    children: "Сохранить"
  }
}, t = {
  name: "Минимальный",
  args: {
    children: "OK"
  }
}, o = {
  name: "Цвета и варианты",
  args: {
    size: "m",
    shape: "default",
    disabled: !1,
    loading: !1,
    flat: !1,
    block: !1
  },
  render: (e) => /* @__PURE__ */ r(R, {
    size: e.size,
    shape: e.shape,
    disabled: e.disabled,
    loading: e.loading,
    flat: e.flat,
    block: e.block
  })
}, K = ["Default", "Minimal", "ColorsAndVariants"];
var p, m, f;
n.parameters = {
  ...n.parameters,
  docs: {
    ...(p = n.parameters) == null ? void 0 : p.docs,
    source: {
      originalSource: `{
  name: "Заливка",
  args: {
    children: "Сохранить"
  }
}`,
      ...(f = (m = n.parameters) == null ? void 0 : m.docs) == null ? void 0 : f.source
    }
  }
};
var g, h, b;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(g = t.parameters) == null ? void 0 : g.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    children: "OK"
  }
}`,
      ...(b = (h = t.parameters) == null ? void 0 : h.docs) == null ? void 0 : b.source
    }
  }
};
var x, y, k;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(x = o.parameters) == null ? void 0 : x.docs,
    source: {
      originalSource: `{
  name: "Цвета и варианты",
  args: {
    size: "m",
    shape: "default",
    disabled: false,
    loading: false,
    flat: false,
    block: false
  },
  render: args => <ColorVariantTable size={args.size} shape={args.shape} disabled={args.disabled} loading={args.loading} flat={args.flat} block={args.block} />
}`,
      ...(k = (y = o.parameters) == null ? void 0 : y.docs) == null ? void 0 : k.source
    }
  }
};
export {
  o as ColorsAndVariants,
  n as Default,
  t as Minimal,
  K as __namedExportsOrder,
  q as default
};
