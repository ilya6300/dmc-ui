import { jsx as t, jsxs as c } from "react/jsx-runtime";
import "./alert-BIhfmdx0.js";
import "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import { b as r } from "./toggle-BkWbCfMf.js";
import { M as z } from "./main-Cv0WK8wb.js";
import { u as g } from "./iframe-BKayGo9D.js";
import "react";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as v, i as T } from "./docsFragments-DB6oRpCz.js";
const R = {
  title: "Design System/Text",
  component: r,
  tags: ["autodocs"],
  decorators: [(i) => /* @__PURE__ */ t(z, {
    style: {
      padding: 24
    },
    children: /* @__PURE__ */ t(i, {})
  })],
  parameters: {
    docs: {
      description: {
        component: `
Типографика: подзаголовок, заголовок, абзац, пункт списка, inline-текст. Цвет по умолчанию — основной текст темы.

${v}

${T("Text", "Main")}

**Состав:** обязательно \`children\`; опционально \`variant\` (\`subt\` | \`title\` | \`p\` | \`li\` | \`span\`, по умолчанию \`span\`), \`c\` / \`color\` (синонимы, цвет через Unstyled), \`fz\` / \`size\` (синонимы, \`font-size\`), \`style\`. Без \`c\`/\`color\` — \`var(--dmc-color-text-primary)\`.

\`\`\`jsx
<Text variant="title">Заголовок</Text>
<Text variant="p" c="primary">Абзац текста.</Text>
<Text size={12}>Мелкий inline</Text>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    children: {
      control: "text",
      description: "Содержимое."
    },
    variant: {
      options: ["subt", "title", "p", "li", "span"],
      control: "select",
      description: "Стиль и семантический тег; по умолчанию span."
    },
    color: {
      control: "text",
      description: "Синоним c: primary | secondary | … или CSS-цвет."
    },
    c: {
      control: "text",
      description: "Цвет текста (Unstyled)."
    },
    size: {
      control: "text",
      description: "Синоним fz: font-size (число → px)."
    },
    fz: {
      control: "text",
      description: "font-size (Unstyled)."
    },
    style: {
      control: !1,
      description: "Дополнительные inline-стили."
    }
  }
};
function D({
  c: i,
  color: x,
  fz: h,
  size: y
}) {
  const {
    colors: s
  } = g(), e = i ?? x, n = h ?? y;
  return /* @__PURE__ */ c("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    },
    children: [/* @__PURE__ */ t(r, {
      variant: "title",
      c: e,
      fz: n,
      children: "Заголовок (title)"
    }), /* @__PURE__ */ t(r, {
      variant: "subt",
      c: e,
      fz: n,
      children: "Подзаголовок (subt)"
    }), /* @__PURE__ */ t(r, {
      variant: "p",
      c: e,
      fz: n,
      children: "Абзац (p) — основной текст блока."
    }), /* @__PURE__ */ c("ul", {
      style: {
        margin: 0,
        paddingLeft: 20,
        color: s.textPrimary
      },
      children: [/* @__PURE__ */ t(r, {
        variant: "li",
        c: e,
        fz: n,
        children: "Пункт списка (li)"
      }), /* @__PURE__ */ t(r, {
        variant: "li",
        c: e,
        fz: n,
        children: "Второй пункт"
      })]
    }), /* @__PURE__ */ t(r, {
      variant: "span",
      c: e,
      fz: n,
      children: "Inline (span) внутри "
    }), /* @__PURE__ */ t(r, {
      variant: "span",
      c: e ?? s.mastBlue,
      fz: n,
      children: "акцентного фрагмента"
    })]
  });
}
const a = {
  name: "Варианты",
  args: {
    children: "Текст"
  },
  render: (i) => /* @__PURE__ */ t(D, {
    ...i
  })
}, o = {
  name: "Минимальный",
  args: {
    children: "Текст по умолчанию (span)"
  }
}, $ = ["Variants", "Minimal"];
var l, u, p;
a.parameters = {
  ...a.parameters,
  docs: {
    ...(l = a.parameters) == null ? void 0 : l.docs,
    source: {
      originalSource: `{
  name: "Варианты",
  args: {
    children: "Текст"
  },
  render: args => <AllVariantsDemo {...args} />
}`,
      ...(p = (u = a.parameters) == null ? void 0 : u.docs) == null ? void 0 : p.source
    }
  }
};
var d, m, f;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(d = o.parameters) == null ? void 0 : d.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    children: "Текст по умолчанию (span)"
  }
}`,
      ...(f = (m = o.parameters) == null ? void 0 : m.docs) == null ? void 0 : f.source
    }
  }
};
export {
  o as Minimal,
  a as Variants,
  $ as __namedExportsOrder,
  R as default
};
