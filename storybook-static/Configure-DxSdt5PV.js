import { jsx as e, jsxs as o, Fragment as s } from "react/jsx-runtime";
import { u as c, a as i } from "./blocks-DSmH7E49.js";
function r(t) {
  const n = {
    a: "a",
    code: "code",
    h1: "h1",
    p: "p",
    strong: "strong",
    ...c(),
    ...t.components
  };
  return o(s, {
    children: [e(i, {
      title: "Configure your project"
    }), `
`, e(n.h1, {
      id: "устаревшая-страница",
      children: "Устаревшая страница"
    }), `
`, o(n.p, {
      children: ["Документация перенесена в раздел ", e(n.strong, {
        children: e(n.a, {
          href: "?path=/docs/design-system-%D0%B2%D0%B2%D0%B5%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5--docs",
          children: "Design System / Введение"
        })
      }), "."]
    }), `
`, o(n.p, {
      children: ["Там же описано подключение ", e(n.code, {
        children: "@dmc/ui"
      }), " (только компоненты, без CSS) и компоненты ", e(n.strong, {
        children: "Main"
      }), ", ", e(n.strong, {
        children: "Box"
      }), "."]
    })]
  });
}
function h(t = {}) {
  const { wrapper: n } = {
    ...c(),
    ...t.components
  };
  return n ? e(n, {
    ...t,
    children: e(r, {
      ...t
    })
  }) : r(t);
}
export {
  h as default
};
