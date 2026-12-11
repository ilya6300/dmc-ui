import { jsx as e, jsxs as s } from "react/jsx-runtime";
import { useState as S } from "react";
import "./alert-BIhfmdx0.js";
import { B as x } from "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import { T as n } from "./toggle-BkWbCfMf.js";
import { M as C } from "./main-Cv0WK8wb.js";
import { T as B } from "./iframe-BKayGo9D.js";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as v, i as y } from "./docsFragments-DB6oRpCz.js";
const W = {
  title: "Design System/ThemeSelect",
  component: n,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Выбор темы: системная, светлая, тёмная и серая. Uncontrolled — через \`ThemeProvider\`; controlled: \`theme\` и \`onThemeChange\`.

${v}

${y("ThemeProvider", "ThemeSelect", "Main", "Box")}

**Состав:** опционально \`label\` (по умолчанию «Тема»); controlled — \`theme\` и \`onThemeChange\`; \`options\`, \`style\`, \`disabled\`, \`id\`.

\`\`\`jsx
<ThemeProvider>
  <Main style={{ padding: 24 }}>
    <ThemeSelect />
    <Box title="Раздел">Контент</Box>
  </Main>
</ThemeProvider>
\`\`\`

Controlled (состояние темы в приложении):

\`\`\`jsx
const [theme, setTheme] = useState("light");

<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <ThemeSelect theme={theme} onThemeChange={setTheme} />
</ThemeProvider>
\`\`\`

Override цветов (метрики \`--dmc-spacing\` и т.п. из JS не меняются):

\`\`\`jsx
<ThemeProvider colors={{ primary: "#0ea5e9" }}>
  <ThemeSelect />
</ThemeProvider>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    label: {
      description: "Подпись над списком. Пустая строка скрывает её; доступное имя остаётся."
    },
    disabled: {
      control: "boolean"
    },
    theme: {
      control: !1
    },
    onThemeChange: {
      control: !1
    },
    options: {
      control: !1
    }
  }
}, o = {
  name: "С Box",
  parameters: {
    docs: {
      source: {
        code: `<Main style={{ padding: 24 }}>
  <ThemeSelect />
  <Box title="Карточка" style={{ marginTop: 16 }}>…</Box>
</Main>`
      }
    }
  },
  render: () => /* @__PURE__ */ s(C, {
    style: {
      padding: 24
    },
    children: [/* @__PURE__ */ e(n, {}), /* @__PURE__ */ e(x, {
      title: "Карточка",
      style: {
        marginTop: 16
      },
      children: "Контент меняет оформление при смене темы в toolbar или списке."
    })]
  })
}, r = {
  name: "Минимальный",
  parameters: {
    docs: {
      source: {
        code: "<ThemeSelect />"
      }
    }
  },
  render: () => /* @__PURE__ */ e(n, {
    label: ""
  })
};
function P() {
  const [m, a] = S("light");
  return /* @__PURE__ */ e(B, {
    theme: m,
    onThemeChange: a,
    children: /* @__PURE__ */ s(C, {
      style: {
        padding: 24
      },
      children: [/* @__PURE__ */ e(n, {
        theme: m,
        onThemeChange: a
      }), /* @__PURE__ */ s("p", {
        style: {
          marginTop: 12
        },
        children: ["Тема: ", m]
      })]
    })
  });
}
const t = {
  parameters: {
    docs: {
      source: {
        code: `const [theme, setTheme] = useState("light");

<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <ThemeSelect theme={theme} onThemeChange={setTheme} />
</ThemeProvider>`
      }
    }
  },
  render: () => /* @__PURE__ */ e(P, {})
}, $ = ["WithPreview", "Minimal", "Controlled"];
var u, i, h;
o.parameters = {
  ...o.parameters,
  docs: {
    ...(u = o.parameters) == null ? void 0 : u.docs,
    source: {
      originalSource: `{
  name: "С Box",
  parameters: {
    docs: {
      source: {
        code: \`<Main style={{ padding: 24 }}>
  <ThemeSelect />
  <Box title="Карточка" style={{ marginTop: 16 }}>…</Box>
</Main>\`
      }
    }
  },
  render: () => <Main style={{
    padding: 24
  }}>\r
      <ThemeSelect />\r
      <Box title="Карточка" style={{
      marginTop: 16
    }}>\r
        Контент меняет оформление при смене темы в toolbar или списке.\r
      </Box>\r
    </Main>
}`,
      ...(h = (i = o.parameters) == null ? void 0 : i.docs) == null ? void 0 : h.source
    }
  }
};
var l, c, d;
r.parameters = {
  ...r.parameters,
  docs: {
    ...(l = r.parameters) == null ? void 0 : l.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  parameters: {
    docs: {
      source: {
        code: "<ThemeSelect />"
      }
    }
  },
  render: () => <ThemeSelect label="" />
}`,
      ...(d = (c = r.parameters) == null ? void 0 : c.docs) == null ? void 0 : d.source
    }
  }
};
var T, p, g;
t.parameters = {
  ...t.parameters,
  docs: {
    ...(T = t.parameters) == null ? void 0 : T.docs,
    source: {
      originalSource: `{
  parameters: {
    docs: {
      source: {
        code: \`const [theme, setTheme] = useState("light");

<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <ThemeSelect theme={theme} onThemeChange={setTheme} />
</ThemeProvider>\`
      }
    }
  },
  render: () => <ControlledDemo />
}`,
      ...(g = (p = t.parameters) == null ? void 0 : p.docs) == null ? void 0 : g.source
    }
  }
};
export {
  t as Controlled,
  r as Minimal,
  o as WithPreview,
  $ as __namedExportsOrder,
  W as default
};
