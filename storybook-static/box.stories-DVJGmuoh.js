import { jsx as u } from "react/jsx-runtime";
import "./alert-BIhfmdx0.js";
import { B as r } from "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import "./toggle-BkWbCfMf.js";
import { M as y } from "./main-Cv0WK8wb.js";
import { u as E } from "./iframe-BKayGo9D.js";
import "react";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as f, i as C } from "./docsFragments-DB6oRpCz.js";
function A({
  children: e
}) {
  const {
    colors: g
  } = E();
  return /* @__PURE__ */ u("p", {
    style: {
      margin: 0,
      color: g.textSecondary,
      fontSize: 14
    },
    children: e
  });
}
const W = {
  title: "Design System/Box",
  component: r,
  tags: ["autodocs"],
  decorators: [(e) => /* @__PURE__ */ u(y, {
    style: {
      padding: 24,
      background: "#e2e8f0"
    },
    children: /* @__PURE__ */ u(e, {})
  })],
  parameters: {
    docs: {
      description: {
        component: `
Карточка контента — inline-стили в компоненте.

${f}

${C("Box", "Main")}

**Состав:** \`children\` — содержимое; опционально \`title\` (заголовок), \`w\` (ширина CSS-строкой; без \`w\` — \`100%\`), \`shadow\` (размытие тени в px, по умолчанию \`12\`; \`0\` — без тени), \`style\`, \`as\`.

Текст в \`children\` наследует \`textPrimary\` с карточки; вторичный — \`useTheme().colors.textSecondary\`.

\`\`\`jsx
const { colors } = useTheme();
<Box title="Подписка" w="320px">
  <p style={{ margin: 0, color: colors.textSecondary, fontSize: 14 }}>…</p>
</Box>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    title: {
      description: "Заголовок; без значения заголовок не показывается."
    },
    w: {
      description: "Ширина (`100%`, `320px`, `auto`…); по умолчанию `100%`."
    },
    shadow: {
      control: {
        type: "number",
        min: 0,
        step: 1
      },
      description: "Размытие тени карточки в px; по умолчанию 12; 0 — `box-shadow: none`."
    },
    children: {
      control: !1
    },
    style: {
      control: !1
    },
    as: {
      control: "text"
    }
  }
}, o = {
  name: "С заголовком",
  args: {
    title: "Подписка"
  },
  render: (e) => /* @__PURE__ */ u(r, {
    ...e,
    children: /* @__PURE__ */ u(A, {
      children: "Пример содержимого."
    })
  })
}, t = {
  name: "Минимальный",
  render: () => /* @__PURE__ */ u(r, {
    children: "Только текст в карточке"
  })
}, n = {
  name: "Ширина w",
  render: () => /* @__PURE__ */ u(r, {
    title: "Узкая карточка",
    w: "280px",
    children: /* @__PURE__ */ u("p", {
      style: {
        margin: 0,
        fontSize: 14
      },
      children: "Ширина задаётся пропом w."
    })
  })
}, s = {
  name: "Без тени",
  render: () => /* @__PURE__ */ u(r, {
    title: "shadow={0}",
    shadow: 0,
    children: /* @__PURE__ */ u("p", {
      style: {
        margin: 0,
        fontSize: 14
      },
      children: "Тень отключена пропом shadow."
    })
  })
}, $ = ["Default", "Minimal", "CustomWidth", "NoShadow"];
var a, i, c;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(a = o.parameters) == null ? void 0 : a.docs,
    source: {
      originalSource: `{
  name: "С заголовком",
  args: {
    title: "Подписка"
  },
  render: args => <Box {...args}>\r
      <SecondaryText>Пример содержимого.</SecondaryText>\r
    </Box>
}`,
      ...(c = (i = o.parameters) == null ? void 0 : i.docs) == null ? void 0 : c.source
    }
  }
};
var m, d, p;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(m = t.parameters) == null ? void 0 : m.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  render: () => <Box>Только текст в карточке</Box>
}`,
      ...(p = (d = t.parameters) == null ? void 0 : d.docs) == null ? void 0 : p.source
    }
  }
};
var l, x, h;
n.parameters = {
  ...n.parameters,
  docs: {
    ...(l = n.parameters) == null ? void 0 : l.docs,
    source: {
      originalSource: `{
  name: "Ширина w",
  render: () => <Box title="Узкая карточка" w="280px">\r
      <p style={{
      margin: 0,
      fontSize: 14
    }}>Ширина задаётся пропом w.</p>\r
    </Box>
}`,
      ...(h = (x = n.parameters) == null ? void 0 : x.docs) == null ? void 0 : h.source
    }
  }
};
var w, S, B;
s.parameters = {
  ...s.parameters,
  docs: {
    ...(w = s.parameters) == null ? void 0 : w.docs,
    source: {
      originalSource: `{
  name: "Без тени",
  render: () => <Box title="shadow={0}" shadow={0}>\r
      <p style={{
      margin: 0,
      fontSize: 14
    }}>Тень отключена пропом shadow.</p>\r
    </Box>
}`,
      ...(B = (S = s.parameters) == null ? void 0 : S.docs) == null ? void 0 : B.source
    }
  }
};
export {
  n as CustomWidth,
  o as Default,
  t as Minimal,
  s as NoShadow,
  $ as __namedExportsOrder,
  W as default
};
