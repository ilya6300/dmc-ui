import { jsx as g, jsxs as V } from "react/jsx-runtime";
import { g as _ } from "./iframe-BKayGo9D.js";
import { forwardRef as S, Fragment as M, isValidElement as $, cloneElement as D, createElement as H, useContext as K, createContext as W, useState as Y, useEffect as Z } from "react";
function z({ as: e, to: n }) {
  return n ? "a" : e;
}
const Q = {
  render: z
}, X = W(Q);
function ee(e) {
  const n = {};
  for (const a of Object.keys(e))
    a !== "render" && (n[a] = e[a]);
  return n;
}
function ne(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function b(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function N(e) {
  if (typeof e == "string" || typeof e == "number" || b(e))
    return e;
}
function L(e) {
  return b(e) ? e : void 0;
}
function ae() {
  return K(X);
}
function re(e) {
  const n = e, a = S(
    e
  );
  return a.displayName = n.displayName ?? n.name, a;
}
function le(e, n, a, r) {
  return typeof e != "function" ? e : ne(n) ? (l) => e({ ...l, ...b(a) ? a : {} }, r) : e(b(a) ? a : {}, r);
}
function R(e, n, a) {
  const r = ae(), l = r.render ?? z, t = {
    ...ee(r),
    ...n,
    as: l(n)
  }, i = t.as, s = t.children, c = t.if, m = { ...t };
  if (delete m.as, delete m.children, delete m.if, delete m.render, (c == null ? void 0 : c(a)) === !1)
    return null;
  const y = i === void 0 ? e : i;
  if (!y)
    return null;
  const u = { ...m };
  for (const o of ["className", "style"])
    o in m && m[o] && typeof m[o] == "function" && (u[o] = le(m[o], y, a, m));
  u["aria-labelledby"] && u["aria-labelledby"] === u.id && delete u["aria-labelledby"];
  const f = typeof s == "function" ? s(a) : s;
  if (y === M) {
    if (!$(f))
      return f;
    const o = f.props ?? {}, x = N(
      typeof o.className == "function" ? o.className(a, u.className) : o.className
    ), T = L(
      typeof o.style == "function" ? o.style(a, u.style) : o.style
    ), C = L(u.style), v = _(x, N(u.className)), d = { ...T, ...C }, { className: q, style: I, ...B } = u, O = { ...B };
    return v && (O.className = v), Object.keys(d).length > 0 && (O.style = d), D(f, O);
  }
  return H(y, u, f);
}
R.displayName = "internal/render";
R.__docgenInfo = { description: "Вызывать безусловно из рендера компонента: внутри читается контекст.", methods: [], displayName: "internal/render" };
const te = "_side_1icj5_1", ie = {
  side: te
}, h = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], se = /* @__PURE__ */ new Set([
  "base",
  ...h.map((e) => e.key)
]), k = {
  d: "display",
  w: "width",
  h: "height",
  p: "padding",
  px: "paddingInline",
  py: "paddingBlock",
  pt: "paddingTop",
  pr: "paddingRight",
  pb: "paddingBottom",
  pl: "paddingLeft",
  m: "margin",
  mx: "marginInline",
  my: "marginBlock",
  mt: "marginTop",
  mr: "marginRight",
  mb: "marginBottom",
  ml: "marginLeft",
  fz: "fontSize",
  lh: "lineHeight",
  maw: "maxWidth",
  mah: "maxHeight",
  miw: "minWidth",
  mih: "minHeight",
  pos: "position",
  inset: "inset",
  top: "top",
  right: "right",
  bottom: "bottom",
  left: "left",
  bd: "border",
  bg: "background",
  c: "color",
  align: "alignItems",
  justify: "justifyContent",
  wrap: "flexWrap",
  dir: "flexDirection",
  gap: "gap",
  flex: "flex"
}, A = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, E = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, j = {
  primary: "color-primary",
  secondary: "color-secondary",
  success: "color-success",
  warning: "color-warning",
  error: "color-error",
  surface: "color-surface"
}, oe = {
  base: "base",
  xs: "xs",
  s: "s",
  m: "m",
  l: "l",
  xl: "xl"
}, ue = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), me = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), ce = /* @__PURE__ */ new Set([
  "w",
  "h",
  "p",
  "px",
  "py",
  "pt",
  "pr",
  "pb",
  "pl",
  "m",
  "mx",
  "my",
  "mt",
  "mr",
  "mb",
  "ml",
  "fz",
  "lh",
  "maw",
  "mah",
  "miw",
  "mih",
  "inset",
  "top",
  "right",
  "bottom",
  "left",
  "gap"
]);
function P() {
  const e = /* @__PURE__ */ new Set();
  if (typeof window > "u" || typeof window.matchMedia != "function")
    return e;
  for (const n of h)
    window.matchMedia(n.query).matches && e.add(n.key);
  return e;
}
function fe() {
  const [e, n] = Y(P);
  return Z(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const a = h.map((l) => window.matchMedia(l.query)), r = () => {
      const l = P();
      n((t) => t.size === l.size && [...l].every((i) => t.has(i)) ? t : l);
    };
    return a.forEach((l) => l.addEventListener("change", r)), r(), () => {
      a.forEach((l) => l.removeEventListener("change", r));
    };
  }, []), e;
}
function F(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((n) => se.has(n));
}
function de(e, n) {
  if (!F(e))
    return e;
  for (const a of h) {
    const r = e[a.key];
    if (n.has(a.key) && r != null)
      return r;
  }
  return e.base;
}
function w(e, n) {
  return `var(--dmc-${n ? `${n}-` : ""}${e})`;
}
function ye(e, n, a) {
  if (typeof n != "string")
    return n;
  if (e === "align" && n in A)
    return A[n];
  if (e === "justify" && n in E)
    return E[n];
  if ((e === "bg" || e === "c") && n in j)
    return w(j[n], a);
  if (n in oe) {
    if (ue.has(e))
      return w("padding", a);
    if (me.has(e))
      return w("margin", a);
    if (e === "bd")
      return w("border-radius", a);
  }
  return n;
}
function pe(e, n, a) {
  const r = ye(e, n, a);
  if (!(r == null || r === !1))
    return typeof r == "number" && ce.has(e) ? `${r}px` : String(r);
}
function ve(e, n, a) {
  const r = {};
  for (const l of Object.keys(k)) {
    if (!(l in e))
      continue;
    const t = pe(l, de(e[l], n), a);
    t != null && (r[k[l]] = t);
  }
  return r;
}
const we = /* @__PURE__ */ new Set();
function ge(e) {
  const n = e;
  for (const a of Object.keys(k))
    if (a in n && F(n[a]))
      return !0;
  return !1;
}
function G(e, n, a, r, l, t, i) {
  const s = {};
  for (const c of Object.keys(n))
    c in k || (s[c] = n[c]);
  return R(e ?? "div", {
    ...s,
    style: { ...ve(n, t, i), ...a },
    children: r,
    ref: l
  });
}
const be = S(function({ as: n, style: a, children: r, prefix: l, ...t }, i) {
  return G(n, t, a, r, i, we, l);
}), ke = S(function({ as: n, style: a, children: r, prefix: l, ...t }, i) {
  const s = fe();
  return G(n, t, a, r, i, s, l);
}), p = S(function(n, a) {
  return ge(n) ? /* @__PURE__ */ g(ke, { ...n, ref: a }) : /* @__PURE__ */ g(be, { ...n, ref: a });
});
p.displayName = "internal/Unstyled";
p.__docgenInfo = { description: "Короткий набор размеров, отступов и flex-свойств в inline-стилях.", methods: [], displayName: "internal/Unstyled", props: { align: { required: !1, tsType: { name: "union", raw: "Align | ResponsiveOf<Align>", elements: [{ name: "union", raw: "keyof typeof ALIGNS", elements: [{ name: "literal", value: "start" }, { name: "literal", value: "center" }, { name: "literal", value: "end" }, { name: "literal", value: "stretch" }, { name: "literal", value: "baseline" }, { name: "literal", value: "normal" }] }, { name: "signature", type: "object", raw: `{\r
	base?: T;\r
	xs?: T;\r
	s?: T;\r
	m?: T;\r
	l?: T;\r
	xl?: T;\r
}`, signature: { properties: [{ key: "base", value: { name: "ALIGNS", required: !1 } }, { key: "xs", value: { name: "ALIGNS", required: !1 } }, { key: "s", value: { name: "ALIGNS", required: !1 } }, { key: "m", value: { name: "ALIGNS", required: !1 } }, { key: "l", value: { name: "ALIGNS", required: !1 } }, { key: "xl", value: { name: "ALIGNS", required: !1 } }] } }] }, description: "" }, justify: { required: !1, tsType: { name: "union", raw: "Justify | ResponsiveOf<Justify>", elements: [{ name: "union", raw: "keyof typeof JUSTIFIES", elements: [{ name: "literal", value: "start" }, { name: "literal", value: "center" }, { name: "literal", value: "end" }, { name: "literal", value: "between" }, { name: "literal", value: "around" }, { name: "literal", value: "evenly" }, { name: "literal", value: "stretch" }, { name: "literal", value: "baseline" }, { name: "literal", value: "normal" }] }, { name: "signature", type: "object", raw: `{\r
	base?: T;\r
	xs?: T;\r
	s?: T;\r
	m?: T;\r
	l?: T;\r
	xl?: T;\r
}`, signature: { properties: [{ key: "base", value: { name: "JUSTIFIES", required: !1 } }, { key: "xs", value: { name: "JUSTIFIES", required: !1 } }, { key: "s", value: { name: "JUSTIFIES", required: !1 } }, { key: "m", value: { name: "JUSTIFIES", required: !1 } }, { key: "l", value: { name: "JUSTIFIES", required: !1 } }, { key: "xl", value: { name: "JUSTIFIES", required: !1 } }] } }] }, description: "" }, bg: { required: !1, tsType: { name: "union", raw: "ColorValue | ResponsiveOf<ColorValue>", elements: [{ name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 }, { name: "signature", type: "object", raw: `{\r
	base?: T;\r
	xs?: T;\r
	s?: T;\r
	m?: T;\r
	l?: T;\r
	xl?: T;\r
}`, signature: { properties: [{ key: "base", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "xs", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "s", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "m", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "l", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "xl", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }] } }] }, description: "" }, c: { required: !1, tsType: { name: "union", raw: "ColorValue | ResponsiveOf<ColorValue>", elements: [{ name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 }, { name: "signature", type: "object", raw: `{\r
	base?: T;\r
	xs?: T;\r
	s?: T;\r
	m?: T;\r
	l?: T;\r
	xl?: T;\r
}`, signature: { properties: [{ key: "base", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "xs", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "s", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "m", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "l", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }, { key: "xl", value: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }], required: !1 } }] } }] }, description: "" }, as: { required: !1, tsType: { name: "ElementType" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, prefix: { required: !1, tsType: { name: "string" }, description: "Имя в `--dmc-<prefix>-`. Без него переменные читаются как `--dmc-`." }, children: { required: !1, tsType: { name: "ReactNode" }, description: "" } } };
const Se = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function he({
  dense: e,
  size: n,
  noPadding: a
}) {
  let r = "8px 12px", l = 12, t, i;
  if (e && (r = "4px 8px", l = 8), n) {
    const s = Se[n];
    r = s.p, l = s.gap, t = s.fz, i = s.lh;
  }
  return a && (r = 0, l = 0), { p: r, gap: l, fz: t, lh: i };
}
function U(e) {
  return e ? /* @__PURE__ */ g(
    p,
    {
      as: "span",
      className: ie.side,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: "column",
      align: "center",
      justify: "center",
      children: e
    }
  ) : null;
}
const J = re(function({
  className: n,
  bodyClass: a,
  noPadding: r,
  col: l,
  row: t,
  noWrap: i,
  dense: s,
  square: c,
  size: m,
  align: y,
  justify: u,
  children: f,
  leftSection: o,
  rightSection: x,
  style: T,
  ...C
}, v) {
  const d = he({ dense: s, size: m, noPadding: r }), q = _(typeof n == "function" ? n({}) : n), I = f ? /* @__PURE__ */ g(
    p,
    {
      as: "span",
      className: a,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: t ? "row" : "column",
      align: y ?? "start",
      justify: u ?? "center",
      flex: "1 1 auto",
      children: f
    }
  ) : null;
  return /* @__PURE__ */ V(
    p,
    {
      ...C,
      ref: v,
      d: "flex",
      wrap: i ? "nowrap" : "wrap",
      dir: l ? "column" : void 0,
      pos: "relative",
      p: d.p,
      gap: d.gap,
      fz: d.fz,
      lh: d.lh,
      className: q || void 0,
      style: { borderRadius: c ? 0 : 4, ...T },
      children: [
        U(o),
        I,
        U(x)
      ]
    }
  );
});
J.displayName = "internal/Sections";
J.__docgenInfo = { description: "Строка или колонка с телом и боковыми секциями.", methods: [], displayName: "internal/Sections" };
export {
  J as S,
  p as U
};
