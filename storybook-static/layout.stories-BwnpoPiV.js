import { jsx as e, jsxs as r } from "react/jsx-runtime";
import { useState as W } from "react";
import "./alert-BIhfmdx0.js";
import { B as h } from "./data-table-DebTP7vu.js";
import "./button-D9ZpMEKj.js";
import { L as n } from "./toggle-BkWbCfMf.js";
import { M as t } from "./main-Cv0WK8wb.js";
import { u as _ } from "./iframe-BKayGo9D.js";
import "./markup-table-DX0s1nR7.js";
import "./progress-CepafcB5.js";
import "./spinner-radio-CDdLXIZp.js";
import { R as X, i as $ } from "./docsFragments-DB6oRpCz.js";
const {
  Header: I,
  Sider: p,
  Content: y,
  Footer: N
} = n, oe = {
  title: "Design System/Layout",
  component: n,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Колонка контента с отступами \`2% 4%\` и опциональной входной анимацией (сдвиг справа 0.6s).

**Два API:**
1. **Compound (как antd):** \`Layout.Header\`, \`Layout.Sider\`, \`Layout.Content\`, \`Layout.Footer\` — вложенные \`Layout\` для строки с сайдбаром.
2. **Legacy:** плоская колонка (\`children\` / \`outlet\`) или оболочка с пропом \`header\` (боковое меню, не верхняя полоса).

Проп \`animate\` на \`Layout\` задаёт анимацию для \`Layout.Content\` (compound) или для единственной колонки (legacy).

${X}

${$("Layout", "Main", "Box")}

\`\`\`jsx
const { Header, Sider, Content, Footer } = Layout;

<Main style={{ minHeight: "100vh" }}>
  <Layout>
    <Header>Шапка</Header>
    <Layout>
      <Sider width={200}>Меню</Sider>
      <Content>Контент</Content>
    </Layout>
    <Footer>Подвал</Footer>
  </Layout>
</Main>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    children: {
      control: !1
    },
    header: {
      control: !1,
      description: "Legacy: боковое меню (слева / сверху на узком экране). Не `Layout.Header`."
    },
    outlet: {
      control: !1,
      description: "Контент вместо `children`."
    },
    contentStyle: {
      control: !1,
      description: "Стили колонки контента при legacy `header`."
    },
    hasSider: {
      control: "boolean",
      description: "Горизонтальная раскладка (antd `hasSider`)."
    },
    animate: {
      description: "Входная анимация контентной зоны.",
      control: "boolean"
    },
    style: {
      control: !1
    }
  }
}, u = {
  name: "С анимацией",
  render: () => /* @__PURE__ */ e(t, {
    style: {
      minHeight: 320,
      background: "#e2e8f0"
    },
    children: /* @__PURE__ */ e(n, {
      animate: !0,
      children: /* @__PURE__ */ e(h, {
        title: "Список",
        children: "Контент внутри Layout"
      })
    })
  })
}, i = {
  name: "Legacy header (боковое меню)",
  render: () => /* @__PURE__ */ e(t, {
    style: {
      minHeight: 320,
      background: "#e2e8f0"
    },
    children: /* @__PURE__ */ e(n, {
      animate: !0,
      header: /* @__PURE__ */ e("nav", {
        style: {
          width: 200,
          padding: 16,
          background: "#1e293b",
          color: "#f8fafc",
          boxSizing: "border-box"
        },
        children: "Меню"
      }),
      children: /* @__PURE__ */ e(h, {
        title: "Раздел",
        children: "Контент справа от legacy header"
      })
    })
  })
}, d = {
  name: "Минимальный",
  render: () => /* @__PURE__ */ e(t, {
    style: {
      minHeight: 200,
      background: "#e2e8f0"
    },
    children: /* @__PURE__ */ e(n, {
      children: /* @__PURE__ */ e("p", {
        style: {
          margin: 0,
          fontSize: 14
        },
        children: "Только Layout без анимации"
      })
    })
  })
};
function q() {
  const {
    colors: a
  } = _(), o = {
    padding: "0 24px",
    minHeight: 48,
    display: "flex",
    alignItems: "center"
  };
  return /* @__PURE__ */ e(t, {
    style: {
      minHeight: 360,
      background: a.bgCard
    },
    children: /* @__PURE__ */ r(n, {
      style: {
        minHeight: 360
      },
      children: [/* @__PURE__ */ e(I, {
        style: {
          ...o,
          background: a.mainBlue1,
          color: "#fff"
        },
        children: "Шапка приложения"
      }), /* @__PURE__ */ r(n, {
        children: [/* @__PURE__ */ e(p, {
          width: 200,
          theme: "dark",
          children: "Пункты меню"
        }), /* @__PURE__ */ e(y, {
          children: /* @__PURE__ */ e(h, {
            title: "Раздел",
            children: "Основной контент"
          })
        })]
      }), /* @__PURE__ */ e(N, {
        style: {
          ...o,
          fontSize: 13
        },
        children: "Подвал"
      })]
    })
  });
}
const c = {
  name: "Antd: базовая структура",
  render: () => /* @__PURE__ */ e(q, {})
};
function G() {
  const [a, o] = W(!1), {
    colors: P
  } = _();
  return /* @__PURE__ */ e(t, {
    style: {
      minHeight: 320,
      background: "#e2e8f0"
    },
    children: /* @__PURE__ */ e(n, {
      style: {
        minHeight: 320
      },
      children: /* @__PURE__ */ r(n, {
        children: [/* @__PURE__ */ e(p, {
          collapsible: !0,
          collapsed: a,
          onCollapse: (R) => o(R),
          width: 220,
          theme: "light",
          children: /* @__PURE__ */ e("div", {
            style: {
              color: P.textPrimary,
              fontSize: 14
            },
            children: "Навигация"
          })
        }), /* @__PURE__ */ e(y, {
          children: /* @__PURE__ */ r("p", {
            style: {
              margin: 0
            },
            children: ["Состояние: ", a ? "свёрнут" : "развёрнут"]
          })
        })]
      })
    })
  });
}
const s = {
  name: "Sider: collapse",
  render: () => /* @__PURE__ */ e(G, {})
}, l = {
  name: "Sider: breakpoint",
  render: () => /* @__PURE__ */ e(t, {
    style: {
      minHeight: 320,
      background: "#e2e8f0"
    },
    children: /* @__PURE__ */ e(n, {
      style: {
        minHeight: 320
      },
      children: /* @__PURE__ */ r(n, {
        children: [/* @__PURE__ */ e(p, {
          breakpoint: "lg",
          width: 200,
          theme: "dark",
          children: "Сужайте окно ниже lg"
        }), /* @__PURE__ */ e(y, {
          children: "Контент"
        })]
      })
    })
  })
}, m = {
  name: "Compound с animate",
  render: () => /* @__PURE__ */ e(t, {
    style: {
      minHeight: 320,
      background: "#e2e8f0"
    },
    children: /* @__PURE__ */ r(n, {
      animate: !0,
      style: {
        minHeight: 320
      },
      children: [/* @__PURE__ */ e(I, {
        style: {
          background: "#334155",
          color: "#f8fafc",
          minHeight: 48
        },
        children: "Header"
      }), /* @__PURE__ */ r(n, {
        children: [/* @__PURE__ */ e(p, {
          width: 160,
          theme: "dark",
          children: "Side"
        }), /* @__PURE__ */ e(y, {
          children: /* @__PURE__ */ e(h, {
            title: "Анимация",
            children: "Только Content с translateX"
          })
        })]
      })]
    })
  })
}, ue = ["Default", "WithHeader", "Minimal", "AntdBasic", "SiderCollapsible", "SiderBreakpoint", "CompoundAnimate"];
var g, f, L;
u.parameters = {
  ...u.parameters,
  docs: {
    ...(g = u.parameters) == null ? void 0 : g.docs,
    source: {
      originalSource: `{
  name: "С анимацией",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout animate>\r
        <Box title="Список">Контент внутри Layout</Box>\r
      </Layout>\r
    </Main>
}`,
      ...(L = (f = u.parameters) == null ? void 0 : f.docs) == null ? void 0 : L.source
    }
  }
};
var S, b, C;
i.parameters = {
  ...i.parameters,
  docs: {
    ...(S = i.parameters) == null ? void 0 : S.docs,
    source: {
      originalSource: `{
  name: "Legacy header (боковое меню)",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout animate header={<nav style={{
      width: 200,
      padding: 16,
      background: "#1e293b",
      color: "#f8fafc",
      boxSizing: "border-box"
    }}>\r
            Меню\r
          </nav>}>\r
        <Box title="Раздел">Контент справа от legacy header</Box>\r
      </Layout>\r
    </Main>
}`,
      ...(C = (b = i.parameters) == null ? void 0 : b.docs) == null ? void 0 : C.source
    }
  }
};
var H, k, D;
d.parameters = {
  ...d.parameters,
  docs: {
    ...(H = d.parameters) == null ? void 0 : H.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  render: () => <Main style={{
    minHeight: 200,
    background: "#e2e8f0"
  }}>\r
      <Layout>\r
        <p style={{
        margin: 0,
        fontSize: 14
      }}>Только Layout без анимации</p>\r
      </Layout>\r
    </Main>
}`,
      ...(D = (k = d.parameters) == null ? void 0 : k.docs) == null ? void 0 : D.source
    }
  }
};
var B, x, E;
c.parameters = {
  ...c.parameters,
  docs: {
    ...(B = c.parameters) == null ? void 0 : B.docs,
    source: {
      originalSource: `{
  name: "Antd: базовая структура",
  render: () => <AntdBasicDemo />
}`,
      ...(E = (x = c.parameters) == null ? void 0 : x.docs) == null ? void 0 : E.source
    }
  }
};
var A, M, w;
s.parameters = {
  ...s.parameters,
  docs: {
    ...(A = s.parameters) == null ? void 0 : A.docs,
    source: {
      originalSource: `{
  name: "Sider: collapse",
  render: () => <SiderCollapsibleDemo />
}`,
      ...(w = (M = s.parameters) == null ? void 0 : M.docs) == null ? void 0 : w.source
    }
  }
};
var F, z, v;
l.parameters = {
  ...l.parameters,
  docs: {
    ...(F = l.parameters) == null ? void 0 : F.docs,
    source: {
      originalSource: `{
  name: "Sider: breakpoint",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout style={{
      minHeight: 320
    }}>\r
        <Layout>\r
          <Sider breakpoint="lg" width={200} theme="dark">\r
            Сужайте окно ниже lg\r
          </Sider>\r
          <Content>Контент</Content>\r
        </Layout>\r
      </Layout>\r
    </Main>
}`,
      ...(v = (z = l.parameters) == null ? void 0 : z.docs) == null ? void 0 : v.source
    }
  }
};
var O, T, j;
m.parameters = {
  ...m.parameters,
  docs: {
    ...(O = m.parameters) == null ? void 0 : O.docs,
    source: {
      originalSource: `{
  name: "Compound с animate",
  render: () => <Main style={{
    minHeight: 320,
    background: "#e2e8f0"
  }}>\r
      <Layout animate style={{
      minHeight: 320
    }}>\r
        <Header style={{
        background: "#334155",
        color: "#f8fafc",
        minHeight: 48
      }}>Header</Header>\r
        <Layout>\r
          <Sider width={160} theme="dark">\r
            Side\r
          </Sider>\r
          <Content>\r
            <Box title="Анимация">Только Content с translateX</Box>\r
          </Content>\r
        </Layout>\r
      </Layout>\r
    </Main>
}`,
      ...(j = (T = m.parameters) == null ? void 0 : T.docs) == null ? void 0 : j.source
    }
  }
};
export {
  c as AntdBasic,
  m as CompoundAnimate,
  u as Default,
  d as Minimal,
  l as SiderBreakpoint,
  s as SiderCollapsible,
  i as WithHeader,
  ue as __namedExportsOrder,
  oe as default
};
