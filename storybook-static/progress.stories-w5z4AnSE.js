import { jsx as e, jsxs as g } from "react/jsx-runtime";
import { R, i as T } from "./docsFragments-DB6oRpCz.js";
import { M as j } from "./main-Cv0WK8wb.js";
import { u as M } from "./iframe-BKayGo9D.js";
import { P as w, a, b as l } from "./progress-CepafcB5.js";
function r({
  elem: o,
  code: t
}) {
  const {
    colors: c
  } = M(), b = {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    padding: "12px 0",
    borderBottom: `1px solid ${c.border}`,
    color: c.textPrimary
  }, i = {
    margin: 0,
    padding: "8px 12px",
    borderRadius: 6,
    background: c.focusBg,
    fontSize: 13,
    fontFamily: "source-code-pro, Menlo, Monaco, Consolas, monospace"
  };
  return /* @__PURE__ */ g("div", {
    style: b,
    children: [o, /* @__PURE__ */ e("pre", {
      style: i,
      children: t
    })]
  });
}
function F({
  value: o = 33,
  color: t = "primary",
  thickness: c = 8,
  size: b = 96,
  border: i = !1,
  reverse: y = !1
}) {
  const {
    colors: O
  } = M(), s = {
    value: o,
    color: t,
    thickness: c,
    border: i,
    reverse: y
  }, n = {
    value: o,
    color: t,
    thickness: c,
    size: b,
    border: i,
    reverse: y
  };
  return /* @__PURE__ */ g("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 24,
      maxWidth: 720,
      color: O.textPrimary
    },
    children: [/* @__PURE__ */ g("section", {
      children: [/* @__PURE__ */ e("h3", {
        style: {
          margin: "0 0 8px"
        },
        children: "ProgressBar"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(a, {
          ...s
        }),
        code: "<ProgressBar />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(a, {
          ...s,
          buffer: 66
        }),
        code: "<ProgressBar buffer={66} />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(a, {
          ...s,
          indeterminate: !0
        }),
        code: "<ProgressBar indeterminate />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(a, {
          ...s,
          stripe: !0
        }),
        code: "<ProgressBar stripe />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(a, {
          ...s,
          stripe: !0,
          animation: !0
        }),
        code: "<ProgressBar stripe animation />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(a, {
          ...s,
          label: !0
        }),
        code: "<ProgressBar label />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(a, {
          ...s,
          children: "label"
        }),
        code: "<ProgressBar>label</ProgressBar>"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(a, {
          ...s,
          border: !0
        }),
        code: "<ProgressBar border />"
      })]
    }), /* @__PURE__ */ g("section", {
      children: [/* @__PURE__ */ e("h3", {
        style: {
          margin: "0 0 8px"
        },
        children: "ProgressCircle"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(l, {
          ...n
        }),
        code: "<ProgressCircle />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(l, {
          ...n,
          buffer: 66
        }),
        code: "<ProgressCircle buffer={66} />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(l, {
          ...n,
          indeterminate: !0
        }),
        code: "<ProgressCircle indeterminate />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(l, {
          ...n,
          color: "gradient",
          indeterminate: !0
        }),
        code: '<ProgressCircle color="gradient" indeterminate />'
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(l, {
          ...n,
          label: !0
        }),
        code: "<ProgressCircle label />"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(l, {
          ...n,
          children: "label"
        }),
        code: "<ProgressCircle>label</ProgressCircle>"
      }), /* @__PURE__ */ e(r, {
        elem: /* @__PURE__ */ e(l, {
          ...n,
          border: !0
        }),
        code: "<ProgressCircle border />"
      })]
    })]
  });
}
const A = {
  title: "Design System/Progress",
  component: w,
  tags: ["autodocs"],
  decorators: [(o) => /* @__PURE__ */ e(j, {
    style: {
      padding: 24
    },
    children: /* @__PURE__ */ e(o, {})
  })],
  parameters: {
    docs: {
      description: {
        component: `
Индикатор прогресса: линейный (\`ProgressBar\`) и круговой (\`ProgressCircle\`). Facade \`Progress\` переключает \`type\`.

${R}

${T("Progress", "ProgressBar", "ProgressCircle")}

**Состав:** \`value\`, \`buffer\`, \`thickness\`, \`size\` (circle), \`color\`, \`label\`, \`stripe\`, \`animation\`, \`indeterminate\`, \`reverse\`, \`border\` (рамка: прямоугольная у bar, круглая у circle), \`children\`.

\`\`\`jsx
<Progress type="bar" value={40} color="primary" />
<ProgressCircle size={96} value={60} label />
\`\`\`
        `
      }
    }
  },
  argTypes: {
    type: {
      options: ["bar", "circle"],
      control: "radio"
    },
    value: {
      control: {
        type: "range",
        min: 0,
        max: 100
      }
    },
    buffer: {
      control: {
        type: "range",
        min: 0,
        max: 100
      }
    },
    thickness: {
      control: "number"
    },
    size: {
      control: "number"
    },
    color: {
      options: ["primary", "secondary", "success", "error", "warning", "gradient"],
      control: "select"
    },
    label: {
      control: "boolean"
    },
    stripe: {
      control: "boolean"
    },
    animation: {
      control: "boolean"
    },
    indeterminate: {
      control: "boolean"
    },
    reverse: {
      control: "boolean"
    },
    border: {
      control: "boolean",
      description: "Рамка вокруг: прямоугольная (bar) или круглая (circle)"
    }
  }
}, m = {
  name: "Bar",
  args: {
    type: "bar",
    value: 33,
    thickness: 8,
    color: "primary"
  }
}, d = {
  name: "Circle",
  args: {
    type: "circle",
    value: 33,
    size: 96,
    thickness: 5,
    color: "primary",
    label: !0
  }
}, p = {
  name: "Примеры",
  args: {
    type: "bar",
    value: 33,
    thickness: 8,
    size: 96,
    color: "primary",
    border: !1,
    reverse: !1
  },
  render: (o) => /* @__PURE__ */ e(F, {
    ...o
  })
}, u = {
  name: "Минимальный",
  args: {
    type: "bar",
    value: 25,
    thickness: 6
  }
}, G = ["Default", "Circle", "Examples", "Minimal"];
var P, f, x;
m.parameters = {
  ...m.parameters,
  docs: {
    ...(P = m.parameters) == null ? void 0 : P.docs,
    source: {
      originalSource: `{
  name: "Bar",
  args: {
    type: "bar",
    value: 33,
    thickness: 8,
    color: "primary"
  }
}`,
      ...(x = (f = m.parameters) == null ? void 0 : f.docs) == null ? void 0 : x.source
    }
  }
};
var h, C, B;
d.parameters = {
  ...d.parameters,
  docs: {
    ...(h = d.parameters) == null ? void 0 : h.docs,
    source: {
      originalSource: `{
  name: "Circle",
  args: {
    type: "circle",
    value: 33,
    size: 96,
    thickness: 5,
    color: "primary",
    label: true
  }
}`,
      ...(B = (C = d.parameters) == null ? void 0 : C.docs) == null ? void 0 : B.source
    }
  }
};
var v, k, z;
p.parameters = {
  ...p.parameters,
  docs: {
    ...(v = p.parameters) == null ? void 0 : v.docs,
    source: {
      originalSource: `{
  name: "Примеры",
  args: {
    type: "bar",
    value: 33,
    thickness: 8,
    size: 96,
    color: "primary",
    border: false,
    reverse: false
  },
  render: args => <ProgressExamples {...args} />
}`,
      ...(z = (k = p.parameters) == null ? void 0 : k.docs) == null ? void 0 : z.source
    }
  }
};
var D, E, S;
u.parameters = {
  ...u.parameters,
  docs: {
    ...(D = u.parameters) == null ? void 0 : D.docs,
    source: {
      originalSource: `{
  name: "Минимальный",
  args: {
    type: "bar",
    value: 25,
    thickness: 6
  }
}`,
      ...(S = (E = u.parameters) == null ? void 0 : E.docs) == null ? void 0 : S.source
    }
  }
};
export {
  d as Circle,
  m as Default,
  p as Examples,
  u as Minimal,
  G as __namedExportsOrder,
  A as default
};
