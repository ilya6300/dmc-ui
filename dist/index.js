import { jsx as i, jsxs as h, Fragment as Cn } from "react/jsx-runtime";
import { useState as L, useRef as ce, useCallback as J, useEffect as ve, createContext as wr, Fragment as xo, isValidElement as yt, cloneElement as Tr, createElement as ki, useContext as Nr, forwardRef as le, useSyncExternalStore as ln, useLayoutEffect as Ot, useMemo as nt, Children as Mr, useId as En } from "react";
import { createPortal as _o } from "react-dom";
function Cr({
  ratio: e,
  color: t,
  trackClassName: n,
  barClassName: r
}) {
  return /* @__PURE__ */ i("div", { className: n, "aria-hidden": "true", children: /* @__PURE__ */ i(
    "div",
    {
      className: r,
      "data-color": t,
      style: { width: `${Math.max(0, Math.min(1, e)) * 100}%` }
    }
  ) });
}
function Er({
  color: e,
  size: t = 20
}) {
  switch (e) {
    case "success":
      return /* @__PURE__ */ h("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ i("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ i(
          "path",
          {
            d: "M6 10.5l2.5 2.5L14 7.5",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] });
    case "error":
      return /* @__PURE__ */ h("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ i("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ i("path", { d: "M7 7l6 6M13 7l-6 6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
    case "warning":
      return /* @__PURE__ */ h("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ i(
          "path",
          {
            d: "M10 3.5 17.5 16H2.5L10 3.5z",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ i("path", { d: "M10 8v4M10 14.5h.01", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
    case "secondary":
    case "primary":
    default:
      return /* @__PURE__ */ h("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ i("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ i("path", { d: "M10 9v5M10 6.5h.01", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
  }
}
function Pr({
  life: e,
  sticky: t = !1,
  pauseOnHover: n = !1,
  showProgress: r = !1,
  onDismiss: o
}) {
  const [c, s] = L(!0), [l, u] = L(1), m = ce(0), x = ce(null), g = ce(null), _ = ce(0), f = ce(!1), T = J(() => {
    s(!1), o();
  }, [o]), k = J(() => {
    x.current != null && (window.clearTimeout(x.current), x.current = null), g.current = null;
  }, []), w = J(
    (O) => {
      if (k(), O <= 0) {
        T();
        return;
      }
      m.current = O, _.current = e ?? O, g.current = Date.now() + O, x.current = window.setTimeout(() => {
        T();
      }, O);
    },
    [k, T, e]
  );
  ve(() => {
    if (!(t || e == null || e <= 0))
      return m.current = e, _.current = e, w(e), () => {
        k();
      };
  }, [k, e, w, t]), ve(() => {
    if (!r || t || e == null || e <= 0 || f.current)
      return;
    let O = 0;
    const C = () => {
      const $ = g.current, b = _.current;
      if ($ == null || b <= 0)
        return;
      const V = Math.max(0, $ - Date.now());
      u(V / b), V > 0 && (O = window.requestAnimationFrame(C));
    };
    return O = window.requestAnimationFrame(C), () => {
      window.cancelAnimationFrame(O);
    };
  }, [e, r, t]);
  const M = J(() => {
    !n || t || e == null || e <= 0 || (f.current = !0, g.current != null && (m.current = Math.max(0, g.current - Date.now())), k());
  }, [k, e, n, t]), A = J(() => {
    !n || t || e == null || e <= 0 || (f.current = !1, w(m.current));
  }, [e, n, w, t]), B = r && e != null && e > 0 && !t;
  return {
    visible: c,
    dismiss: T,
    progressRatio: l,
    handlePause: M,
    handleResume: A,
    showProgressBar: B
  };
}
const Si = {}.hasOwnProperty;
function wi(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
  if (typeof e != "object")
    return "";
  if (Array.isArray(e))
    return S(...e);
  if (e.toString !== Object.prototype.toString && !e.toString.toString().includes("[native code]"))
    return e.toString();
  let t = "";
  for (const n in e)
    Si.call(e, n) && e[n] && (t = ko(t, n));
  return t;
}
function ko(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function S(...e) {
  return e.reduce(
    (t, n) => ko(t, wi(n)),
    ""
  );
}
function H(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
function He({
  children: e,
  className: t,
  size: n = "1em",
  color: r,
  viewBox: o = "0 0 100 100",
  style: c,
  ...s
}) {
  return /* @__PURE__ */ i(
    "svg",
    {
      ...s,
      className: S("dmc-spinner", r ? `dmc-spinner--${r}` : void 0, t),
      width: n,
      height: n,
      viewBox: o,
      xmlns: "http://www.w3.org/2000/svg",
      role: "status",
      "aria-hidden": s["aria-label"] || s["aria-labelledby"] ? void 0 : !0,
      style: c,
      children: e
    }
  );
}
function Lr({ size: e = "1em", thickness: t = 5, color: n, className: r }) {
  return /* @__PURE__ */ i(
    He,
    {
      className: S("dmc-spinner--mat", r),
      size: e,
      color: n,
      viewBox: "25 25 50 50",
      children: /* @__PURE__ */ i(
        "circle",
        {
          className: "dmc-spinner__path",
          cx: "50",
          cy: "50",
          r: "20",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: t,
          strokeMiterlimit: 10
        }
      )
    }
  );
}
function Ti({
  onClick: e,
  label: t
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: "dmc-alert__close-btn",
      "aria-label": t,
      title: t,
      onClick: e,
      children: /* @__PURE__ */ i("svg", { width: "14", height: "14", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ i(
        "path",
        {
          d: "M4 4l8 8M12 4l-8 8",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round"
        }
      ) })
    }
  );
}
function Ws({
  title: e,
  children: t,
  color: n = "primary",
  variant: r = "tonal",
  icon: o,
  showIcon: c,
  action: s,
  banner: l = !1,
  closable: u = !1,
  onClose: m,
  onClick: x,
  life: g,
  sticky: _ = !1,
  loading: f = !1,
  pauseOnHover: T = !1,
  showProgress: k = !1,
  style: w
}) {
  const M = J(() => {
    m == null || m();
  }, [m]), { visible: A, dismiss: B, progressRatio: O, handlePause: C, handleResume: $, showProgressBar: b } = Pr({
    life: g,
    sticky: _,
    pauseOnHover: T,
    showProgress: k,
    onDismiss: M
  });
  if (!A)
    return null;
  const V = c ?? !!l, re = t ?? null, U = f ? /* @__PURE__ */ i(Lr, { size: 18, thickness: 4 }) : o || (V ? /* @__PURE__ */ i(Er, { color: n }) : null);
  return /* @__PURE__ */ h(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: S(
        "dmc-alert",
        l ? "dmc-alert--banner" : void 0,
        b ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": n,
      "data-variant": r,
      style: H(w, x ? { cursor: "pointer" } : void 0),
      onClick: x,
      onMouseEnter: C,
      onMouseLeave: $,
      children: [
        U ? /* @__PURE__ */ i("div", { className: "dmc-alert__icon", children: U }) : null,
        /* @__PURE__ */ h("div", { className: "dmc-alert__body", children: [
          e ? /* @__PURE__ */ i("div", { className: "dmc-alert__title", children: e }) : null,
          re ? /* @__PURE__ */ i("div", { className: "dmc-alert__description", children: re }) : null,
          s ? /* @__PURE__ */ i(
            "div",
            {
              className: "dmc-alert__action",
              onClick: (q) => {
                q.stopPropagation();
              },
              children: s
            }
          ) : null
        ] }),
        u ? /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-alert__close",
            onClick: (q) => {
              q.stopPropagation();
            },
            children: /* @__PURE__ */ i(Ti, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        b ? /* @__PURE__ */ i(
          Cr,
          {
            ratio: O,
            color: n,
            trackClassName: "dmc-alert__progress-track",
            barClassName: "dmc-alert__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function So({ as: e, to: t }) {
  return t ? "a" : e;
}
const Ni = {
  render: So
}, Mi = wr(Ni);
function Ci(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Ei(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function Qn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Yr(e) {
  if (typeof e == "string" || typeof e == "number" || Qn(e))
    return e;
}
function Vr(e) {
  return Qn(e) ? e : void 0;
}
function Pi() {
  return Nr(Mi);
}
function Li(e) {
  const t = e, n = le(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function Ai(e, t, n, r) {
  return typeof e != "function" ? e : Ei(t) ? (o) => e({ ...o, ...Qn(n) ? n : {} }, r) : e(Qn(n) ? n : {}, r);
}
function wo(e, t, n) {
  const r = Pi(), o = r.render ?? So, c = {
    ...Ci(r),
    ...t,
    as: o(t)
  }, s = c.as, l = c.children, u = c.if, m = { ...c };
  if (delete m.as, delete m.children, delete m.if, delete m.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const x = s === void 0 ? e : s;
  if (!x)
    return null;
  const g = { ...m };
  for (const f of ["className", "style"])
    f in m && m[f] && typeof m[f] == "function" && (g[f] = Ai(m[f], x, n, m));
  g["aria-labelledby"] && g["aria-labelledby"] === g.id && delete g["aria-labelledby"];
  const _ = typeof l == "function" ? l(n) : l;
  if (x === xo) {
    if (!yt(_))
      return _;
    const f = _.props ?? {}, T = Yr(
      typeof f.className == "function" ? f.className(n, g.className) : f.className
    ), k = Vr(
      typeof f.style == "function" ? f.style(n, g.style) : f.style
    ), w = Vr(g.style), M = S(T, Yr(g.className)), A = { ...k, ...w }, { className: B, style: O, ...C } = g, $ = { ...C };
    return M && ($.className = M), Object.keys(A).length > 0 && ($.style = A), Tr(_, $);
  }
  return ki(x, g, _);
}
wo.displayName = "internal/render";
const Oi = "_side_1icj5_1", Ii = {
  side: Oi
}, nr = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], zi = /* @__PURE__ */ new Set([
  "base",
  ...nr.map((e) => e.key)
]), er = {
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
}, Ur = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Gr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, qr = {
  primary: "color-primary",
  secondary: "color-secondary",
  success: "color-success",
  warning: "color-warning",
  error: "color-error",
  surface: "color-surface"
}, Di = {
  base: "base",
  xs: "xs",
  s: "s",
  m: "m",
  l: "l",
  xl: "xl"
}, Fi = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Bi = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), Ri = /* @__PURE__ */ new Set([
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
function Xr() {
  const e = /* @__PURE__ */ new Set();
  if (typeof window > "u" || typeof window.matchMedia != "function")
    return e;
  for (const t of nr)
    window.matchMedia(t.query).matches && e.add(t.key);
  return e;
}
function $i() {
  const [e, t] = L(Xr);
  return ve(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const n = nr.map((o) => window.matchMedia(o.query)), r = () => {
      const o = Xr();
      t((c) => c.size === o.size && [...o].every((s) => c.has(s)) ? c : o);
    };
    return n.forEach((o) => o.addEventListener("change", r)), r(), () => {
      n.forEach((o) => o.removeEventListener("change", r));
    };
  }, []), e;
}
function To(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => zi.has(t));
}
function Hi(e, t) {
  if (!To(e))
    return e;
  for (const n of nr) {
    const r = e[n.key];
    if (t.has(n.key) && r != null)
      return r;
  }
  return e.base;
}
function jn(e, t) {
  return `var(--dmc-${t ? `${t}-` : ""}${e})`;
}
function Wi(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in Ur)
    return Ur[t];
  if (e === "justify" && t in Gr)
    return Gr[t];
  if ((e === "bg" || e === "c") && t in qr)
    return jn(qr[t], n);
  if (t in Di) {
    if (Fi.has(e))
      return jn("padding", n);
    if (Bi.has(e))
      return jn("margin", n);
    if (e === "bd")
      return jn("border-radius", n);
  }
  return t;
}
function ji(e, t, n) {
  const r = Wi(e, t, n);
  if (!(r == null || r === !1))
    return typeof r == "number" && Ri.has(e) ? `${r}px` : String(r);
}
function Ki(e, t, n) {
  const r = {};
  for (const o of Object.keys(er)) {
    if (!(o in e))
      continue;
    const c = ji(o, Hi(e[o], t), n);
    c != null && (r[er[o]] = c);
  }
  return r;
}
const Yi = /* @__PURE__ */ new Set();
function Vi(e) {
  const t = e;
  for (const n of Object.keys(er))
    if (n in t && To(t[n]))
      return !0;
  return !1;
}
function No(e, t, n, r, o, c, s) {
  const l = {};
  for (const u of Object.keys(t))
    u in er || (l[u] = t[u]);
  return wo(e ?? "div", {
    ...l,
    style: { ...Ki(t, c, s), ...n },
    children: r,
    ref: o
  });
}
const Ui = le(function({ as: t, style: n, children: r, prefix: o, ...c }, s) {
  return No(t, c, n, r, s, Yi, o);
}), Gi = le(function({ as: t, style: n, children: r, prefix: o, ...c }, s) {
  const l = $i();
  return No(t, c, n, r, s, l, o);
}), se = le(function(t, n) {
  return Vi(t) ? /* @__PURE__ */ i(Gi, { ...t, ref: n }) : /* @__PURE__ */ i(Ui, { ...t, ref: n });
});
se.displayName = "internal/Unstyled";
const qi = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function Xi({
  dense: e,
  size: t,
  noPadding: n
}) {
  let r = "8px 12px", o = 12, c, s;
  if (e && (r = "4px 8px", o = 8), t) {
    const l = qi[t];
    r = l.p, o = l.gap, c = l.fz, s = l.lh;
  }
  return n && (r = 0, o = 0), { p: r, gap: o, fz: c, lh: s };
}
function Jr(e) {
  return e ? /* @__PURE__ */ i(
    se,
    {
      as: "span",
      className: Ii.side,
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
const Ar = Li(function({
  className: t,
  bodyClass: n,
  noPadding: r,
  col: o,
  row: c,
  noWrap: s,
  dense: l,
  square: u,
  size: m,
  align: x,
  justify: g,
  children: _,
  leftSection: f,
  rightSection: T,
  style: k,
  ...w
}, M) {
  const A = Xi({ dense: l, size: m, noPadding: r }), B = S(typeof t == "function" ? t({}) : t), O = _ ? /* @__PURE__ */ i(
    se,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: c ? "row" : "column",
      align: x ?? "start",
      justify: g ?? "center",
      flex: "1 1 auto",
      children: _
    }
  ) : null;
  return /* @__PURE__ */ h(
    se,
    {
      ...w,
      ref: M,
      d: "flex",
      wrap: s ? "nowrap" : "wrap",
      dir: o ? "column" : void 0,
      pos: "relative",
      p: A.p,
      gap: A.gap,
      fz: A.fz,
      lh: A.lh,
      className: B || void 0,
      style: { borderRadius: u ? 0 : 4, ...k },
      children: [
        Jr(f),
        O,
        Jr(T)
      ]
    }
  );
});
Ar.displayName = "internal/Sections";
function Ji({
  children: e,
  style: t,
  title: n,
  w: r,
  shadow: o = 12,
  as: c = "div",
  ...s
}) {
  return /* @__PURE__ */ h(
    se,
    {
      ...s,
      as: c,
      d: "flex",
      dir: "column",
      justify: "start",
      gap: 10,
      p: 24,
      w: r ?? "100%",
      bg: "surface",
      c: "var(--dmc-color-text-primary)",
      bd: "1px solid var(--dmc-color-border)",
      style: H(
        {
          boxSizing: "border-box",
          borderRadius: 12,
          boxShadow: o === 0 ? "none" : `0 4px ${o}px var(--dmc-card-shadow-color)`
        },
        t
      ),
      children: [
        n ? /* @__PURE__ */ i(se, { as: "span", fz: 16, c: "secondary", style: { fontWeight: 600 }, children: n }) : null,
        e
      ]
    }
  );
}
const Zi = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" }
};
function Qi(e, t) {
  if (e == null)
    return { variant: "filled", color: t };
  const n = Zi[e];
  return n ? { variant: n.variant, color: n.color } : e === "outline" ? { variant: "outline", color: t } : { variant: e, color: t };
}
function et({
  children: e,
  variant: t = "filled",
  color: n = "primary",
  size: r = "m",
  shape: o = "default",
  block: c = !1,
  flat: s = !1,
  loading: l = !1,
  disabled: u = !1,
  active: m = !1,
  leftSection: x,
  rightSection: g,
  type: _ = "button",
  style: f,
  onClick: T,
  className: k,
  ...w
}) {
  const { variant: M, color: A } = Qi(t, n), B = u || l, O = !e && !!x != !!g, C = O || o === "round", $ = (b) => {
    if (B) {
      b.preventDefault();
      return;
    }
    T == null || T(b);
  };
  return /* @__PURE__ */ i(
    se,
    {
      as: "button",
      type: _,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: C ? 0 : r,
      ...w,
      "data-dmc-size": r,
      "data-color": A,
      className: S(
        "dmc-button",
        `dmc-button--${M}`,
        o !== "default" ? `dmc-button--${o}` : void 0,
        c ? "dmc-button--block" : void 0,
        s ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        m ? "dmc-button--active" : void 0,
        O ? "dmc-button--icon" : void 0,
        k
      ),
      style: f,
      disabled: B,
      "aria-busy": l || void 0,
      "aria-pressed": m || void 0,
      onClick: $,
      children: /* @__PURE__ */ i(
        Ar,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: x,
          rightSection: g,
          style: { padding: 0, borderRadius: 0 },
          children: e
        }
      )
    }
  );
}
const ea = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]), ta = /* @__PURE__ */ new Set(["start", "end", "center", "stretch"]), na = {
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function ra(e) {
  return ea.has(e) ? e : "start";
}
function oa(e) {
  return e === "between" || e === "around" || e === "evenly" ? { alignItems: na[e] } : ta.has(e) ? { align: e } : { align: "stretch" };
}
function js({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: o = "start",
  align: c = "stretch",
  gap: s = 10,
  ...l
}) {
  const u = oa(c);
  return /* @__PURE__ */ i(
    se,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: ra(o),
      align: u.align,
      gap: s,
      w: n ?? "100%",
      c: "primary",
      style: H(
        { boxSizing: "border-box" },
        u.alignItems ? { alignItems: u.alignItems } : void 0,
        t
      ),
      children: e
    }
  );
}
const Mo = {
  "--dmc-color-background": "background",
  "--dmc-color-surface": "surface",
  "--dmc-color-text-primary": "textPrimary",
  "--dmc-color-text-secondary": "textSecondary",
  "--dmc-color-border": "border",
  "--dmc-color-primary": "primary",
  "--dmc-color-secondary": "secondary",
  "--dmc-color-success": "success",
  "--dmc-color-warning": "warning",
  "--dmc-color-error": "error",
  "--dmc-color-toggle-track-off": "toggleTrackOff",
  "--dmc-color-knob": "knob",
  "--dmc-color-input-text-primary": "inputTextPrimary",
  "--dmc-color-input-text-muted": "inputTextMuted",
  "--dmc-color-focus-bg": "focusBg",
  "--dmc-card-shadow-color": "cardShadowColor",
  "--mast-blue": "mastBlue",
  "--mast-yellow": "mastYellow"
}, ia = Object.fromEntries(
  Object.entries(Mo).map(([e, t]) => [t, e])
), aa = {
  ...ia,
  mainBlue1: "--dmc-color-primary",
  textMain: "--dmc-color-text-primary",
  textMuted: "--dmc-color-text-secondary",
  bgCard: "--dmc-color-surface",
  lightGrey: "--dmc-color-border",
  borderInput: "--dmc-color-border"
}, Co = ["xs", "s", "m", "l", "xl"], Be = {
  spacing: "--dmc-spacing",
  padding: "--dmc-padding",
  margin: "--dmc-margin",
  radius: "--dmc-border-radius",
  fontSize: "--dmc-font-size"
}, Eo = {
  "--dmc-font-scale": "fontScale",
  "--dmc-control-min-height": "controlMinHeight",
  "--dmc-control-padding-y": "controlPaddingY",
  "--dmc-control-padding-x": "controlPaddingX",
  "--dmc-control-font-size": "controlFontSize",
  "--dmc-caption-font-size": "captionFontSize",
  "--dmc-chip-padding-y": "chipPaddingY",
  "--dmc-chip-padding-x": "chipPaddingX",
  "--dmc-chip-min-height": "chipMinHeight",
  "--dmc-chip-font-size": "chipFontSize",
  "--dmc-gap": "gap",
  "--dmc-icon-size": "iconSize",
  "--dmc-toggle-track-w": "toggleTrackW",
  "--dmc-toggle-track-h": "toggleTrackH",
  "--dmc-toggle-knob": "toggleKnob",
  "--dmc-toggle-knob-translate": "toggleKnobTranslate",
  "--dmc-keypad-min": "keypadMin"
};
Object.fromEntries(
  Object.entries(Eo).map(([e, t]) => [t, e])
);
function Or(e, t) {
  const n = e.indexOf(t);
  if (n === -1) return "";
  const r = e.indexOf("{", n);
  if (r === -1) return "";
  let o = 0;
  for (let c = r; c < e.length; c++)
    if (e[c] === "{" && (o += 1), e[c] === "}" && (o -= 1, o === 0))
      return e.slice(r + 1, c);
  return "";
}
function ca(e, t) {
  return Or(e, `[data-dmc-theme="${t}"]`);
}
function sa(e) {
  return Or(e, ":root");
}
function Po(e, t) {
  return Or(e, `[data-dmc-size="${t}"]`);
}
function tr(e) {
  const t = {}, n = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    t[r[1]] = r[2].trim();
  return t;
}
function rr(e, t, n = 0) {
  if (n > 8) return e;
  const r = /^var\(\s*(--[\w-]+)\s*\)$/.exec(e);
  if (!r) return e;
  const o = t[r[1]];
  return o === void 0 ? e : rr(o, t, n + 1);
}
function la(e) {
  const t = tr(e), n = {};
  for (const [r, o] of Object.entries(Mo)) {
    const c = t[r];
    c !== void 0 && (n[o] = rr(c, t));
  }
  return n;
}
const da = /\[data-dmc-theme="([^"]+)"\]\s*\{/g;
function ua(e) {
  const t = [];
  let n;
  for (; (n = da.exec(e)) !== null; )
    t.push(n[1]);
  return t;
}
function fa(e) {
  const t = {};
  for (const n of ua(e))
    t[n] = la(ca(e, n));
  return t;
}
function kn() {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}
function Re(e, t) {
  const n = e[t];
  return n === void 0 ? "" : rr(n, e);
}
function ma(e, t) {
  const n = tr(sa(e)), r = kn(), o = kn(), c = kn(), s = kn(), l = kn(), u = Re(n, Be.spacing), m = Re(n, Be.padding), x = Re(n, Be.margin), g = Re(n, Be.radius), _ = Re(n, Be.fontSize);
  r.base = u, r.m = u, o.base = m, o.m = m, c.base = x, c.m = x, s.base = g, s.m = g, l.base = _, l.m = _;
  for (const f of Co) {
    const T = tr(Po(t, f));
    r[f] = Re(T, Be.spacing) || r[f], o[f] = Re(T, Be.padding) || o[f], c[f] = Re(T, Be.margin) || c[f], s[f] = Re(T, Be.radius) || s[f], l[f] = Re(T, Be.fontSize) || l[f];
  }
  return { spacing: r, padding: o, margin: c, radius: s, fontSize: l };
}
function pa(e) {
  const t = tr(e), n = {};
  for (const [r, o] of Object.entries(Eo)) {
    const c = t[r];
    c !== void 0 && (n[o] = rr(c, t));
  }
  return n;
}
function ha(e) {
  const t = {};
  for (const n of Co) {
    const r = pa(Po(e, n));
    t[n] = r;
  }
  return t;
}
const Lo = `/* Единственный источник литералов тем: CSS (dmc-*) и JS (useTheme / themes) читают отсюда. */\r
\r
:root {\r
  --dmc-font-family: "Inter", sans-serif;\r
  /* Дефолт = size m; переопределяется на [data-dmc-size] в scale.css */\r
  --dmc-spacing: 16px;\r
  --dmc-padding: var(--dmc-spacing);\r
  --dmc-margin: var(--dmc-spacing);\r
  --dmc-border-radius: 8px;\r
  --dmc-font-size: 16px;\r
}\r
\r
[data-dmc-theme="light"] {\r
  --main-blue-1: #2196f3;\r
  --mast-blue: #236192;\r
  --mast-yellow: #f0b323;\r
  --error: #df2727;\r
\r
  --dmc-color-primary: #2196f3;\r
  --dmc-color-secondary: #236192;\r
  --dmc-color-success: #24bd2c;\r
  --dmc-color-warning: #f0b323;\r
  --dmc-color-error: #df2727;\r
\r
  --dmc-color-text-primary: #1e293b;\r
  --dmc-color-text-secondary: #64748b;\r
  --dmc-color-text-success: #ffffff;\r
  --dmc-color-text-warning: #ffffff;\r
  --dmc-color-text-error: #ffffff;\r
 \r
\r
  --dmc-color-background: #ffffff;\r
  --dmc-color-surface: #ffffff;\r
  \r
  --dmc-color-border: #e2e8f0;\r
  --dmc-color-toggle-track-off: #cbd5e1;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #1e293b;\r
  --dmc-color-input-text-muted: #64748b;\r
  --dmc-color-focus-bg: #f0f7ff;\r
  --dmc-color-chip-idle-border: #cbd5e1;\r
  --dmc-color-chip-idle-text: #1e293b;\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.15);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.25);\r
  --lgt-grey-border: 1px solid #0000001f;\r
}\r
\r
[data-dmc-theme="dark"] {\r
  --main-blue-1: #2196f3;\r
  --mast-blue: #236192;\r
  --mast-yellow: #f0b323;\r
  --error: #f87171;\r
\r
  --dmc-color-primary: #2196f3;\r
  --dmc-color-secondary: #236192;\r
  --dmc-color-success: #24bd2c;\r
  --dmc-color-warning: #f0b323;\r
  --dmc-color-error: #f87171;\r
\r
  --dmc-color-text-primary: rgb(233, 233, 233);\r
  --dmc-color-text-secondary: rgb(233, 233, 233);\r
  --dmc-color-text-success: #ffffff;\r
  --dmc-color-text-warning: #ffffff;\r
  --dmc-color-text-error: #ffffff;\r
\r
  --dmc-color-background: #121212;\r
  --dmc-color-surface: #1e1e1e;\r
  \r
  --dmc-color-border: #383838;\r
  --dmc-color-toggle-track-off: #475569;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #ffffff;\r
  --dmc-color-input-text-muted: #b3b3b3;\r
  --dmc-color-focus-bg: #1e3a5f;\r
  --dmc-color-chip-idle-border: #475569;\r
  --dmc-color-chip-idle-text: rgb(233, 233, 233);\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.25);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.45);\r
  --lgt-grey-border: 1px solid #0000001f;\r
}\r
\r
[data-dmc-theme="gray"] {\r
  --main-blue-1: #2196f3;\r
  --mast-blue: #236192;\r
  --mast-yellow: #f0b323;\r
  --error: #fca5a5;\r
\r
  --dmc-color-primary: #2196f3;\r
  --dmc-color-secondary: #236192;\r
  --dmc-color-success: #24bd2c;\r
  --dmc-color-warning: #f0b323;\r
  --dmc-color-error: #fca5a5;\r
\r
  --dmc-color-text-primary: #f8fafc;\r
  --dmc-color-text-secondary: #e2e8f0;\r
  --dmc-color-text-success: #ffffff;\r
  --dmc-color-text-warning: #ffffff;\r
  --dmc-color-text-error: #ffffff;\r
  \r
  --dmc-color-background: #3c3c3d;\r
  --dmc-color-surface: #94a3b8;\r
  \r
  --dmc-color-border: #475569;\r
  --dmc-color-toggle-track-off: #475569;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #ffffff;\r
  --dmc-color-input-text-muted: #cbd5e1;\r
  --dmc-color-focus-bg: #334155;\r
  --dmc-color-chip-idle-border: #475569;\r
  --dmc-color-chip-idle-text: #f8fafc;\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.22);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.35);\r
  --lgt-grey-border: 1px solid #0000001f;\r
}\r
`, Ao = `/* Size scale: data-dmc-size on component roots — фиксированные --dmc-* без суффиксов */\r
\r
[data-dmc-size="xs"] {\r
  --dmc-spacing: 8px;\r
  --dmc-padding: var(--dmc-spacing);\r
  --dmc-margin: var(--dmc-spacing);\r
  --dmc-border-radius: 4px;\r
  --dmc-font-size: 14px;\r
  --dmc-font-scale: 0.85;\r
  --dmc-control-min-height: 34px;\r
  --dmc-control-padding-y: 7px;\r
  --dmc-control-padding-x: 10px;\r
  --dmc-control-font-size: 12px;\r
  --dmc-caption-font-size: 10px;\r
  --dmc-chip-padding-y: 7px;\r
  --dmc-chip-padding-x: 12px;\r
  --dmc-chip-min-height: 26px;\r
  --dmc-chip-font-size: 12px;\r
  --dmc-gap: 7px;\r
  --dmc-icon-size: 17px;\r
  --dmc-toggle-track-w: 31px;\r
  --dmc-toggle-track-h: 17px;\r
  --dmc-toggle-knob: 13px;\r
  --dmc-toggle-knob-translate: 14px;\r
  --dmc-keypad-min: 31px;\r
}\r
\r
[data-dmc-size="s"] {\r
  --dmc-spacing: 12px;\r
  --dmc-padding: var(--dmc-spacing);\r
  --dmc-margin: var(--dmc-spacing);\r
  --dmc-border-radius: 6px;\r
  --dmc-font-size: 14px;\r
  --dmc-font-scale: 0.92;\r
  --dmc-control-min-height: 37px;\r
  --dmc-control-padding-y: 7px;\r
  --dmc-control-padding-x: 11px;\r
  --dmc-control-font-size: 13px;\r
  --dmc-caption-font-size: 11px;\r
  --dmc-chip-padding-y: 7px;\r
  --dmc-chip-padding-x: 13px;\r
  --dmc-chip-min-height: 28px;\r
  --dmc-chip-font-size: 13px;\r
  --dmc-gap: 7px;\r
  --dmc-icon-size: 18px;\r
  --dmc-toggle-track-w: 33px;\r
  --dmc-toggle-track-h: 18px;\r
  --dmc-toggle-knob: 14px;\r
  --dmc-toggle-knob-translate: 15px;\r
  --dmc-keypad-min: 33px;\r
}\r
\r
[data-dmc-size="m"] {\r
  --dmc-spacing: 16px;\r
  --dmc-padding: var(--dmc-spacing);\r
  --dmc-margin: var(--dmc-spacing);\r
  --dmc-border-radius: 8px;\r
  --dmc-font-size: 16px;\r
  --dmc-font-scale: 1;\r
  --dmc-control-min-height: 40px;\r
  --dmc-control-padding-y: 8px;\r
  --dmc-control-padding-x: 12px;\r
  --dmc-control-font-size: 14px;\r
  --dmc-caption-font-size: 12px;\r
  --dmc-chip-padding-y: 8px;\r
  --dmc-chip-padding-x: 14px;\r
  --dmc-chip-min-height: 30px;\r
  --dmc-chip-font-size: 14px;\r
  --dmc-gap: 8px;\r
  --dmc-icon-size: 20px;\r
  --dmc-toggle-track-w: 36px;\r
  --dmc-toggle-track-h: 20px;\r
  --dmc-toggle-knob: 16px;\r
  --dmc-toggle-knob-translate: 16px;\r
  --dmc-keypad-min: 36px;\r
}\r
\r
[data-dmc-size="l"] {\r
  --dmc-spacing: 24px;\r
  --dmc-padding: var(--dmc-spacing);\r
  --dmc-margin: var(--dmc-spacing);\r
  --dmc-border-radius: 12px;\r
  --dmc-font-size: 18px;\r
  --dmc-font-scale: 1.08;\r
  --dmc-control-min-height: 43px;\r
  --dmc-control-padding-y: 9px;\r
  --dmc-control-padding-x: 13px;\r
  --dmc-control-font-size: 15px;\r
  --dmc-caption-font-size: 13px;\r
  --dmc-chip-padding-y: 9px;\r
  --dmc-chip-padding-x: 15px;\r
  --dmc-chip-min-height: 32px;\r
  --dmc-chip-font-size: 15px;\r
  --dmc-gap: 9px;\r
  --dmc-icon-size: 22px;\r
  --dmc-toggle-track-w: 39px;\r
  --dmc-toggle-track-h: 22px;\r
  --dmc-toggle-knob: 18px;\r
  --dmc-toggle-knob-translate: 17px;\r
  --dmc-keypad-min: 39px;\r
}\r
\r
[data-dmc-size="xl"] {\r
  --dmc-spacing: 32px;\r
  --dmc-padding: var(--dmc-spacing);\r
  --dmc-margin: var(--dmc-spacing);\r
  --dmc-border-radius: 16px;\r
  --dmc-font-size: 20px;\r
  --dmc-font-scale: 1.16;\r
  --dmc-control-min-height: 46px;\r
  --dmc-control-padding-y: 9px;\r
  --dmc-control-padding-x: 14px;\r
  --dmc-control-font-size: 16px;\r
  --dmc-caption-font-size: 14px;\r
  --dmc-chip-padding-y: 9px;\r
  --dmc-chip-padding-x: 16px;\r
  --dmc-chip-min-height: 35px;\r
  --dmc-chip-font-size: 16px;\r
  --dmc-gap: 9px;\r
  --dmc-icon-size: 23px;\r
  --dmc-toggle-track-w: 42px;\r
  --dmc-toggle-track-h: 23px;\r
  --dmc-toggle-knob: 19px;\r
  --dmc-toggle-knob-translate: 19px;\r
  --dmc-keypad-min: 42px;\r
}\r
`, ga = 4, hr = fa(Lo);
function ba(e, t = 12) {
  if (t === 0) return "none";
  const n = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${ga}px ${t}px ${n}`;
}
function ya(e) {
  var t;
  return {
    ...e,
    cardShadow: ba(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: `1px solid ${e.border}`,
    lightGrey: ((t = hr.light) == null ? void 0 : t.border) ?? e.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function va() {
  const e = {};
  for (const t of Object.keys(hr))
    e[t] = ya(hr[t]);
  return e;
}
const an = va();
var yo;
const Ks = ((yo = an.light) == null ? void 0 : yo.primary) ?? "#2196f3";
var vo;
const Ys = ((vo = an.light) == null ? void 0 : vo.border) ?? "#e2e8f0", xa = [
  { value: "system", label: "Системная" },
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function _a(e) {
  return e && Object.hasOwn(an, e) ? an[e] : an.light;
}
const Sn = ma(Lo, Ao), Ir = ha(Ao), Oo = "(prefers-color-scheme: dark)";
function ka() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? "light" : window.matchMedia(Oo).matches ? "dark" : "light";
}
function Sa(e, t) {
  return e === "system" ? t : e;
}
function wa(e, t) {
  if (e === t)
    return !0;
  if (!e || !t)
    return !1;
  const n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length)
    return !1;
  for (const o of r)
    if (e[o] !== t[o])
      return !1;
  return !0;
}
function Ta(e, t) {
  const n = Sa(e.preference, e.systemTheme), r = _a(n);
  return {
    theme: n,
    preference: e.preference,
    setTheme: t,
    colors: e.colorOverride ? { ...r, ...e.colorOverride } : r,
    spacing: Sn.spacing,
    padding: Sn.padding,
    margin: Sn.margin,
    radius: Sn.radius,
    fontSize: Sn.fontSize,
    sizes: Ir
  };
}
const Io = () => ({
  preference: "light",
  systemTheme: ka(),
  colorOverride: void 0
});
let ee = Io(), rn = { controlled: !1 }, Nn = null;
const gr = /* @__PURE__ */ new Set();
let Gn = !1, wn = 0, Et = 0, Lt = null, cn = null;
function Mn() {
  Nn = null;
  for (const e of gr)
    e();
}
function Na() {
  typeof window > "u" || typeof window.matchMedia != "function" || Lt || (Lt = window.matchMedia(Oo), cn = () => {
    const e = Lt.matches ? "dark" : "light";
    ee.systemTheme !== e && (ee = { ...ee, systemTheme: e }, Mn());
  }, cn(), Lt.addEventListener("change", cn));
}
function cr() {
  Lt && cn && Lt.removeEventListener("change", cn), Lt = null, cn = null;
}
function Ma(e) {
  var n;
  const t = typeof e == "function" ? e(ee.preference) : e;
  !rn.controlled && ee.preference !== t && (ee = { ...ee, preference: t }, Mn()), (n = rn.onThemeChange) == null || n.call(rn, t);
}
const Ca = (e) => {
  Ma(e);
};
function Zr() {
  ee = Io(), rn = { controlled: !1 }, Gn = !1, Nn = null;
}
function Qr() {
  return Nn || (Nn = Ta(ee, Ca)), Nn;
}
const tt = {
  subscribe(e) {
    return gr.add(e), () => {
      gr.delete(e);
    };
  },
  getSnapshot() {
    return Qr();
  },
  getServerSnapshot() {
    return Qr();
  },
  getColorOverride() {
    return ee.colorOverride;
  },
  syncController(e) {
    const t = e.theme !== void 0;
    rn = {
      controlled: t,
      onThemeChange: e.onThemeChange
    };
    let n = !1;
    t ? (ee.preference !== e.theme && (ee = { ...ee, preference: e.theme }, n = !0), Gn = !0) : Gn || (ee = { ...ee, preference: e.defaultTheme ?? "light" }, Gn = !0, n = !0), wa(ee.colorOverride, e.colors) || (ee = { ...ee, colorOverride: e.colors }, n = !0), n && Mn();
  },
  ensureSystemListener() {
    Et += 1, Et === 1 && Na();
  },
  releaseSystemListener() {
    Et <= 0 || (Et -= 1, Et === 0 && cr());
  },
  incProvider() {
    wn += 1;
  },
  decProvider() {
    wn <= 0 || (wn -= 1, wn === 0 && (Et = 0, cr(), Zr(), Mn()));
  },
  /** Только для unit-тестов. */
  resetForTests() {
    Et = 0, cr(), wn = 0, Zr(), Mn();
  }
}, eo = 24, zr = 1, zo = "topRight", Do = "top", Ea = [
  "top",
  "topLeft",
  "topRight",
  "bottom",
  "bottomLeft",
  "bottomRight",
  "center",
  "centerLeft",
  "centerRight"
], Pa = [
  "top",
  "bottom",
  "center",
  "centerLeft",
  "centerRight"
];
function Dr() {
  return {
    notification: { placement: zo },
    message: { placement: Do, maxCount: zr }
  };
}
function La(e, t) {
  return e ?? t.placement ?? zo;
}
function Aa(e, t) {
  return e ?? t.placement ?? Do;
}
function Oa(e) {
  return e === "top" || e.startsWith("top");
}
function Ia(e) {
  return e === "bottom" || e.startsWith("bottom");
}
function za(e) {
  return e === "center" || e.startsWith("center");
}
function to(e, t) {
  return za(e) ? {} : Oa(e) ? { top: t.top ?? eo, bottom: void 0 } : Ia(e) ? { bottom: t.bottom ?? eo, top: void 0 } : {};
}
const Da = [], Fa = [];
let ye = [], ne = [], br = 0, qn = !1, ae = Dr();
const Pt = /* @__PURE__ */ new Map(), Oe = /* @__PURE__ */ new Map(), Xn = /* @__PURE__ */ new Map(), yr = /* @__PURE__ */ new Set();
function $e(e) {
  const t = Xn.get(e);
  if (t)
    for (const n of t)
      n();
}
function sr() {
  for (const e of yr)
    e();
}
function Fo() {
  return br += 1, br;
}
function At(e) {
  var t;
  (t = e == null ? void 0 : e.onClose) == null || t.call(e);
}
function Pn(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function lr(e) {
  const t = ye.find((n) => n._messageId === e);
  t && (Pn(t, Pt), At(t), ye = ye.filter((n) => n._messageId !== e), $e("notification"));
}
function Kn(e) {
  const t = ne.find((n) => n._messageId === e);
  t && (Pn(t, Oe), At(t), ne = ne.filter((n) => n._messageId !== e), $e("message"));
}
function Ba() {
  const e = ae.notification.maxCount;
  if (e == null || e <= 0)
    return;
  const t = new Set(ye.map((r) => r._placement));
  let n = ye;
  for (const r of t) {
    const o = n.filter((l) => l._placement === r);
    if (o.length <= e)
      continue;
    const c = o.slice(0, o.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Pn(l, Pt), At(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  ye = n;
}
function no() {
  const e = ae.message.maxCount ?? zr;
  if (e <= 0)
    return;
  const t = new Set(ne.map((r) => r._placement));
  let n = ne;
  for (const r of t) {
    const o = n.filter((l) => l._placement === r);
    if (o.length <= e)
      continue;
    const c = o.slice(0, o.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Pn(l, Oe), At(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  ne = n;
}
function Ra(e, t) {
  const n = La(
    t == null ? void 0 : t.placement,
    ae.notification
  );
  return {
    ...e,
    _messageId: Fo(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function dr(e, t) {
  const n = Aa(t == null ? void 0 : t.placement, ae.message);
  return {
    ...e,
    _messageId: Fo(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function ur(e) {
  var t;
  qn || typeof process < "u" && ((t = process.env) == null ? void 0 : t.NODE_ENV) !== "production" && console.warn(
    `[dmc-ui] ${e} вызван до mount FeedbackHost (ThemeProvider); событие буферизуется в store.`
  );
}
const Y = {
  subscribe(e, t) {
    let n = Xn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Xn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Xn.delete(e);
    };
  },
  subscribeConfig(e) {
    return yr.add(e), () => {
      yr.delete(e);
    };
  },
  getConfigSnapshot() {
    return ae;
  },
  patchNotificationConfig(e) {
    ae = {
      ...ae,
      notification: {
        ...ae.notification,
        ...e,
        placement: e.placement ?? ae.notification.placement
      }
    }, sr();
  },
  patchMessageConfig(e) {
    ae = {
      ...ae,
      message: {
        ...ae.message,
        ...e,
        placement: e.placement ?? ae.message.placement,
        maxCount: e.maxCount ?? ae.message.maxCount
      }
    }, sr();
  },
  getNotificationSnapshot() {
    return ye;
  },
  getMessageSnapshot() {
    return ne;
  },
  setHostReady(e) {
    qn = e;
  },
  isHostReady() {
    return qn;
  },
  pushNotification(e, t) {
    if (ur("notification"), t != null && t.key) {
      const r = Pt.get(t.key);
      r != null && lr(r);
    }
    const n = Ra(e, t);
    return t != null && t.key && Pt.set(t.key, n._messageId), ye = [...ye, n], Ba(), $e("notification"), n._messageId;
  },
  removeNotification(e) {
    ye.every((t) => t._messageId !== e) || lr(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of ye)
        At(n);
      ye = [], Pt.clear(), $e("notification");
      return;
    }
    const t = Pt.get(e);
    t != null && lr(t);
  },
  clearNotifications() {
    Y.destroyNotification();
  },
  replaceMessage(e, t) {
    if (ur("message"), t != null && t.key) {
      const r = Oe.get(t.key);
      r != null && Kn(r);
      const o = dr(e, t);
      return Oe.set(t.key, o._messageId), ne = [...ne, o], no(), $e("message"), o._messageId;
    }
    for (const r of ne)
      Pn(r, Oe), At(r);
    Oe.clear();
    const n = dr(e, t);
    return ne = [n], $e("message"), n._messageId;
  },
  showMessage(e, t) {
    if (ur("message"), t != null && t.key) {
      const r = Oe.get(t.key);
      r != null && Kn(r);
    }
    const n = dr(e, t);
    return t != null && t.key && Oe.set(t.key, n._messageId), ne = [...ne, n], no(), $e("message"), n._messageId;
  },
  removeMessage(e) {
    ne.every((t) => t._messageId !== e) || Kn(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of ne)
        At(n);
      ne = [], Oe.clear(), $e("message");
      return;
    }
    const t = Oe.get(e);
    t != null && Kn(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    ye = [], ne = [], br = 0, qn = !1, Pt.clear(), Oe.clear(), ae = Dr(), $e("notification"), $e("message"), sr();
  }
};
function $a() {
  const e = J(
    (r) => Y.subscribe("notification", r),
    []
  ), t = J(() => Y.getNotificationSnapshot(), []), n = J(() => Da, []);
  return ln(e, t, n);
}
function Ha() {
  const e = J(
    (r) => Y.subscribe("message", r),
    []
  ), t = J(() => Y.getMessageSnapshot(), []), n = J(() => Fa, []);
  return ln(e, t, n);
}
const Wa = Dr();
function ja() {
  const e = J(
    (r) => Y.subscribeConfig(r),
    []
  ), t = J(() => Y.getConfigSnapshot(), []), n = J(() => Wa, []);
  return ln(e, t, n);
}
const Bo = wr(null);
function Ro() {
  return Nr(Bo);
}
function Ka({
  children: e,
  color: t = "primary",
  icon: n,
  showIcon: r,
  loading: o = !1,
  life: c,
  sticky: s = !1,
  onClose: l,
  onClick: u,
  pauseOnHover: m = !1,
  showProgress: x = !1,
  style: g,
  _messageId: _
}) {
  const f = Ro(), T = J(() => {
    _ != null && (f == null || f.remove(_)), l == null || l();
  }, [_, l, f]), { visible: k, progressRatio: w, handlePause: M, handleResume: A, showProgressBar: B } = Pr({
    life: c,
    sticky: s,
    pauseOnHover: m,
    showProgress: x,
    onDismiss: T
  });
  if (!k)
    return null;
  const O = r ?? (n == null && !o), C = o ? /* @__PURE__ */ i(Lr, { size: 18, thickness: 4 }) : n || (O ? /* @__PURE__ */ i(Er, { color: t }) : null);
  return /* @__PURE__ */ h(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: S("dmc-message", B ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: H(g, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: M,
      onMouseLeave: A,
      children: [
        C ? /* @__PURE__ */ i("div", { className: "dmc-message__icon", children: C }) : null,
        /* @__PURE__ */ i("div", { className: "dmc-message__content", children: e }),
        B ? /* @__PURE__ */ i(
          Cr,
          {
            ratio: w,
            color: t,
            trackClassName: "dmc-message__progress-track",
            barClassName: "dmc-message__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function Ya({
  onClick: e,
  label: t,
  className: n
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: S("dmc-feedback-close-btn", n),
      "aria-label": t,
      title: t,
      onClick: e,
      children: /* @__PURE__ */ i("svg", { width: "14", height: "14", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ i(
        "path",
        {
          d: "M4 4l8 8M12 4l-8 8",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round"
        }
      ) })
    }
  );
}
function Va({
  title: e,
  children: t,
  action: n,
  color: r = "primary",
  icon: o,
  showIcon: c,
  closable: s = !0,
  loading: l = !1,
  life: u,
  sticky: m = !1,
  onClose: x,
  onClick: g,
  pauseOnHover: _ = !1,
  showProgress: f = !1,
  style: T,
  _messageId: k
}) {
  const w = Ro(), M = J(() => {
    k != null && (w == null || w.remove(k)), x == null || x();
  }, [k, x, w]), { visible: A, dismiss: B, progressRatio: O, handlePause: C, handleResume: $, showProgressBar: b } = Pr({
    life: u,
    sticky: m,
    pauseOnHover: _,
    showProgress: f,
    onDismiss: M
  });
  if (!A)
    return null;
  const V = c ?? (o == null && !l), re = s || k != null && w != null, U = l ? /* @__PURE__ */ i(Lr, { size: 18, thickness: 4 }) : o || (V ? /* @__PURE__ */ i(Er, { color: r }) : null);
  return /* @__PURE__ */ h(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: S(
        "dmc-notification",
        b ? "dmc-notification--with-progress" : void 0
      ),
      "data-color": r,
      style: H(T, g ? { cursor: "pointer" } : void 0),
      onClick: g,
      onMouseEnter: C,
      onMouseLeave: $,
      children: [
        U ? /* @__PURE__ */ i("div", { className: "dmc-notification__icon", children: U }) : null,
        /* @__PURE__ */ h("div", { className: "dmc-notification__body", children: [
          e ? /* @__PURE__ */ i("div", { className: "dmc-notification__title", children: e }) : null,
          t ? /* @__PURE__ */ i("div", { className: "dmc-notification__description", children: t }) : null,
          n ? /* @__PURE__ */ i(
            "div",
            {
              className: "dmc-notification__action",
              onClick: (q) => {
                q.stopPropagation();
              },
              children: n
            }
          ) : null
        ] }),
        re ? /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-notification__close",
            onClick: (q) => {
              q.stopPropagation();
            },
            children: /* @__PURE__ */ i(Ya, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        b ? /* @__PURE__ */ i(
          Cr,
          {
            ratio: O,
            color: r,
            trackClassName: "dmc-notification__progress-track",
            barClassName: "dmc-notification__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function Ua(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function Ga(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function ro({
  channel: e,
  placement: t,
  items: n,
  remove: r,
  offsetStyle: o
}) {
  const c = nt(() => ({ remove: r }), [r]);
  if (n.length === 0)
    return null;
  const s = e === "message" ? `dmc-feedback-host--message-${t}` : `dmc-feedback-host--${t}`;
  return /* @__PURE__ */ i(
    "div",
    {
      className: S(
        "dmc-feedback-host",
        e === "notification" ? "dmc-feedback-host--notification" : "dmc-feedback-host--message",
        s,
        t === "bottom" || t === "bottomLeft" || t === "bottomRight" ? "dmc-feedback-host--from-bottom" : void 0
      ),
      style: o,
      "aria-live": "polite",
      children: /* @__PURE__ */ i(Bo.Provider, { value: c, children: e === "message" ? n.map((u) => /* @__PURE__ */ i(Ka, { ...Ua(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ i(Va, { ...Ga(u) }, u._messageId)) })
    }
  );
}
function qa() {
  const e = $a(), t = Ha(), n = ja();
  return Ot(() => (Y.setHostReady(!0), () => {
    Y.setHostReady(!1);
  }), []), /* @__PURE__ */ h(Cn, { children: [
    Ea.map((r) => /* @__PURE__ */ i(
      ro,
      {
        channel: "notification",
        placement: r,
        items: e.filter((o) => o._placement === r),
        remove: (o) => Y.removeNotification(o),
        offsetStyle: to(r, n.notification)
      },
      `notification-${r}`
    )),
    Pa.map((r) => /* @__PURE__ */ i(
      ro,
      {
        channel: "message",
        placement: r,
        items: t.filter((o) => o._placement === r),
        remove: (o) => Y.removeMessage(o),
        offsetStyle: to(r, n.message)
      },
      `message-${r}`
    ))
  ] });
}
function he() {
  return ln(
    tt.subscribe,
    tt.getSnapshot,
    tt.getServerSnapshot
  );
}
function Xa(e) {
  const t = {};
  if (e)
    for (const [n, r] of Object.entries(e)) {
      if (r == null || r === "") continue;
      const o = aa[n];
      o && (t[o] = String(r));
    }
  return t;
}
function Vs({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light",
  colors: o
}) {
  tt.syncController({
    theme: t,
    defaultTheme: r,
    onThemeChange: n,
    colors: o
  });
  const { theme: c, preference: s } = he(), l = tt.getColorOverride();
  Ot(() => (tt.incProvider(), () => {
    tt.decProvider();
  }), []), Ot(() => {
    if (s === "system")
      return tt.ensureSystemListener(), () => {
        tt.releaseSystemListener();
      };
  }, [s]);
  const u = nt(
    () => Xa(l),
    [c, l]
  );
  return /* @__PURE__ */ h("div", { className: "dmc-root", "data-dmc-theme": c, style: u, children: [
    e,
    /* @__PURE__ */ i(qa, {})
  ] });
}
const $o = ["xs", "s", "m", "l", "xl"];
function me(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const pe = Ir.m, Us = {
  controlMinHeight: me(pe.controlMinHeight),
  controlPaddingY: me(pe.controlPaddingY),
  controlPaddingX: me(pe.controlPaddingX),
  controlFontSize: me(pe.controlFontSize),
  captionFontSize: me(pe.captionFontSize),
  chipPaddingY: me(pe.chipPaddingY),
  chipPaddingX: me(pe.chipPaddingX),
  chipMinHeight: me(pe.chipMinHeight),
  groupGap: me(pe.gap),
  toggleTrackW: me(pe.toggleTrackW),
  toggleTrackH: me(pe.toggleTrackH),
  toggleKnob: me(pe.toggleKnob),
  toggleKnobTranslate: me(pe.toggleKnobTranslate),
  iconSize: me(pe.iconSize)
}, Ho = $o.reduce(
  (e, t) => {
    var n;
    return e[t] = Number.parseFloat(((n = Ir[t]) == null ? void 0 : n.fontScale) ?? "1") || 1, e;
  },
  {}
);
function It(e) {
  return $o.includes(e ?? "") ? e : "m";
}
function Gs(e) {
  return Ho[It(e)];
}
function qs(e, t) {
  return Math.round(e * Ho[It(t)]);
}
const Xs = an.light, oo = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function Ja(e) {
  return `(max-width: ${e in oo ? oo[e] : e})`;
}
function bt(e, t) {
  return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
function sn(e, t) {
  const n = e[t];
  return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
}
function fr(e) {
  return !!e && !e.startsWith(".");
}
function mr(e, t) {
  return {
    field: e.field,
    header: e.header ?? e.field,
    source: e,
    segmentId: t
  };
}
function Za(e) {
  return Wo(e).flatMap((t) => t.leaves);
}
function Wo(e) {
  const t = [];
  return e.forEach((n, r) => {
    const o = n.nested.filter((s) => fr(s.field)), c = n.nested.filter((s) => !fr(s.field));
    if (o.length > 0) {
      const s = n.field ?? `group:${r}:${bt(n.header, String(r))}`;
      t.push({
        id: s,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: o.map((l) => mr(l, s)),
        subheaders: []
      });
      return;
    }
    if (n.field && c.length > 0) {
      t.push({
        id: n.field,
        kind: "split",
        header: n.header ?? n.field,
        source: n,
        leaves: [mr(n, n.field)],
        subheaders: c.map((s) => s.header ?? s.field ?? "")
      });
      return;
    }
    fr(n.field) && t.push({
      id: n.field,
      kind: "leaf",
      header: n.header ?? n.field,
      source: n,
      leaves: [mr(n, n.field)],
      subheaders: []
    });
  }), t;
}
function Jn(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function io(e, t, n) {
  const r = new Map(e.map((s) => [s.id, s])), o = t.filter((s) => r.has(s)), c = e.map((s) => s.id).filter((s) => !o.includes(s));
  return [...o, ...c].map((s) => {
    const l = r.get(s);
    return l.kind !== "group" ? l : { ...l, leaves: ec(l.leaves, n) };
  });
}
function Qa(e, t) {
  return e.flatMap((n) => {
    var o;
    if (n.kind === "split") {
      const c = (o = n.leaves[0]) == null ? void 0 : o.field;
      return !c || t.includes(c) ? [] : [n];
    }
    const r = n.leaves.filter((c) => !t.includes(c.field));
    return r.length === 0 ? [] : [{ ...n, leaves: r }];
  });
}
function ec(e, t) {
  const n = new Map(e.map((c) => [c.field, c])), r = t.filter((c) => n.has(c)), o = e.map((c) => c.field).filter((c) => !r.includes(c));
  return [...r, ...o].map((c) => n.get(c));
}
function tc(e, t) {
  const n = e.filter((s) => s.source.actions), r = n.filter((s) => (s.source.actionsAt ?? t) === "start"), o = n.filter((s) => (s.source.actionsAt ?? t) === "end");
  return { dataLeaves: e.filter((s) => !s.source.actions), actionLeavesStart: r, actionLeavesEnd: o };
}
function jo(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function nc(e) {
  return jo(e).reduce((t, n) => t + Jn(n), 0);
}
const Ko = 80;
function rc(e, t, n, r = Ko) {
  const o = e - r, c = t - r, s = Math.max(-o, Math.min(n, c));
  return {
    width: e + s,
    nextWidth: t - s
  };
}
const Yo = "dmc-data-table-column";
function Fr(e) {
  return null;
}
Fr.displayName = Yo;
function Vo(e) {
  const t = [];
  return Mr.forEach(e, (n) => {
    if (!yt(n) || n.type.displayName !== Yo && n.type !== Fr) return;
    const o = n.props;
    t.push({ ...o, nested: Vo(o.children) });
  }), t;
}
function ao(e) {
  return /[",\n;]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
}
function oc(e, t) {
  const n = t.map((o) => ao(bt(o.header, o.field))).join(","), r = e.map((o) => t.map((c) => ao(sn(o, c.field))).join(","));
  return [n, ...r].join(`
`);
}
function Yn(e) {
  return e && Uo(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function Uo(e) {
  return !e || Array.isArray(e) || typeof e != "object" || !("op" in e) ? !1 : e.op === "gt" || e.op === "lt" || e.op === "gte" || e.op === "lte" || e.op === "eq";
}
function ic(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : "op" in e && "value" in e ? String(e.value).trim() === "" : Object.keys(e).length === 0;
}
function ac(e, t, n, r) {
  var c, s;
  if (n.onFilter) return n.onFilter(r, t);
  const o = ((c = n.filter) == null ? void 0 : c.type) ?? "search";
  if (o === "search" || typeof r == "string") {
    const l = typeof r == "string" ? r.trim() : "";
    return (((s = n.filter) == null ? void 0 : s.type) === "search" ? n.filter.operator ?? "contains" : "contains") === "equals" ? e === l : e.toLowerCase().includes(l.toLowerCase());
  }
  if (o === "compare" && Uo(r)) {
    const l = Number(e), u = Number(r.value);
    if (!Number.isFinite(l) || !Number.isFinite(u)) return !1;
    switch (r.op) {
      case "gt":
        return l > u;
      case "lt":
        return l < u;
      case "gte":
        return l >= u;
      case "lte":
        return l <= u;
      case "eq":
        return l === u;
      default:
        return r.op;
    }
  }
  if (o === "select" && Array.isArray(r)) {
    const l = t[n.field ?? ""];
    return r.some((u) => u === l || String(u) === e);
  }
  return !0;
}
function cc(e, t, n) {
  const r = t.filter((o) => {
    if (!o.field) return !1;
    const c = n[o.field];
    return c != null && !ic(c);
  });
  return r.length === 0 ? e : e.filter(
    (o) => r.every(
      (c) => ac(sn(o.row, c.field), o.row, c, n[c.field])
    )
  );
}
function vr(e, t, n = 0) {
  if (t.length === 0)
    return e.map((s) => ({
      data: s.row,
      index: s.index,
      isParent: !1,
      isChildren: n > 0,
      nodes: [],
      groupLevel: n,
      expandKey: String(s.index)
    }));
  const [r, ...o] = t, c = /* @__PURE__ */ new Map();
  for (const s of e) {
    const l = sn(s.row, r), u = c.get(l);
    u ? u.push(s) : c.set(l, [s]);
  }
  return [...c.entries()].map(([s, l]) => ({
    data: l[0].row,
    index: `g:${r}:${s}`,
    isParent: !0,
    isChildren: n > 0,
    nodes: vr(l, o, n + 1),
    groupLevel: n,
    expandKey: `${r}:${s}`,
    label: s
  }));
}
function on(e) {
  return e.flatMap((t) => t.isParent ? on(t.nodes) : [t]);
}
function sc(e, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!e) return "inline";
  const r = t.find((o) => o.field === e);
  return r != null && r.source.group && r.source.grouped ? "nested-table" : "inline";
}
const lc = 16;
function dc(e) {
  return { level: Math.max(0, e) };
}
function uc(e, t) {
  return e <= 0 || t < 0 ? 0 : Math.max(0, e - t);
}
function fc(e, t) {
  const n = uc(e, t);
  return n > 0 ? 8 + n * lc : 0;
}
function Js(e, t, n = "start", r = "grouped") {
  if (t < 0 || e <= 0)
    return { padStart: 0, padEnd: 0, nestedColspan: Math.max(e, 0), leafOffset: 0 };
  const o = r === "group" ? t + 1 : t, c = Math.min(Math.max(o, 0), e), s = e - c;
  return n === "end" ? { padStart: 0, padEnd: c, nestedColspan: s, leafOffset: c } : { padStart: c, padEnd: 0, nestedColspan: s, leafOffset: c };
}
function mc(e, t, n) {
  const r = n > 0 ? n : e.length || 1, o = Math.max(0, t - 1) * r;
  return e.slice(o, o + r);
}
function pc(e, t, n, r) {
  const o = Math.max(0, Math.floor(t / r) - 2), c = Math.ceil(n / r) + 4, s = e.slice(o, o + c);
  return {
    items: s,
    padTop: o * r,
    padBottom: Math.max(0, (e.length - o - s.length) * r)
  };
}
function hc(e, t) {
  const n = Number(e), r = Number(t);
  return e !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(r) ? n - r : e.localeCompare(t, "ru");
}
function gc(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, o) => {
    for (const c of t) {
      const s = hc(sn(r.row, c.key), sn(o.row, c.key));
      if (s !== 0) return c.descending ? -s : s;
    }
    return 0;
  }), n;
}
function bc(e, t, n) {
  const r = e.findIndex((c) => c.key === t);
  if (r < 0) {
    const c = { key: t, descending: !1 };
    return n ? [...e, c] : [c];
  }
  if (!e[r].descending) {
    const c = { key: t, descending: !0 };
    return n ? e.map((s, l) => l === r ? c : s) : [c];
  }
  return n ? e.filter((c, s) => s !== r) : [];
}
function yc(e) {
  const t = `${e}.`;
  return {
    clear() {
      const n = [];
      for (let r = 0; r < localStorage.length; r += 1) {
        const o = localStorage.key(r);
        o != null && o.startsWith(t) && n.push(o);
      }
      for (const r of n) localStorage.removeItem(r);
    },
    setItem(n, r) {
      localStorage.setItem(`${t}${n}`, JSON.stringify(r));
    },
    getItem(n) {
      const r = localStorage.getItem(`${t}${n}`);
      if (!r) return null;
      try {
        return JSON.parse(r);
      } catch {
        return null;
      }
    },
    removeItem(n) {
      localStorage.removeItem(`${t}${n}`);
    }
  };
}
function tn(e, t, n) {
  if (!e) return n;
  const r = e.getItem(t);
  return r ?? n;
}
function Go(e) {
  if (e === "center") return "dmc-markup-table__align-center";
  if (e === "end") return "dmc-markup-table__align-end";
}
const vc = le(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ i("div", { ref: r, ...n, children: t });
}), xc = le(
  function({ className: t, children: n, ...r }, o) {
    return /* @__PURE__ */ i("caption", { ref: o, className: S("dmc-markup-table__caption", t), ...r, children: n });
  }
), _c = le(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("span", { ref: o, className: S("dmc-markup-table__cell-title", t), ...r, children: n });
}), kc = le(function({ className: t, children: n, bg: r, c: o, style: c, ...s }, l) {
  return /* @__PURE__ */ i(
    se,
    {
      ...s,
      as: "table",
      ref: l,
      className: S("dmc-markup-table__table", t),
      bg: r,
      c: o,
      style: c,
      children: n
    }
  );
}), Sc = le(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ i("col", { ref: r, className: S("dmc-markup-table__col", t), ...n });
}), wc = le(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("thead", { ref: o, className: S("dmc-markup-table__thead", t), ...r, children: n });
}), Tc = le(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tbody", { ref: o, className: S("dmc-markup-table__tbody", t), ...r, children: n });
}), Nc = le(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tfoot", { ref: o, className: S("dmc-markup-table__tfoot", t), ...r, children: n });
}), Mc = le(function({ className: t, children: n, bg: r, c: o, style: c, ...s }, l) {
  return /* @__PURE__ */ i(
    se,
    {
      ...s,
      as: "tr",
      ref: l,
      className: S("dmc-markup-table__tr", t),
      bg: r,
      c: o,
      style: c,
      children: n
    }
  );
}), Cc = le(
  function({ className: t, align: n, children: r, bg: o, c, style: s, ...l }, u) {
    return /* @__PURE__ */ i(
      se,
      {
        ...l,
        as: "th",
        ref: u,
        className: S("dmc-markup-table__th", Go(n), t),
        bg: o,
        c,
        style: H(s),
        children: r
      }
    );
  }
), Ec = le(
  function({ className: t, align: n, children: r, bg: o, c, style: s, ...l }, u) {
    return /* @__PURE__ */ i(
      se,
      {
        ...l,
        as: "td",
        ref: u,
        className: S("dmc-markup-table__td", Go(n), t),
        bg: o,
        c,
        style: H(s),
        children: r
      }
    );
  }
);
function Pc(e, t, n, r) {
  const o = e ?? "rows";
  return {
    row: t ?? (o === "rows" || o === "all"),
    col: n ?? (o === "columns" || o === "all"),
    outer: r ?? o === "all"
  };
}
function v({
  children: e,
  size: t = "m",
  striped: n = !1,
  hover: r = !1,
  dense: o = !1,
  borders: c,
  rowBorder: s,
  colBorder: l,
  border: u,
  showTitle: m = !1,
  layout: x = "fixed",
  stickyHeader: g = !1,
  style: _,
  className: f,
  ...T
}) {
  const { colors: k } = he(), w = typeof g == "object" ? g.top : 0, M = Pc(c, s, l, u);
  return /* @__PURE__ */ i(
    "div",
    {
      ...T,
      className: S(
        "dmc-markup-table",
        n ? "dmc-markup-table--striped" : void 0,
        r ? "dmc-markup-table--hover" : void 0,
        o ? "dmc-markup-table--dense" : void 0,
        M.row ? "dmc-markup-table--row-border" : void 0,
        M.col ? "dmc-markup-table--col-border" : void 0,
        M.outer ? "dmc-markup-table--border" : void 0,
        m ? "dmc-markup-table--show-title" : void 0,
        f
      ),
      "data-dmc-size": It(t),
      "data-layout": x,
      "data-sticky": g ? "true" : void 0,
      style: H(
        { color: k.textPrimary },
        g ? { "--dmc-markup-sticky-top": `${w}px` } : void 0,
        _
      ),
      children: e
    }
  );
}
v.Container = vc;
v.Table = kc;
v.Caption = xc;
v.CellTitle = _c;
v.Col = Sc;
v.Thead = wc;
v.Tbody = Tc;
v.Tfoot = Nc;
v.Tr = Mc;
v.Th = Cc;
v.Td = Ec;
const qo = {
  text: "text",
  number: "number",
  key: "number"
}, Lc = {
  text: { minWidth: 132, maxWidth: 500 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, Ac = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function Oc(e) {
  return Object.hasOwn(qo, e) ? e : "text";
}
function co(e) {
  return {
    target: { value: e },
    currentTarget: { value: e }
  };
}
function so(e, t = 0) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function Ic(e, t, n) {
  let r = e;
  return t != null && Number.isFinite(t) && (r = Math.max(t, r)), n != null && Number.isFinite(n) && (r = Math.min(n, r)), r;
}
function zc(e, t) {
  var r;
  if (!Number.isFinite(t) || t <= 0)
    return String(e);
  const n = String(t).includes(".") ? ((r = String(t).split(".")[1]) == null ? void 0 : r.length) ?? 0 : 0;
  return n > 0 ? e.toFixed(n) : String(Math.round(e));
}
function lo({ digit: e, disabled: t, onPress: n, wide: r }) {
  const [o, c] = L(!1), s = () => c(!1);
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: S("dmc-input__keypad-btn", r ? "dmc-input__keypad-btn--wide" : void 0),
      "data-pressed": o && !t ? "true" : "false",
      disabled: t,
      "aria-label": `Цифра ${e}`,
      onMouseDown: (l) => {
        t || l.preventDefault();
      },
      onPointerDown: (l) => {
        t || (l.preventDefault(), c(!0));
      },
      onPointerUp: s,
      onPointerLeave: s,
      onPointerCancel: s,
      onBlur: s,
      onClick: (l) => {
        t || n(e), l.currentTarget.blur();
      },
      children: e
    }
  );
}
const Dc = 4, Fc = 180;
function Bc({ disabled: e, onDigit: t, placement: n = "bottom" }) {
  return /* @__PURE__ */ h(
    "div",
    {
      className: S(
        "dmc-input__keypad",
        n === "top" ? "dmc-input__keypad--above" : void 0
      ),
      "data-placement": n,
      role: "group",
      "aria-label": "Цифровая клавиатура",
      children: [
        Ac.flatMap(
          (r, o) => r.map((c) => /* @__PURE__ */ i(
            lo,
            {
              digit: c,
              disabled: e,
              onPress: t
            },
            `${o}-${c}`
          ))
        ),
        /* @__PURE__ */ i(lo, { digit: "0", disabled: e, onPress: t, wide: !0 })
      ]
    }
  );
}
function Rc(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : Fc;
  return window.innerHeight - t.bottom >= r + Dc ? "bottom" : "top";
}
function uo({
  type: e = "text",
  label: t,
  value: n,
  defaultValue: r,
  onChange: o,
  placeholder: c = " ",
  disabled: s = !1,
  readOnly: l = !1,
  required: u = !1,
  name: m,
  id: x,
  style: g,
  inputStyle: _,
  className: f,
  size: T,
  min: k = 0,
  max: w,
  step: M = 1,
  wheel: A = !1,
  error: B = !1,
  msg: O,
  hint: C,
  hideHint: $ = !1,
  hideMessage: b = !1,
  leftSection: V,
  rightSection: re,
  before: U,
  after: q,
  color: te,
  outline: Ie = !1,
  filled: W = !1,
  underlined: Ne = !1,
  square: de = !1,
  stackLabel: vt = !1,
  dense: Dt = !1,
  "aria-label": We
}) {
  const ot = En(), Me = x ?? ot, xe = ce(null), Ft = ce(null), [ge, je] = L(!1), [it, at] = L("bottom"), Bt = It(T), oe = Oc(e), xt = qo[oe], Ce = Lc[oe], _e = n !== void 0, [ct, E] = L(r ?? ""), Ee = _e ? n ?? "" : ct, j = String(Ee), st = j.length > 0, Z = !!t && (vt || ge || st), ue = !!(B && O), Rt = !!C && !$ && !ue, dn = !b && (ue || !!(C && !$)), _t = `${Me}-error`, ie = `${Me}-hint`, Ke = [Rt ? ie : null, ue ? _t : null].filter(Boolean).join(" ") || void 0, ke = s || l, $t = (Q) => {
    _e || E(Q.target.value), o == null || o(Q);
  }, ze = (Q) => {
    _e || E(Q), o == null || o(co(Q));
  }, un = (Q) => {
    ke || ze(`${j}${Q}`);
  }, lt = k == null || k === "" ? void 0 : Number(k), Ht = w == null || w === "" ? void 0 : Number(w), Ye = Number.isFinite(M) && M > 0 ? M : 1, Wt = A && !ke && (oe === "number" || oe === "key"), jt = ce({
    enabled: Wt,
    focused: ge,
    currentValue: Ee,
    stepValue: Ye,
    minBound: lt,
    maxBound: Ht,
    isControlled: _e,
    onChange: o
  });
  jt.current = {
    enabled: Wt,
    focused: ge,
    currentValue: Ee,
    stepValue: Ye,
    minBound: lt,
    maxBound: Ht,
    isControlled: _e,
    onChange: o
  }, ve(() => {
    const Q = xe.current;
    if (!Q || !A)
      return;
    const Se = (Ve) => {
      var Fe;
      const G = jt.current;
      if (!G.enabled || !G.focused)
        return;
      Ve.preventDefault();
      const Ue = Ve.deltaY < 0 ? 1 : Ve.deltaY > 0 ? -1 : 0;
      if (Ue === 0)
        return;
      const ut = so(G.currentValue, so(G.minBound ?? 0)), mn = Ic(ut + Ue * G.stepValue, G.minBound, G.maxBound), Pe = zc(mn, G.stepValue);
      G.isControlled || E(Pe), (Fe = G.onChange) == null || Fe.call(G, co(Pe));
    };
    return Q.addEventListener("wheel", Se, { passive: !1 }), () => {
      Q.removeEventListener("wheel", Se);
    };
  }, [A]);
  const kt = xt === "number" ? {
    min: k,
    step: Ye,
    ...w != null ? { max: w } : {}
  } : {}, Kt = S(
    "dmc-input",
    te ? `dmc-input--${te}` : void 0,
    Ie ? "dmc-input--outline" : void 0,
    W ? "dmc-input--filled" : void 0,
    Ne ? "dmc-input--underlined" : void 0,
    de ? "dmc-input--square" : void 0,
    vt ? "dmc-input--stack-label" : void 0,
    Dt ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    B ? "dmc-input--error" : void 0,
    oe === "key" ? "dmc-input--key" : void 0,
    f
  ), fn = /* @__PURE__ */ h(
    Ar,
    {
      className: S(
        "dmc-input__field",
        V ? "dmc-input__field--with-left" : void 0,
        re ? "dmc-input__field--with-right" : void 0
      ),
      noWrap: !0,
      noPadding: !0,
      align: "center",
      justify: "start",
      bodyClass: "dmc-input__control",
      leftSection: V ? /* @__PURE__ */ i("span", { className: "dmc-input__section", children: V }) : void 0,
      rightSection: re ? /* @__PURE__ */ i("span", { className: "dmc-input__section", children: re }) : void 0,
      style: { padding: 0, borderRadius: "inherit", maxWidth: Ce.maxWidth, gap: 0 },
      children: [
        /* @__PURE__ */ i(
          se,
          {
            as: "input",
            ref: xe,
            id: Me,
            className: "dmc-input__native",
            type: xt,
            name: m,
            ...kt,
            value: Ee,
            disabled: s,
            readOnly: l,
            required: u || void 0,
            placeholder: c || " ",
            "aria-label": t ? void 0 : We || void 0,
            "aria-invalid": B || void 0,
            "aria-describedby": Ke,
            style: H(
              {
                minWidth: Ce.minWidth,
                maxWidth: Ce.maxWidth
              },
              _
            ),
            onChange: $t,
            onFocus: () => je(!0),
            onBlur: () => je(!1)
          }
        ),
        t ? /* @__PURE__ */ h(
          "label",
          {
            htmlFor: Me,
            className: S("dmc-input__label", Z ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ i("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), De = dn ? /* @__PURE__ */ h(
    "div",
    {
      className: S(
        "dmc-input__messages",
        ue ? "dmc-input__messages--error" : void 0,
        Rt ? "dmc-input__messages--hint" : void 0
      ),
      role: ue ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        C && !$ ? /* @__PURE__ */ i("span", { id: ie, className: "dmc-input__hint", children: C }) : null,
        ue ? /* @__PURE__ */ i("span", { id: _t, className: "dmc-input__error", children: O }) : null
      ]
    }
  ) : null, Yt = /* @__PURE__ */ h(Cn, { children: [
    U ? /* @__PURE__ */ i("div", { className: "dmc-input__before", children: U }) : null,
    fn,
    q ? /* @__PURE__ */ i("div", { className: "dmc-input__after", children: q }) : null,
    De
  ] }), dt = /* @__PURE__ */ i(
    se,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: Kt,
      "data-dmc-size": Bt,
      style: H({ maxWidth: Ce.maxWidth }, oe === "key" ? void 0 : g),
      children: Yt
    }
  ), St = oe === "key" && ge && !ke;
  return Ot(() => {
    if (!St) {
      at("bottom");
      return;
    }
    const Q = Ft.current;
    if (!Q) return;
    let Se = 0;
    const Ve = () => {
      Se = 0;
      const Ue = Rc(Q);
      at((ut) => ut === Ue ? ut : Ue);
    }, G = () => {
      Se || (Se = window.requestAnimationFrame(Ve));
    };
    return G(), window.addEventListener("resize", G), window.addEventListener("scroll", G, !0), () => {
      Se && window.cancelAnimationFrame(Se), window.removeEventListener("resize", G), window.removeEventListener("scroll", G, !0);
    };
  }, [St]), oe === "key" ? /* @__PURE__ */ h(
    "div",
    {
      ref: Ft,
      className: "dmc-input--key-shell",
      "data-dmc-size": Bt,
      style: H(g),
      children: [
        dt,
        St ? /* @__PURE__ */ i(
          Bc,
          {
            disabled: ke,
            onDigit: un,
            placement: it
          }
        ) : null
      ]
    }
  ) : dt;
}
const $c = ["gt", "gte", "eq", "lte", "lt"];
function Hc({
  anchor: e,
  column: t,
  value: n,
  onApply: r,
  onClear: o,
  onClose: c
}) {
  const { colors: s } = he(), l = t.source.filter ?? { type: "search" }, [u, m] = L(
    n ?? (l.type === "select" ? [] : l.type === "compare" ? { op: "eq", value: "" } : "")
  ), [x, g] = L({ top: 0, left: 0 });
  Ot(() => {
    if (!e) return;
    const f = e.getBoundingClientRect();
    g({ top: f.bottom + 4, left: f.left });
  }, [e]);
  const _ = {
    selectedKeys: u == null ? [] : [u],
    setSelectedKeys: (f) => m(f[0] ?? null),
    confirm: () => r(u),
    clearFilters: o,
    close: c
  };
  return _o(
    /* @__PURE__ */ h(
      "div",
      {
        className: "dmc-data-table__filter",
        role: "dialog",
        "aria-label": `Фильтр ${bt(t.header, t.field)}`,
        style: {
          top: x.top,
          left: x.left,
          background: s.surface,
          color: s.textPrimary,
          border: `1px solid ${s.border}`
        },
        children: [
          l.type === "search" ? /* @__PURE__ */ i(
            uo,
            {
              placeholder: l.placeholder ?? "Поиск",
              value: typeof u == "string" ? u : "",
              onChange: (f) => m(f.target.value)
            }
          ) : null,
          l.type === "compare" ? /* @__PURE__ */ h("div", { className: "dmc-data-table__compare", children: [
            /* @__PURE__ */ i(
              "select",
              {
                "aria-label": "Оператор",
                value: Yn(u).op,
                onChange: (f) => m({
                  op: f.target.value,
                  value: Yn(u).value
                }),
                children: (l.operators ?? $c).map((f) => /* @__PURE__ */ i("option", { value: f, children: f }, f))
              }
            ),
            /* @__PURE__ */ i(
              uo,
              {
                type: l.valueType === "date" ? "text" : "number",
                value: Yn(u).value,
                onChange: (f) => m({
                  op: Yn(u).op,
                  value: f.target.value
                })
              }
            )
          ] }) : null,
          l.type === "select" ? /* @__PURE__ */ i("div", { className: "dmc-data-table__select-list", children: l.filters.map((f) => {
            const T = Array.isArray(u) ? u : [], k = T.includes(f.value);
            return /* @__PURE__ */ h("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: l.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: k,
                  onChange: () => {
                    if (l.multiple) {
                      m(k ? T.filter((w) => w !== f.value) : [...T, f.value]);
                      return;
                    }
                    m([f.value]);
                  }
                }
              ),
              f.text
            ] }, String(f.value));
          }) }) : null,
          l.type === "custom" ? l.filterDropdown(_) : null,
          l.type === "custom" ? null : /* @__PURE__ */ h("div", { className: "dmc-data-table__filter-actions", children: [
            /* @__PURE__ */ i(et, { type: "button", onClick: () => r(u), children: "Ок" }),
            /* @__PURE__ */ i(et, { type: "button", variant: "text", onClick: o, children: "Сброс" })
          ] })
        ]
      }
    ),
    document.body
  );
}
function Vn(e, t) {
  return typeof e == "function" ? e(t) : !!e;
}
function Wc(e) {
  const {
    colors: t,
    style: n,
    noDataText: r,
    error: o,
    withPagination: c,
    withHeader: s,
    withHeaderToggling: l,
    withExcelExport: u,
    selectable: m,
    rowActions: x,
    rowActionsPanel: g,
    rowActionsAt: _,
    rowActionsOnHover: f,
    showHoverSlot: T,
    hoverSlotStart: k,
    hoverSlotEnd: w,
    actionLeavesStart: M,
    actionLeavesEnd: A,
    dataSegments: B,
    bulkActions: O,
    breakpoint: C,
    layout: $,
    onRow: b,
    maxBodyHeight: V,
    limits: re,
    groupLayout: U,
    groupAt: q,
    editMode: te,
    multiSort: Ie,
    selected: W,
    setSelected: Ne,
    edit: de,
    draft: vt,
    setDraft: Dt,
    startEdit: We,
    saveEdit: ot,
    openArrays: Me,
    setOpenArrays: xe,
    menuKey: Ft,
    setMenuKey: ge,
    toggleExpand: je,
    filters: it,
    setFilters: at,
    openFilter: Bt,
    setOpenFilter: oe,
    filterAnchors: xt,
    rules: Ce,
    commitRules: _e,
    setPage: ct,
    widths: E,
    startResize: Ee,
    drag: j,
    setDrag: st,
    dragOver: Z,
    setDragOver: ue,
    dropSegment: Rt,
    dropField: dn,
    segments: _t,
    ordered: ie,
    keys: Ke,
    pageNodes: ke,
    bodyNodes: $t,
    windowed: ze,
    busy: un,
    colSpan: lt,
    source: Ht,
    leaves: Ye,
    columnsOpen: Wt,
    setColumnsOpen: jt,
    hideField: kt,
    hidden: Kt,
    downloadCsv: fn,
    safePage: De,
    isFetcher: Yt,
    remotePages: dt,
    pageCount: St,
    clientPageCount: Q,
    pageSize: Se,
    setLimitState: Ve,
    setScrollTop: G,
    compact: Ue,
    expanded: ut,
    markup: mn
  } = e, Pe = on(ke).map((a) => a.index), Fe = Pe.length > 0 && Pe.every((a) => W.includes(a)), Ln = nt(
    () => ie.filter((a) => !a.source.actions).map((a) => a.field),
    [ie]
  ), pn = (a, d) => {
    if (!d) return !1;
    const p = Ln.indexOf(a);
    return p >= 0 && p < Ln.length - 1;
  }, Vt = (a) => {
    Ne(W.includes(a) ? W.filter((d) => d !== a) : [...W, a]);
  }, hn = () => {
    if (Fe) {
      Ne(W.filter((a) => !Pe.includes(a)));
      return;
    }
    Ne([.../* @__PURE__ */ new Set([...W, ...Pe])]);
  }, Ut = (a) => /* @__PURE__ */ i(v.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ i(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${a}`,
      checked: W.includes(a),
      onChange: () => Vt(a)
    }
  ) }), ft = (a, d, p) => {
    if ((de == null ? void 0 : de.index) === p && (te === "row" || de.field === d.field) && vt && d.source.editor)
      return d.source.editor(
        vt,
        d.source,
        (z) => Dt((D) => D && { ...D, [d.field]: z }),
        ot
      );
    if (d.source.body) return d.source.body(a, d.source);
    const N = a[d.field];
    if (d.source.group && Array.isArray(N)) {
      const z = `${p}:${d.field}`;
      return /* @__PURE__ */ h("button", { type: "button", className: "dmc-data-table__expand", onClick: () => xe((D) => D.includes(z) ? D.filter((F) => F !== z) : [...D, z]), children: [
        Me.includes(z) ? "▾" : "▸",
        " ",
        N.length
      ] });
    }
    return sn(a, d.field);
  }, An = (a) => (x ?? []).filter((d) => !Vn(d.hidden, a)), or = ie.some((a) => a.source.editor), gn = (a) => te === "row" && or && !a.isParent, On = (a) => {
    gn(a) && (de == null ? void 0 : de.index) !== a.index && We(a.data, a.index);
  }, ir = (a, d) => Vn(a.disabled, d) || !!(a.edit && !gn(d)), bn = (a, d, p) => {
    var P;
    if (p == null || p.stopPropagation(), a.edit) {
      On(d);
      return;
    }
    (P = a.onClick) == null || P.call(a, d.data, d);
  }, In = (a) => (de == null ? void 0 : de.index) === a.index && te === "row", zn = (a, d) => {
    const p = An(a), P = In(a), N = p.some((R) => R.edit);
    if (g)
      return g({
        node: a,
        actions: p,
        beginEdit: On,
        editingRow: P,
        saveEdit: P ? ot : void 0
      });
    const z = /* @__PURE__ */ i(
      et,
      {
        type: "button",
        variant: "text",
        onClick: (R) => {
          R.stopPropagation(), ot();
        },
        children: "Сохранить"
      },
      "__save__"
    ), D = P && p.length === 0 ? [z] : p.map((R) => P && R.edit ? z : /* @__PURE__ */ i(
      et,
      {
        type: "button",
        variant: "text",
        disabled: ir(R, a),
        onClick: (be) => bn(R, a, be),
        children: R.label
      },
      R.id
    ));
    if (P && !N && p.length > 0 && D.push(z), !d) return D;
    const F = Ft === a.expandKey;
    return /* @__PURE__ */ h("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": F, onClick: () => ge(F ? null : a.expandKey), children: "⋯" }),
      F ? /* @__PURE__ */ i("div", { className: "dmc-data-table__menu-list", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: D }) : null
    ] });
  }, Dn = (U === "unified" && Ke.length > 0 ? 1 : 0) + (m === "start" ? 1 : 0) + M.length + (k ? 1 : 0), yn = (w ? 1 : 0) + A.length + (m === "end" ? 1 : 0), Gt = (a) => (a.source.actionsAt ?? _) === "start" ? "flex-start" : "flex-end", Fn = (a) => ({
    onClick: b != null && b.onClick ? (d) => b.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var p;
      te === "row" && We(a.data, a.index), (p = b == null ? void 0 : b.onDoubleClick) == null || p.call(b, d, a.data, a);
    },
    onMouseEnter: b != null && b.onMouseEnter ? (d) => b.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: b != null && b.onMouseLeave ? (d) => b.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: b != null && b.onContextMenu ? (d) => b.onContextMenu(d, a.data, a) : void 0
  }), Bn = (a) => ({
    onClick: b != null && b.onClick ? (d) => b.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var p;
      te === "row" && We(a.data, a.index), (p = b == null ? void 0 : b.onDoubleClick) == null || p.call(b, d, a.data, a);
    },
    onMouseEnter: b != null && b.onMouseEnter ? (d) => b.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: b != null && b.onMouseLeave ? (d) => b.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: b != null && b.onContextMenu ? (d) => b.onContextMenu(d, a.data, a) : void 0
  }), Ge = (a, d, p, P, N = 0) => {
    const z = P ? fc(P.level, N) : 0;
    return /* @__PURE__ */ i(
      v.Td,
      {
        className: S(
          d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
          d.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          z > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: z > 0 ? { paddingLeft: `${z}px` } : void 0,
        onDoubleClick: () => {
          te === "cell" && d.source.editor && We(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ i("span", { style: { display: "flex", justifyContent: Gt(d) }, children: zn(a, !!d.source.actionsMenu) }) : (p == null ? void 0 : p.field) === d.field ? /* @__PURE__ */ h("span", { className: "dmc-data-table__group-cell", children: [
          q === "end" ? null : /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": p.open, onClick: () => je(a.expandKey), children: p.open ? "▾" : "▸" }),
          /* @__PURE__ */ i("strong", { style: { fontWeight: p.open ? 700 : 400 }, children: a.label ?? ft(a.data, d, a.index) }),
          q === "end" ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": p.open, onClick: () => je(a.expandKey), children: p.open ? "▾" : "▸" }) : null
        ] }) : ft(a.data, d, a.index)
      },
      d.field
    );
  }, vn = (a, d, p, P) => {
    const N = P ? 0 : Dn, z = P ? 0 : yn;
    return /* @__PURE__ */ h(v.Tr, { className: "dmc-data-table__nest-row", children: [
      N > 0 ? /* @__PURE__ */ i(v.Td, { colSpan: N, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ i(v.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ h(v.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ i(v.Thead, { children: /* @__PURE__ */ i(v.Tr, { children: d.map((D) => /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__th", children: bt(D.header, D.field) }, D.field)) }) }),
        /* @__PURE__ */ i(v.Tbody, { children: p })
      ] }) }),
      z > 0 ? /* @__PURE__ */ i(v.Td, { colSpan: z, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, qt = (a, d, p, P = !1, N) => {
    const z = a.data, D = d.filter(
      (F) => F.source.group && !F.source.grouped && Me.includes(`${a.index}:${F.field}`)
    );
    return /* @__PURE__ */ h(xo, { children: [
      /* @__PURE__ */ h(
        v.Tr,
        {
          className: S(
            W.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !P && (k || w) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": W.includes(a.index) ? "true" : void 0,
          ...Fn(a),
          children: [
            !P && U === "unified" && Ke.length > 0 ? /* @__PURE__ */ i(v.Td, {}) : null,
            !P && m === "start" ? Ut(a.index) : null,
            !P && d === ie ? M.map((F) => Ge(a, F, p, N, 0)) : null,
            !P && k ? mt(a, "start") : null,
            pt(a, z, d, p, N),
            !P && w ? mt(a, "end") : null,
            !P && d === ie ? A.map((F) => Ge(a, F, p, N, 0)) : null,
            !P && m === "end" ? Ut(a.index) : null
          ]
        }
      ),
      D.map((F) => {
        const R = z[F.field], be = Array.isArray(R) ? R : [];
        return vn(
          `${a.expandKey}-${F.field}-group`,
          d,
          be.map((Le, Je) => {
            const Ze = `${a.index}:${F.field}:${Je}`;
            return Le && typeof Le == "object" ? qt({
              data: Le,
              index: Ze,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: Ze
            }, d, void 0, !0) : /* @__PURE__ */ i(v.Tr, { children: /* @__PURE__ */ i(v.Td, { colSpan: Math.max(d.length, 1), children: String(Le) }) }, Ze);
          }),
          P
        );
      })
    ] }, a.expandKey);
  }, mt = (a, d) => {
    const p = An(a).length > 0 || In(a);
    return /* @__PURE__ */ i(v.Td, { className: "dmc-data-table__hover-slot", children: p ? /* @__PURE__ */ i("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: zn(a, !1) }) : null }, `hover-${d}`);
  }, pt = (a, d, p, P, N) => {
    const z = (F) => {
      const R = p.findIndex((be) => be.field === F.field);
      return Ge(a, F, P, N, Math.max(0, R));
    };
    return p !== ie ? p.map((F) => z(F)) : ((F) => F.flatMap(
      (R) => R.kind === "split" ? /* @__PURE__ */ i(
        v.Td,
        {
          colSpan: Jn(R),
          className: S(R.source.align ? `dmc-data-table__align-${R.source.align}` : void 0, R.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            te === "cell" && R.source.editor && We(d, a.index, R.leaves[0].field);
          },
          children: ft(d, R.leaves[0], a.index)
        },
        R.id
      ) : R.leaves.map((be) => z(be))
    ))(B);
  }, xn = (a, d, p = !1, P = 0) => a.flatMap((N) => {
    const z = dc(P);
    if (!N.isParent)
      return [qt(N, d, void 0, p, z)];
    const D = ut.includes(N.expandKey), F = Ke[N.groupLevel], be = (F ? d.findIndex((Ze) => Ze.field === F) : -1) >= 0, Le = sc(F, d, U), Je = be ? qt(N, d, { field: F, open: D }, p, z) : /* @__PURE__ */ h(v.Tr, { className: "dmc-data-table__group", children: [
      !p && U === "unified" ? /* @__PURE__ */ i(v.Td, { children: /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": D, onClick: () => je(N.expandKey), children: D ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ i(
        v.Td,
        {
          colSpan: Math.max(
            d.length + (p ? 0 : Dn + yn) - (!p && U === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ h("span", { className: "dmc-data-table__group-cell", children: [
            q === "end" ? /* @__PURE__ */ h("span", { children: [
              N.label,
              " (",
              on(N.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": D, onClick: () => je(N.expandKey), children: D ? "▾" : "▸" }),
            q === "start" ? /* @__PURE__ */ h("span", { children: [
              N.label,
              " (",
              on(N.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, N.expandKey);
    return D ? Le === "nested-table" ? [
      Je,
      vn(`${N.expandKey}-nest`, d, xn(N.nodes, d, !0, 0), p)
    ] : [Je, ...xn(N.nodes, d, p, P + 1)] : [Je];
  }), qe = B.some((a) => a.kind !== "leaf"), _n = (a) => /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__th", style: { width: E[a.field] ?? a.source.width }, children: wt(a) }, a.field), Rn = (a) => {
    const d = Ce.find((p) => p.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, Xt = (a) => Ce.some((d) => d.key === a), ht = (a) => {
    _e(bc(Ce, a, Ie)), ct(1);
  }, Jt = (a, d) => /* @__PURE__ */ i(
    "span",
    {
      className: "dmc-data-table__drag-handle",
      role: "button",
      tabIndex: 0,
      draggable: !0,
      "aria-label": `Перетащить ${a}`,
      onDragStart: d,
      onDragEnd: () => {
        st(null), ue(null);
      },
      children: "⠿"
    }
  ), wt = (a, d) => {
    const p = bt(a.header, a.field), P = !!(d || a.source.sortable || a.source.filterable || a.source.toggleable);
    return /* @__PURE__ */ h(Cn, { children: [
      /* @__PURE__ */ h("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header ?? p }),
        P ? /* @__PURE__ */ h("span", { className: "dmc-data-table__head-actions", children: [
          d ? Jt(p, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: S("dmc-data-table__sort", Xt(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${p}`,
              onClick: () => ht(a.field),
              children: Rn(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              ref: (N) => {
                xt.current[a.field] = N;
              },
              className: S("dmc-data-table__filter-btn", it[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${p}`,
              onClick: () => oe((N) => N === a.field ? null : a.field),
              children: "▾"
            }
          ) : null,
          a.source.toggleable ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${p}`, onClick: () => kt(a.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      pn(a.field, a.source.resizable) ? /* @__PURE__ */ i(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${p}`,
          onPointerDown: (N) => {
            const z = N.currentTarget;
            z.classList.add("dmc-data-table__resizer--active");
            const D = () => {
              z.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", D, { once: !0 }), window.addEventListener("pointercancel", D, { once: !0 }), Ee(a.field, N);
          }
        }
      ) : null,
      Bt === a.field ? /* @__PURE__ */ i(
        Hc,
        {
          anchor: xt.current[a.field] ?? null,
          column: a,
          value: it[a.field],
          onApply: (N) => {
            at({ ...it, [a.field]: N }), oe(null);
          },
          onClear: () => {
            at({ ...it, [a.field]: void 0 }), oe(null);
          },
          onClose: () => oe(null)
        }
      ) : null
    ] });
  }, ar = B.map((a) => {
    var z, D, F;
    const d = Jn(a), p = (z = a.leaves[0]) == null ? void 0 : z.field, P = bt(a.header, p ?? a.id), N = !!a.source.draggable;
    return /* @__PURE__ */ i(
      v.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && qe ? 2 : void 0,
        onDragOver: (R) => {
          var Je;
          const be = !!(a.source.draggable || (Je = a.leaves[0]) != null && Je.source.draggable), Le = (j == null ? void 0 : j.kind) === "segment" && j.id === a.id;
          !be || (j == null ? void 0 : j.kind) !== "segment" || Le || (R.preventDefault(), ue({ kind: "segment", id: a.id }));
        },
        onDragLeave: (R) => {
          R.currentTarget.contains(R.relatedTarget) || ue(null);
        },
        onDrop: () => Rt(a.id),
        className: S(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (Z == null ? void 0 : Z.kind) === "segment" && Z.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: E[((D = a.leaves[0]) == null ? void 0 : D.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ h("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header }),
          N || a.source.sortable && p ? /* @__PURE__ */ h("span", { className: "dmc-data-table__head-actions", children: [
            N ? Jt(P, () => st({ kind: "segment", id: a.id })) : null,
            a.source.sortable && p ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: S("dmc-data-table__sort", Xt(p) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${P}`,
                onClick: () => ht(p),
                children: Rn(p)
              }
            ) : null
          ] }) : null
        ] }) : wt(
          a.leaves[0],
          a.source.draggable || (F = a.leaves[0]) != null && F.source.draggable ? {
            onDragStart: () => st({ kind: "segment", id: a.id })
          } : void 0
        )
      },
      a.id
    );
  }), $n = B.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, p) => /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${p}`)) : a.leaves.map((d) => /* @__PURE__ */ i(
    v.Th,
    {
      onDragOver: (p) => {
        const P = (j == null ? void 0 : j.kind) === "field" && j.segmentId === a.id && j.field === d.field;
        !d.source.draggable || (j == null ? void 0 : j.kind) !== "field" || j.segmentId !== a.id || P || (p.preventDefault(), ue({ kind: "field", segmentId: a.id, field: d.field }));
      },
      onDragLeave: (p) => {
        p.currentTarget.contains(p.relatedTarget) || ue(null);
      },
      onDrop: (p) => {
        p.stopPropagation(), dn(a.id, d.field);
      },
      className: S(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (Z == null ? void 0 : Z.kind) === "field" && Z.segmentId === a.id && Z.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: E[d.field] ?? d.source.width },
      children: wt(
        d,
        d.source.draggable ? {
          onDragStart: (p) => {
            p.stopPropagation(), st({ kind: "field", segmentId: a.id, field: d.field });
          }
        } : void 0
      )
    },
    d.field
  ))), Zt = { items: Ht.filter((a, d) => W.includes(d)), indexes: W }, Xe = /* @__PURE__ */ i("div", { className: "dmc-data-table__cards", children: on(ke).map((a) => /* @__PURE__ */ i(Ji, { style: { cursor: b ? "pointer" : void 0 }, ...Bn(a), children: ie.map((d) => /* @__PURE__ */ h("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ i("span", { children: bt(d.header, d.field) }),
    /* @__PURE__ */ i("strong", { children: ft(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), Tt = /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: V ? { maxHeight: V } : void 0,
      onScroll: (a) => G(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ i(v, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...mn, children: /* @__PURE__ */ h(v.Table, { className: "dmc-data-table__table", children: [
        s ? /* @__PURE__ */ h(v.Thead, { children: [
          /* @__PURE__ */ h(v.Tr, { children: [
            U === "unified" && Ke.length > 0 ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__select" }) : null,
            m === "start" ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__select", rowSpan: qe ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Fe, onChange: hn }) }) : null,
            M.map((a) => _n(a)),
            k ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__hover-slot", rowSpan: qe ? 2 : void 0, "aria-hidden": !0 }) : null,
            ar,
            w ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__hover-slot", rowSpan: qe ? 2 : void 0, "aria-hidden": !0 }) : null,
            A.map((a) => _n(a)),
            m === "end" ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__select", rowSpan: qe ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Fe, onChange: hn }) }) : null
          ] }),
          qe ? /* @__PURE__ */ i(v.Tr, { children: $n }) : null
        ] }) : null,
        /* @__PURE__ */ i(v.Tbody, { children: un ? /* @__PURE__ */ i(v.Tr, { children: /* @__PURE__ */ i(v.Td, { colSpan: lt, className: "dmc-data-table__empty", children: "Загрузка" }) }) : o ? /* @__PURE__ */ i(v.Tr, { children: /* @__PURE__ */ i(v.Td, { colSpan: lt, className: "dmc-data-table__empty", children: o }) }) : ke.length === 0 ? /* @__PURE__ */ i(v.Tr, { children: /* @__PURE__ */ i(v.Td, { colSpan: lt, className: "dmc-data-table__empty", children: r }) }) : /* @__PURE__ */ h(Cn, { children: [
          ze && ze.padTop > 0 ? /* @__PURE__ */ i(v.Tr, { "aria-hidden": "true", style: { height: ze.padTop } }) : null,
          Ke.length > 0 ? xn($t, ie) : $t.map((a) => qt(a, ie)),
          ze && ze.padBottom > 0 ? /* @__PURE__ */ i(v.Tr, { "aria-hidden": "true", style: { height: ze.padBottom } }) : null
        ] }) }),
        _t.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ i(v.Tfoot, { children: /* @__PURE__ */ i(v.Tr, { children: _t.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ i(v.Td, { colSpan: Jn(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ i(v.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), Qt = !!C && Ue;
  return /* @__PURE__ */ h("div", { className: "dmc-data-table", style: H({ color: t.textPrimary }, n), children: [
    /* @__PURE__ */ h("div", { className: "dmc-data-table__toolbar", children: [
      l && Ye.some((a) => a.source.toggleable) ? /* @__PURE__ */ h("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ i(et, { type: "button", variant: "outline", onClick: () => jt((a) => !a), children: "Колонки" }),
        Wt ? /* @__PURE__ */ i("div", { className: "dmc-data-table__columns-menu", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: Ye.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ h("label", { children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: !Kt.includes(a.field),
              onChange: () => kt(a.field, !Kt.includes(a.field))
            }
          ),
          bt(a.header, a.field)
        ] }, a.field)) }) : null
      ] }) : null,
      u ? /* @__PURE__ */ i(et, { type: "button", variant: "outline", onClick: fn, children: "Скачать CSV" }) : null,
      O && W.length > 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__bulk", children: O.filter((a) => !Vn(a.hidden, Zt)).map((a) => /* @__PURE__ */ i(
        et,
        {
          type: "button",
          variant: "text",
          disabled: Vn(a.disabled, Zt),
          onClick: () => a.onClick(Zt),
          children: a.label
        },
        a.id
      )) }) : null
    ] }),
    Qt ? $ ? $({ nodes: ke, columns: ie, onRow: b }) : ke.length === 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__empty", children: r }) : Xe : Tt,
    c ? /* @__PURE__ */ h("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ i(et, { type: "button", variant: "outline", disabled: De <= 1, onClick: () => ct(De - 1), children: "Назад" }),
      /* @__PURE__ */ h("span", { children: [
        De,
        " / ",
        Yt && dt == null ? "…" : St
      ] }),
      /* @__PURE__ */ i(et, { type: "button", variant: "outline", disabled: Yt ? dt != null && De >= dt : De >= Q, onClick: () => ct(De + 1), children: "Дальше" }),
      /* @__PURE__ */ h("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ i(
          "select",
          {
            "aria-label": "Размер страницы",
            value: Se,
            onChange: (a) => {
              Ve(Number(a.target.value)), ct(1);
            },
            children: re.map((a) => /* @__PURE__ */ i("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
const jc = 40;
function Kc(e) {
  const [t, n] = L(!1);
  return ve(() => {
    if (!e || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const r = window.matchMedia(Ja(e)), o = () => n(r.matches);
    return o(), r.addEventListener("change", o), () => r.removeEventListener("change", o);
  }, [e]), t;
}
function Yc({
  data: e,
  children: t,
  style: n,
  noDataText: r = "Нет данных",
  loading: o = !1,
  error: c,
  limit: s = 15,
  limits: l = [15, 30, 50, 75, 100],
  page: u,
  onPageChange: m,
  withPagination: x = !0,
  withHeader: g = !0,
  withHeaderToggling: _ = !0,
  withExcelExport: f = !1,
  excelFileName: T = "table",
  selectable: k,
  selectedRows: w,
  onSelectedRowsChange: M,
  storage: A,
  hiddenColumns: B,
  onToggleColumn: O,
  columnOrder: C,
  onColumnOrder: $,
  columnWidths: b,
  onColumnResize: V,
  columnFilters: re,
  onColumnFiltersChange: U,
  filterMode: q,
  sortKey: te,
  sortDesc: Ie = !1,
  sortRules: W,
  onSortRulesChange: Ne,
  multiSort: de = !1,
  groupKeys: vt,
  groupLayout: Dt = "default",
  groupAt: We = "start",
  editMode: ot,
  onRowEditComplete: Me,
  rowActions: xe,
  rowActionsPanel: Ft,
  rowActionsAt: ge = "end",
  rowActionsOnHover: je,
  bulkActions: it,
  breakpoint: at,
  layout: Bt,
  onRow: oe,
  markup: xt,
  virtualizeThreshold: Ce,
  maxBodyHeight: _e
}) {
  const { colors: ct } = he(), E = nt(() => A ? yc(A) : void 0, [A]), Ee = nt(() => Vo(t), [t]), j = nt(() => Za(Ee), [Ee]), st = Kc(at), Z = typeof e == "function", ue = q ?? (Z ? "server" : "client"), [Rt, dn] = L(() => tn(E, "columns.hidden", [])), [_t, ie] = L(() => tn(E, "columns.sorted", [])), [Ke, ke] = L(() => tn(E, "columns.segments", [])), [$t, ze] = L(
    () => tn(E, "columns.sort", W ?? (te ? [{ key: te, descending: Ie }] : []))
  ), [un, lt] = L(
    () => tn(E, "columns.filters", {})
  ), [Ht, Ye] = L({}), [Wt, jt] = L(() => tn(E, "nodes.selected", [])), [kt, Kt] = L(s), [fn, De] = L(1), [Yt, dt] = L(null), [St, Q] = L(!1), [Se, Ve] = L([]), [G, Ue] = L([]), [ut, mn] = L(null), [Pe, Fe] = L(null), [Ln, pn] = L(null), [Vt, hn] = L(null), [Ut, ft] = L(null), [An, or] = L([]), [gn, On] = L(), [ir, bn] = L(!1), [In, zn] = L(0), Dn = ce({}), yn = ce(!1), Gt = B ?? Rt, Fn = C ?? _t, Bn = W ?? $t, Ge = re ?? un, vn = { ...Ht, ...b }, qt = w ?? Wt, mt = u ?? fn, pt = kt > 0 ? kt : 15;
  ve(() => {
    if (!E || yn.current) return;
    yn.current = !0;
    const y = {};
    for (const I of j) {
      const K = E.getItem(`columns.${I.field}.width`);
      typeof K == "number" && (y[I.field] = K);
    }
    Object.keys(y).length > 0 && Ye(y);
  }, [E, j]);
  const xn = JSON.stringify(Ge);
  ve(() => {
    if (typeof e != "function") return;
    let y = !1;
    return bn(!0), e({ limit: pt, page: mt, filters: Ge }).then((I) => {
      y || (or(I.data), On(I.pages ?? (I.total != null ? Math.max(1, Math.ceil(I.total / pt)) : void 0)), bn(!1));
    }).catch(() => {
      y || bn(!1);
    }), () => {
      y = !0;
    };
  }, [e, mt, pt, xn, Ge]);
  const qe = Z ? An : e, _n = qe.map((y, I) => ({ row: y, index: I })), Rn = ue === "client" ? cc(_n, j.map((y) => y.source), Ge) : _n, Xt = gc(Rn, Bn), ht = vt ?? j.filter((y) => y.source.grouped).map((y) => y.field), Jt = ht.length > 0 ? vr(Xt, ht) : vr(Xt, []), wt = Math.max(1, Math.ceil(Jt.length / pt)), ar = Z ? gn ?? mt : wt, $n = Z ? mt : Math.min(mt, wt), Hn = Z ? Jt : mc(Jt, $n, pt), Zt = nt(() => Wo(Ee), [Ee]), Xe = Qa(io(Zt, Ke, Fn), Gt), Tt = Xe.flatMap((y) => y.leaves), Qt = Tt.some((y) => y.source.actions), a = je ?? (!!(xe != null && xe.length) && !Qt), d = a && !Qt && !!(xe != null && xe.length), p = ot === "row" && Vt !== null && !Qt && !d, P = d && ge === "start" || p && ge === "start", N = d && ge === "end" || p && ge === "end", { actionLeavesStart: z, actionLeavesEnd: D } = tc(Tt, ge), F = nt(() => jo(Xe), [Xe]), be = nc(Xe) + (k ? 1 : 0) + z.length + D.length + (P ? 1 : 0) + (N ? 1 : 0) + (Dt === "unified" && ht.length > 0 ? 1 : 0), Le = on(Hn), Ze = ht.length === 0 && Ce != null && _e != null && Le.length >= Ce && _e != null ? pc(Le, In, _e, jc) : null, Wr = Ze ? Ze.items : Hn, ui = o || ir, jr = (y) => {
    m == null || m(y), u === void 0 && De(y);
  }, fi = (y) => {
    M == null || M(y), w === void 0 && (jt(y), E == null || E.setItem("nodes.selected", y));
  }, mi = (y) => {
    U == null || U(y), re === void 0 && (lt(y), E == null || E.setItem("columns.filters", y)), jr(1);
  }, pi = (y, I) => {
    const K = I ? [.../* @__PURE__ */ new Set([...Gt, y])] : Gt.filter((fe) => fe !== y);
    O == null || O(y, I), B === void 0 && (dn(K), E == null || E.setItem("columns.hidden", K));
  }, hi = (y) => {
    Ne == null || Ne(y), W === void 0 && (ze(y), E == null || E.setItem("columns.sort", y));
  }, gi = (y) => {
    Ve((I) => I.includes(y) ? I.filter((K) => K !== y) : [...I, y]);
  }, bi = (y, I, K) => {
    hn({ index: I, field: K }), ft({ ...y });
  }, yi = () => {
    !Vt || !Ut || (Me == null || Me(Ut, Vt.index), hn(null), ft(null));
  }, vi = () => {
    const y = oc(Xt.map((X) => X.row), Tt), I = new Blob([y], { type: "text/csv;charset=utf-8" }), K = URL.createObjectURL(I), fe = document.createElement("a");
    fe.href = K, fe.download = `${T}.csv`, fe.click(), URL.revokeObjectURL(K);
  }, xi = (y, I) => {
    I.preventDefault(), I.stopPropagation();
    const K = Tt.filter((Te) => !Te.source.actions).map((Te) => Te.field), fe = K.indexOf(y), X = fe >= 0 ? K[fe + 1] : void 0;
    if (!X) return;
    const we = I.clientX, Nt = (Te) => {
      var gt;
      return vn[Te] ?? ((gt = j.find((Ct) => Ct.field === Te)) == null ? void 0 : gt.source.width) ?? 160;
    }, Mt = Nt(y), Ae = Nt(X), en = (Te) => {
      const { width: gt, nextWidth: Ct } = rc(Mt, Ae, Te, Ko);
      return Ye((_i) => ({ ..._i, [y]: gt, [X]: Ct })), { width: gt, nextWidth: Ct };
    }, Wn = (Te) => {
      en(Te.clientX - we);
    }, Qe = (Te) => {
      const { width: gt, nextWidth: Ct } = en(Te.clientX - we);
      V == null || V(y, gt), V == null || V(X, Ct), E == null || E.setItem(`columns.${y}.width`, gt), E == null || E.setItem(`columns.${X}.width`, Ct), window.removeEventListener("pointermove", Wn), window.removeEventListener("pointerup", Qe);
    };
    window.addEventListener("pointermove", Wn), window.addEventListener("pointerup", Qe);
  }, Kr = (y, I) => {
    $ == null || $(I), C === void 0 && (ie(I), E == null || E.setItem("columns.sorted", I)), ke(y), E == null || E.setItem("columns.segments", y);
  };
  return /* @__PURE__ */ i(
    Wc,
    {
      colors: ct,
      style: n,
      noDataText: r,
      error: c,
      withPagination: x,
      withHeader: g,
      withHeaderToggling: _,
      withExcelExport: f,
      selectable: k,
      rowActions: xe,
      rowActionsPanel: Ft,
      rowActionsAt: ge,
      rowActionsOnHover: a,
      hasActionsColumn: Qt,
      showHoverSlot: d,
      hoverSlotStart: P,
      hoverSlotEnd: N,
      actionLeavesStart: z,
      actionLeavesEnd: D,
      dataSegments: F,
      bulkActions: it,
      breakpoint: at,
      layout: Bt,
      onRow: oe,
      maxBodyHeight: _e,
      limits: l,
      groupLayout: Dt,
      groupAt: We,
      editMode: ot,
      multiSort: de,
      selected: qt,
      setSelected: fi,
      edit: Vt,
      draft: Ut,
      setDraft: ft,
      startEdit: bi,
      saveEdit: yi,
      openArrays: G,
      setOpenArrays: Ue,
      menuKey: ut,
      setMenuKey: mn,
      toggleExpand: gi,
      filters: Ge,
      setFilters: mi,
      openFilter: Yt,
      setOpenFilter: dt,
      filterAnchors: Dn,
      rules: Bn,
      commitRules: hi,
      setPage: jr,
      widths: vn,
      startResize: xi,
      drag: Pe,
      setDrag: Fe,
      dragOver: Ln,
      setDragOver: pn,
      dropSegment: (y) => {
        const I = Pe;
        if (Fe(null), pn(null), !I || I.kind !== "segment" || I.id === y) return;
        const K = Xe.map((Ae) => Ae.id), fe = K.indexOf(I.id), X = K.indexOf(y);
        if (fe < 0 || X < 0) return;
        const we = [...K], [Nt] = we.splice(fe, 1);
        we.splice(X, 0, Nt);
        const Mt = io(Zt, we, Fn);
        Kr(
          Mt.map((Ae) => Ae.id),
          Mt.flatMap((Ae) => Ae.leaves.map((en) => en.field))
        );
      },
      dropField: (y, I) => {
        const K = Pe;
        if (Fe(null), pn(null), !K || K.kind !== "field" || K.segmentId !== y || K.field === I) return;
        const fe = Xe.map((X) => {
          if (X.id !== y) return X;
          const we = X.leaves.map((Qe) => Qe.field), Nt = we.indexOf(K.field), Mt = we.indexOf(I);
          if (Nt < 0 || Mt < 0) return X;
          const Ae = [...we], [en] = Ae.splice(Nt, 1);
          Ae.splice(Mt, 0, en);
          const Wn = new Map(X.leaves.map((Qe) => [Qe.field, Qe]));
          return { ...X, leaves: Ae.map((Qe) => Wn.get(Qe)) };
        });
        Kr(
          fe.map((X) => X.id),
          fe.flatMap((X) => X.leaves.map((we) => we.field))
        );
      },
      segments: Xe,
      ordered: Tt,
      keys: ht,
      pageNodes: Hn,
      bodyNodes: Wr,
      windowed: Ze,
      busy: ui,
      colSpan: be,
      source: qe,
      leaves: j,
      columnsOpen: St,
      setColumnsOpen: Q,
      hideField: pi,
      hidden: Gt,
      downloadCsv: vi,
      safePage: $n,
      isFetcher: Z,
      remotePages: gn,
      pageCount: ar,
      clientPageCount: wt,
      pageSize: pt,
      setLimitState: Kt,
      setScrollTop: zn,
      compact: st,
      expanded: Se,
      markup: xt
    }
  );
}
Yc.Column = Fr;
function Vc(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function Uc(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function Zs({
  src: e,
  darkSrc: t,
  component: n,
  darkComponent: r,
  alt: o = "",
  style: c,
  width: s,
  height: l,
  size: u,
  ...m
}) {
  const { theme: x } = he(), g = It(u), _ = Vc(x, { component: n, darkComponent: r }), f = s != null || l != null, T = f ? { width: s, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (_)
    return /* @__PURE__ */ i(
      _,
      {
        className: S("dmc-icon"),
        "data-dmc-size": f ? void 0 : g,
        style: H(T, c),
        "aria-hidden": o ? void 0 : !0,
        role: o ? "img" : void 0,
        "aria-label": o || void 0,
        ...m
      }
    );
  const k = Uc(x, { src: e, darkSrc: t });
  return k ? /* @__PURE__ */ i(
    "img",
    {
      src: k,
      alt: o,
      width: s,
      height: l,
      className: S("dmc-icon"),
      "data-dmc-size": f ? void 0 : g,
      style: H(T, c),
      ...m
    }
  ) : null;
}
const Xo = wr({ animate: !1 });
function Gc() {
  return Nr(Xo);
}
const Br = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, Jo = "transform 0.6s ease, opacity 0.6s ease", qc = {
  transform: "translateX(100%)",
  opacity: 0.92
}, Xc = {
  transform: "translateX(0)",
  opacity: 1,
  transition: Jo
};
function Rr(e) {
  const [t, n] = L(!e);
  return ve(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const o = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(o);
  }, [e]), e ? t ? Xc : { ...qc, transition: Jo } : null;
}
function Zo({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = he();
  return /* @__PURE__ */ i(
    "header",
    {
      className: S("dmc-layout-header", n),
      style: H(
        {
          color: o.textPrimary,
          background: o.bgCard
        },
        t
      ),
      ...r,
      children: e
    }
  );
}
Zo.__DMC_LAYOUT_PART = "header";
function Qo({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = he();
  return /* @__PURE__ */ i(
    "footer",
    {
      className: S("dmc-layout-footer", n),
      style: H(
        {
          color: o.textPrimary,
          background: o.bgCard
        },
        t
      ),
      ...r,
      children: e
    }
  );
}
Qo.__DMC_LAYOUT_PART = "footer";
function ei({ children: e, style: t, className: n, animate: r, ...o }) {
  const { colors: c } = he(), { animate: s } = Gc(), u = Rr(r ?? s);
  return /* @__PURE__ */ i(
    "main",
    {
      className: S("dmc-layout-content", "dmc-ui-layout", n),
      style: H(
        Br,
        { color: c.textPrimary },
        u,
        t
      ),
      ...o,
      children: e
    }
  );
}
ei.__DMC_LAYOUT_PART = "content";
const Jc = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function Zc(e) {
  return Jc[e];
}
function $r(e) {
  return e.type;
}
function Qc(e) {
  return yt(e) ? $r(e).__DMC_LAYOUT_PART != null : !1;
}
function es(e) {
  return yt(e) ? $r(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function ts(e) {
  return Mr.toArray(e).some((t) => Qc(t) || es(t));
}
function ns(e) {
  return Mr.toArray(e).some((t) => yt(t) ? $r(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function fo(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function rs({
  collapsed: e,
  reverseArrow: t,
  onClick: n
}) {
  const { colors: r } = he(), o = t ? !e : e;
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: "dmc-layout-sider-trigger-btn",
      "aria-label": e ? "Развернуть боковую панель" : "Свернуть боковую панель",
      onClick: n,
      style: {
        borderColor: r.borderInput,
        background: r.bgCard,
        color: r.textSecondary
      },
      children: /* @__PURE__ */ i(
        "span",
        {
          className: S(
            "dmc-layout-sider-trigger-arrow",
            o ? "dmc-layout-sider-trigger-arrow--right" : void 0
          ),
          "aria-hidden": !0
        }
      )
    }
  );
}
function os(e, t) {
  const [n, r] = L(!1);
  return ve(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const c = `(max-width: ${Zc(e) - 1}px)`, s = window.matchMedia(c), l = (m) => {
      r(m), t == null || t(m);
    };
    l(s.matches);
    const u = (m) => {
      l(m.matches);
    };
    return s.addEventListener("change", u), () => s.removeEventListener("change", u);
  }, [e, t]), n;
}
function ti({
  children: e,
  width: t = 200,
  collapsedWidth: n = 80,
  collapsible: r = !1,
  collapsed: o,
  defaultCollapsed: c = !1,
  reverseArrow: s = !1,
  theme: l = "dark",
  trigger: u,
  breakpoint: m,
  zeroWidthTriggerStyle: x,
  style: g,
  className: _,
  onCollapse: f,
  onBreakpoint: T,
  ...k
}) {
  const { colors: w } = he(), M = os(m, T), A = o !== void 0, [B, O] = L(c), C = ce(M), $ = A ? o : B, b = M || $;
  ve(() => {
    const W = C.current;
    M && !W ? f == null || f(!0, "responsive") : !M && W && !A && (O(c), f == null || f(c, "responsive")), C.current = M;
  }, [M, A, c, f]);
  const V = J(
    (W, Ne) => {
      A || O(W), f == null || f(W, Ne);
    },
    [A, f]
  ), re = (W) => {
    W.stopPropagation(), !M && V(!$, "clickTrigger");
  }, U = fo(t, 200), q = fo(n, 80), te = b && (n === 0 || q === "0px"), Ie = u === null ? null : u ?? /* @__PURE__ */ i(
    rs,
    {
      collapsed: b,
      reverseArrow: s,
      onClick: re
    }
  );
  return /* @__PURE__ */ h(
    "aside",
    {
      className: S(
        "dmc-layout-sider",
        b ? "dmc-layout-sider--collapsed" : void 0,
        s ? "dmc-layout-sider--reverse" : void 0,
        te ? "dmc-layout-sider--zero-width" : void 0,
        _
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": b ? "true" : "false",
      style: H(
        {
          width: b ? q : U,
          flexBasis: b ? q : U,
          color: w.textPrimary
        },
        g
      ),
      ...k,
      children: [
        /* @__PURE__ */ i("div", { className: "dmc-layout-sider-children", children: e }),
        r && Ie && !te ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-trigger", children: Ie }) : null,
        r && Ie && te ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-zero-trigger", style: x, children: Ie }) : null
      ]
    }
  );
}
ti.__DMC_LAYOUT_PART = "sider";
const is = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function as({
  children: e,
  outlet: t,
  style: n,
  animate: r = !1,
  className: o,
  ...c
}) {
  const s = Rr(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-ui-layout", o),
      style: H(Br, s, n),
      ...c,
      children: l
    }
  );
}
function cs({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: o,
  animate: c = !1,
  className: s,
  ...l
}) {
  const u = Rr(c), m = n !== void 0 ? n : e;
  return /* @__PURE__ */ h("div", { className: S("dmc-ui-layout-shell", s), style: r, ...l, children: [
    /* @__PURE__ */ i("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ i(
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: H(Br, u, o),
        children: m
      }
    )
  ] });
}
function ss({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: o,
  ...c
}) {
  const s = r ?? ns(e);
  return /* @__PURE__ */ i(Xo.Provider, { value: { animate: n }, children: /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-layout", s ? "dmc-layout--has-sider" : void 0, o),
      style: H(is, t),
      ...c,
      children: e
    }
  ) });
}
function ni({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: o,
  animate: c = !1,
  hasSider: s,
  className: l,
  ...u
}) {
  return t ? /* @__PURE__ */ i(
    cs,
    {
      header: t,
      outlet: n,
      style: r,
      contentStyle: o,
      animate: c,
      className: l,
      ...u,
      children: e
    }
  ) : ts(e) ? /* @__PURE__ */ i(
    ss,
    {
      animate: c,
      hasSider: s,
      style: r,
      className: l,
      ...u,
      children: e
    }
  ) : /* @__PURE__ */ i(
    as,
    {
      outlet: n,
      style: r,
      animate: c,
      className: l,
      ...u,
      children: e
    }
  );
}
ni.__DMC_LAYOUT_ROOT = !0;
const Qs = Object.assign(ni, {
  Header: Zo,
  Sider: ti,
  Content: ei,
  Footer: Qo
}), ls = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function el({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ i("div", { style: H(ls, t), ...n, children: e });
}
function ri(e) {
  switch (e) {
    case "success":
      return "success";
    case "error":
      return "error";
    case "warning":
      return "warning";
    case "info":
    case "loading":
    default:
      return "primary";
  }
}
const ds = 4.5, us = 3;
function oi(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function fs(e) {
  const t = e.type ?? "info", { notification: n } = Y.getConfigSnapshot();
  return {
    title: e.title,
    children: e.message,
    color: ri(t),
    closable: !0,
    icon: e.icon,
    action: e.actions,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null ? !0 : void 0,
    life: oi(
      e.duration ?? n.duration,
      ds,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function ms(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = Y.getConfigSnapshot();
  return {
    children: e.content,
    color: ri(t),
    loading: n,
    sticky: n,
    icon: e.icon,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null && !n ? !0 : void 0,
    life: oi(
      e.duration ?? r.duration,
      us,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const ps = { destroy: () => {
} };
function hs(e) {
  return { placement: e.placement, key: e.key };
}
function ii() {
  const e = (n) => {
    const r = ms(n), o = hs(n), c = Y.getConfigSnapshot().message.maxCount ?? zr;
    if (n.type === "loading") {
      const l = Y.showMessage(r, o);
      return {
        destroy: () => {
          Y.removeMessage(l);
        }
      };
    }
    if (c === 1 && !n.key) {
      Y.replaceMessage(r, o);
      return;
    }
    const s = Y.showMessage(r, o);
    return n.key ? {
      destroy: () => {
        Y.destroyMessage(n.key);
      }
    } : {
      destroy: () => {
        Y.removeMessage(s);
      }
    };
  }, t = (n) => (r, o) => {
    e({ ...o, content: r, type: n });
  };
  return {
    open: e,
    success: t("success"),
    error: t("error"),
    info: t("info"),
    warning: t("warning"),
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? ps,
    config: (n) => {
      Y.patchMessageConfig(n);
    },
    destroy: (n) => {
      Y.destroyMessage(n);
    }
  };
}
const tl = ii();
function nl() {
  return nt(() => ii(), []);
}
const pr = /* @__PURE__ */ new Map(), mo = 3e3;
function gs(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = pr.get(e);
  return n != null && t - n < mo ? !1 : (pr.set(e, t), setTimeout(() => {
    pr.delete(e);
  }, mo), !0);
}
function ai(e) {
  !e.key && !gs(e.message) || Y.pushNotification(fs(e), {
    placement: e.placement,
    key: e.key
  });
}
function nn(e, t, n, r) {
  ai({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const bs = {
  /** Как antd `notification.open`. */
  open: (e) => {
    ai(e);
  },
  error: (e, t, n) => {
    nn("error", e, t, n);
  },
  success: (e, t, n) => {
    nn("success", e, t, n);
  },
  info: (e, t, n) => {
    nn("info", e, t, n);
  },
  warning: (e, t, n) => {
    nn("warning", e, t, n);
  },
  /** Алиас lk-client. */
  danger: (e, t, n) => {
    nn("warning", e, t, n);
  },
  /** Алиас lk-client (= `info`). */
  alert: (e, t, n) => {
    nn("info", e, t, n);
  },
  /** Как antd `notification.config` — влияет на следующие вызовы. */
  config: (e) => {
    Y.patchNotificationConfig(e);
  },
  /** Как antd `notification.destroy`. Без `key` — закрыть все. */
  destroy: (e) => {
    Y.destroyNotification(e);
  }
};
function rl() {
  return bs;
}
function po(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function ys({
  children: e,
  className: t,
  value: n,
  buffer: r,
  color: o,
  label: c = !1,
  stripe: s = !1,
  animation: l = !1,
  indeterminate: u = !1,
  thickness: m = 4,
  reverse: x = !1,
  border: g = !1,
  style: _
}) {
  const f = po(n), T = po(r);
  return /* @__PURE__ */ h(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": u ? void 0 : f,
      className: S(
        "dmc-progress-bar",
        o ? `dmc-progress-bar--${o}` : void 0,
        !u && s ? "dmc-progress-bar--stripe" : void 0,
        !u && l ? "dmc-progress-bar--animation" : void 0,
        u ? "dmc-progress-bar--indeterminate" : void 0,
        x ? "dmc-progress-bar--reverse" : void 0,
        g ? "dmc-progress-bar--border" : void 0,
        t
      ),
      style: { height: m, ..._ },
      children: [
        /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-progress-bar__track",
            style: {
              width: r != null && !u ? `${T}%` : void 0
            }
          }
        ),
        /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-progress-bar__value",
            style: {
              width: n != null && !u ? `${f}%` : void 0
            }
          }
        ),
        !u && e ? /* @__PURE__ */ i("div", { className: "dmc-progress-bar__label", children: e }) : null,
        !u && !e && c ? /* @__PURE__ */ h("div", { className: "dmc-progress-bar__label", children: [
          f,
          "%"
        ] }) : null
      ]
    }
  );
}
function ho(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function vs({
  children: e,
  className: t,
  value: n,
  buffer: r,
  color: o,
  label: c = !1,
  indeterminate: s = !1,
  size: l = 128,
  thickness: u = 5,
  reverse: m = !1,
  border: x = !1,
  style: g
}) {
  const _ = En().replace(/:/g, ""), f = l > 0 ? l : 128, T = u > 0 ? u : 5, k = f / 2 - T / 2, w = 2 * Math.PI * k, M = ho(n), A = ho(r), B = (100 - M) / 100 * w, O = (100 - A) / 100 * w, C = k / (1 - T / f) * 2, $ = T / f * C, b = m ? "-" : "";
  return /* @__PURE__ */ h(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": s ? void 0 : M,
      style: { width: C, height: C, ...g },
      className: S(
        "dmc-progress-circular",
        o ? `dmc-progress-circular--${o}` : void 0,
        s ? "dmc-progress-circular--indeterminate" : void 0,
        m ? "dmc-progress-circular--reverse" : void 0,
        x ? "dmc-progress-circular--border" : void 0,
        t
      ),
      children: [
        /* @__PURE__ */ h(
          "svg",
          {
            style: { transform: "rotate(-90deg)" },
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${C} ${C}`,
            children: [
              /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ h("linearGradient", { id: _ || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ i("stop", { offset: "0%", stopColor: "var(--dmc-color-primary)" }),
                /* @__PURE__ */ i("stop", { offset: "25%", stopColor: "var(--dmc-color-secondary)" }),
                /* @__PURE__ */ i("stop", { offset: "50%", stopColor: "var(--dmc-color-success)" }),
                /* @__PURE__ */ i("stop", { offset: "75%", stopColor: "var(--dmc-color-warning)" }),
                /* @__PURE__ */ i("stop", { offset: "100%", stopColor: "var(--dmc-color-error)" })
              ] }) }),
              /* @__PURE__ */ i(
                "circle",
                {
                  className: "dmc-progress-circular__underlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: k,
                  strokeWidth: $,
                  strokeDasharray: w,
                  strokeDashoffset: b + (s ? 0 : O)
                }
              ),
              /* @__PURE__ */ i(
                "circle",
                {
                  className: "dmc-progress-circular__overlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: k,
                  strokeWidth: $,
                  strokeDasharray: w,
                  strokeDashoffset: b + B,
                  style: o === "gradient" ? { stroke: `url(#${_ || "dmc-progress-gradient"})` } : void 0
                }
              )
            ]
          }
        ),
        e ? /* @__PURE__ */ i("div", { className: "dmc-progress-circular__label", children: e }) : null,
        !s && !e && c ? /* @__PURE__ */ h("div", { className: "dmc-progress-circular__label", children: [
          M,
          "%"
        ] }) : null
      ]
    }
  );
}
function ol({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ i(vs, { ...t }) : /* @__PURE__ */ i(ys, { ...t });
}
function xs({ name: e, active: t, action: n }) {
  const [r, o] = L(!1), [c, s] = L(!1), l = r || c, u = (m) => {
    m.preventDefault(), n == null || n();
  };
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: S("dmc-radio-btn__chip"),
      "data-active": t ? "true" : "false",
      "data-highlight": l ? "true" : "false",
      onClick: u,
      onMouseEnter: () => o(!0),
      onMouseLeave: () => o(!1),
      onFocus: () => s(!0),
      onBlur: () => s(!1),
      children: e
    }
  );
}
function il({ items: e, style: t, size: n }) {
  const r = It(n);
  return /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-radio-btn"),
      "data-dmc-size": r,
      style: H(t),
      children: e == null ? void 0 : e.map((o) => /* @__PURE__ */ i(xs, { name: o.name, active: o.active, action: o.action }, o.name))
    }
  );
}
const _s = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0
}, ks = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexShrink: 0
}, Ss = {
  margin: 0,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.3
};
function ws({
  title: e,
  titleId: t,
  toolbar: n,
  toolbarWrap: r = !0,
  style: o
}) {
  const { colors: c } = he(), s = H(Ss, { color: c.mastBlue });
  return /* @__PURE__ */ h("header", { style: H(_s, o), children: [
    /* @__PURE__ */ i("h2", { id: t, style: s, children: e }),
    n ? r ? /* @__PURE__ */ i("div", { style: ks, children: n }) : n : null
  ] });
}
const Ts = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 36,
  height: 36,
  padding: 0,
  borderRadius: 6,
  cursor: "pointer",
  transition: "border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease"
}, Ns = { outline: "none" };
function al({ onClick: e, title: t = "Закрыть", style: n }) {
  const { colors: r } = he(), [o, c] = L(!1), [s, l] = L(!1), u = o || s;
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      title: t,
      "aria-label": t,
      onClick: e,
      style: H(
        Ts,
        {
          border: `1px solid ${r.borderInput}`,
          background: r.bgCard,
          color: r.textMuted
        },
        u && {
          borderColor: r.mainBlue1,
          color: r.mainBlue1,
          backgroundColor: r.focusBg
        },
        s && Ns,
        n
      ),
      onMouseEnter: () => c(!0),
      onMouseLeave: () => c(!1),
      onFocus: () => l(!0),
      onBlur: () => l(!1),
      children: /* @__PURE__ */ i("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ i(
        "path",
        {
          d: "M4 4l8 8M12 4l-8 8",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round"
        }
      ) })
    }
  );
}
const Ms = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  flex: 1,
  minHeight: 0
}, Cs = {
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minHeight: 0,
  gap: 16,
  width: "100%"
}, Es = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  justifyContent: "flex-end",
  width: "100%",
  marginTop: 16
}, Ps = {
  position: "fixed",
  zIndex: 3,
  top: 0,
  right: 0,
  bottom: 0,
  boxShadow: "0 0 10px 1px #00000070",
  borderRadius: 3,
  height: "100%",
  minHeight: 500,
  padding: "20px 24px",
  overflowY: "auto",
  overflowX: "hidden",
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  boxSizing: "border-box",
  transition: "transform 0.6s ease, opacity 0.6s ease"
};
function cl({
  open: e = !0,
  onClose: t,
  title: n,
  titleId: r,
  toolbar: o,
  headerActions: c,
  children: s,
  footer: l,
  w: u,
  style: m,
  layoutStyle: x,
  rootStyle: g,
  usePortal: _ = !0,
  closeOnBackdrop: f = !0
}) {
  const { colors: T } = he(), [k, w] = L(!1);
  if (ve(() => {
    if (!e) {
      w(!1);
      return;
    }
    const C = requestAnimationFrame(() => w(!0));
    return () => cancelAnimationFrame(C);
  }, [e]), ve(() => {
    if (!e)
      return;
    const C = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = C;
    };
  }, [e]), ve(() => {
    if (!e || !t)
      return;
    const C = ($) => {
      $.key === "Escape" && t();
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [e, t]), !e)
    return null;
  const M = (C) => {
    f && t && C.target === C.currentTarget && t();
  }, A = o ?? c, B = {
    transform: k ? "translateX(0)" : "translateX(100%)",
    opacity: k ? 1 : 0.92
  }, O = /* @__PURE__ */ i(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": r,
      onClick: M,
      style: H(
        Ps,
        { background: T.bgCard, color: T.textPrimary },
        B,
        u != null && { width: u },
        g
      ),
      children: /* @__PURE__ */ h(
        "div",
        {
          style: H(Ms, x),
          onClick: (C) => C.stopPropagation(),
          children: [
            /* @__PURE__ */ h(
              "section",
              {
                style: H(Cs, m),
                "aria-labelledby": r,
                children: [
                  n ? /* @__PURE__ */ i(
                    ws,
                    {
                      title: n,
                      titleId: r,
                      toolbar: A
                    }
                  ) : null,
                  s
                ]
              }
            ),
            l ? /* @__PURE__ */ i("div", { style: Es, children: l }) : null
          ]
        }
      )
    }
  );
  return _ ? _o(O, document.body) : O;
}
function sl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    He,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ i(
          "circle",
          {
            cx: "50",
            cy: "50",
            r: "48",
            fill: "none",
            strokeWidth: "4",
            strokeMiterlimit: 10,
            stroke: "currentColor"
          }
        ),
        /* @__PURE__ */ i(
          "line",
          {
            strokeLinecap: "round",
            strokeWidth: "4",
            strokeMiterlimit: 10,
            stroke: "currentColor",
            x1: "50",
            y1: "50",
            x2: "85",
            y2: "50.5",
            children: /* @__PURE__ */ i(
              "animateTransform",
              {
                attributeName: "transform",
                type: "rotate",
                from: "0 50 50",
                to: "360 50 50",
                dur: "2s",
                repeatCount: "indefinite"
              }
            )
          }
        ),
        /* @__PURE__ */ i(
          "line",
          {
            strokeLinecap: "round",
            strokeWidth: "4",
            strokeMiterlimit: 10,
            stroke: "currentColor",
            x1: "50",
            y1: "50",
            x2: "49.5",
            y2: "74",
            children: /* @__PURE__ */ i(
              "animateTransform",
              {
                attributeName: "transform",
                type: "rotate",
                from: "0 50 50",
                to: "360 50 50",
                dur: "15s",
                repeatCount: "indefinite"
              }
            )
          }
        )
      ]
    }
  );
}
function ll({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    He,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ i("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ i(
          "path",
          {
            d: "M78,19H22c-6.6,0-12,5.4-12,12v31c0,6.6,5.4,12,12,12h37.2c0.4,3,1.8,5.6,3.7,7.6c2.4,2.5,5.1,4.1,9.1,4 c-1.4-2.1-2-7.2-2-10.3c0-0.4,0-0.8,0-1.3h8c6.6,0,12-5.4,12-12V31C90,24.4,84.6,19,78,19z",
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ i("circle", { cx: "30", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ i(
          "animate",
          {
            attributeName: "opacity",
            from: "0",
            to: "1",
            values: "0;1;1",
            keyTimes: "0;0.2;1",
            dur: "1s",
            repeatCount: "indefinite"
          }
        ) }),
        /* @__PURE__ */ i("circle", { cx: "50", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ i(
          "animate",
          {
            attributeName: "opacity",
            from: "0",
            to: "1",
            values: "0;0;1;1",
            keyTimes: "0;0.2;0.4;1",
            dur: "1s",
            repeatCount: "indefinite"
          }
        ) }),
        /* @__PURE__ */ i("circle", { cx: "70", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ i(
          "animate",
          {
            attributeName: "opacity",
            from: "0",
            to: "1",
            values: "0;0;1;1",
            keyTimes: "0;0.4;0.6;1",
            dur: "1s",
            repeatCount: "indefinite"
          }
        ) })
      ]
    }
  );
}
function Un({
  x: e,
  y: t,
  opacity: n,
  begin: r
}) {
  return /* @__PURE__ */ i("g", { transform: `translate(${e} ${t})`, children: /* @__PURE__ */ i("rect", { x: "-20", y: "-20", width: "40", height: "40", fill: "currentColor", opacity: n, children: /* @__PURE__ */ i(
    "animateTransform",
    {
      attributeName: "transform",
      type: "scale",
      from: "1.5",
      to: "1",
      repeatCount: "indefinite",
      begin: r,
      dur: "1s",
      calcMode: "spline",
      keySplines: "0.2 0.8 0.2 0.8",
      keyTimes: "0;1"
    }
  ) }) });
}
function dl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    He,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ i("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ i(Un, { x: 25, y: 25, opacity: "0.9", begin: "0s" }),
        /* @__PURE__ */ i(Un, { x: 75, y: 25, opacity: "0.8", begin: "0.1s" }),
        /* @__PURE__ */ i(Un, { x: 25, y: 75, opacity: "0.7", begin: "0.3s" }),
        /* @__PURE__ */ i(Un, { x: 75, y: 75, opacity: "0.6", begin: "0.2s" })
      ]
    }
  );
}
const Ls = [
  [12.5, 12.5, "0s", void 0],
  [12.5, 52.5, "100ms", ".5"],
  [52.5, 12.5, "300ms", void 0],
  [52.5, 52.5, "600ms", void 0],
  [92.5, 12.5, "800ms", void 0],
  [92.5, 52.5, "400ms", void 0],
  [12.5, 92.5, "700ms", void 0],
  [52.5, 92.5, "500ms", void 0],
  [92.5, 92.5, "200ms", void 0]
];
function ul({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    He,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: Ls.map(([r, o, c, s]) => /* @__PURE__ */ i("circle", { cx: r, cy: o, r: "12.5", fillOpacity: s, children: /* @__PURE__ */ i(
        "animate",
        {
          attributeName: "fill-opacity",
          begin: c,
          dur: "1s",
          values: "1;.2;1",
          calcMode: "linear",
          repeatCount: "indefinite"
        }
      ) }, `${r}-${o}`))
    }
  );
}
function fl({ size: e = "1em", color: t, className: n }) {
  const r = En().replace(/:/g, ""), o = `${r}-hourglass-clip1`, c = `${r}-hourglass-clip2`;
  return /* @__PURE__ */ i(
    He,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: /* @__PURE__ */ h("g", { children: [
        /* @__PURE__ */ i(
          "path",
          {
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "5",
            strokeMiterlimit: 10,
            d: "M58.4,51.7c-0.9-0.9-1.4-2-1.4-2.3s0.5-0.4,1.4-1.4 C70.8,43.8,79.8,30.5,80,15.5H70H30H20c0.2,15,9.2,28.1,21.6,32.3c0.9,0.9,1.4,1.2,1.4,1.5s-0.5,1.6-1.4,2.5 C29.2,56.1,20.2,69.5,20,85.5h10h40h10C79.8,69.5,70.8,55.9,58.4,51.7z"
          }
        ),
        /* @__PURE__ */ i("clipPath", { id: o, children: /* @__PURE__ */ h("rect", { x: "15", y: "20", width: "70", height: "25", children: [
          /* @__PURE__ */ i(
            "animate",
            {
              attributeName: "height",
              from: "25",
              to: "0",
              dur: "1s",
              repeatCount: "indefinite",
              values: "25;0;0",
              keyTimes: "0;0.5;1"
            }
          ),
          /* @__PURE__ */ i(
            "animate",
            {
              attributeName: "y",
              from: "20",
              to: "45",
              dur: "1s",
              repeatCount: "indefinite",
              values: "20;45;45",
              keyTimes: "0;0.5;1"
            }
          )
        ] }) }),
        /* @__PURE__ */ i("clipPath", { id: c, children: /* @__PURE__ */ h("rect", { x: "15", y: "55", width: "70", height: "25", children: [
          /* @__PURE__ */ i(
            "animate",
            {
              attributeName: "height",
              from: "0",
              to: "25",
              dur: "1s",
              repeatCount: "indefinite",
              values: "0;25;25",
              keyTimes: "0;0.5;1"
            }
          ),
          /* @__PURE__ */ i(
            "animate",
            {
              attributeName: "y",
              from: "80",
              to: "55",
              dur: "1s",
              repeatCount: "indefinite",
              values: "80;55;55",
              keyTimes: "0;0.5;1"
            }
          )
        ] }) }),
        /* @__PURE__ */ i(
          "path",
          {
            d: "M29,23c3.1,11.4,11.3,19.5,21,19.5S67.9,34.4,71,23H29z",
            clipPath: `url(#${o})`,
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ i(
          "path",
          {
            d: "M71.6,78c-3-11.6-11.5-20-21.5-20s-18.5,8.4-21.5,20H71.6z",
            clipPath: `url(#${c})`,
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ i(
          "animateTransform",
          {
            attributeName: "transform",
            type: "rotate",
            from: "0 50 50",
            to: "180 50 50",
            repeatCount: "indefinite",
            dur: "1s",
            values: "0 50 50;0 50 50;180 50 50",
            keyTimes: "0;0.7;1"
          }
        )
      ] })
    }
  );
}
function ml({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    He,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 64 64",
      fill: "currentColor",
      stroke: "currentColor",
      children: /* @__PURE__ */ i("g", { strokeWidth: "4", strokeLinecap: "round", children: [
        ["180", "1;.85;.7;.65;.55;.45;.35;.25;.15;.1;0;1"],
        ["210", "0;1;.85;.7;.65;.55;.45;.35;.25;.15;.1;0"],
        ["240", ".1;0;1;.85;.7;.65;.55;.45;.35;.25;.15;.1"],
        ["270", ".15;.1;0;1;.85;.7;.65;.55;.45;.35;.25;.15"],
        ["300", ".25;.15;.1;0;1;.85;.7;.65;.55;.45;.35;.25"],
        ["330", ".35;.25;.15;.1;0;1;.85;.7;.65;.55;.45;.35"],
        ["0", ".45;.35;.25;.15;.1;0;1;.85;.7;.65;.55;.45"],
        ["30", ".55;.45;.35;.25;.15;.1;0;1;.85;.7;.65;.55"],
        ["60", ".65;.55;.45;.35;.25;.15;.1;0;1;.85;.7;.65"],
        ["90", ".7;.65;.55;.45;.35;.25;.15;.1;0;1;.85;.7"],
        ["120", ".85;.7;.65;.55;.45;.35;.25;.15;.1;0;1;.85"],
        ["150", "1;.85;.7;.65;.55;.45;.35;.25;.15;.1;0;1"]
      ].map(([r, o]) => /* @__PURE__ */ i("line", { y1: "17", y2: "29", transform: `translate(32,32) rotate(${r})`, children: /* @__PURE__ */ i(
        "animate",
        {
          attributeName: "stroke-opacity",
          dur: "750ms",
          values: o,
          repeatCount: "indefinite"
        }
      ) }, r)) })
    }
  );
}
function pl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    He,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 38 38",
      stroke: "currentColor",
      children: /* @__PURE__ */ h("g", { transform: "translate(1 1)", strokeWidth: "2", fill: "none", fillRule: "evenodd", children: [
        /* @__PURE__ */ i("circle", { strokeOpacity: ".5", cx: "18", cy: "18", r: "18" }),
        /* @__PURE__ */ i("path", { d: "M36 18c0-9.94-8.06-18-18-18", children: /* @__PURE__ */ i(
          "animateTransform",
          {
            attributeName: "transform",
            type: "rotate",
            from: "0 18 18",
            to: "360 18 18",
            dur: "1s",
            repeatCount: "indefinite"
          }
        ) })
      ] })
    }
  );
}
function hl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    He,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      fill: "currentColor",
      preserveAspectRatio: "xMidYMid",
      children: [
        ["M0 50A50 50 0 0 1 50 0L50 50L0 50", "0.8s"],
        ["M50 0A50 50 0 0 1 100 50L50 50L50 0", "1.6s"],
        ["M100 50A50 50 0 0 1 50 100L50 50L100 50", "2.4s"],
        ["M50 100A50 50 0 0 1 0 50L50 50L50 100", "3.2s"]
      ].map(([r, o]) => /* @__PURE__ */ i("path", { d: r, fill: "currentColor", opacity: "0.5", children: /* @__PURE__ */ i(
        "animateTransform",
        {
          attributeName: "transform",
          type: "rotate",
          from: "0 50 50",
          to: "360 50 50",
          dur: o,
          repeatCount: "indefinite"
        }
      ) }, o))
    }
  );
}
function gl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    He,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      fill: "currentColor",
      children: /* @__PURE__ */ h("g", { transform: "scale(0.55)", children: [
        /* @__PURE__ */ i("circle", { cx: "30", cy: "150", r: "30", fill: "currentColor", children: /* @__PURE__ */ i(
          "animate",
          {
            attributeName: "opacity",
            from: "0",
            to: "1",
            dur: "1s",
            begin: "0",
            repeatCount: "indefinite",
            keyTimes: "0;0.5;1",
            values: "0;1;1"
          }
        ) }),
        /* @__PURE__ */ i(
          "path",
          {
            d: "M90,150h30c0-49.7-40.3-90-90-90v30C63.1,90,90,116.9,90,150z",
            fill: "currentColor",
            children: /* @__PURE__ */ i(
              "animate",
              {
                attributeName: "opacity",
                from: "0",
                to: "1",
                dur: "1s",
                begin: "0.1",
                repeatCount: "indefinite",
                keyTimes: "0;0.5;1",
                values: "0;1;1"
              }
            )
          }
        ),
        /* @__PURE__ */ i(
          "path",
          {
            d: "M150,150h30C180,67.2,112.8,0,30,0v30C96.3,30,150,83.7,150,150z",
            fill: "currentColor",
            children: /* @__PURE__ */ i(
              "animate",
              {
                attributeName: "opacity",
                from: "0",
                to: "1",
                dur: "1s",
                begin: "0.2",
                repeatCount: "indefinite",
                keyTimes: "0;0.5;1",
                values: "0;1;1"
              }
            )
          }
        )
      ] })
    }
  );
}
const Tn = {}, Zn = /* @__PURE__ */ new Map(), xr = /* @__PURE__ */ new Set();
let ci = 0;
function go(e) {
  const t = Zn.get(e);
  if (t)
    for (const n of t)
      n();
}
function bo() {
  ci += 1;
  for (const e of xr)
    e();
}
const rt = {
  subscribe(e, t) {
    let n = Zn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Zn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Zn.delete(e);
    };
  },
  subscribeVersion(e) {
    return xr.add(e), () => {
      xr.delete(e);
    };
  },
  getVersion() {
    return ci;
  },
  getSlot(e) {
    var t;
    return (t = Tn[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const o = Tn[e];
    o && o.owner === r && o.key === n || (Tn[e] = { node: t, key: n, owner: r }, go(e), bo());
  },
  unregister(e, t) {
    const n = Tn[e];
    !n || n.owner !== t || (delete Tn[e], go(e), bo());
  }
};
function si(e) {
  const t = J(
    (r) => rt.subscribe(e, r),
    [e]
  ), n = J(() => rt.getSlot(e), [e]);
  return ln(t, n, n);
}
function As() {
  return ln(
    rt.subscribeVersion,
    rt.getVersion,
    rt.getVersion
  );
}
const Os = 3;
function _r(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function kr(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function li(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    kr(r) || (n += `${r}=${_r(e[r])};`);
  return n;
}
function Is(e, t) {
  const n = Object.keys(e).filter((o) => !kr(o)), r = Object.keys(t).filter((o) => !kr(o));
  if (n.length !== r.length) return !1;
  for (const o of r) {
    if (!Object.hasOwn(e, o)) return !1;
    const c = e[o], s = t[o];
    if (c !== s && _r(c) !== _r(s))
      return !1;
  }
  return !0;
}
function Sr(e, t = 0) {
  if (t > Os) return "[deep]";
  if (e == null || typeof e == "boolean") return "";
  if (typeof e == "string" || typeof e == "number") return String(e);
  if (Array.isArray(e)) {
    let n = "";
    for (const r of e)
      n += `${Sr(r, t + 1)}|`;
    return n;
  }
  if (yt(e)) {
    const n = e, r = n.type;
    let o = "Component";
    if (typeof r == "string") o = r;
    else if (typeof r == "function") {
      const c = r;
      o = c.displayName || c.name || "Component";
    }
    return `${o}:${li(n.props)}>${Sr(n.props.children, t + 1)}`;
  }
  return "?";
}
function Hr(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ i(zt, { slot: e, children: n });
  };
}
function zt({ slot: e = "default", children: t, ...n }) {
  const r = En(), o = ce({ node: void 0, key: "" }), c = ce({
    snapshot: {},
    token: ""
  });
  let s;
  o.current.node === t ? s = o.current.key : (s = Sr(t), o.current = { node: t, key: s });
  let l = c.current.token;
  Is(c.current.snapshot, n) || (l = li(n), c.current = { snapshot: n, token: l });
  const u = `${l}#${s}`, m = ce(n);
  m.current = n;
  const x = ce(t);
  return x.current = t, Ot(() => () => {
    rt.unregister(e, r);
  }, [e, r]), Ot(() => {
    const g = x.current, _ = yt(g) ? Tr(g, { key: r, ...m.current }) : g;
    rt.register(e, _, u, r);
  }, [e, u, r]), null;
}
zt.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const o = si(e) ?? t;
  return typeof o == "function" ? o(n) : yt(o) ? Object.keys(n).length === 0 ? o : Tr(o, { ...n, key: o.key }) : /* @__PURE__ */ i(Cn, { children: o });
};
zt.use = () => (As(), {
  get: (e) => rt.getSlot(e),
  has: (e) => rt.getSlot(e) != null
});
zt.Has = ({ name: e, children: t }) => si(e) ? t : null;
zt.Title = Hr("title");
zt.Header = Hr("header");
zt.Footer = Hr("footer");
const di = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function zs(e) {
  return Object.hasOwn(di, e) ? e : "span";
}
function bl({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: o,
  fz: c,
  style: s,
  ...l
}) {
  const u = zs(t), { tag: m } = di[u];
  return /* @__PURE__ */ i(
    se,
    {
      as: m,
      ...l,
      className: S("dmc-text"),
      "data-dmc-variant": u,
      c: r ?? n,
      fz: c ?? o,
      style: s,
      children: e
    }
  );
}
const Ds = {
  fontSize: 13,
  lineHeight: 1.35,
  minHeight: 37,
  padding: "7px 28px 7px 11px",
  borderRadius: 6,
  borderWidth: 1,
  borderStyle: "solid",
  cursor: "pointer",
  maxWidth: "100%"
};
function yl({
  label: e = "Тема",
  options: t = xa,
  disabled: n = !1,
  style: r,
  id: o
}) {
  const { preference: c, setTheme: s, colors: l } = he(), u = o ?? En(), m = (g) => {
    s(g.target.value);
  }, x = H(
    Ds,
    {
      color: l.textPrimary,
      backgroundColor: l.surface,
      borderColor: l.border
    },
    r
  );
  return /* @__PURE__ */ h(
    "label",
    {
      htmlFor: u,
      style: {
        display: "inline-flex",
        flexDirection: "column",
        gap: 4,
        color: l.textPrimary,
        fontSize: 13
      },
      children: [
        e ? /* @__PURE__ */ i("span", { style: { fontSize: 12, color: l.textSecondary }, children: e }) : null,
        /* @__PURE__ */ i(
          "select",
          {
            id: u,
            value: c,
            onChange: m,
            disabled: n,
            "aria-label": e || "Выбор темы",
            style: x,
            children: t.map(({ value: g, label: _ }) => /* @__PURE__ */ i("option", { value: g, children: _ }, g))
          }
        )
      ]
    }
  );
}
function vl({
  active: e,
  label: t,
  variant: n = "switch",
  onClick: r,
  onChange: o,
  style: c,
  size: s,
  disabled: l = !1,
  ariaLabel: u,
  trackStartIcon: m,
  trackEndIcon: x
}) {
  const g = It(s);
  if (n === "text")
    return t ? /* @__PURE__ */ i("span", { className: S("dmc-toggle", "dmc-toggle--text"), "data-dmc-size": g, style: c, children: /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const _ = (f) => {
    f.preventDefault(), !l && (r == null || r(f), o == null || o(!e));
  };
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: S("dmc-toggle"),
      "data-dmc-size": g,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: H(c),
      onClick: _,
      "aria-pressed": !!e,
      "aria-label": u || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ h("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          m || x ? /* @__PURE__ */ h("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ i("span", { className: "dmc-toggle__track-icon", children: m }),
            /* @__PURE__ */ i("span", { className: "dmc-toggle__track-icon", children: x })
          ] }) : null,
          /* @__PURE__ */ i("span", { className: "dmc-toggle__knob" })
        ] }),
        t ? /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) : null
      ]
    }
  );
}
export {
  Ws as Alert,
  Ji as Box,
  et as Button,
  js as Container,
  oo as DATA_TABLE_BREAKPOINTS,
  Yc as DataTable,
  Fr as DataTableColumn,
  Ho as FONT_SCALE,
  lc as GROUPED_INDENT_STEP,
  qo as INPUT_NATIVE_TYPE,
  Zs as Icon,
  uo as Input,
  Us as LEGACY_M_TOKENS,
  Ys as LIGHT_GREY,
  Qs as Layout,
  Ks as MAST_BLUE,
  Ko as MIN_COLUMN_WIDTH,
  el as Main,
  v as MarkupTable,
  Ka as Message,
  Va as Notification,
  ol as Progress,
  ys as ProgressBar,
  vs as ProgressCircle,
  il as RadioBtn,
  $o as SIZE_KEYS,
  cl as SideDrawer,
  al as SideDrawerCloseButton,
  ws as SiteModalHeader,
  Lr as Spinner,
  He as SpinnerBase,
  sl as SpinnerClock,
  ll as SpinnerComment,
  dl as SpinnerCube,
  ul as SpinnerGrid,
  fl as SpinnerHourglass,
  ml as SpinnerIos,
  pl as SpinnerOval,
  hl as SpinnerPie,
  gl as SpinnerRadio,
  xa as THEME_OPTIONS,
  zt as Template,
  bl as Text,
  Vs as ThemeProvider,
  yl as ThemeSelect,
  vl as Toggle,
  rc as applyColumnResizePair,
  Ja as breakpointQuery,
  sn as cellText,
  Za as collectLeaves,
  Wo as collectSegments,
  Yn as compareDraft,
  Ir as controlSizes,
  yc as createTableStorage,
  nc as dataColumnsSpan,
  jo as dataSegmentsWithoutActions,
  cc as filterRows,
  Gs as getFontScale,
  _a as getThemeColors,
  vr as groupNodes,
  fc as groupedIndentPx,
  uc as groupedIndentSteps,
  dc as groupedInlineLayout,
  bt as headerText,
  on as leafNodes,
  H as mergeStyle,
  tl as message,
  Js as nestedExpandLayout,
  bc as nextSortRules,
  bs as notification,
  ec as orderLeaves,
  io as orderSegments,
  mc as paginateRows,
  tc as partitionActionLeaves,
  Qa as presentSegments,
  Vo as readColumns,
  tn as readStored,
  sc as resolveGroupedPresentation,
  Vc as resolveIconComponent,
  Uc as resolveIconSrc,
  It as resolveSize,
  Sn as rootMetrics,
  qs as scalePx,
  Jn as segmentSpan,
  gc as sortRows,
  an as themes,
  oc as toCsv,
  Xs as tokens,
  nl as useMessage,
  rl as useNotification,
  he as useTheme,
  pc as windowRows
};
