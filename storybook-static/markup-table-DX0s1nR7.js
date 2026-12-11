import { jsx as s } from "react/jsx-runtime";
import { i as k, g as d, m as g, u as H } from "./iframe-BKayGo9D.js";
import { forwardRef as p } from "react";
import { U as b } from "./sections--IVGITUJ.js";
const _ = ["xs", "s", "m", "l", "xl"];
function o(r) {
  if (r == null) return 0;
  const e = Number.parseFloat(r);
  return Number.isFinite(e) ? e : 0;
}
const l = k.m;
o(l.controlMinHeight), o(l.controlPaddingY), o(l.controlPaddingX), o(l.controlFontSize), o(l.captionFontSize), o(l.chipPaddingY), o(l.chipPaddingX), o(l.chipMinHeight), o(l.gap), o(l.toggleTrackW), o(l.toggleTrackH), o(l.toggleKnob), o(l.toggleKnobTranslate), o(l.iconSize);
_.reduce(
  (r, e) => {
    var a;
    return r[e] = Number.parseFloat(((a = k[e]) == null ? void 0 : a.fontScale) ?? "1") || 1, r;
  },
  {}
);
function R(r) {
  return _.includes(r ?? "") ? r : "m";
}
function h(r) {
  if (r === "center") return "dmc-markup-table__align-center";
  if (r === "end") return "dmc-markup-table__align-end";
}
const M = p(function({ children: e, ...a }, t) {
  return /* @__PURE__ */ s("div", { ref: t, ...a, children: e });
}), S = p(
  function({ className: e, children: a, ...t }, n) {
    return /* @__PURE__ */ s("caption", { ref: n, className: d("dmc-markup-table__caption", e), ...t, children: a });
  }
), v = p(function({ className: e, children: a, ...t }, n) {
  return /* @__PURE__ */ s("span", { ref: n, className: d("dmc-markup-table__cell-title", e), ...t, children: a });
}), N = p(function({ className: e, children: a, bg: t, c: n, style: u, ...c }, m) {
  return /* @__PURE__ */ s(
    b,
    {
      ...c,
      as: "table",
      ref: m,
      className: d("dmc-markup-table__table", e),
      bg: t,
      c: n,
      style: u,
      children: a
    }
  );
}), q = p(function({ className: e, ...a }, t) {
  return /* @__PURE__ */ s("col", { ref: t, className: d("dmc-markup-table__col", e), ...a });
}), C = p(function({ className: e, children: a, ...t }, n) {
  return /* @__PURE__ */ s("thead", { ref: n, className: d("dmc-markup-table__thead", e), ...t, children: a });
}), w = p(function({ className: e, children: a, ...t }, n) {
  return /* @__PURE__ */ s("tbody", { ref: n, className: d("dmc-markup-table__tbody", e), ...t, children: a });
}), I = p(function({ className: e, children: a, ...t }, n) {
  return /* @__PURE__ */ s("tfoot", { ref: n, className: d("dmc-markup-table__tfoot", e), ...t, children: a });
}), x = p(function({ className: e, children: a, bg: t, c: n, style: u, ...c }, m) {
  return /* @__PURE__ */ s(
    b,
    {
      ...c,
      as: "tr",
      ref: m,
      className: d("dmc-markup-table__tr", e),
      bg: t,
      c: n,
      style: u,
      children: a
    }
  );
}), P = p(
  function({ className: e, align: a, children: t, bg: n, c: u, style: c, ...m }, f) {
    return /* @__PURE__ */ s(
      b,
      {
        ...m,
        as: "th",
        ref: f,
        className: d("dmc-markup-table__th", h(a), e),
        bg: n,
        c: u,
        style: g(c),
        children: t
      }
    );
  }
), U = p(
  function({ className: e, align: a, children: t, bg: n, c: u, style: c, ...m }, f) {
    return /* @__PURE__ */ s(
      b,
      {
        ...m,
        as: "td",
        ref: f,
        className: d("dmc-markup-table__td", h(a), e),
        bg: n,
        c: u,
        style: g(c),
        children: t
      }
    );
  }
);
M.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableContainer" };
S.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableCaption" };
v.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableCellTitle" };
N.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableTable", props: { bg: { required: !1, tsType: { name: "string" }, description: "Фон: токен Unstyled (`surface`, `primary`, …) или CSS-цвет." }, c: { required: !1, tsType: { name: "string" }, description: "Цвет текста: токен Unstyled или CSS-цвет." } } };
q.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableCol" };
C.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableThead" };
w.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableTbody" };
I.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableTfoot" };
x.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableTr", props: { bg: { required: !1, tsType: { name: "string" }, description: "Фон: токен Unstyled (`surface`, `primary`, …) или CSS-цвет." }, c: { required: !1, tsType: { name: "string" }, description: "Цвет текста: токен Unstyled или CSS-цвет." } } };
P.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableTh", props: { bg: { required: !1, tsType: { name: "string" }, description: "Фон: токен Unstyled (`surface`, `primary`, …) или CSS-цвет." }, c: { required: !1, tsType: { name: "string" }, description: "Цвет текста: токен Unstyled или CSS-цвет." }, align: { required: !1, tsType: { name: "union", raw: '"start" | "center" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"end"' }] }, description: "" }, children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
U.__docgenInfo = { description: "", methods: [], displayName: "MarkupTableTd", props: { bg: { required: !1, tsType: { name: "string" }, description: "Фон: токен Unstyled (`surface`, `primary`, …) или CSS-цвет." }, c: { required: !1, tsType: { name: "string" }, description: "Цвет текста: токен Unstyled или CSS-цвет." }, align: { required: !1, tsType: { name: "union", raw: '"start" | "center" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"end"' }] }, description: "" }, children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
function X(r, e, a, t) {
  const n = r ?? "rows";
  return {
    row: e ?? (n === "rows" || n === "all"),
    col: a ?? (n === "columns" || n === "all"),
    outer: t ?? n === "all"
  };
}
function i({
  children: r,
  size: e = "m",
  striped: a = !1,
  hover: t = !1,
  dense: n = !1,
  borders: u,
  rowBorder: c,
  colBorder: m,
  border: f,
  showTitle: z = !1,
  layout: F = "fixed",
  stickyHeader: T = !1,
  style: V,
  className: K,
  ...Y
}) {
  const { colors: B } = H(), E = typeof T == "object" ? T.top : 0, y = X(u, c, m, f);
  return /* @__PURE__ */ s(
    "div",
    {
      ...Y,
      className: d(
        "dmc-markup-table",
        a ? "dmc-markup-table--striped" : void 0,
        t ? "dmc-markup-table--hover" : void 0,
        n ? "dmc-markup-table--dense" : void 0,
        y.row ? "dmc-markup-table--row-border" : void 0,
        y.col ? "dmc-markup-table--col-border" : void 0,
        y.outer ? "dmc-markup-table--border" : void 0,
        z ? "dmc-markup-table--show-title" : void 0,
        K
      ),
      "data-dmc-size": R(e),
      "data-layout": F,
      "data-sticky": T ? "true" : void 0,
      style: g(
        { color: B.textPrimary },
        T ? { "--dmc-markup-sticky-top": `${E}px` } : void 0,
        V
      ),
      children: r
    }
  );
}
i.Container = M;
i.Table = N;
i.Caption = S;
i.CellTitle = v;
i.Col = q;
i.Thead = C;
i.Tbody = w;
i.Tfoot = I;
i.Tr = x;
i.Th = P;
i.Td = U;
i.__docgenInfo = { description: "", methods: [], displayName: "MarkupTable", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, size: { required: !1, tsType: { name: "unknown[number]", raw: "(typeof SIZE_KEYS)[number]" }, description: "", defaultValue: { value: '"m"', computed: !1 } }, striped: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, hover: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, dense: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, borders: { required: !1, tsType: { name: "union", raw: '"none" | "rows" | "columns" | "all"', elements: [{ name: "literal", value: '"none"' }, { name: "literal", value: '"rows"' }, { name: "literal", value: '"columns"' }, { name: "literal", value: '"all"' }] }, description: "Краткая форма границ, если rowBorder / colBorder / border не заданы." }, rowBorder: { required: !1, tsType: { name: "boolean" }, description: "" }, colBorder: { required: !1, tsType: { name: "boolean" }, description: "" }, border: { required: !1, tsType: { name: "boolean" }, description: "" }, showTitle: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, layout: { required: !1, tsType: { name: "union", raw: '"auto" | "fixed"', elements: [{ name: "literal", value: '"auto"' }, { name: "literal", value: '"fixed"' }] }, description: "", defaultValue: { value: '"fixed"', computed: !1 } }, stickyHeader: { required: !1, tsType: { name: "union", raw: "boolean | { top: number }", elements: [{ name: "boolean" }, { name: "signature", type: "object", raw: "{ top: number }", signature: { properties: [{ key: "top", value: { name: "number", required: !0 } }] } }] }, description: "", defaultValue: { value: "false", computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
export {
  i as M,
  R as r
};
