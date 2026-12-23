import { jsx as i, jsxs as p, Fragment as Kt } from "react/jsx-runtime";
import { useState as P, useRef as ge, useCallback as se, useEffect as ve, createContext as Tr, Fragment as Po, isValidElement as Ct, cloneElement as Mr, createElement as ki, useContext as Cr, forwardRef as Oe, useSyncExternalStore as Wt, useId as Yt, useLayoutEffect as ht, useMemo as pt, Children as Pr } from "react";
import { createPortal as Er } from "react-dom";
function Ir({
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
function Lr({
  color: e,
  size: t = 20
}) {
  switch (e) {
    case "success":
      return /* @__PURE__ */ p("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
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
      return /* @__PURE__ */ p("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ i("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ i("path", { d: "M7 7l6 6M13 7l-6 6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
    case "warning":
      return /* @__PURE__ */ p("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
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
      return /* @__PURE__ */ p("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ i("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ i("path", { d: "M10 9v5M10 6.5h.01", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
  }
}
function Ar({
  life: e,
  sticky: t = !1,
  pauseOnHover: n = !1,
  showProgress: r = !1,
  onDismiss: o
}) {
  const [s, c] = P(!0), [l, u] = P(1), m = ge(0), v = ge(null), y = ge(null), x = ge(0), f = ge(!1), M = se(() => {
    c(!1), o();
  }, [o]), S = se(() => {
    v.current != null && (window.clearTimeout(v.current), v.current = null), y.current = null;
  }, []), N = se(
    (O) => {
      if (S(), O <= 0) {
        M();
        return;
      }
      m.current = O, x.current = e ?? O, y.current = Date.now() + O, v.current = window.setTimeout(() => {
        M();
      }, O);
    },
    [S, M, e]
  );
  ve(() => {
    if (!(t || e == null || e <= 0))
      return m.current = e, x.current = e, N(e), () => {
        S();
      };
  }, [S, e, N, t]), ve(() => {
    if (!r || t || e == null || e <= 0 || f.current)
      return;
    let O = 0;
    const F = () => {
      const L = y.current, g = x.current;
      if (L == null || g <= 0)
        return;
      const q = Math.max(0, L - Date.now());
      u(q / g), q > 0 && (O = window.requestAnimationFrame(F));
    };
    return O = window.requestAnimationFrame(F), () => {
      window.cancelAnimationFrame(O);
    };
  }, [e, r, t]);
  const C = se(() => {
    !n || t || e == null || e <= 0 || (f.current = !0, y.current != null && (m.current = Math.max(0, y.current - Date.now())), S());
  }, [S, e, n, t]), A = se(() => {
    !n || t || e == null || e <= 0 || (f.current = !1, N(m.current));
  }, [e, n, N, t]), D = r && e != null && e > 0 && !t;
  return {
    visible: s,
    dismiss: M,
    progressRatio: l,
    handlePause: C,
    handleResume: A,
    showProgressBar: D
  };
}
const wi = {}.hasOwnProperty;
function Si(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
  if (typeof e != "object")
    return "";
  if (Array.isArray(e))
    return k(...e);
  if (e.toString !== Object.prototype.toString && !e.toString.toString().includes("[native code]"))
    return e.toString();
  let t = "";
  for (const n in e)
    wi.call(e, n) && e[n] && (t = Eo(t, n));
  return t;
}
function Eo(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function k(...e) {
  return e.reduce(
    (t, n) => Eo(t, Si(n)),
    ""
  );
}
function X(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
function ot({
  children: e,
  className: t,
  size: n = "1em",
  color: r,
  viewBox: o = "0 0 100 100",
  style: s,
  ...c
}) {
  return /* @__PURE__ */ i(
    "svg",
    {
      ...c,
      className: k("dmc-spinner", r ? `dmc-spinner--${r}` : void 0, t),
      width: n,
      height: n,
      viewBox: o,
      xmlns: "http://www.w3.org/2000/svg",
      role: "status",
      "aria-hidden": c["aria-label"] || c["aria-labelledby"] ? void 0 : !0,
      style: s,
      children: e
    }
  );
}
function Or({ size: e = "1em", thickness: t = 5, color: n, className: r }) {
  return /* @__PURE__ */ i(
    ot,
    {
      className: k("dmc-spinner--mat", r),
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
function Ni({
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
function Hc({
  title: e,
  children: t,
  color: n = "primary",
  variant: r = "tonal",
  icon: o,
  showIcon: s,
  action: c,
  banner: l = !1,
  closable: u = !1,
  onClose: m,
  onClick: v,
  life: y,
  sticky: x = !1,
  loading: f = !1,
  pauseOnHover: M = !1,
  showProgress: S = !1,
  style: N
}) {
  const C = se(() => {
    m == null || m();
  }, [m]), { visible: A, dismiss: D, progressRatio: O, handlePause: F, handleResume: L, showProgressBar: g } = Ar({
    life: y,
    sticky: x,
    pauseOnHover: M,
    showProgress: S,
    onDismiss: C
  });
  if (!A)
    return null;
  const q = s ?? !!l, V = t ?? null, J = f ? /* @__PURE__ */ i(Or, { size: 18, thickness: 4 }) : o || (q ? /* @__PURE__ */ i(Lr, { color: n }) : null);
  return /* @__PURE__ */ p(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: k(
        "dmc-alert",
        l ? "dmc-alert--banner" : void 0,
        g ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": n,
      "data-variant": r,
      style: X(N, v ? { cursor: "pointer" } : void 0),
      onClick: v,
      onMouseEnter: F,
      onMouseLeave: L,
      children: [
        J ? /* @__PURE__ */ i("div", { className: "dmc-alert__icon", children: J }) : null,
        /* @__PURE__ */ p("div", { className: "dmc-alert__body", children: [
          e ? /* @__PURE__ */ i("div", { className: "dmc-alert__title", children: e }) : null,
          V ? /* @__PURE__ */ i("div", { className: "dmc-alert__description", children: V }) : null,
          c ? /* @__PURE__ */ i(
            "div",
            {
              className: "dmc-alert__action",
              onClick: (ne) => {
                ne.stopPropagation();
              },
              children: c
            }
          ) : null
        ] }),
        u ? /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-alert__close",
            onClick: (ne) => {
              ne.stopPropagation();
            },
            children: /* @__PURE__ */ i(Ni, { label: "Закрыть", onClick: () => D() })
          }
        ) : null,
        g ? /* @__PURE__ */ i(
          Ir,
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
function Io({ as: e, to: t }) {
  return t ? "a" : e;
}
const Ti = {
  render: Io
}, Mi = Tr(Ti);
function Ci(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Pi(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function Qn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Gr(e) {
  if (typeof e == "string" || typeof e == "number" || Qn(e))
    return e;
}
function qr(e) {
  return Qn(e) ? e : void 0;
}
function Ei() {
  return Cr(Mi);
}
function Ii(e) {
  const t = e, n = Oe(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function Li(e, t, n, r) {
  return typeof e != "function" ? e : Pi(t) ? (o) => e({ ...o, ...Qn(n) ? n : {} }, r) : e(Qn(n) ? n : {}, r);
}
function Lo(e, t, n) {
  const r = Ei(), o = r.render ?? Io, s = {
    ...Ci(r),
    ...t,
    as: o(t)
  }, c = s.as, l = s.children, u = s.if, m = { ...s };
  if (delete m.as, delete m.children, delete m.if, delete m.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const v = c === void 0 ? e : c;
  if (!v)
    return null;
  const y = { ...m };
  for (const f of ["className", "style"])
    f in m && m[f] && typeof m[f] == "function" && (y[f] = Li(m[f], v, n, m));
  y["aria-labelledby"] && y["aria-labelledby"] === y.id && delete y["aria-labelledby"];
  const x = typeof l == "function" ? l(n) : l;
  if (v === Po) {
    if (!Ct(x))
      return x;
    const f = x.props ?? {}, M = Gr(
      typeof f.className == "function" ? f.className(n, y.className) : f.className
    ), S = qr(
      typeof f.style == "function" ? f.style(n, y.style) : f.style
    ), N = qr(y.style), C = k(M, Gr(y.className)), A = { ...S, ...N }, { className: D, style: O, ...F } = y, L = { ...F };
    return C && (L.className = C), Object.keys(A).length > 0 && (L.style = A), Mr(x, L);
  }
  return ki(v, y, x);
}
Lo.displayName = "internal/render";
const Ai = "_side_1icj5_1", Oi = {
  side: Ai
}, nr = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], Fi = /* @__PURE__ */ new Set([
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
}, Jr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Zr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Qr = {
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
}, $i = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Bi = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), Ri = /* @__PURE__ */ new Set([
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
function eo() {
  const e = /* @__PURE__ */ new Set();
  if (typeof window > "u" || typeof window.matchMedia != "function")
    return e;
  for (const t of nr)
    window.matchMedia(t.query).matches && e.add(t.key);
  return e;
}
function zi() {
  const [e, t] = P(eo);
  return ve(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const n = nr.map((o) => window.matchMedia(o.query)), r = () => {
      const o = eo();
      t((s) => s.size === o.size && [...o].every((c) => s.has(c)) ? s : o);
    };
    return n.forEach((o) => o.addEventListener("change", r)), r(), () => {
      n.forEach((o) => o.removeEventListener("change", r));
    };
  }, []), e;
}
function Ao(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => Fi.has(t));
}
function Hi(e, t) {
  if (!Ao(e))
    return e;
  for (const n of nr) {
    const r = e[n.key];
    if (t.has(n.key) && r != null)
      return r;
  }
  return e.base;
}
function Hn(e, t) {
  return `var(--dmc-${t ? `${t}-` : ""}${e})`;
}
function Ki(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in Jr)
    return Jr[t];
  if (e === "justify" && t in Zr)
    return Zr[t];
  if ((e === "bg" || e === "c") && t in Qr)
    return Hn(Qr[t], n);
  if (t in Di) {
    if ($i.has(e))
      return Hn("padding", n);
    if (Bi.has(e))
      return Hn("margin", n);
    if (e === "bd")
      return Hn("border-radius", n);
  }
  return t;
}
function Wi(e, t, n) {
  const r = Ki(e, t, n);
  if (!(r == null || r === !1))
    return typeof r == "number" && Ri.has(e) ? `${r}px` : String(r);
}
function Yi(e, t, n) {
  const r = {};
  for (const o of Object.keys(er)) {
    if (!(o in e))
      continue;
    const s = Wi(o, Hi(e[o], t), n);
    s != null && (r[er[o]] = s);
  }
  return r;
}
const ji = /* @__PURE__ */ new Set();
function Ui(e) {
  const t = e;
  for (const n of Object.keys(er))
    if (n in t && Ao(t[n]))
      return !0;
  return !1;
}
function Oo(e, t, n, r, o, s, c) {
  const l = {};
  for (const u of Object.keys(t))
    u in er || (l[u] = t[u]);
  return Lo(e ?? "div", {
    ...l,
    style: { ...Yi(t, s, c), ...n },
    children: r,
    ref: o
  });
}
const Vi = Oe(function({ as: t, style: n, children: r, prefix: o, ...s }, c) {
  return Oo(t, s, n, r, c, ji, o);
}), Xi = Oe(function({ as: t, style: n, children: r, prefix: o, ...s }, c) {
  const l = zi();
  return Oo(t, s, n, r, c, l, o);
}), Ae = Oe(function(t, n) {
  return Ui(t) ? /* @__PURE__ */ i(Xi, { ...t, ref: n }) : /* @__PURE__ */ i(Vi, { ...t, ref: n });
});
Ae.displayName = "internal/Unstyled";
const Gi = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function qi({
  dense: e,
  size: t,
  noPadding: n
}) {
  let r = "8px 12px", o = 12, s, c;
  if (e && (r = "4px 8px", o = 8), t) {
    const l = Gi[t];
    r = l.p, o = l.gap, s = l.fz, c = l.lh;
  }
  return n && (r = 0, o = 0), { p: r, gap: o, fz: s, lh: c };
}
function to(e) {
  return e ? /* @__PURE__ */ i(
    Ae,
    {
      as: "span",
      className: Oi.side,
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
const Fr = Ii(function({
  className: t,
  bodyClass: n,
  noPadding: r,
  col: o,
  row: s,
  noWrap: c,
  dense: l,
  square: u,
  size: m,
  align: v,
  justify: y,
  children: x,
  leftSection: f,
  rightSection: M,
  style: S,
  ...N
}, C) {
  const A = qi({ dense: l, size: m, noPadding: r }), D = k(typeof t == "function" ? t({}) : t), O = x ? /* @__PURE__ */ i(
    Ae,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: s ? "row" : "column",
      align: v ?? "start",
      justify: y ?? "center",
      flex: "1 1 auto",
      children: x
    }
  ) : null;
  return /* @__PURE__ */ p(
    Ae,
    {
      ...N,
      ref: C,
      d: "flex",
      wrap: c ? "nowrap" : "wrap",
      dir: o ? "column" : void 0,
      pos: "relative",
      p: A.p,
      gap: A.gap,
      fz: A.fz,
      lh: A.lh,
      className: D || void 0,
      style: { borderRadius: u ? 0 : 4, ...S },
      children: [
        to(f),
        O,
        to(M)
      ]
    }
  );
});
Fr.displayName = "internal/Sections";
function Ji({
  children: e,
  style: t,
  title: n,
  w: r,
  shadow: o = 12,
  as: s = "div",
  ...c
}) {
  return /* @__PURE__ */ p(
    Ae,
    {
      ...c,
      as: s,
      d: "flex",
      dir: "column",
      justify: "start",
      gap: 10,
      p: 24,
      w: r ?? "100%",
      bg: "surface",
      c: "var(--dmc-color-text-primary)",
      bd: "1px solid var(--dmc-color-border)",
      style: X(
        {
          boxSizing: "border-box",
          borderRadius: 12,
          boxShadow: o === 0 ? "none" : `0 4px ${o}px var(--dmc-card-shadow-color)`
        },
        t
      ),
      children: [
        n ? /* @__PURE__ */ i(Ae, { as: "span", fz: 16, c: "secondary", style: { fontWeight: 600 }, children: n }) : null,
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
function We({
  children: e,
  variant: t = "filled",
  color: n = "primary",
  size: r = "m",
  shape: o = "default",
  block: s = !1,
  flat: c = !1,
  loading: l = !1,
  disabled: u = !1,
  active: m = !1,
  leftSection: v,
  rightSection: y,
  type: x = "button",
  style: f,
  onClick: M,
  className: S,
  ...N
}) {
  const { variant: C, color: A } = Qi(t, n), D = u || l, O = !e && !!v != !!y, F = O || o === "round", L = (g) => {
    if (D) {
      g.preventDefault();
      return;
    }
    M == null || M(g);
  };
  return /* @__PURE__ */ i(
    Ae,
    {
      as: "button",
      type: x,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: F ? 0 : r,
      ...N,
      "data-dmc-size": r,
      "data-color": A,
      className: k(
        "dmc-button",
        `dmc-button--${C}`,
        o !== "default" ? `dmc-button--${o}` : void 0,
        s ? "dmc-button--block" : void 0,
        c ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        m ? "dmc-button--active" : void 0,
        O ? "dmc-button--icon" : void 0,
        S
      ),
      style: f,
      disabled: D,
      "aria-busy": l || void 0,
      "aria-pressed": m || void 0,
      onClick: L,
      children: /* @__PURE__ */ i(
        Fr,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: v,
          rightSection: y,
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
function Kc({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: o = "start",
  align: s = "stretch",
  gap: c = 10,
  ...l
}) {
  const u = oa(s);
  return /* @__PURE__ */ i(
    Ae,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: ra(o),
      align: u.align,
      gap: c,
      w: n ?? "100%",
      c: "primary",
      style: X(
        { boxSizing: "border-box" },
        u.alignItems ? { alignItems: u.alignItems } : void 0,
        t
      ),
      children: e
    }
  );
}
const wn = {
  blueLg: "#2196f3",
  blue: "#236192",
  yellow: "#f0b323",
  error: "#df2727",
  green: "#3cab42"
}, cr = {
  primary: wn.blueLg,
  secondary: wn.blue,
  success: wn.green,
  warning: wn.yellow,
  error: wn.error,
  knob: "#ffffff",
  textSuccess: "#ffffff",
  textWarning: "#ffffff",
  textError: "#ffffff"
}, Dr = {
  light: {
    ...cr,
    background: "#ffffff",
    surface: "#ffffff",
    textPrimary: "#1e293b",
    textSecondary: "#64748b",
    border: "#e2e8f0",
    toggleTrackOff: "#cbd5e1",
    inputTextPrimary: "#1e293b",
    inputTextMuted: "#64748b",
    focusBg: "#f0f7ff",
    chipIdleBorder: "#cbd5e1",
    chipIdleText: "#1e293b",
    focusRing: "0 0 0 3px rgba(33, 150, 243, 0.15)",
    cardShadowColor: "rgba(0, 0, 0, 0.25)"
  },
  dark: {
    ...cr,
    background: "#121212",
    surface: "#1e1e1e",
    textPrimary: "rgb(233, 233, 233)",
    textSecondary: "rgb(233, 233, 233)",
    border: "#383838",
    toggleTrackOff: "#475569",
    inputTextPrimary: "#ffffff",
    inputTextMuted: "#b3b3b3",
    focusBg: "#1e3a5f",
    chipIdleBorder: "#475569",
    chipIdleText: "rgb(233, 233, 233)",
    focusRing: "0 0 0 3px rgba(33, 150, 243, 0.25)",
    cardShadowColor: "rgba(0, 0, 0, 0.45)"
  },
  gray: {
    ...cr,
    background: "#3c3c3d",
    surface: "#94a3b8",
    textPrimary: "#f8fafc",
    textSecondary: "#e2e8f0",
    border: "#475569",
    toggleTrackOff: "#475569",
    inputTextPrimary: "#ffffff",
    inputTextMuted: "#cbd5e1",
    focusBg: "#334155",
    chipIdleBorder: "#475569",
    chipIdleText: "#f8fafc",
    focusRing: "0 0 0 3px rgba(33, 150, 243, 0.22)",
    cardShadowColor: "rgba(0, 0, 0, 0.35)"
  }
}, ia = 4;
function aa(e, t = 12) {
  if (t === 0) return "none";
  const n = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${ia}px ${t}px ${n}`;
}
function sa(e) {
  const t = Dr[e];
  return {
    background: t.background,
    surface: t.surface,
    textPrimary: t.textPrimary,
    textSecondary: t.textSecondary,
    inputTextPrimary: t.inputTextPrimary,
    inputTextMuted: t.inputTextMuted,
    border: t.border,
    primary: t.primary,
    secondary: t.secondary,
    success: t.success,
    warning: t.warning,
    error: t.error,
    mastBlue: t.secondary,
    mastYellow: t.warning,
    cardShadowColor: t.cardShadowColor,
    focusBg: t.focusBg,
    toggleTrackOff: t.toggleTrackOff,
    knob: t.knob
  };
}
function ca(e) {
  return {
    ...e,
    cardShadow: aa(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: `1px solid ${e.border}`,
    lightGrey: Dr.light.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function la() {
  const e = {};
  for (const t of Object.keys(Dr))
    e[t] = ca(sa(t));
  return e;
}
const ln = la();
var Mo;
const Wc = ((Mo = ln.light) == null ? void 0 : Mo.primary) ?? "#2196f3";
var Co;
const Yc = ((Co = ln.light) == null ? void 0 : Co.border) ?? "#e2e8f0", da = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function ua(e) {
  return e && Object.hasOwn(ln, e) ? ln[e] : ln.light;
}
function fa(e, t) {
  return {
    theme: e.theme,
    setTheme: t,
    colors: ua(e.theme)
  };
}
const Fo = () => ({
  theme: "light"
});
let Mt = Fo(), sn = { controlled: !1 }, Mn = null;
const yr = /* @__PURE__ */ new Set();
let Vn = !1, Sn = 0;
function Xn() {
  Mn = null;
  for (const e of yr)
    e();
}
function ma(e) {
  var n;
  const t = typeof e == "function" ? e(Mt.theme) : e;
  !sn.controlled && Mt.theme !== t && (Mt = { theme: t }, Xn()), (n = sn.onThemeChange) == null || n.call(sn, t);
}
const pa = (e) => {
  ma(e);
};
function no() {
  Mt = Fo(), sn = { controlled: !1 }, Vn = !1, Mn = null;
}
function ro() {
  return Mn || (Mn = fa(Mt, pa)), Mn;
}
const dn = {
  subscribe(e) {
    return yr.add(e), () => {
      yr.delete(e);
    };
  },
  getSnapshot() {
    return ro();
  },
  getServerSnapshot() {
    return ro();
  },
  syncController(e) {
    const t = e.theme !== void 0;
    sn = {
      controlled: t,
      onThemeChange: e.onThemeChange
    };
    let n = !1;
    t ? (Mt.theme !== e.theme && (Mt = { theme: e.theme }, n = !0), Vn = !0) : Vn || (Mt = { theme: e.defaultTheme ?? "light" }, Vn = !0, n = !0), n && Xn();
  },
  incProvider() {
    Sn += 1;
  },
  decProvider() {
    Sn <= 0 || (Sn -= 1, Sn === 0 && (no(), Xn()));
  },
  /** Только для unit-тестов. */
  resetForTests() {
    Sn = 0, no(), Xn();
  }
}, oo = 24, $r = 1, Do = "topRight", $o = "top", ha = [
  "top",
  "topLeft",
  "topRight",
  "bottom",
  "bottomLeft",
  "bottomRight",
  "center",
  "centerLeft",
  "centerRight"
], ga = [
  "top",
  "bottom",
  "center",
  "centerLeft",
  "centerRight"
];
function Br() {
  return {
    notification: { placement: Do },
    message: { placement: $o, maxCount: $r }
  };
}
function ya(e, t) {
  return e ?? t.placement ?? Do;
}
function ba(e, t) {
  return e ?? t.placement ?? $o;
}
function va(e) {
  return e === "top" || e.startsWith("top");
}
function xa(e) {
  return e === "bottom" || e.startsWith("bottom");
}
function _a(e) {
  return e === "center" || e.startsWith("center");
}
function io(e, t) {
  return _a(e) ? {} : va(e) ? { top: t.top ?? oo, bottom: void 0 } : xa(e) ? { bottom: t.bottom ?? oo, top: void 0 } : {};
}
const ka = [], wa = [], Sa = [];
let Ye = [], Se = [], He = [], br = 0, Gn = !1;
const Bt = /* @__PURE__ */ new Map();
let Le = Br();
const Rt = /* @__PURE__ */ new Map(), et = /* @__PURE__ */ new Map(), qn = /* @__PURE__ */ new Map(), vr = /* @__PURE__ */ new Set();
function Ie(e) {
  const t = qn.get(e);
  if (t)
    for (const n of t)
      n();
}
function lr() {
  for (const e of vr)
    e();
}
function Rr() {
  return br += 1, br;
}
function Ht(e) {
  var t;
  (t = e == null ? void 0 : e.onClose) == null || t.call(e);
}
function Cn(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function dr(e) {
  const t = Ye.find((n) => n._messageId === e);
  t && (Cn(t, Rt), Ht(t), Ye = Ye.filter((n) => n._messageId !== e), Ie("notification"));
}
function Kn(e) {
  const t = Se.find((n) => n._messageId === e);
  t && (Cn(t, et), Ht(t), Se = Se.filter((n) => n._messageId !== e), Ie("message"));
}
function Na(e) {
  if (!(e != null && e._key))
    return;
  Bt.get(e._key) === e._modalId && Bt.delete(e._key);
}
function ur(e) {
  const t = He.find((n) => n._modalId === e);
  t && (Na(t), He = He.filter((n) => n._modalId !== e), Ie("modal"));
}
function Ta() {
  const e = Le.notification.maxCount;
  if (e == null || e <= 0)
    return;
  const t = new Set(Ye.map((r) => r._placement));
  let n = Ye;
  for (const r of t) {
    const o = n.filter((l) => l._placement === r);
    if (o.length <= e)
      continue;
    const s = o.slice(0, o.length - e), c = new Set(s.map((l) => l._messageId));
    for (const l of s)
      Cn(l, Rt), Ht(l);
    n = n.filter((l) => !c.has(l._messageId));
  }
  Ye = n;
}
function ao() {
  const e = Le.message.maxCount ?? $r;
  if (e <= 0)
    return;
  const t = new Set(Se.map((r) => r._placement));
  let n = Se;
  for (const r of t) {
    const o = n.filter((l) => l._placement === r);
    if (o.length <= e)
      continue;
    const s = o.slice(0, o.length - e), c = new Set(s.map((l) => l._messageId));
    for (const l of s)
      Cn(l, et), Ht(l);
    n = n.filter((l) => !c.has(l._messageId));
  }
  Se = n;
}
function Ma(e, t) {
  const n = ya(
    t == null ? void 0 : t.placement,
    Le.notification
  );
  return {
    ...e,
    _messageId: Rr(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function fr(e, t) {
  const n = ba(t == null ? void 0 : t.placement, Le.message);
  return {
    ...e,
    _messageId: Rr(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function Wn(e) {
  var t;
  Gn || typeof process < "u" && ((t = process.env) == null ? void 0 : t.NODE_ENV) !== "production" && console.warn(
    `[dmc-ui] ${e} вызван до mount FeedbackHost (ThemeProvider); событие буферизуется в store.`
  );
}
const U = {
  subscribe(e, t) {
    let n = qn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), qn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && qn.delete(e);
    };
  },
  subscribeConfig(e) {
    return vr.add(e), () => {
      vr.delete(e);
    };
  },
  getConfigSnapshot() {
    return Le;
  },
  patchNotificationConfig(e) {
    Le = {
      ...Le,
      notification: {
        ...Le.notification,
        ...e,
        placement: e.placement ?? Le.notification.placement
      }
    }, lr();
  },
  patchMessageConfig(e) {
    Le = {
      ...Le,
      message: {
        ...Le.message,
        ...e,
        placement: e.placement ?? Le.message.placement,
        maxCount: e.maxCount ?? Le.message.maxCount
      }
    }, lr();
  },
  getNotificationSnapshot() {
    return Ye;
  },
  getMessageSnapshot() {
    return Se;
  },
  getModalSnapshot() {
    return He;
  },
  setHostReady(e) {
    Gn = e;
  },
  isHostReady() {
    return Gn;
  },
  showModal(e) {
    Wn("modal");
    const t = e.key;
    if (t) {
      const r = Bt.get(t);
      r != null && ur(r);
    }
    const n = {
      ...e,
      _modalId: Rr(),
      _key: t,
      _type: e.type ?? "open",
      _confirmLoading: !1
    };
    return t && Bt.set(t, n._modalId), He = [...He, n], Ie("modal"), n._modalId;
  },
  updateModal(e, t) {
    const n = He.findIndex((s) => s._modalId === e);
    if (n < 0)
      return;
    const r = He[n], o = { ...r, ...t, _modalId: r._modalId, _key: r._key, _type: r._type };
    He = [...He.slice(0, n), o, ...He.slice(n + 1)], Ie("modal");
  },
  removeModal(e) {
    He.every((t) => t._modalId !== e) || ur(e);
  },
  destroyModal(e) {
    if (e == null) {
      He = [], Bt.clear(), Ie("modal");
      return;
    }
    const t = Bt.get(e);
    t != null && ur(t);
  },
  pushNotification(e, t) {
    if (Wn("notification"), t != null && t.key) {
      const r = Rt.get(t.key);
      r != null && dr(r);
    }
    const n = Ma(e, t);
    return t != null && t.key && Rt.set(t.key, n._messageId), Ye = [...Ye, n], Ta(), Ie("notification"), n._messageId;
  },
  removeNotification(e) {
    Ye.every((t) => t._messageId !== e) || dr(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of Ye)
        Ht(n);
      Ye = [], Rt.clear(), Ie("notification");
      return;
    }
    const t = Rt.get(e);
    t != null && dr(t);
  },
  clearNotifications() {
    U.destroyNotification();
  },
  replaceMessage(e, t) {
    if (Wn("message"), t != null && t.key) {
      const r = et.get(t.key);
      r != null && Kn(r);
      const o = fr(e, t);
      return et.set(t.key, o._messageId), Se = [...Se, o], ao(), Ie("message"), o._messageId;
    }
    for (const r of Se)
      Cn(r, et), Ht(r);
    et.clear();
    const n = fr(e, t);
    return Se = [n], Ie("message"), n._messageId;
  },
  showMessage(e, t) {
    if (Wn("message"), t != null && t.key) {
      const r = et.get(t.key);
      r != null && Kn(r);
    }
    const n = fr(e, t);
    return t != null && t.key && et.set(t.key, n._messageId), Se = [...Se, n], ao(), Ie("message"), n._messageId;
  },
  removeMessage(e) {
    Se.every((t) => t._messageId !== e) || Kn(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of Se)
        Ht(n);
      Se = [], et.clear(), Ie("message");
      return;
    }
    const t = et.get(e);
    t != null && Kn(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    Ye = [], Se = [], He = [], br = 0, Gn = !1, Rt.clear(), et.clear(), Bt.clear(), Le = Br(), Ie("notification"), Ie("message"), Ie("modal"), lr();
  }
};
function Ca() {
  const e = se(
    (r) => U.subscribe("notification", r),
    []
  ), t = se(() => U.getNotificationSnapshot(), []), n = se(() => ka, []);
  return Wt(e, t, n);
}
function Pa() {
  const e = se(
    (r) => U.subscribe("message", r),
    []
  ), t = se(() => U.getMessageSnapshot(), []), n = se(() => wa, []);
  return Wt(e, t, n);
}
function Ea() {
  const e = se(
    (r) => U.subscribe("modal", r),
    []
  ), t = se(() => U.getModalSnapshot(), []), n = se(() => Sa, []);
  return Wt(e, t, n);
}
const Ia = Br();
function La() {
  const e = se(
    (r) => U.subscribeConfig(r),
    []
  ), t = se(() => U.getConfigSnapshot(), []), n = se(() => Ia, []);
  return Wt(e, t, n);
}
const Bo = Tr(null);
function Ro() {
  return Cr(Bo);
}
function Aa({
  children: e,
  color: t = "primary",
  icon: n,
  showIcon: r,
  loading: o = !1,
  life: s,
  sticky: c = !1,
  onClose: l,
  onClick: u,
  pauseOnHover: m = !1,
  showProgress: v = !1,
  style: y,
  _messageId: x
}) {
  const f = Ro(), M = se(() => {
    x != null && (f == null || f.remove(x)), l == null || l();
  }, [x, l, f]), { visible: S, progressRatio: N, handlePause: C, handleResume: A, showProgressBar: D } = Ar({
    life: s,
    sticky: c,
    pauseOnHover: m,
    showProgress: v,
    onDismiss: M
  });
  if (!S)
    return null;
  const O = r ?? (n == null && !o), F = o ? /* @__PURE__ */ i(Or, { size: 18, thickness: 4 }) : n || (O ? /* @__PURE__ */ i(Lr, { color: t }) : null);
  return /* @__PURE__ */ p(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: k("dmc-message", D ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: X(y, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: C,
      onMouseLeave: A,
      children: [
        F ? /* @__PURE__ */ i("div", { className: "dmc-message__icon", children: F }) : null,
        /* @__PURE__ */ i("div", { className: "dmc-message__content", children: e }),
        D ? /* @__PURE__ */ i(
          Ir,
          {
            ratio: N,
            color: t,
            trackClassName: "dmc-message__progress-track",
            barClassName: "dmc-message__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function Fe() {
  return Wt(
    dn.subscribe,
    dn.getSnapshot,
    dn.getServerSnapshot
  );
}
function Oa({
  title: e,
  titleId: t,
  toolbar: n,
  toolbarWrap: r = !0,
  style: o
}) {
  return /* @__PURE__ */ p("header", { className: "dmc-ui-modal-header", style: X(void 0, o), children: [
    /* @__PURE__ */ i("h2", { id: t, className: "dmc-ui-modal-header-title", children: e }),
    n ? r ? /* @__PURE__ */ i("div", { className: "dmc-ui-modal-header-toolbar", children: n }) : n : null
  ] });
}
function Fa({ onClick: e, title: t = "Закрыть", style: n }) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: "dmc-ui-drawer-close",
      title: t,
      "aria-label": t,
      onClick: e,
      style: X(void 0, n),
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
function jc({
  open: e = !0,
  onClose: t,
  animation_background: n = 2,
  title: r,
  titleId: o,
  toolbar: s,
  headerActions: c,
  children: l,
  footer: u,
  w: m,
  style: v,
  layoutStyle: y,
  rootStyle: x,
  usePortal: f = !0,
  closeOnBackdrop: M = !0
}) {
  const { theme: S } = Fe(), [N, C] = P(!1);
  if (ve(() => {
    if (!e) {
      C(!1);
      return;
    }
    const L = requestAnimationFrame(() => C(!0));
    return () => cancelAnimationFrame(L);
  }, [e]), ve(() => {
    if (!e)
      return;
    const L = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = L;
    };
  }, [e]), ve(() => {
    if (!e || !t)
      return;
    const L = (g) => {
      g.key === "Escape" && t();
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [e, t]), !e)
    return null;
  const A = (L) => {
    M && t && L.target === L.currentTarget && t();
  }, D = s ?? c, O = Number.isInteger(Number(n)) && Number(n) >= 0 && Number(n) <= 5 ? Number(n) : 2, F = /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-ui-modal-background",
      "data-animation-background": O,
      onClick: A,
      children: /* @__PURE__ */ i(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": o,
          className: "dmc-ui-drawer",
          "data-dmc-theme": S,
          "data-entered": N ? "true" : "false",
          style: X(m != null ? { width: m } : void 0, x),
          children: /* @__PURE__ */ p("div", { className: "dmc-ui-drawer-layout", style: y, children: [
            /* @__PURE__ */ p("section", { className: "dmc-ui-drawer-body", style: v, "aria-labelledby": o, children: [
              r ? /* @__PURE__ */ i(Oa, { title: r, titleId: o, toolbar: D }) : null,
              l
            ] }),
            u ? /* @__PURE__ */ i("div", { className: "dmc-ui-drawer-footer", children: u }) : null
          ] })
        }
      )
    }
  );
  return f ? Er(F, document.body) : F;
}
let zt = null, so = !1;
function Da(e) {
  return typeof window > "u" ? !1 : e.x >= 0 && e.y >= 0 && e.x <= window.innerWidth && e.y <= window.innerHeight;
}
function $a() {
  return typeof window > "u" ? { x: 0, y: 0 } : { x: window.innerWidth / 2, y: 0 };
}
function Ba(e) {
  zt = { x: e.clientX, y: e.clientY };
}
function Ra(e) {
  zt = { x: e.clientX, y: e.clientY };
}
function za(e) {
  e.relatedTarget == null && (zt = null);
}
function zr() {
  so || typeof window > "u" || (so = !0, window.addEventListener("pointerdown", Ba, !0), window.addEventListener("pointermove", Ra, !0), document.addEventListener("pointerout", za, !0));
}
function Ha(e) {
  return e == null ? null : typeof e == "object" && "current" in e ? e.current : e;
}
function Ka(e) {
  const t = Ha(e);
  if (!t || typeof t.getBoundingClientRect != "function")
    return null;
  const n = t.getBoundingClientRect();
  return {
    x: n.left + n.width / 2,
    y: n.top + n.height / 2
  };
}
function Wa(e) {
  zr();
  const t = Ka(e);
  return t || (zt && Da(zt) ? { x: zt.x, y: zt.y } : $a());
}
function Ya(e, t) {
  return {
    x: t.x - (e.left + e.width / 2),
    y: t.y - (e.top + e.height / 2)
  };
}
const ja = 400;
zr();
const mr = [
  "n",
  "s",
  "e",
  "w",
  "ne",
  "nw",
  "se",
  "sw"
], co = 280, xr = 160;
function Ua(e) {
  return e ? e === !0 ? [...mr] : typeof e == "string" ? mr.includes(e) ? [e] : [] : e.filter((t) => mr.includes(t)) : [];
}
function lo(e, t) {
  return e == null ? `${t}px` : typeof e == "number" ? `${e}px` : e;
}
function Va(e, t) {
  if (typeof e == "number" && Number.isFinite(e))
    return e;
  if (typeof e == "string") {
    const n = Number.parseFloat(e);
    if (Number.isFinite(n))
      return n;
  }
  return t;
}
function tr(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function Xa(e) {
  const {
    onSave: t,
    onApply: n,
    onCancel: r,
    onClose: o,
    okText: s = "Сохранить",
    applyText: c = "Применить",
    cancelText: l = "Отменить",
    confirmLoading: u = !1
  } = e;
  if (!t && !n && !r)
    return null;
  const m = r != null || t != null || n != null;
  return /* @__PURE__ */ p("div", { className: "dmc-modal-footer", children: [
    m ? /* @__PURE__ */ i(We, { variant: "outline", onClick: () => {
      var y;
      (y = r ?? o) == null || y();
    }, disabled: u, children: l }) : null,
    n ? /* @__PURE__ */ i(We, { variant: "outline", color: "primary", onClick: n, loading: u, children: c }) : null,
    t ? /* @__PURE__ */ i(We, { onClick: t, loading: u, children: s }) : null
  ] });
}
function Ga(e, t, n, r) {
  let { left: o, top: s, width: c, height: l } = e;
  return t.includes("e") && (c = Math.max(co, e.width + n)), t.includes("s") && (l = Math.max(xr, e.height + r)), t.includes("w") && (c = Math.max(co, e.width - n), o = e.left + (e.width - c)), t.includes("n") && (l = Math.max(xr, e.height - r), s = e.top + (e.height - l)), o = tr(o, 0, Math.max(0, window.innerWidth - c)), s = tr(s, 0, Math.max(0, window.innerHeight - l)), { left: o, top: s, width: c, height: l };
}
function uo(e, t) {
  const n = e.getBoundingClientRect(), r = Ya(n, t);
  return {
    "--dmc-modal-dx": `${r.x}px`,
    "--dmc-modal-dy": `${r.y}px`
  };
}
function qa({
  open: e = !1,
  onClose: t,
  title: n,
  titleId: r,
  children: o,
  footer: s,
  onSave: c,
  onApply: l,
  onCancel: u,
  okText: m,
  applyText: v,
  cancelText: y,
  confirmLoading: x = !1,
  width: f = 520,
  height: M,
  centered: S = !0,
  mask: N = !0,
  maskClosable: C = !0,
  keyboard: A = !0,
  destroyOnClose: D = !1,
  zIndex: O = 1e3,
  resize: F = !1,
  draggable: L = !1,
  anchor: g,
  style: q,
  bodyStyle: V,
  maskStyle: J,
  wrapStyle: ne,
  closable: ce = !0
}) {
  const { colors: ue } = Fe(), H = Yt(), ae = r ?? H, ee = ge(null), ye = ge({ x: 0, y: 0 }), _e = ge(e), [fe, Ne] = P(!1), [B, be] = P(!1), [Te, le] = P(!1), [Ce, Me] = P({}), [me, ke] = P(null), pe = ge(null), T = Ua(F), R = e || B || Te || !e && fe;
  if (ve(() => {
    zr();
  }, []), ht(() => {
    e ? (ye.current = Wa(g), le(!1), be(!1), Ne(!1), ke(null)) : _e.current && le(!0), _e.current = e;
  }, [e, g]), ht(() => {
    if (!e || B || Te)
      return;
    const b = ee.current;
    if (!b)
      return;
    b.style.transition = "none", b.style.transform = "none", b.style.opacity = "0", b.offsetWidth;
    const K = uo(b, ye.current), oe = String(K["--dmc-modal-dx"] ?? "0px"), Q = String(K["--dmc-modal-dy"] ?? "0px");
    b.style.setProperty("--dmc-modal-dx", oe), b.style.setProperty("--dmc-modal-dy", Q), Me(K), b.style.transform = `translate(${oe}, ${Q}) scale(0.05)`, b.style.opacity = "0", b.offsetWidth, b.style.transition = "";
    let Pe = 0;
    const Ee = requestAnimationFrame(() => {
      Pe = requestAnimationFrame(() => {
        b.style.transform = "", b.style.opacity = "", Ne(!0);
      });
    });
    return () => {
      cancelAnimationFrame(Ee), cancelAnimationFrame(Pe);
    };
  }, [e, B, Te, f, M, S]), ht(() => {
    if (!Te)
      return;
    if (!fe) {
      le(!1), be(!1), Ne(!1), ke(null);
      return;
    }
    const b = ee.current;
    if (b && me != null) {
      const K = b.style.transform, oe = b.style.transition;
      b.style.transition = "none", b.style.transform = "none", b.offsetWidth;
      const Q = uo(b, ye.current);
      b.style.transform = K, b.style.transition = oe;
      const Pe = String(Q["--dmc-modal-dx"] ?? "0px"), Ee = String(Q["--dmc-modal-dy"] ?? "0px");
      b.style.setProperty("--dmc-modal-dx", Pe), b.style.setProperty("--dmc-modal-dy", Ee), Me(Q), b.offsetWidth;
    } else b && b.offsetWidth;
    Ne(!1), be(!0), le(!1);
  }, [Te, fe, me]), ve(() => {
    if (!B)
      return;
    const b = window.setTimeout(() => {
      be(!1), ke(null);
    }, ja + 50);
    return () => window.clearTimeout(b);
  }, [B]), ve(() => {
    if (!R)
      return;
    const b = document.body.style.overflow, K = document.body.style.paddingRight, oe = window.innerWidth - document.documentElement.clientWidth;
    return document.body.style.overflow = "hidden", oe > 0 && (document.body.style.paddingRight = `${oe}px`), () => {
      document.body.style.overflow = b, document.body.style.paddingRight = K;
    };
  }, [R]), ve(() => {
    if (!e || !A || !t)
      return;
    const b = (K) => {
      K.key === "Escape" && t();
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [e, A, t]), ve(() => {
    const b = (oe) => {
      const Q = pe.current;
      if (!Q)
        return;
      const Pe = oe.clientX - Q.startX, Ee = oe.clientY - Q.startY;
      if (Q.kind === "drag") {
        const vt = {
          ...Q.origin,
          left: tr(Q.origin.left + Pe, 0, Math.max(0, window.innerWidth - Q.origin.width)),
          top: tr(Q.origin.top + Ee, 0, Math.max(0, window.innerHeight - Q.origin.height))
        };
        ke(vt);
        return;
      }
      ke(Ga(Q.origin, Q.edge, Pe, Ee));
    }, K = () => {
      pe.current = null;
    };
    return window.addEventListener("pointermove", b), window.addEventListener("pointerup", K), () => {
      window.removeEventListener("pointermove", b), window.removeEventListener("pointerup", K);
    };
  }, []), !R && D || typeof document > "u")
    return null;
  const re = !R, De = () => {
    B && (be(!1), ke(null));
  }, E = (b) => {
    b.target === b.currentTarget && (b.propertyName !== "transform" && b.propertyName !== "opacity" || !e && B && De());
  }, je = () => {
    const b = ee.current;
    if (!b)
      return null;
    const K = b.getBoundingClientRect();
    return {
      left: K.left,
      top: K.top,
      width: K.width,
      height: K.height
    };
  }, Z = (b) => {
    if (!L || b.button !== 0 || !e || B || b.target.closest("button"))
      return;
    const oe = me ?? je();
    oe && (b.preventDefault(), pe.current = {
      kind: "drag",
      startX: b.clientX,
      startY: b.clientY,
      origin: oe
    }, ke(oe));
  }, tt = (b) => (K) => {
    if (K.button !== 0 || !e || B)
      return;
    const oe = me ?? je();
    oe && (K.preventDefault(), K.stopPropagation(), pe.current = {
      kind: "resize",
      edge: b,
      startX: K.clientX,
      startY: K.clientY,
      origin: oe
    }, ke(oe));
  }, te = () => {
    C && t && e && !B && t();
  }, Ue = (b) => {
    b.stopPropagation();
  }, Pt = s === void 0 ? Xa({
    onSave: c,
    onApply: l,
    onCancel: u,
    onClose: t,
    okText: m,
    applyText: v,
    cancelText: y,
    confirmLoading: x
  }) : null, bt = s === void 0 ? Pt : s, nt = me != null, we = fe && !B, $e = X(
    nt ? {
      position: "fixed",
      left: me.left,
      top: me.top,
      width: me.width,
      height: me.height,
      margin: 0,
      background: ue.surface,
      color: ue.textPrimary
    } : {
      width: lo(f, 520),
      height: M != null ? lo(M, Va(M, xr)) : void 0,
      background: ue.surface,
      color: ue.textPrimary
    },
    Ce,
    q
  ), qe = /* @__PURE__ */ p(
    "div",
    {
      className: "dmc-modal-root",
      style: X({ zIndex: O }, re && { display: "none" }),
      "aria-hidden": re || void 0,
      children: [
        N ? /* @__PURE__ */ i(
          "div",
          {
            className: k("dmc-modal-mask", we ? "dmc-modal-mask--visible" : void 0),
            style: J,
            onClick: te
          }
        ) : null,
        /* @__PURE__ */ i(
          "div",
          {
            className: k(
              "dmc-modal-wrap",
              S && !nt ? "dmc-modal-wrap--centered" : void 0
            ),
            style: ne,
            onClick: N ? te : void 0,
            children: /* @__PURE__ */ p(
              "div",
              {
                ref: ee,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": n != null ? ae : void 0,
                className: k("dmc-modal-panel", we ? "dmc-modal-panel--visible" : void 0),
                onClick: Ue,
                onTransitionEnd: E,
                style: $e,
                children: [
                  n != null || ce ? /* @__PURE__ */ p(
                    "div",
                    {
                      className: k("dmc-modal-header", L ? "dmc-modal-header--draggable" : void 0),
                      onPointerDown: Z,
                      children: [
                        n != null ? /* @__PURE__ */ i("h2", { id: ae, className: "dmc-modal-title", style: { color: ue.textPrimary }, children: n }) : /* @__PURE__ */ i("span", {}),
                        ce && t ? /* @__PURE__ */ i(Fa, { onClick: t }) : null
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ i("div", { className: "dmc-modal-body", style: V, children: o }),
                  bt,
                  T.map((b) => /* @__PURE__ */ i(
                    "div",
                    {
                      className: k("dmc-modal-resize", `dmc-modal-resize--${b}`),
                      onPointerDown: tt(b)
                    },
                    b
                  ))
                ]
              }
            )
          }
        )
      ]
    }
  );
  return Er(qe, document.body);
}
const Ja = {
  open: "",
  confirm: "Подтверждение",
  info: "Информация",
  success: "Успех",
  error: "Ошибка",
  warning: "Предупреждение"
};
function Za({ item: e }) {
  const [t, n] = P(!!e._confirmLoading), r = e.okCancel === !0, o = Ja[e._type], s = e.title ?? (o || void 0), c = e.okText ?? "OK", l = e.cancelText ?? "Отменить", u = () => {
    U.removeModal(e._modalId);
  }, m = async () => {
    if (!e.onOk) {
      u();
      return;
    }
    try {
      const x = e.onOk();
      x && typeof x.then == "function" && (n(!0), U.updateModal(e._modalId, { _confirmLoading: !0 }), await x), u();
    } catch {
      n(!1), U.updateModal(e._modalId, { _confirmLoading: !1 });
    }
  }, v = () => {
    var x;
    (x = e.onCancel) == null || x.call(e), u();
  }, y = /* @__PURE__ */ i("div", { className: "dmc-modal-footer", children: /* @__PURE__ */ i(We, { onClick: m, loading: t, children: c }) });
  return /* @__PURE__ */ i(
    qa,
    {
      open: !0,
      title: s,
      onClose: v,
      width: e.width,
      maskClosable: e.maskClosable ?? !0,
      keyboard: e.keyboard ?? !0,
      zIndex: e.zIndex ?? 1e3,
      destroyOnClose: !0,
      closable: !0,
      resize: !1,
      draggable: !1,
      confirmLoading: t,
      footer: r ? void 0 : y,
      onSave: r ? m : void 0,
      onCancel: r ? v : void 0,
      okText: c,
      cancelText: l,
      children: e.content
    }
  );
}
function Qa() {
  const e = Ea();
  return /* @__PURE__ */ i(Kt, { children: e.map((t) => /* @__PURE__ */ i(Za, { item: t }, t._modalId)) });
}
function es({
  onClick: e,
  label: t,
  className: n
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: k("dmc-feedback-close-btn", n),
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
function ts({
  title: e,
  children: t,
  action: n,
  color: r = "primary",
  icon: o,
  showIcon: s,
  closable: c = !0,
  loading: l = !1,
  life: u,
  sticky: m = !1,
  onClose: v,
  onClick: y,
  pauseOnHover: x = !1,
  showProgress: f = !1,
  style: M,
  _messageId: S
}) {
  const N = Ro(), C = se(() => {
    S != null && (N == null || N.remove(S)), v == null || v();
  }, [S, v, N]), { visible: A, dismiss: D, progressRatio: O, handlePause: F, handleResume: L, showProgressBar: g } = Ar({
    life: u,
    sticky: m,
    pauseOnHover: x,
    showProgress: f,
    onDismiss: C
  });
  if (!A)
    return null;
  const q = s ?? (o == null && !l), V = c || S != null && N != null, J = l ? /* @__PURE__ */ i(Or, { size: 18, thickness: 4 }) : o || (q ? /* @__PURE__ */ i(Lr, { color: r }) : null);
  return /* @__PURE__ */ p(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: k(
        "dmc-notification",
        g ? "dmc-notification--with-progress" : void 0
      ),
      "data-color": r,
      style: X(M, y ? { cursor: "pointer" } : void 0),
      onClick: y,
      onMouseEnter: F,
      onMouseLeave: L,
      children: [
        J ? /* @__PURE__ */ i("div", { className: "dmc-notification__icon", children: J }) : null,
        /* @__PURE__ */ p("div", { className: "dmc-notification__body", children: [
          e ? /* @__PURE__ */ i("div", { className: "dmc-notification__title", children: e }) : null,
          t ? /* @__PURE__ */ i("div", { className: "dmc-notification__description", children: t }) : null,
          n ? /* @__PURE__ */ i(
            "div",
            {
              className: "dmc-notification__action",
              onClick: (ne) => {
                ne.stopPropagation();
              },
              children: n
            }
          ) : null
        ] }),
        V ? /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-notification__close",
            onClick: (ne) => {
              ne.stopPropagation();
            },
            children: /* @__PURE__ */ i(es, { label: "Закрыть", onClick: () => D() })
          }
        ) : null,
        g ? /* @__PURE__ */ i(
          Ir,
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
function ns(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function rs(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function fo({
  channel: e,
  placement: t,
  items: n,
  remove: r,
  offsetStyle: o
}) {
  const s = pt(() => ({ remove: r }), [r]);
  if (n.length === 0)
    return null;
  const c = e === "message" ? `dmc-feedback-host--message-${t}` : `dmc-feedback-host--${t}`;
  return /* @__PURE__ */ i(
    "div",
    {
      className: k(
        "dmc-feedback-host",
        e === "notification" ? "dmc-feedback-host--notification" : "dmc-feedback-host--message",
        c,
        t === "bottom" || t === "bottomLeft" || t === "bottomRight" ? "dmc-feedback-host--from-bottom" : void 0
      ),
      style: o,
      "aria-live": "polite",
      children: /* @__PURE__ */ i(Bo.Provider, { value: s, children: e === "message" ? n.map((u) => /* @__PURE__ */ i(Aa, { ...ns(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ i(ts, { ...rs(u) }, u._messageId)) })
    }
  );
}
function os() {
  const e = Ca(), t = Pa(), n = La();
  return ht(() => (U.setHostReady(!0), () => {
    U.setHostReady(!1);
  }), []), /* @__PURE__ */ p(Kt, { children: [
    ha.map((r) => /* @__PURE__ */ i(
      fo,
      {
        channel: "notification",
        placement: r,
        items: e.filter((o) => o._placement === r),
        remove: (o) => U.removeNotification(o),
        offsetStyle: io(r, n.notification)
      },
      `notification-${r}`
    )),
    ga.map((r) => /* @__PURE__ */ i(
      fo,
      {
        channel: "message",
        placement: r,
        items: t.filter((o) => o._placement === r),
        remove: (o) => U.removeMessage(o),
        offsetStyle: io(r, n.message)
      },
      `message-${r}`
    )),
    /* @__PURE__ */ i(Qa, {})
  ] });
}
function Uc({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light"
}) {
  dn.syncController({
    theme: t,
    defaultTheme: r,
    onThemeChange: n
  });
  const { theme: o } = Fe();
  return ht(() => (dn.incProvider(), () => {
    dn.decProvider();
  }), []), /* @__PURE__ */ p("div", { className: "dmc-ui-root", "data-dmc-theme": o, children: [
    e,
    /* @__PURE__ */ i(os, {})
  ] });
}
const rr = ["xs", "s", "m", "l", "xl"], or = {
  xs: {
    spacing: "8px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "4px",
    fontSize: "14px",
    fontScale: "0.85",
    controlMinHeight: "34px",
    controlPaddingY: "7px",
    controlPaddingX: "10px",
    controlFontSize: "12px",
    captionFontSize: "10px",
    chipPaddingY: "7px",
    chipPaddingX: "12px",
    chipMinHeight: "26px",
    chipFontSize: "12px",
    gap: "7px",
    iconSize: "17px",
    toggleTrackW: "31px",
    toggleTrackH: "17px",
    toggleKnob: "13px",
    toggleKnobTranslate: "14px",
    keypadMin: "31px"
  },
  s: {
    spacing: "12px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "6px",
    fontSize: "14px",
    fontScale: "0.92",
    controlMinHeight: "37px",
    controlPaddingY: "7px",
    controlPaddingX: "11px",
    controlFontSize: "13px",
    captionFontSize: "11px",
    chipPaddingY: "7px",
    chipPaddingX: "13px",
    chipMinHeight: "28px",
    chipFontSize: "13px",
    gap: "7px",
    iconSize: "18px",
    toggleTrackW: "33px",
    toggleTrackH: "18px",
    toggleKnob: "14px",
    toggleKnobTranslate: "15px",
    keypadMin: "33px"
  },
  m: {
    spacing: "16px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "8px",
    fontSize: "16px",
    fontScale: "1",
    controlMinHeight: "40px",
    controlPaddingY: "8px",
    controlPaddingX: "12px",
    controlFontSize: "14px",
    captionFontSize: "12px",
    chipPaddingY: "8px",
    chipPaddingX: "14px",
    chipMinHeight: "30px",
    chipFontSize: "14px",
    gap: "8px",
    iconSize: "20px",
    toggleTrackW: "36px",
    toggleTrackH: "20px",
    toggleKnob: "16px",
    toggleKnobTranslate: "16px",
    keypadMin: "36px"
  },
  l: {
    spacing: "24px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "12px",
    fontSize: "18px",
    fontScale: "1.08",
    controlMinHeight: "43px",
    controlPaddingY: "9px",
    controlPaddingX: "13px",
    controlFontSize: "15px",
    captionFontSize: "13px",
    chipPaddingY: "9px",
    chipPaddingX: "15px",
    chipMinHeight: "32px",
    chipFontSize: "15px",
    gap: "9px",
    iconSize: "22px",
    toggleTrackW: "39px",
    toggleTrackH: "22px",
    toggleKnob: "18px",
    toggleKnobTranslate: "17px",
    keypadMin: "39px"
  },
  xl: {
    spacing: "32px",
    padding: "var(--dmc-spacing)",
    margin: "var(--dmc-spacing)",
    borderRadius: "16px",
    fontSize: "20px",
    fontScale: "1.16",
    controlMinHeight: "46px",
    controlPaddingY: "9px",
    controlPaddingX: "14px",
    controlFontSize: "16px",
    captionFontSize: "14px",
    chipPaddingY: "9px",
    chipPaddingX: "16px",
    chipMinHeight: "35px",
    chipFontSize: "16px",
    gap: "9px",
    iconSize: "23px",
    toggleTrackW: "42px",
    toggleTrackH: "23px",
    toggleKnob: "19px",
    toggleKnobTranslate: "19px",
    keypadMin: "42px"
  }
};
function is() {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}
function Nn(e) {
  const t = is();
  for (const n of rr)
    t[n] = e(or[n]);
  return t.base = t.m, t;
}
function as(e) {
  return {
    fontScale: e.fontScale,
    controlMinHeight: e.controlMinHeight,
    controlPaddingY: e.controlPaddingY,
    controlPaddingX: e.controlPaddingX,
    controlFontSize: e.controlFontSize,
    captionFontSize: e.captionFontSize,
    chipPaddingY: e.chipPaddingY,
    chipPaddingX: e.chipPaddingX,
    chipMinHeight: e.chipMinHeight,
    chipFontSize: e.chipFontSize,
    gap: e.gap,
    iconSize: e.iconSize,
    toggleTrackW: e.toggleTrackW,
    toggleTrackH: e.toggleTrackH,
    toggleKnob: e.toggleKnob,
    toggleKnobTranslate: e.toggleKnobTranslate,
    keypadMin: e.keypadMin
  };
}
const Vc = {
  spacing: Nn((e) => e.spacing),
  padding: Nn((e) => e.padding),
  margin: Nn((e) => e.margin),
  radius: Nn((e) => e.borderRadius),
  fontSize: Nn((e) => e.fontSize)
}, Xc = rr.reduce(
  (e, t) => (e[t] = as(or[t]), e),
  {}
);
function Re(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const ze = or.m, Gc = {
  controlMinHeight: Re(ze.controlMinHeight),
  controlPaddingY: Re(ze.controlPaddingY),
  controlPaddingX: Re(ze.controlPaddingX),
  controlFontSize: Re(ze.controlFontSize),
  captionFontSize: Re(ze.captionFontSize),
  chipPaddingY: Re(ze.chipPaddingY),
  chipPaddingX: Re(ze.chipPaddingX),
  chipMinHeight: Re(ze.chipMinHeight),
  groupGap: Re(ze.gap),
  toggleTrackW: Re(ze.toggleTrackW),
  toggleTrackH: Re(ze.toggleTrackH),
  toggleKnob: Re(ze.toggleKnob),
  toggleKnobTranslate: Re(ze.toggleKnobTranslate),
  iconSize: Re(ze.iconSize)
}, zo = rr.reduce(
  (e, t) => (e[t] = Number.parseFloat(or[t].fontScale) || 1, e),
  {}
);
function yt(e) {
  return rr.includes(e ?? "") ? e : "m";
}
function qc(e) {
  return zo[yt(e)];
}
function Jc(e, t) {
  return Math.round(e * zo[yt(t)]);
}
const Zc = ln.light;
function Qc({
  title: e,
  children: t,
  size: n,
  style: r,
  ...o
}) {
  const { colors: s } = Fe(), c = yt(n);
  return /* @__PURE__ */ p(
    "div",
    {
      className: "dmc-ui-container-border-title",
      "data-dmc-size": c,
      style: X({ color: s.textPrimary }, r),
      ...o,
      children: [
        e ? /* @__PURE__ */ i("span", { className: "dmc-ui-container-border-title-label", children: e }) : null,
        t
      ]
    }
  );
}
const mo = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function ss(e) {
  return `(max-width: ${e in mo ? mo[e] : e})`;
}
function Tt(e, t) {
  return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
function un(e, t) {
  const n = e[t];
  return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
}
function pr(e) {
  return !!e && !e.startsWith(".");
}
function hr(e, t) {
  return {
    field: e.field,
    header: e.header ?? e.field,
    source: e,
    segmentId: t
  };
}
function cs(e) {
  return Ho(e).flatMap((t) => t.leaves);
}
function Ho(e) {
  const t = [];
  return e.forEach((n, r) => {
    const o = n.nested.filter((c) => pr(c.field)), s = n.nested.filter((c) => !pr(c.field));
    if (o.length > 0) {
      const c = n.field ?? `group:${r}:${Tt(n.header, String(r))}`;
      t.push({
        id: c,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: o.map((l) => hr(l, c)),
        subheaders: []
      });
      return;
    }
    if (n.field && s.length > 0) {
      t.push({
        id: n.field,
        kind: "split",
        header: n.header ?? n.field,
        source: n,
        leaves: [hr(n, n.field)],
        subheaders: s.map((c) => c.header ?? c.field ?? "")
      });
      return;
    }
    pr(n.field) && t.push({
      id: n.field,
      kind: "leaf",
      header: n.header ?? n.field,
      source: n,
      leaves: [hr(n, n.field)],
      subheaders: []
    });
  }), t;
}
function Jn(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function po(e, t, n) {
  const r = new Map(e.map((c) => [c.id, c])), o = t.filter((c) => r.has(c)), s = e.map((c) => c.id).filter((c) => !o.includes(c));
  return [...o, ...s].map((c) => {
    const l = r.get(c);
    return l.kind !== "group" ? l : { ...l, leaves: ds(l.leaves, n) };
  });
}
function ls(e, t) {
  return e.flatMap((n) => {
    var o;
    if (n.kind === "split") {
      const s = (o = n.leaves[0]) == null ? void 0 : o.field;
      return !s || t.includes(s) ? [] : [n];
    }
    const r = n.leaves.filter((s) => !t.includes(s.field));
    return r.length === 0 ? [] : [{ ...n, leaves: r }];
  });
}
function ds(e, t) {
  const n = new Map(e.map((s) => [s.field, s])), r = t.filter((s) => n.has(s)), o = e.map((s) => s.field).filter((s) => !r.includes(s));
  return [...r, ...o].map((s) => n.get(s));
}
function us(e, t) {
  const n = e.filter((c) => c.source.actions), r = n.filter((c) => (c.source.actionsAt ?? t) === "start"), o = n.filter((c) => (c.source.actionsAt ?? t) === "end");
  return { dataLeaves: e.filter((c) => !c.source.actions), actionLeavesStart: r, actionLeavesEnd: o };
}
function Ko(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function fs(e) {
  return Ko(e).reduce((t, n) => t + Jn(n), 0);
}
const Wo = 80;
function ms(e, t, n, r = Wo) {
  const o = e - r, s = t - r, c = Math.max(-o, Math.min(n, s));
  return {
    width: e + c,
    nextWidth: t - c
  };
}
const Yo = "dmc-data-table-column";
function Hr(e) {
  return null;
}
Hr.displayName = Yo;
function jo(e) {
  const t = [];
  return Pr.forEach(e, (n) => {
    if (!Ct(n) || n.type.displayName !== Yo && n.type !== Hr) return;
    const o = n.props;
    t.push({ ...o, nested: jo(o.children) });
  }), t;
}
function ho(e) {
  return /[",\n;]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
}
function ps(e, t) {
  const n = t.map((o) => ho(Tt(o.header, o.field))).join(","), r = e.map((o) => t.map((s) => ho(un(o, s.field))).join(","));
  return [n, ...r].join(`
`);
}
function Yn(e) {
  return e && Uo(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function Uo(e) {
  return !e || Array.isArray(e) || typeof e != "object" || !("op" in e) ? !1 : e.op === "gt" || e.op === "lt" || e.op === "gte" || e.op === "lte" || e.op === "eq";
}
function hs(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : "op" in e && "value" in e ? String(e.value).trim() === "" : Object.keys(e).length === 0;
}
function gs(e, t, n, r) {
  var s, c;
  if (n.onFilter) return n.onFilter(r, t);
  const o = ((s = n.filter) == null ? void 0 : s.type) ?? "search";
  if (o === "search" || typeof r == "string") {
    const l = typeof r == "string" ? r.trim() : "";
    return (((c = n.filter) == null ? void 0 : c.type) === "search" ? n.filter.operator ?? "contains" : "contains") === "equals" ? e === l : e.toLowerCase().includes(l.toLowerCase());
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
function ys(e, t, n) {
  const r = t.filter((o) => {
    if (!o.field) return !1;
    const s = n[o.field];
    return s != null && !hs(s);
  });
  return r.length === 0 ? e : e.filter(
    (o) => r.every(
      (s) => gs(un(o.row, s.field), o.row, s, n[s.field])
    )
  );
}
function _r(e, t, n = 0) {
  if (t.length === 0)
    return e.map((c) => ({
      data: c.row,
      index: c.index,
      isParent: !1,
      isChildren: n > 0,
      nodes: [],
      groupLevel: n,
      expandKey: String(c.index)
    }));
  const [r, ...o] = t, s = /* @__PURE__ */ new Map();
  for (const c of e) {
    const l = un(c.row, r), u = s.get(l);
    u ? u.push(c) : s.set(l, [c]);
  }
  return [...s.entries()].map(([c, l]) => ({
    data: l[0].row,
    index: `g:${r}:${c}`,
    isParent: !0,
    isChildren: n > 0,
    nodes: _r(l, o, n + 1),
    groupLevel: n,
    expandKey: `${r}:${c}`,
    label: c
  }));
}
function cn(e) {
  return e.flatMap((t) => t.isParent ? cn(t.nodes) : [t]);
}
function bs(e, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!e) return "inline";
  const r = t.find((o) => o.field === e);
  return r != null && r.source.group && r.source.grouped ? "nested-table" : "inline";
}
const vs = 16;
function xs(e) {
  return { level: Math.max(0, e) };
}
function _s(e, t) {
  return e <= 0 || t < 0 ? 0 : Math.max(0, e - t);
}
function ks(e, t) {
  const n = _s(e, t);
  return n > 0 ? 8 + n * vs : 0;
}
function el(e, t, n = "start", r = "grouped") {
  if (t < 0 || e <= 0)
    return { padStart: 0, padEnd: 0, nestedColspan: Math.max(e, 0), leafOffset: 0 };
  const o = r === "group" ? t + 1 : t, s = Math.min(Math.max(o, 0), e), c = e - s;
  return n === "end" ? { padStart: 0, padEnd: s, nestedColspan: c, leafOffset: s } : { padStart: s, padEnd: 0, nestedColspan: c, leafOffset: s };
}
function ws(e, t, n) {
  const r = n > 0 ? n : e.length || 1, o = Math.max(0, t - 1) * r;
  return e.slice(o, o + r);
}
function Ss(e, t, n, r) {
  const o = Math.max(0, Math.floor(t / r) - 2), s = Math.ceil(n / r) + 4, c = e.slice(o, o + s);
  return {
    items: c,
    padTop: o * r,
    padBottom: Math.max(0, (e.length - o - c.length) * r)
  };
}
function Ns(e, t) {
  const n = Number(e), r = Number(t);
  return e !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(r) ? n - r : e.localeCompare(t, "ru");
}
function Ts(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, o) => {
    for (const s of t) {
      const c = Ns(un(r.row, s.key), un(o.row, s.key));
      if (c !== 0) return s.descending ? -c : c;
    }
    return 0;
  }), n;
}
function Ms(e, t, n) {
  const r = e.findIndex((s) => s.key === t);
  if (r < 0) {
    const s = { key: t, descending: !1 };
    return n ? [...e, s] : [s];
  }
  if (!e[r].descending) {
    const s = { key: t, descending: !0 };
    return n ? e.map((c, l) => l === r ? s : c) : [s];
  }
  return n ? e.filter((s, c) => c !== r) : [];
}
function Cs(e) {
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
function rn(e, t, n) {
  if (!e) return n;
  const r = e.getItem(t);
  return r ?? n;
}
function Vo(e) {
  if (e === "center") return "dmc-markup-table__align-center";
  if (e === "end") return "dmc-markup-table__align-end";
}
const Ps = Oe(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ i("div", { ref: r, ...n, children: t });
}), Es = Oe(
  function({ className: t, children: n, ...r }, o) {
    return /* @__PURE__ */ i("caption", { ref: o, className: k("dmc-markup-table__caption", t), ...r, children: n });
  }
), Is = Oe(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("span", { ref: o, className: k("dmc-markup-table__cell-title", t), ...r, children: n });
}), Ls = Oe(function({ className: t, children: n, bg: r, c: o, style: s, ...c }, l) {
  return /* @__PURE__ */ i(
    Ae,
    {
      ...c,
      as: "table",
      ref: l,
      className: k("dmc-markup-table__table", t),
      bg: r,
      c: o,
      style: s,
      children: n
    }
  );
}), As = Oe(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ i("col", { ref: r, className: k("dmc-markup-table__col", t), ...n });
}), Os = Oe(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("thead", { ref: o, className: k("dmc-markup-table__thead", t), ...r, children: n });
}), Fs = Oe(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tbody", { ref: o, className: k("dmc-markup-table__tbody", t), ...r, children: n });
}), Ds = Oe(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tfoot", { ref: o, className: k("dmc-markup-table__tfoot", t), ...r, children: n });
}), $s = Oe(function({ className: t, children: n, bg: r, c: o, style: s, ...c }, l) {
  return /* @__PURE__ */ i(
    Ae,
    {
      ...c,
      as: "tr",
      ref: l,
      className: k("dmc-markup-table__tr", t),
      bg: r,
      c: o,
      style: s,
      children: n
    }
  );
}), Bs = Oe(
  function({ className: t, align: n, children: r, bg: o, c: s, style: c, ...l }, u) {
    return /* @__PURE__ */ i(
      Ae,
      {
        ...l,
        as: "th",
        ref: u,
        className: k("dmc-markup-table__th", Vo(n), t),
        bg: o,
        c: s,
        style: X(c),
        children: r
      }
    );
  }
), Rs = Oe(
  function({ className: t, align: n, children: r, bg: o, c: s, style: c, ...l }, u) {
    return /* @__PURE__ */ i(
      Ae,
      {
        ...l,
        as: "td",
        ref: u,
        className: k("dmc-markup-table__td", Vo(n), t),
        bg: o,
        c: s,
        style: X(c),
        children: r
      }
    );
  }
);
function zs(e, t, n, r) {
  const o = e ?? "rows";
  return {
    row: t ?? (o === "rows" || o === "all"),
    col: n ?? (o === "columns" || o === "all"),
    outer: r ?? o === "all"
  };
}
function w({
  children: e,
  size: t = "m",
  striped: n = !1,
  hover: r = !1,
  dense: o = !1,
  borders: s,
  rowBorder: c,
  colBorder: l,
  border: u,
  showTitle: m = !1,
  layout: v = "fixed",
  stickyHeader: y = !1,
  style: x,
  className: f,
  ...M
}) {
  const { colors: S } = Fe(), N = typeof y == "object" ? y.top : 0, C = zs(s, c, l, u);
  return /* @__PURE__ */ i(
    "div",
    {
      ...M,
      className: k(
        "dmc-markup-table",
        n ? "dmc-markup-table--striped" : void 0,
        r ? "dmc-markup-table--hover" : void 0,
        o ? "dmc-markup-table--dense" : void 0,
        C.row ? "dmc-markup-table--row-border" : void 0,
        C.col ? "dmc-markup-table--col-border" : void 0,
        C.outer ? "dmc-markup-table--border" : void 0,
        m ? "dmc-markup-table--show-title" : void 0,
        f
      ),
      "data-dmc-size": yt(t),
      "data-layout": v,
      "data-sticky": y ? "true" : void 0,
      style: X(
        { color: S.textPrimary },
        y ? { "--dmc-markup-sticky-top": `${N}px` } : void 0,
        x
      ),
      children: e
    }
  );
}
w.Container = Ps;
w.Table = Ls;
w.Caption = Es;
w.CellTitle = Is;
w.Col = As;
w.Thead = Os;
w.Tbody = Fs;
w.Tfoot = Ds;
w.Tr = $s;
w.Th = Bs;
w.Td = Rs;
const Xo = {
  text: "text",
  number: "number",
  key: "number"
}, Hs = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function Ks(e) {
  return Object.hasOwn(Xo, e) ? e : "text";
}
function go(e) {
  return {
    target: { value: e },
    currentTarget: { value: e }
  };
}
function yo(e, t = 0) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function Ws(e, t, n) {
  let r = e;
  return t != null && Number.isFinite(t) && (r = Math.max(t, r)), n != null && Number.isFinite(n) && (r = Math.min(n, r)), r;
}
function Ys(e, t) {
  var r;
  if (!Number.isFinite(t) || t <= 0)
    return String(e);
  const n = String(t).includes(".") ? ((r = String(t).split(".")[1]) == null ? void 0 : r.length) ?? 0 : 0;
  return n > 0 ? e.toFixed(n) : String(Math.round(e));
}
function bo({ digit: e, disabled: t, onPress: n, wide: r }) {
  const [o, s] = P(!1), c = () => s(!1);
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: k("dmc-input__keypad-btn", r ? "dmc-input__keypad-btn--wide" : void 0),
      "data-pressed": o && !t ? "true" : "false",
      disabled: t,
      "aria-label": `Цифра ${e}`,
      onMouseDown: (l) => {
        t || l.preventDefault();
      },
      onPointerDown: (l) => {
        t || (l.preventDefault(), s(!0));
      },
      onPointerUp: c,
      onPointerLeave: c,
      onPointerCancel: c,
      onBlur: c,
      onClick: (l) => {
        t || n(e), l.currentTarget.blur();
      },
      children: e
    }
  );
}
const js = 4, Us = 180;
function Vs({ disabled: e, onDigit: t, placement: n = "bottom" }) {
  return /* @__PURE__ */ p(
    "div",
    {
      className: k(
        "dmc-input__keypad",
        n === "top" ? "dmc-input__keypad--above" : void 0
      ),
      "data-placement": n,
      role: "group",
      "aria-label": "Цифровая клавиатура",
      children: [
        Hs.flatMap(
          (r, o) => r.map((s) => /* @__PURE__ */ i(
            bo,
            {
              digit: s,
              disabled: e,
              onPress: t
            },
            `${o}-${s}`
          ))
        ),
        /* @__PURE__ */ i(bo, { digit: "0", disabled: e, onPress: t, wide: !0 })
      ]
    }
  );
}
function Xs(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : Us;
  return window.innerHeight - t.bottom >= r + js ? "bottom" : "top";
}
function vo({
  type: e = "text",
  label: t,
  value: n,
  defaultValue: r,
  onChange: o,
  placeholder: s = " ",
  disabled: c = !1,
  readOnly: l = !1,
  required: u = !1,
  name: m,
  id: v,
  style: y,
  inputStyle: x,
  className: f,
  size: M,
  min: S = 0,
  max: N,
  step: C = 1,
  wheel: A = !1,
  error: D = !1,
  msg: O,
  hint: F,
  hideHint: L = !1,
  hideMessage: g = !1,
  leftSection: q,
  rightSection: V,
  before: J,
  after: ne,
  color: ce,
  outline: ue = !1,
  filled: H = !1,
  underlined: ae = !1,
  square: ee = !1,
  stackLabel: ye = !1,
  dense: _e = !1,
  "aria-label": fe
}) {
  const Ne = Yt(), B = v ?? Ne, be = ge(null), Te = ge(null), [le, Ce] = P(!1), [Me, me] = P("bottom"), ke = yt(M), pe = Ks(e), T = Xo[pe], R = n !== void 0, [re, De] = P(r ?? ""), E = R ? n ?? "" : re, je = String(E), Z = je.length > 0, tt = !!t && (ye || le || Z), te = !!(D && O), Ue = !!F && !L && !te, Pt = !g && (te || !!(F && !L)), bt = `${B}-error`, nt = `${B}-hint`, we = [Ue ? nt : null, te ? bt : null].filter(Boolean).join(" ") || void 0, $e = c || l, qe = (xe) => {
    R || De(xe.target.value), o == null || o(xe);
  }, b = (xe) => {
    R || De(xe), o == null || o(go(xe));
  }, K = (xe) => {
    $e || b(`${je}${xe}`);
  }, oe = S == null || S === "" ? void 0 : Number(S), Q = N == null || N === "" ? void 0 : Number(N), Pe = Number.isFinite(C) && C > 0 ? C : 1, Ee = A && !$e && (pe === "number" || pe === "key"), vt = ge({
    enabled: Ee,
    focused: le,
    currentValue: E,
    stepValue: Pe,
    minBound: oe,
    maxBound: Q,
    isControlled: R,
    onChange: o
  });
  vt.current = {
    enabled: Ee,
    focused: le,
    currentValue: E,
    stepValue: Pe,
    minBound: oe,
    maxBound: Q,
    isControlled: R,
    onChange: o
  }, ve(() => {
    const xe = be.current;
    if (!xe || !A)
      return;
    const Ve = (at) => {
      var Je;
      const de = vt.current;
      if (!de.enabled || !de.focused)
        return;
      at.preventDefault();
      const st = at.deltaY < 0 ? 1 : at.deltaY > 0 ? -1 : 0;
      if (st === 0)
        return;
      const xt = yo(de.currentValue, yo(de.minBound ?? 0)), pn = Ws(xt + st * de.stepValue, de.minBound, de.maxBound), Vt = Ys(pn, de.stepValue);
      de.isControlled || De(Vt), (Je = de.onChange) == null || Je.call(de, go(Vt));
    };
    return xe.addEventListener("wheel", Ve, { passive: !1 }), () => {
      xe.removeEventListener("wheel", Ve);
    };
  }, [A]);
  const fn = T === "number" ? {
    min: S,
    step: Pe,
    ...N != null ? { max: N } : {}
  } : {}, Et = k(
    "dmc-input",
    ce ? `dmc-input--${ce}` : void 0,
    ue ? "dmc-input--outline" : void 0,
    H ? "dmc-input--filled" : void 0,
    ae ? "dmc-input--underlined" : void 0,
    ee ? "dmc-input--square" : void 0,
    ye ? "dmc-input--stack-label" : void 0,
    _e ? "dmc-input--dense" : void 0,
    c ? "dmc-input--disabled" : void 0,
    D ? "dmc-input--error" : void 0,
    pe === "key" ? "dmc-input--key" : void 0,
    f
  ), Ut = /* @__PURE__ */ p(
    Fr,
    {
      className: k(
        "dmc-input__field",
        q ? "dmc-input__field--with-left" : void 0,
        V ? "dmc-input__field--with-right" : void 0
      ),
      noWrap: !0,
      noPadding: !0,
      square: ee,
      align: "center",
      justify: "start",
      bodyClass: "dmc-input__control",
      leftSection: q ? /* @__PURE__ */ i("span", { className: "dmc-input__section", children: q }) : void 0,
      rightSection: V ? /* @__PURE__ */ i("span", { className: "dmc-input__section", children: V }) : void 0,
      style: {
        padding: 0,
        gap: 0,
        borderRadius: ee ? 0 : "var(--dmc-input-radius)"
      },
      children: [
        /* @__PURE__ */ i(
          Ae,
          {
            as: "input",
            ref: be,
            id: B,
            className: "dmc-input__native",
            type: T,
            name: m,
            ...fn,
            value: E,
            disabled: c,
            readOnly: l,
            required: u || void 0,
            placeholder: s || " ",
            "aria-label": t ? void 0 : fe || void 0,
            "aria-invalid": D || void 0,
            "aria-describedby": we,
            style: X(
              x
            ),
            onChange: qe,
            onFocus: () => Ce(!0),
            onBlur: () => Ce(!1)
          }
        ),
        t ? /* @__PURE__ */ p(
          "label",
          {
            htmlFor: B,
            className: k("dmc-input__label", tt ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ i("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), mn = Pt ? /* @__PURE__ */ p(
    "div",
    {
      className: k(
        "dmc-input__messages",
        te ? "dmc-input__messages--error" : void 0,
        Ue ? "dmc-input__messages--hint" : void 0
      ),
      role: te ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        F && !L ? /* @__PURE__ */ i("span", { id: nt, className: "dmc-input__hint", children: F }) : null,
        te ? /* @__PURE__ */ i("span", { id: bt, className: "dmc-input__error", children: O }) : null
      ]
    }
  ) : null, rt = /* @__PURE__ */ p(Kt, { children: [
    J ? /* @__PURE__ */ i("div", { className: "dmc-input__before", children: J }) : null,
    Ut,
    ne ? /* @__PURE__ */ i("div", { className: "dmc-input__after", children: ne }) : null,
    mn
  ] }), It = /* @__PURE__ */ i(
    Ae,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: Et,
      "data-dmc-size": ke,
      style: X(pe === "key" ? void 0 : y),
      children: rt
    }
  ), it = pe === "key" && le && !$e;
  return ht(() => {
    if (!it) {
      me("bottom");
      return;
    }
    const xe = Te.current;
    if (!xe) return;
    let Ve = 0;
    const at = () => {
      Ve = 0;
      const st = Xs(xe);
      me((xt) => xt === st ? xt : st);
    }, de = () => {
      Ve || (Ve = window.requestAnimationFrame(at));
    };
    return de(), window.addEventListener("resize", de), window.addEventListener("scroll", de, !0), () => {
      Ve && window.cancelAnimationFrame(Ve), window.removeEventListener("resize", de), window.removeEventListener("scroll", de, !0);
    };
  }, [it]), pe === "key" ? /* @__PURE__ */ p(
    "div",
    {
      ref: Te,
      className: k("dmc-input--key-shell", ee ? "dmc-input--square" : void 0),
      "data-dmc-size": ke,
      style: X(y),
      children: [
        It,
        it ? /* @__PURE__ */ i(
          Vs,
          {
            disabled: $e,
            onDigit: K,
            placement: Me
          }
        ) : null
      ]
    }
  ) : It;
}
const Gs = ["gt", "gte", "eq", "lte", "lt"];
function qs({
  anchor: e,
  column: t,
  value: n,
  onApply: r,
  onClear: o,
  onClose: s
}) {
  const { colors: c } = Fe(), l = t.source.filter ?? { type: "search" }, [u, m] = P(
    n ?? (l.type === "select" ? [] : l.type === "compare" ? { op: "eq", value: "" } : "")
  ), [v, y] = P({ top: 0, left: 0 });
  ht(() => {
    if (!e) return;
    const f = e.getBoundingClientRect();
    y({ top: f.bottom + 4, left: f.left });
  }, [e]);
  const x = {
    selectedKeys: u == null ? [] : [u],
    setSelectedKeys: (f) => m(f[0] ?? null),
    confirm: () => r(u),
    clearFilters: o,
    close: s
  };
  return Er(
    /* @__PURE__ */ p(
      "div",
      {
        className: "dmc-data-table__filter",
        role: "dialog",
        "aria-label": `Фильтр ${Tt(t.header, t.field)}`,
        style: {
          top: v.top,
          left: v.left,
          background: c.surface,
          color: c.textPrimary,
          border: `1px solid ${c.border}`
        },
        children: [
          l.type === "search" ? /* @__PURE__ */ i(
            vo,
            {
              placeholder: l.placeholder ?? "Поиск",
              value: typeof u == "string" ? u : "",
              onChange: (f) => m(f.target.value)
            }
          ) : null,
          l.type === "compare" ? /* @__PURE__ */ p("div", { className: "dmc-data-table__compare", children: [
            /* @__PURE__ */ i(
              "select",
              {
                "aria-label": "Оператор",
                value: Yn(u).op,
                onChange: (f) => m({
                  op: f.target.value,
                  value: Yn(u).value
                }),
                children: (l.operators ?? Gs).map((f) => /* @__PURE__ */ i("option", { value: f, children: f }, f))
              }
            ),
            /* @__PURE__ */ i(
              vo,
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
            const M = Array.isArray(u) ? u : [], S = M.includes(f.value);
            return /* @__PURE__ */ p("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: l.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: S,
                  onChange: () => {
                    if (l.multiple) {
                      m(S ? M.filter((N) => N !== f.value) : [...M, f.value]);
                      return;
                    }
                    m([f.value]);
                  }
                }
              ),
              f.text
            ] }, String(f.value));
          }) }) : null,
          l.type === "custom" ? l.filterDropdown(x) : null,
          l.type === "custom" ? null : /* @__PURE__ */ p("div", { className: "dmc-data-table__filter-actions", children: [
            /* @__PURE__ */ i(We, { type: "button", onClick: () => r(u), children: "Ок" }),
            /* @__PURE__ */ i(We, { type: "button", variant: "text", onClick: o, children: "Сброс" })
          ] })
        ]
      }
    ),
    document.body
  );
}
function jn(e, t) {
  return typeof e == "function" ? e(t) : !!e;
}
function Js(e) {
  const {
    colors: t,
    style: n,
    noDataText: r,
    error: o,
    withPagination: s,
    withHeader: c,
    withHeaderToggling: l,
    withExcelExport: u,
    selectable: m,
    rowActions: v,
    rowActionsPanel: y,
    rowActionsAt: x,
    rowActionsOnHover: f,
    showHoverSlot: M,
    hoverSlotStart: S,
    hoverSlotEnd: N,
    actionLeavesStart: C,
    actionLeavesEnd: A,
    dataSegments: D,
    bulkActions: O,
    breakpoint: F,
    layout: L,
    onRow: g,
    maxBodyHeight: q,
    limits: V,
    groupLayout: J,
    groupAt: ne,
    editMode: ce,
    multiSort: ue,
    selected: H,
    setSelected: ae,
    edit: ee,
    draft: ye,
    setDraft: _e,
    startEdit: fe,
    saveEdit: Ne,
    openArrays: B,
    setOpenArrays: be,
    menuKey: Te,
    setMenuKey: le,
    toggleExpand: Ce,
    filters: Me,
    setFilters: me,
    openFilter: ke,
    setOpenFilter: pe,
    filterAnchors: T,
    rules: R,
    commitRules: re,
    setPage: De,
    widths: E,
    startResize: je,
    drag: Z,
    setDrag: tt,
    dragOver: te,
    setDragOver: Ue,
    dropSegment: Pt,
    dropField: bt,
    segments: nt,
    ordered: we,
    keys: $e,
    pageNodes: qe,
    bodyNodes: b,
    windowed: K,
    busy: oe,
    colSpan: Q,
    source: Pe,
    leaves: Ee,
    columnsOpen: vt,
    setColumnsOpen: fn,
    hideField: Et,
    hidden: Ut,
    downloadCsv: mn,
    safePage: rt,
    isFetcher: It,
    remotePages: it,
    pageCount: xe,
    clientPageCount: Ve,
    pageSize: at,
    setLimitState: de,
    setScrollTop: st,
    compact: xt,
    expanded: pn,
    markup: Vt
  } = e, Je = cn(qe).map((a) => a.index), Lt = Je.length > 0 && Je.every((a) => H.includes(a)), Pn = pt(
    () => we.filter((a) => !a.source.actions).map((a) => a.field),
    [we]
  ), hn = (a, d) => {
    if (!d) return !1;
    const h = Pn.indexOf(a);
    return h >= 0 && h < Pn.length - 1;
  }, Xt = (a) => {
    ae(H.includes(a) ? H.filter((d) => d !== a) : [...H, a]);
  }, gn = () => {
    if (Lt) {
      ae(H.filter((a) => !Je.includes(a)));
      return;
    }
    ae([.../* @__PURE__ */ new Set([...H, ...Je])]);
  }, Gt = (a) => /* @__PURE__ */ i(w.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ i(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${a}`,
      checked: H.includes(a),
      onChange: () => Xt(a)
    }
  ) }), _t = (a, d, h) => {
    if ((ee == null ? void 0 : ee.index) === h && (ce === "row" || ee.field === d.field) && ye && d.source.editor)
      return d.source.editor(
        ye,
        d.source,
        (W) => _e((Y) => Y && { ...Y, [d.field]: W }),
        Ne
      );
    if (d.source.body) return d.source.body(a, d.source);
    const I = a[d.field];
    if (d.source.group && Array.isArray(I)) {
      const W = `${h}:${d.field}`;
      return /* @__PURE__ */ p("button", { type: "button", className: "dmc-data-table__expand", onClick: () => be((Y) => Y.includes(W) ? Y.filter((j) => j !== W) : [...Y, W]), children: [
        B.includes(W) ? "▾" : "▸",
        " ",
        I.length
      ] });
    }
    return un(a, d.field);
  }, En = (a) => (v ?? []).filter((d) => !jn(d.hidden, a)), ir = we.some((a) => a.source.editor), yn = (a) => ce === "row" && ir && !a.isParent, In = (a) => {
    yn(a) && (ee == null ? void 0 : ee.index) !== a.index && fe(a.data, a.index);
  }, ar = (a, d) => jn(a.disabled, d) || !!(a.edit && !yn(d)), bn = (a, d, h) => {
    var $;
    if (h == null || h.stopPropagation(), a.edit) {
      In(d);
      return;
    }
    ($ = a.onClick) == null || $.call(a, d.data, d);
  }, Ln = (a) => (ee == null ? void 0 : ee.index) === a.index && ce === "row", An = (a, d) => {
    const h = En(a), $ = Ln(a), I = h.some((G) => G.edit);
    if (y)
      return y({
        node: a,
        actions: h,
        beginEdit: In,
        editingRow: $,
        saveEdit: $ ? Ne : void 0
      });
    const W = /* @__PURE__ */ i(
      We,
      {
        type: "button",
        variant: "text",
        onClick: (G) => {
          G.stopPropagation(), Ne();
        },
        children: "Сохранить"
      },
      "__save__"
    ), Y = $ && h.length === 0 ? [W] : h.map((G) => $ && G.edit ? W : /* @__PURE__ */ i(
      We,
      {
        type: "button",
        variant: "text",
        disabled: ar(G, a),
        onClick: (Ke) => bn(G, a, Ke),
        children: G.label
      },
      G.id
    ));
    if ($ && !I && h.length > 0 && Y.push(W), !d) return Y;
    const j = Te === a.expandKey;
    return /* @__PURE__ */ p("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": j, onClick: () => le(j ? null : a.expandKey), children: "⋯" }),
      j ? /* @__PURE__ */ i("div", { className: "dmc-data-table__menu-list", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: Y }) : null
    ] });
  }, On = (J === "unified" && $e.length > 0 ? 1 : 0) + (m === "start" ? 1 : 0) + C.length + (S ? 1 : 0), vn = (N ? 1 : 0) + A.length + (m === "end" ? 1 : 0), qt = (a) => (a.source.actionsAt ?? x) === "start" ? "flex-start" : "flex-end", Fn = (a) => ({
    onClick: g != null && g.onClick ? (d) => g.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var h;
      ce === "row" && fe(a.data, a.index), (h = g == null ? void 0 : g.onDoubleClick) == null || h.call(g, d, a.data, a);
    },
    onMouseEnter: g != null && g.onMouseEnter ? (d) => g.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: g != null && g.onMouseLeave ? (d) => g.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: g != null && g.onContextMenu ? (d) => g.onContextMenu(d, a.data, a) : void 0
  }), Dn = (a) => ({
    onClick: g != null && g.onClick ? (d) => g.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var h;
      ce === "row" && fe(a.data, a.index), (h = g == null ? void 0 : g.onDoubleClick) == null || h.call(g, d, a.data, a);
    },
    onMouseEnter: g != null && g.onMouseEnter ? (d) => g.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: g != null && g.onMouseLeave ? (d) => g.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: g != null && g.onContextMenu ? (d) => g.onContextMenu(d, a.data, a) : void 0
  }), ct = (a, d, h, $, I = 0) => {
    const W = $ ? ks($.level, I) : 0;
    return /* @__PURE__ */ i(
      w.Td,
      {
        className: k(
          d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
          d.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          W > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: W > 0 ? { paddingLeft: `${W}px` } : void 0,
        onDoubleClick: () => {
          ce === "cell" && d.source.editor && fe(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ i("span", { style: { display: "flex", justifyContent: qt(d) }, children: An(a, !!d.source.actionsMenu) }) : (h == null ? void 0 : h.field) === d.field ? /* @__PURE__ */ p("span", { className: "dmc-data-table__group-cell", children: [
          ne === "end" ? null : /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": h.open, onClick: () => Ce(a.expandKey), children: h.open ? "▾" : "▸" }),
          /* @__PURE__ */ i("strong", { style: { fontWeight: h.open ? 700 : 400 }, children: a.label ?? _t(a.data, d, a.index) }),
          ne === "end" ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": h.open, onClick: () => Ce(a.expandKey), children: h.open ? "▾" : "▸" }) : null
        ] }) : _t(a.data, d, a.index)
      },
      d.field
    );
  }, xn = (a, d, h, $) => {
    const I = $ ? 0 : On, W = $ ? 0 : vn;
    return /* @__PURE__ */ p(w.Tr, { className: "dmc-data-table__nest-row", children: [
      I > 0 ? /* @__PURE__ */ i(w.Td, { colSpan: I, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ i(w.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ p(w.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ i(w.Thead, { children: /* @__PURE__ */ i(w.Tr, { children: d.map((Y) => /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__th", children: Tt(Y.header, Y.field) }, Y.field)) }) }),
        /* @__PURE__ */ i(w.Tbody, { children: h })
      ] }) }),
      W > 0 ? /* @__PURE__ */ i(w.Td, { colSpan: W, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, Jt = (a, d, h, $ = !1, I) => {
    const W = a.data, Y = d.filter(
      (j) => j.source.group && !j.source.grouped && B.includes(`${a.index}:${j.field}`)
    );
    return /* @__PURE__ */ p(Po, { children: [
      /* @__PURE__ */ p(
        w.Tr,
        {
          className: k(
            H.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !$ && (S || N) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": H.includes(a.index) ? "true" : void 0,
          ...Fn(a),
          children: [
            !$ && J === "unified" && $e.length > 0 ? /* @__PURE__ */ i(w.Td, {}) : null,
            !$ && m === "start" ? Gt(a.index) : null,
            !$ && d === we ? C.map((j) => ct(a, j, h, I, 0)) : null,
            !$ && S ? kt(a, "start") : null,
            wt(a, W, d, h, I),
            !$ && N ? kt(a, "end") : null,
            !$ && d === we ? A.map((j) => ct(a, j, h, I, 0)) : null,
            !$ && m === "end" ? Gt(a.index) : null
          ]
        }
      ),
      Y.map((j) => {
        const G = W[j.field], Ke = Array.isArray(G) ? G : [];
        return xn(
          `${a.expandKey}-${j.field}-group`,
          d,
          Ke.map((Ze, ut) => {
            const ft = `${a.index}:${j.field}:${ut}`;
            return Ze && typeof Ze == "object" ? Jt({
              data: Ze,
              index: ft,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: ft
            }, d, void 0, !0) : /* @__PURE__ */ i(w.Tr, { children: /* @__PURE__ */ i(w.Td, { colSpan: Math.max(d.length, 1), children: String(Ze) }) }, ft);
          }),
          $
        );
      })
    ] }, a.expandKey);
  }, kt = (a, d) => {
    const h = En(a).length > 0 || Ln(a);
    return /* @__PURE__ */ i(w.Td, { className: "dmc-data-table__hover-slot", children: h ? /* @__PURE__ */ i("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: An(a, !1) }) : null }, `hover-${d}`);
  }, wt = (a, d, h, $, I) => {
    const W = (j) => {
      const G = h.findIndex((Ke) => Ke.field === j.field);
      return ct(a, j, $, I, Math.max(0, G));
    };
    return h !== we ? h.map((j) => W(j)) : ((j) => j.flatMap(
      (G) => G.kind === "split" ? /* @__PURE__ */ i(
        w.Td,
        {
          colSpan: Jn(G),
          className: k(G.source.align ? `dmc-data-table__align-${G.source.align}` : void 0, G.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            ce === "cell" && G.source.editor && fe(d, a.index, G.leaves[0].field);
          },
          children: _t(d, G.leaves[0], a.index)
        },
        G.id
      ) : G.leaves.map((Ke) => W(Ke))
    ))(D);
  }, _n = (a, d, h = !1, $ = 0) => a.flatMap((I) => {
    const W = xs($);
    if (!I.isParent)
      return [Jt(I, d, void 0, h, W)];
    const Y = pn.includes(I.expandKey), j = $e[I.groupLevel], Ke = (j ? d.findIndex((ft) => ft.field === j) : -1) >= 0, Ze = bs(j, d, J), ut = Ke ? Jt(I, d, { field: j, open: Y }, h, W) : /* @__PURE__ */ p(w.Tr, { className: "dmc-data-table__group", children: [
      !h && J === "unified" ? /* @__PURE__ */ i(w.Td, { children: /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": Y, onClick: () => Ce(I.expandKey), children: Y ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ i(
        w.Td,
        {
          colSpan: Math.max(
            d.length + (h ? 0 : On + vn) - (!h && J === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ p("span", { className: "dmc-data-table__group-cell", children: [
            ne === "end" ? /* @__PURE__ */ p("span", { children: [
              I.label,
              " (",
              cn(I.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": Y, onClick: () => Ce(I.expandKey), children: Y ? "▾" : "▸" }),
            ne === "start" ? /* @__PURE__ */ p("span", { children: [
              I.label,
              " (",
              cn(I.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, I.expandKey);
    return Y ? Ze === "nested-table" ? [
      ut,
      xn(`${I.expandKey}-nest`, d, _n(I.nodes, d, !0, 0), h)
    ] : [ut, ..._n(I.nodes, d, h, $ + 1)] : [ut];
  }), lt = D.some((a) => a.kind !== "leaf"), kn = (a) => /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__th", style: { width: E[a.field] ?? a.source.width }, children: At(a) }, a.field), $n = (a) => {
    const d = R.find((h) => h.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, Zt = (a) => R.some((d) => d.key === a), St = (a) => {
    re(Ms(R, a, ue)), De(1);
  }, Qt = (a, d) => /* @__PURE__ */ i(
    "span",
    {
      className: "dmc-data-table__drag-handle",
      role: "button",
      tabIndex: 0,
      draggable: !0,
      "aria-label": `Перетащить ${a}`,
      onDragStart: d,
      onDragEnd: () => {
        tt(null), Ue(null);
      },
      children: "⠿"
    }
  ), At = (a, d) => {
    const h = Tt(a.header, a.field), $ = !!(d || a.source.sortable || a.source.filterable || a.source.toggleable);
    return /* @__PURE__ */ p(Kt, { children: [
      /* @__PURE__ */ p("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header ?? h }),
        $ ? /* @__PURE__ */ p("span", { className: "dmc-data-table__head-actions", children: [
          d ? Qt(h, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: k("dmc-data-table__sort", Zt(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${h}`,
              onClick: () => St(a.field),
              children: $n(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              ref: (I) => {
                T.current[a.field] = I;
              },
              className: k("dmc-data-table__filter-btn", Me[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${h}`,
              onClick: () => pe((I) => I === a.field ? null : a.field),
              children: "▾"
            }
          ) : null,
          a.source.toggleable ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${h}`, onClick: () => Et(a.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      hn(a.field, a.source.resizable) ? /* @__PURE__ */ i(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${h}`,
          onPointerDown: (I) => {
            const W = I.currentTarget;
            W.classList.add("dmc-data-table__resizer--active");
            const Y = () => {
              W.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", Y, { once: !0 }), window.addEventListener("pointercancel", Y, { once: !0 }), je(a.field, I);
          }
        }
      ) : null,
      ke === a.field ? /* @__PURE__ */ i(
        qs,
        {
          anchor: T.current[a.field] ?? null,
          column: a,
          value: Me[a.field],
          onApply: (I) => {
            me({ ...Me, [a.field]: I }), pe(null);
          },
          onClear: () => {
            me({ ...Me, [a.field]: void 0 }), pe(null);
          },
          onClose: () => pe(null)
        }
      ) : null
    ] });
  }, sr = D.map((a) => {
    var W, Y, j;
    const d = Jn(a), h = (W = a.leaves[0]) == null ? void 0 : W.field, $ = Tt(a.header, h ?? a.id), I = !!a.source.draggable;
    return /* @__PURE__ */ i(
      w.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && lt ? 2 : void 0,
        onDragOver: (G) => {
          var ut;
          const Ke = !!(a.source.draggable || (ut = a.leaves[0]) != null && ut.source.draggable), Ze = (Z == null ? void 0 : Z.kind) === "segment" && Z.id === a.id;
          !Ke || (Z == null ? void 0 : Z.kind) !== "segment" || Ze || (G.preventDefault(), Ue({ kind: "segment", id: a.id }));
        },
        onDragLeave: (G) => {
          G.currentTarget.contains(G.relatedTarget) || Ue(null);
        },
        onDrop: () => Pt(a.id),
        className: k(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (te == null ? void 0 : te.kind) === "segment" && te.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: E[((Y = a.leaves[0]) == null ? void 0 : Y.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ p("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header }),
          I || a.source.sortable && h ? /* @__PURE__ */ p("span", { className: "dmc-data-table__head-actions", children: [
            I ? Qt($, () => tt({ kind: "segment", id: a.id })) : null,
            a.source.sortable && h ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: k("dmc-data-table__sort", Zt(h) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${$}`,
                onClick: () => St(h),
                children: $n(h)
              }
            ) : null
          ] }) : null
        ] }) : At(
          a.leaves[0],
          a.source.draggable || (j = a.leaves[0]) != null && j.source.draggable ? {
            onDragStart: () => tt({ kind: "segment", id: a.id })
          } : void 0
        )
      },
      a.id
    );
  }), Bn = D.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, h) => /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${h}`)) : a.leaves.map((d) => /* @__PURE__ */ i(
    w.Th,
    {
      onDragOver: (h) => {
        const $ = (Z == null ? void 0 : Z.kind) === "field" && Z.segmentId === a.id && Z.field === d.field;
        !d.source.draggable || (Z == null ? void 0 : Z.kind) !== "field" || Z.segmentId !== a.id || $ || (h.preventDefault(), Ue({ kind: "field", segmentId: a.id, field: d.field }));
      },
      onDragLeave: (h) => {
        h.currentTarget.contains(h.relatedTarget) || Ue(null);
      },
      onDrop: (h) => {
        h.stopPropagation(), bt(a.id, d.field);
      },
      className: k(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (te == null ? void 0 : te.kind) === "field" && te.segmentId === a.id && te.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: E[d.field] ?? d.source.width },
      children: At(
        d,
        d.source.draggable ? {
          onDragStart: (h) => {
            h.stopPropagation(), tt({ kind: "field", segmentId: a.id, field: d.field });
          }
        } : void 0
      )
    },
    d.field
  ))), en = { items: Pe.filter((a, d) => H.includes(d)), indexes: H }, dt = /* @__PURE__ */ i("div", { className: "dmc-data-table__cards", children: cn(qe).map((a) => /* @__PURE__ */ i(Ji, { style: { cursor: g ? "pointer" : void 0 }, ...Dn(a), children: we.map((d) => /* @__PURE__ */ p("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ i("span", { children: Tt(d.header, d.field) }),
    /* @__PURE__ */ i("strong", { children: _t(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), Ot = /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: q ? { maxHeight: q } : void 0,
      onScroll: (a) => st(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ i(w, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...Vt, children: /* @__PURE__ */ p(w.Table, { className: "dmc-data-table__table", children: [
        c ? /* @__PURE__ */ p(w.Thead, { children: [
          /* @__PURE__ */ p(w.Tr, { children: [
            J === "unified" && $e.length > 0 ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__select" }) : null,
            m === "start" ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__select", rowSpan: lt ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Lt, onChange: gn }) }) : null,
            C.map((a) => kn(a)),
            S ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__hover-slot", rowSpan: lt ? 2 : void 0, "aria-hidden": !0 }) : null,
            sr,
            N ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__hover-slot", rowSpan: lt ? 2 : void 0, "aria-hidden": !0 }) : null,
            A.map((a) => kn(a)),
            m === "end" ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__select", rowSpan: lt ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Lt, onChange: gn }) }) : null
          ] }),
          lt ? /* @__PURE__ */ i(w.Tr, { children: Bn }) : null
        ] }) : null,
        /* @__PURE__ */ i(w.Tbody, { children: oe ? /* @__PURE__ */ i(w.Tr, { children: /* @__PURE__ */ i(w.Td, { colSpan: Q, className: "dmc-data-table__empty", children: "Загрузка" }) }) : o ? /* @__PURE__ */ i(w.Tr, { children: /* @__PURE__ */ i(w.Td, { colSpan: Q, className: "dmc-data-table__empty", children: o }) }) : qe.length === 0 ? /* @__PURE__ */ i(w.Tr, { children: /* @__PURE__ */ i(w.Td, { colSpan: Q, className: "dmc-data-table__empty", children: r }) }) : /* @__PURE__ */ p(Kt, { children: [
          K && K.padTop > 0 ? /* @__PURE__ */ i(w.Tr, { "aria-hidden": "true", style: { height: K.padTop } }) : null,
          $e.length > 0 ? _n(b, we) : b.map((a) => Jt(a, we)),
          K && K.padBottom > 0 ? /* @__PURE__ */ i(w.Tr, { "aria-hidden": "true", style: { height: K.padBottom } }) : null
        ] }) }),
        nt.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ i(w.Tfoot, { children: /* @__PURE__ */ i(w.Tr, { children: nt.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ i(w.Td, { colSpan: Jn(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ i(w.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), tn = !!F && xt;
  return /* @__PURE__ */ p("div", { className: "dmc-data-table", style: X({ color: t.textPrimary }, n), children: [
    /* @__PURE__ */ p("div", { className: "dmc-data-table__toolbar", children: [
      l && Ee.some((a) => a.source.toggleable) ? /* @__PURE__ */ p("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ i(We, { type: "button", variant: "outline", onClick: () => fn((a) => !a), children: "Колонки" }),
        vt ? /* @__PURE__ */ i("div", { className: "dmc-data-table__columns-menu", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: Ee.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ p("label", { children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: !Ut.includes(a.field),
              onChange: () => Et(a.field, !Ut.includes(a.field))
            }
          ),
          Tt(a.header, a.field)
        ] }, a.field)) }) : null
      ] }) : null,
      u ? /* @__PURE__ */ i(We, { type: "button", variant: "outline", onClick: mn, children: "Скачать CSV" }) : null,
      O && H.length > 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__bulk", children: O.filter((a) => !jn(a.hidden, en)).map((a) => /* @__PURE__ */ i(
        We,
        {
          type: "button",
          variant: "text",
          disabled: jn(a.disabled, en),
          onClick: () => a.onClick(en),
          children: a.label
        },
        a.id
      )) }) : null
    ] }),
    tn ? L ? L({ nodes: qe, columns: we, onRow: g }) : qe.length === 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__empty", children: r }) : dt : Ot,
    s ? /* @__PURE__ */ p("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ i(We, { type: "button", variant: "outline", disabled: rt <= 1, onClick: () => De(rt - 1), children: "Назад" }),
      /* @__PURE__ */ p("span", { children: [
        rt,
        " / ",
        It && it == null ? "…" : xe
      ] }),
      /* @__PURE__ */ i(We, { type: "button", variant: "outline", disabled: It ? it != null && rt >= it : rt >= Ve, onClick: () => De(rt + 1), children: "Дальше" }),
      /* @__PURE__ */ p("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ i(
          "select",
          {
            "aria-label": "Размер страницы",
            value: at,
            onChange: (a) => {
              de(Number(a.target.value)), De(1);
            },
            children: V.map((a) => /* @__PURE__ */ i("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
const Zs = 40;
function Qs(e) {
  const [t, n] = P(!1);
  return ve(() => {
    if (!e || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const r = window.matchMedia(ss(e)), o = () => n(r.matches);
    return o(), r.addEventListener("change", o), () => r.removeEventListener("change", o);
  }, [e]), t;
}
function ec({
  data: e,
  children: t,
  style: n,
  noDataText: r = "Нет данных",
  loading: o = !1,
  error: s,
  limit: c = 15,
  limits: l = [15, 30, 50, 75, 100],
  page: u,
  onPageChange: m,
  withPagination: v = !0,
  withHeader: y = !0,
  withHeaderToggling: x = !0,
  withExcelExport: f = !1,
  excelFileName: M = "table",
  selectable: S,
  selectedRows: N,
  onSelectedRowsChange: C,
  storage: A,
  hiddenColumns: D,
  onToggleColumn: O,
  columnOrder: F,
  onColumnOrder: L,
  columnWidths: g,
  onColumnResize: q,
  columnFilters: V,
  onColumnFiltersChange: J,
  filterMode: ne,
  sortKey: ce,
  sortDesc: ue = !1,
  sortRules: H,
  onSortRulesChange: ae,
  multiSort: ee = !1,
  groupKeys: ye,
  groupLayout: _e = "default",
  groupAt: fe = "start",
  editMode: Ne,
  onRowEditComplete: B,
  rowActions: be,
  rowActionsPanel: Te,
  rowActionsAt: le = "end",
  rowActionsOnHover: Ce,
  bulkActions: Me,
  breakpoint: me,
  layout: ke,
  onRow: pe,
  markup: T,
  virtualizeThreshold: R,
  maxBodyHeight: re
}) {
  const { colors: De } = Fe(), E = pt(() => A ? Cs(A) : void 0, [A]), je = pt(() => jo(t), [t]), Z = pt(() => cs(je), [je]), tt = Qs(me), te = typeof e == "function", Ue = ne ?? (te ? "server" : "client"), [Pt, bt] = P(() => rn(E, "columns.hidden", [])), [nt, we] = P(() => rn(E, "columns.sorted", [])), [$e, qe] = P(() => rn(E, "columns.segments", [])), [b, K] = P(
    () => rn(E, "columns.sort", H ?? (ce ? [{ key: ce, descending: ue }] : []))
  ), [oe, Q] = P(
    () => rn(E, "columns.filters", {})
  ), [Pe, Ee] = P({}), [vt, fn] = P(() => rn(E, "nodes.selected", [])), [Et, Ut] = P(c), [mn, rt] = P(1), [It, it] = P(null), [xe, Ve] = P(!1), [at, de] = P([]), [st, xt] = P([]), [pn, Vt] = P(null), [Je, Lt] = P(null), [Pn, hn] = P(null), [Xt, gn] = P(null), [Gt, _t] = P(null), [En, ir] = P([]), [yn, In] = P(), [ar, bn] = P(!1), [Ln, An] = P(0), On = ge({}), vn = ge(!1), qt = D ?? Pt, Fn = F ?? nt, Dn = H ?? b, ct = V ?? oe, xn = { ...Pe, ...g }, Jt = N ?? vt, kt = u ?? mn, wt = Et > 0 ? Et : 15;
  ve(() => {
    if (!E || vn.current) return;
    vn.current = !0;
    const _ = {};
    for (const z of Z) {
      const ie = E.getItem(`columns.${z.field}.width`);
      typeof ie == "number" && (_[z.field] = ie);
    }
    Object.keys(_).length > 0 && Ee(_);
  }, [E, Z]);
  const _n = JSON.stringify(ct);
  ve(() => {
    if (typeof e != "function") return;
    let _ = !1;
    return bn(!0), e({ limit: wt, page: kt, filters: ct }).then((z) => {
      _ || (ir(z.data), In(z.pages ?? (z.total != null ? Math.max(1, Math.ceil(z.total / wt)) : void 0)), bn(!1));
    }).catch(() => {
      _ || bn(!1);
    }), () => {
      _ = !0;
    };
  }, [e, kt, wt, _n, ct]);
  const lt = te ? En : e, kn = lt.map((_, z) => ({ row: _, index: z })), $n = Ue === "client" ? ys(kn, Z.map((_) => _.source), ct) : kn, Zt = Ts($n, Dn), St = ye ?? Z.filter((_) => _.source.grouped).map((_) => _.field), Qt = St.length > 0 ? _r(Zt, St) : _r(Zt, []), At = Math.max(1, Math.ceil(Qt.length / wt)), sr = te ? yn ?? kt : At, Bn = te ? kt : Math.min(kt, At), Rn = te ? Qt : ws(Qt, Bn, wt), en = pt(() => Ho(je), [je]), dt = ls(po(en, $e, Fn), qt), Ot = dt.flatMap((_) => _.leaves), tn = Ot.some((_) => _.source.actions), a = Ce ?? (!!(be != null && be.length) && !tn), d = a && !tn && !!(be != null && be.length), h = Ne === "row" && Xt !== null && !tn && !d, $ = d && le === "start" || h && le === "start", I = d && le === "end" || h && le === "end", { actionLeavesStart: W, actionLeavesEnd: Y } = us(Ot, le), j = pt(() => Ko(dt), [dt]), Ke = fs(dt) + (S ? 1 : 0) + W.length + Y.length + ($ ? 1 : 0) + (I ? 1 : 0) + (_e === "unified" && St.length > 0 ? 1 : 0), Ze = cn(Rn), ft = St.length === 0 && R != null && re != null && Ze.length >= R && re != null ? Ss(Ze, Ln, re, Zs) : null, Ur = ft ? ft.items : Rn, ui = o || ar, Vr = (_) => {
    m == null || m(_), u === void 0 && rt(_);
  }, fi = (_) => {
    C == null || C(_), N === void 0 && (fn(_), E == null || E.setItem("nodes.selected", _));
  }, mi = (_) => {
    J == null || J(_), V === void 0 && (Q(_), E == null || E.setItem("columns.filters", _)), Vr(1);
  }, pi = (_, z) => {
    const ie = z ? [.../* @__PURE__ */ new Set([...qt, _])] : qt.filter((Be) => Be !== _);
    O == null || O(_, z), D === void 0 && (bt(ie), E == null || E.setItem("columns.hidden", ie));
  }, hi = (_) => {
    ae == null || ae(_), H === void 0 && (K(_), E == null || E.setItem("columns.sort", _));
  }, gi = (_) => {
    de((z) => z.includes(_) ? z.filter((ie) => ie !== _) : [...z, _]);
  }, yi = (_, z, ie) => {
    gn({ index: z, field: ie }), _t({ ..._ });
  }, bi = () => {
    !Xt || !Gt || (B == null || B(Gt, Xt.index), gn(null), _t(null));
  }, vi = () => {
    const _ = ps(Zt.map((he) => he.row), Ot), z = new Blob([_], { type: "text/csv;charset=utf-8" }), ie = URL.createObjectURL(z), Be = document.createElement("a");
    Be.href = ie, Be.download = `${M}.csv`, Be.click(), URL.revokeObjectURL(ie);
  }, xi = (_, z) => {
    z.preventDefault(), z.stopPropagation();
    const ie = Ot.filter((Ge) => !Ge.source.actions).map((Ge) => Ge.field), Be = ie.indexOf(_), he = Be >= 0 ? ie[Be + 1] : void 0;
    if (!he) return;
    const Xe = z.clientX, Ft = (Ge) => {
      var Nt;
      return xn[Ge] ?? ((Nt = Z.find(($t) => $t.field === Ge)) == null ? void 0 : Nt.source.width) ?? 160;
    }, Dt = Ft(_), Qe = Ft(he), nn = (Ge) => {
      const { width: Nt, nextWidth: $t } = ms(Dt, Qe, Ge, Wo);
      return Ee((_i) => ({ ..._i, [_]: Nt, [he]: $t })), { width: Nt, nextWidth: $t };
    }, zn = (Ge) => {
      nn(Ge.clientX - Xe);
    }, mt = (Ge) => {
      const { width: Nt, nextWidth: $t } = nn(Ge.clientX - Xe);
      q == null || q(_, Nt), q == null || q(he, $t), E == null || E.setItem(`columns.${_}.width`, Nt), E == null || E.setItem(`columns.${he}.width`, $t), window.removeEventListener("pointermove", zn), window.removeEventListener("pointerup", mt);
    };
    window.addEventListener("pointermove", zn), window.addEventListener("pointerup", mt);
  }, Xr = (_, z) => {
    L == null || L(z), F === void 0 && (we(z), E == null || E.setItem("columns.sorted", z)), qe(_), E == null || E.setItem("columns.segments", _);
  };
  return /* @__PURE__ */ i(
    Js,
    {
      colors: De,
      style: n,
      noDataText: r,
      error: s,
      withPagination: v,
      withHeader: y,
      withHeaderToggling: x,
      withExcelExport: f,
      selectable: S,
      rowActions: be,
      rowActionsPanel: Te,
      rowActionsAt: le,
      rowActionsOnHover: a,
      hasActionsColumn: tn,
      showHoverSlot: d,
      hoverSlotStart: $,
      hoverSlotEnd: I,
      actionLeavesStart: W,
      actionLeavesEnd: Y,
      dataSegments: j,
      bulkActions: Me,
      breakpoint: me,
      layout: ke,
      onRow: pe,
      maxBodyHeight: re,
      limits: l,
      groupLayout: _e,
      groupAt: fe,
      editMode: Ne,
      multiSort: ee,
      selected: Jt,
      setSelected: fi,
      edit: Xt,
      draft: Gt,
      setDraft: _t,
      startEdit: yi,
      saveEdit: bi,
      openArrays: st,
      setOpenArrays: xt,
      menuKey: pn,
      setMenuKey: Vt,
      toggleExpand: gi,
      filters: ct,
      setFilters: mi,
      openFilter: It,
      setOpenFilter: it,
      filterAnchors: On,
      rules: Dn,
      commitRules: hi,
      setPage: Vr,
      widths: xn,
      startResize: xi,
      drag: Je,
      setDrag: Lt,
      dragOver: Pn,
      setDragOver: hn,
      dropSegment: (_) => {
        const z = Je;
        if (Lt(null), hn(null), !z || z.kind !== "segment" || z.id === _) return;
        const ie = dt.map((Qe) => Qe.id), Be = ie.indexOf(z.id), he = ie.indexOf(_);
        if (Be < 0 || he < 0) return;
        const Xe = [...ie], [Ft] = Xe.splice(Be, 1);
        Xe.splice(he, 0, Ft);
        const Dt = po(en, Xe, Fn);
        Xr(
          Dt.map((Qe) => Qe.id),
          Dt.flatMap((Qe) => Qe.leaves.map((nn) => nn.field))
        );
      },
      dropField: (_, z) => {
        const ie = Je;
        if (Lt(null), hn(null), !ie || ie.kind !== "field" || ie.segmentId !== _ || ie.field === z) return;
        const Be = dt.map((he) => {
          if (he.id !== _) return he;
          const Xe = he.leaves.map((mt) => mt.field), Ft = Xe.indexOf(ie.field), Dt = Xe.indexOf(z);
          if (Ft < 0 || Dt < 0) return he;
          const Qe = [...Xe], [nn] = Qe.splice(Ft, 1);
          Qe.splice(Dt, 0, nn);
          const zn = new Map(he.leaves.map((mt) => [mt.field, mt]));
          return { ...he, leaves: Qe.map((mt) => zn.get(mt)) };
        });
        Xr(
          Be.map((he) => he.id),
          Be.flatMap((he) => he.leaves.map((Xe) => Xe.field))
        );
      },
      segments: dt,
      ordered: Ot,
      keys: St,
      pageNodes: Rn,
      bodyNodes: Ur,
      windowed: ft,
      busy: ui,
      colSpan: Ke,
      source: lt,
      leaves: Z,
      columnsOpen: xe,
      setColumnsOpen: Ve,
      hideField: pi,
      hidden: qt,
      downloadCsv: vi,
      safePage: Bn,
      isFetcher: te,
      remotePages: yn,
      pageCount: sr,
      clientPageCount: At,
      pageSize: wt,
      setLimitState: Ut,
      setScrollTop: An,
      compact: tt,
      expanded: at,
      markup: T
    }
  );
}
ec.Column = Hr;
function tc(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function nc(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function tl({
  src: e,
  darkSrc: t,
  component: n,
  darkComponent: r,
  alt: o = "",
  style: s,
  width: c,
  height: l,
  size: u,
  ...m
}) {
  const { theme: v } = Fe(), y = yt(u), x = tc(v, { component: n, darkComponent: r }), f = c != null || l != null, M = f ? { width: c, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (x)
    return /* @__PURE__ */ i(
      x,
      {
        className: k("dmc-icon"),
        "data-dmc-size": f ? void 0 : y,
        style: X(M, s),
        "aria-hidden": o ? void 0 : !0,
        role: o ? "img" : void 0,
        "aria-label": o || void 0,
        ...m
      }
    );
  const S = nc(v, { src: e, darkSrc: t });
  return S ? /* @__PURE__ */ i(
    "img",
    {
      src: S,
      alt: o,
      width: c,
      height: l,
      className: k("dmc-icon"),
      "data-dmc-size": f ? void 0 : y,
      style: X(M, s),
      ...m
    }
  ) : null;
}
const Go = Tr({ animate: !1 });
function rc() {
  return Cr(Go);
}
const Kr = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, qo = "transform 0.6s ease, opacity 0.6s ease", oc = {
  transform: "translateX(100%)",
  opacity: 0.92
}, ic = {
  transform: "translateX(0)",
  opacity: 1,
  transition: qo
};
function Wr(e) {
  const [t, n] = P(!e);
  return ve(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const o = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(o);
  }, [e]), e ? t ? ic : { ...oc, transition: qo } : null;
}
function Jo({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = Fe();
  return /* @__PURE__ */ i(
    "header",
    {
      className: k("dmc-layout-header", n),
      style: X(
        {
          color: o.textPrimary,
          background: o.surface
        },
        t
      ),
      ...r,
      children: e
    }
  );
}
Jo.__DMC_LAYOUT_PART = "header";
function Zo({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = Fe();
  return /* @__PURE__ */ i(
    "footer",
    {
      className: k("dmc-layout-footer", n),
      style: X(
        {
          color: o.textPrimary,
          background: o.surface
        },
        t
      ),
      ...r,
      children: e
    }
  );
}
Zo.__DMC_LAYOUT_PART = "footer";
function Qo({ children: e, style: t, className: n, animate: r, ...o }) {
  const { colors: s } = Fe(), { animate: c } = rc(), u = Wr(r ?? c);
  return /* @__PURE__ */ i(
    "main",
    {
      className: k("dmc-layout-content", "dmc-ui-layout", n),
      style: X(
        Kr,
        { color: s.textPrimary },
        u,
        t
      ),
      ...o,
      children: e
    }
  );
}
Qo.__DMC_LAYOUT_PART = "content";
const ac = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function sc(e) {
  return ac[e];
}
function Yr(e) {
  return e.type;
}
function cc(e) {
  return Ct(e) ? Yr(e).__DMC_LAYOUT_PART != null : !1;
}
function lc(e) {
  return Ct(e) ? Yr(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function dc(e) {
  return Pr.toArray(e).some((t) => cc(t) || lc(t));
}
function uc(e) {
  return Pr.toArray(e).some((t) => Ct(t) ? Yr(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function xo(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function fc({
  collapsed: e,
  reverseArrow: t,
  onClick: n
}) {
  const { colors: r } = Fe(), o = t ? !e : e;
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: "dmc-layout-sider-trigger-btn",
      "aria-label": e ? "Развернуть боковую панель" : "Свернуть боковую панель",
      onClick: n,
      style: {
        borderColor: r.border,
        background: r.surface,
        color: r.textSecondary
      },
      children: /* @__PURE__ */ i(
        "span",
        {
          className: k(
            "dmc-layout-sider-trigger-arrow",
            o ? "dmc-layout-sider-trigger-arrow--right" : void 0
          ),
          "aria-hidden": !0
        }
      )
    }
  );
}
function mc(e, t) {
  const [n, r] = P(!1);
  return ve(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const s = `(max-width: ${sc(e) - 1}px)`, c = window.matchMedia(s), l = (m) => {
      r(m), t == null || t(m);
    };
    l(c.matches);
    const u = (m) => {
      l(m.matches);
    };
    return c.addEventListener("change", u), () => c.removeEventListener("change", u);
  }, [e, t]), n;
}
function ei({
  children: e,
  width: t = 200,
  collapsedWidth: n = 80,
  collapsible: r = !1,
  collapsed: o,
  defaultCollapsed: s = !1,
  reverseArrow: c = !1,
  theme: l = "dark",
  trigger: u,
  breakpoint: m,
  zeroWidthTriggerStyle: v,
  style: y,
  className: x,
  onCollapse: f,
  onBreakpoint: M,
  ...S
}) {
  const { colors: N } = Fe(), C = mc(m, M), A = o !== void 0, [D, O] = P(s), F = ge(C), L = A ? o : D, g = C || L;
  ve(() => {
    const H = F.current;
    C && !H ? f == null || f(!0, "responsive") : !C && H && !A && (O(s), f == null || f(s, "responsive")), F.current = C;
  }, [C, A, s, f]);
  const q = se(
    (H, ae) => {
      A || O(H), f == null || f(H, ae);
    },
    [A, f]
  ), V = (H) => {
    H.stopPropagation(), !C && q(!L, "clickTrigger");
  }, J = xo(t, 200), ne = xo(n, 80), ce = g && (n === 0 || ne === "0px"), ue = u === null ? null : u ?? /* @__PURE__ */ i(
    fc,
    {
      collapsed: g,
      reverseArrow: c,
      onClick: V
    }
  );
  return /* @__PURE__ */ p(
    "aside",
    {
      className: k(
        "dmc-layout-sider",
        g ? "dmc-layout-sider--collapsed" : void 0,
        c ? "dmc-layout-sider--reverse" : void 0,
        ce ? "dmc-layout-sider--zero-width" : void 0,
        x
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": g ? "true" : "false",
      style: X(
        {
          width: g ? ne : J,
          flexBasis: g ? ne : J,
          color: N.textPrimary
        },
        y
      ),
      ...S,
      children: [
        /* @__PURE__ */ i("div", { className: "dmc-layout-sider-children", children: e }),
        r && ue && !ce ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-trigger", children: ue }) : null,
        r && ue && ce ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-zero-trigger", style: v, children: ue }) : null
      ]
    }
  );
}
ei.__DMC_LAYOUT_PART = "sider";
const pc = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function hc({
  children: e,
  outlet: t,
  style: n,
  animate: r = !1,
  className: o,
  ...s
}) {
  const c = Wr(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ i(
    "div",
    {
      className: k("dmc-ui-layout", o),
      style: X(Kr, c, n),
      ...s,
      children: l
    }
  );
}
function gc({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: o,
  animate: s = !1,
  className: c,
  ...l
}) {
  const u = Wr(s), m = n !== void 0 ? n : e;
  return /* @__PURE__ */ p("div", { className: k("dmc-ui-layout-shell", c), style: r, ...l, children: [
    /* @__PURE__ */ i("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ i(
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: X(Kr, u, o),
        children: m
      }
    )
  ] });
}
function yc({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: o,
  ...s
}) {
  const c = r ?? uc(e);
  return /* @__PURE__ */ i(Go.Provider, { value: { animate: n }, children: /* @__PURE__ */ i(
    "div",
    {
      className: k("dmc-layout", c ? "dmc-layout--has-sider" : void 0, o),
      style: X(pc, t),
      ...s,
      children: e
    }
  ) });
}
function ti({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: o,
  animate: s = !1,
  hasSider: c,
  className: l,
  ...u
}) {
  return t ? /* @__PURE__ */ i(
    gc,
    {
      header: t,
      outlet: n,
      style: r,
      contentStyle: o,
      animate: s,
      className: l,
      ...u,
      children: e
    }
  ) : dc(e) ? /* @__PURE__ */ i(
    yc,
    {
      animate: s,
      hasSider: c,
      style: r,
      className: l,
      ...u,
      children: e
    }
  ) : /* @__PURE__ */ i(
    hc,
    {
      outlet: n,
      style: r,
      animate: s,
      className: l,
      ...u,
      children: e
    }
  );
}
ti.__DMC_LAYOUT_ROOT = !0;
const nl = Object.assign(ti, {
  Header: Jo,
  Sider: ei,
  Content: Qo,
  Footer: Zo
}), bc = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function rl({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ i("div", { style: X(bc, t), ...n, children: e });
}
function ni(e) {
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
const vc = 4.5, xc = 3;
function ri(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function _c(e) {
  const t = e.type ?? "info", { notification: n } = U.getConfigSnapshot();
  return {
    title: e.title,
    children: e.message,
    color: ni(t),
    closable: !0,
    icon: e.icon,
    action: e.actions,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null ? !0 : void 0,
    life: ri(
      e.duration ?? n.duration,
      vc,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function kc(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = U.getConfigSnapshot();
  return {
    children: e.content,
    color: ni(t),
    loading: n,
    sticky: n,
    icon: e.icon,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null && !n ? !0 : void 0,
    life: ri(
      e.duration ?? r.duration,
      xc,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const wc = { destroy: () => {
} };
function Sc(e) {
  return { placement: e.placement, key: e.key };
}
function oi() {
  const e = (n) => {
    const r = kc(n), o = Sc(n), s = U.getConfigSnapshot().message.maxCount ?? $r;
    if (n.type === "loading") {
      const l = U.showMessage(r, o);
      return {
        destroy: () => {
          U.removeMessage(l);
        }
      };
    }
    if (s === 1 && !n.key) {
      U.replaceMessage(r, o);
      return;
    }
    const c = U.showMessage(r, o);
    return n.key ? {
      destroy: () => {
        U.destroyMessage(n.key);
      }
    } : {
      destroy: () => {
        U.removeMessage(c);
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
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? wc,
    config: (n) => {
      U.patchMessageConfig(n);
    },
    destroy: (n) => {
      U.destroyMessage(n);
    }
  };
}
const ol = oi();
function il() {
  return pt(() => oi(), []);
}
function on(e, t) {
  const n = t.okCancel ?? e === "confirm", r = U.showModal({
    ...t,
    type: e,
    okCancel: n
  });
  return {
    destroy: () => {
      U.removeModal(r);
    },
    update: (o) => {
      U.updateModal(r, o);
    }
  };
}
function ii() {
  return {
    open: (e) => on("open", e),
    confirm: (e) => on("confirm", { ...e, okCancel: e.okCancel ?? !0 }),
    info: (e) => on("info", e),
    success: (e) => on("success", e),
    error: (e) => on("error", e),
    warning: (e) => on("warning", e),
    destroy: (e) => {
      U.destroyModal(e);
    }
  };
}
const al = ii();
function sl() {
  return pt(() => ii(), []);
}
const gr = /* @__PURE__ */ new Map(), _o = 3e3;
function Nc(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = gr.get(e);
  return n != null && t - n < _o ? !1 : (gr.set(e, t), setTimeout(() => {
    gr.delete(e);
  }, _o), !0);
}
function ai(e) {
  !e.key && !Nc(e.message) || U.pushNotification(_c(e), {
    placement: e.placement,
    key: e.key
  });
}
function an(e, t, n, r) {
  ai({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const Tc = {
  /** Как antd `notification.open`. */
  open: (e) => {
    ai(e);
  },
  error: (e, t, n) => {
    an("error", e, t, n);
  },
  success: (e, t, n) => {
    an("success", e, t, n);
  },
  info: (e, t, n) => {
    an("info", e, t, n);
  },
  warning: (e, t, n) => {
    an("warning", e, t, n);
  },
  /** Алиас lk-client. */
  danger: (e, t, n) => {
    an("warning", e, t, n);
  },
  /** Алиас lk-client (= `info`). */
  alert: (e, t, n) => {
    an("info", e, t, n);
  },
  /** Как antd `notification.config` — влияет на следующие вызовы. */
  config: (e) => {
    U.patchNotificationConfig(e);
  },
  /** Как antd `notification.destroy`. Без `key` — закрыть все. */
  destroy: (e) => {
    U.destroyNotification(e);
  }
};
function cl() {
  return Tc;
}
function ko(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function Mc({
  children: e,
  className: t,
  value: n,
  buffer: r,
  color: o,
  label: s = !1,
  stripe: c = !1,
  animation: l = !1,
  indeterminate: u = !1,
  thickness: m = 4,
  reverse: v = !1,
  border: y = !1,
  style: x
}) {
  const f = ko(n), M = ko(r);
  return /* @__PURE__ */ p(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": u ? void 0 : f,
      className: k(
        "dmc-progress-bar",
        o ? `dmc-progress-bar--${o}` : void 0,
        !u && c ? "dmc-progress-bar--stripe" : void 0,
        !u && l ? "dmc-progress-bar--animation" : void 0,
        u ? "dmc-progress-bar--indeterminate" : void 0,
        v ? "dmc-progress-bar--reverse" : void 0,
        y ? "dmc-progress-bar--border" : void 0,
        t
      ),
      style: { height: m, ...x },
      children: [
        /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-progress-bar__track",
            style: {
              width: r != null && !u ? `${M}%` : void 0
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
        !u && !e && s ? /* @__PURE__ */ p("div", { className: "dmc-progress-bar__label", children: [
          f,
          "%"
        ] }) : null
      ]
    }
  );
}
function wo(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function Cc({
  children: e,
  className: t,
  value: n,
  buffer: r,
  color: o,
  label: s = !1,
  indeterminate: c = !1,
  size: l = 128,
  thickness: u = 5,
  reverse: m = !1,
  border: v = !1,
  style: y
}) {
  const x = Yt().replace(/:/g, ""), f = l > 0 ? l : 128, M = u > 0 ? u : 5, S = f / 2 - M / 2, N = 2 * Math.PI * S, C = wo(n), A = wo(r), D = (100 - C) / 100 * N, O = (100 - A) / 100 * N, F = S / (1 - M / f) * 2, L = M / f * F, g = m ? "-" : "";
  return /* @__PURE__ */ p(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": c ? void 0 : C,
      style: { width: F, height: F, ...y },
      className: k(
        "dmc-progress-circular",
        o ? `dmc-progress-circular--${o}` : void 0,
        c ? "dmc-progress-circular--indeterminate" : void 0,
        m ? "dmc-progress-circular--reverse" : void 0,
        v ? "dmc-progress-circular--border" : void 0,
        t
      ),
      children: [
        /* @__PURE__ */ p(
          "svg",
          {
            style: { transform: "rotate(-90deg)" },
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${F} ${F}`,
            children: [
              /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ p("linearGradient", { id: x || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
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
                  r: S,
                  strokeWidth: L,
                  strokeDasharray: N,
                  strokeDashoffset: g + (c ? 0 : O)
                }
              ),
              /* @__PURE__ */ i(
                "circle",
                {
                  className: "dmc-progress-circular__overlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: S,
                  strokeWidth: L,
                  strokeDasharray: N,
                  strokeDashoffset: g + D,
                  style: o === "gradient" ? { stroke: `url(#${x || "dmc-progress-gradient"})` } : void 0
                }
              )
            ]
          }
        ),
        e ? /* @__PURE__ */ i("div", { className: "dmc-progress-circular__label", children: e }) : null,
        !c && !e && s ? /* @__PURE__ */ p("div", { className: "dmc-progress-circular__label", children: [
          C,
          "%"
        ] }) : null
      ]
    }
  );
}
function ll({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ i(Cc, { ...t }) : /* @__PURE__ */ i(Mc, { ...t });
}
function Pc({ name: e, active: t, action: n }) {
  const [r, o] = P(!1), [s, c] = P(!1), l = r || s, u = (m) => {
    m.preventDefault(), n == null || n();
  };
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: k("dmc-radio-btn__chip"),
      "data-active": t ? "true" : "false",
      "data-highlight": l ? "true" : "false",
      onClick: u,
      onMouseEnter: () => o(!0),
      onMouseLeave: () => o(!1),
      onFocus: () => c(!0),
      onBlur: () => c(!1),
      children: e
    }
  );
}
function dl({ items: e, style: t, size: n }) {
  const r = yt(n);
  return /* @__PURE__ */ i(
    "div",
    {
      className: k("dmc-radio-btn"),
      "data-dmc-size": r,
      style: X(t),
      children: e == null ? void 0 : e.map((o) => /* @__PURE__ */ i(Pc, { name: o.name, active: o.active, action: o.action }, o.name))
    }
  );
}
function So(e) {
  return e != null && e !== "";
}
function Ec(e) {
  return Array.isArray(e) ? e.map((t) => {
    if (t !== null && typeof t == "object" && "value" in t) {
      const n = t;
      return {
        ...n,
        value: n.value,
        label: n.label ?? String(n.value ?? ""),
        disabled: !!n.disabled
      };
    }
    return {
      value: t,
      label: String(t),
      disabled: !1
    };
  }) : [];
}
function ul({
  options: e = [],
  value: t,
  defaultValue: n,
  onChange: r,
  label: o,
  placeholder: s = "Выберите значение",
  disabled: c = !1,
  error: l = !1,
  msg: u,
  emptyText: m = "Нет вариантов",
  size: v,
  id: y,
  name: x,
  "aria-label": f,
  style: M,
  ...S
}) {
  const { colors: N } = Fe(), C = yt(v), A = Yt(), D = y ?? A, O = `${D}-label`, F = `${D}-listbox`, L = `${D}-error`, g = ge(null), q = ge(null), V = Ec(e), J = t !== void 0, [ne, ce] = P(n), ue = J ? t : ne, H = ue != null ? V.findIndex((T) => T.value === ue) : -1, ae = H >= 0 ? V[H] : null, [ee, ye] = P(!1), [_e, fe] = P(-1), Ne = !!(l && u), B = ee && !c, be = B && _e >= 0 && _e < V.length ? `${F}-option-${_e}` : void 0;
  ve(() => {
    c && ee && ye(!1);
  }, [c, ee]), ve(() => {
    if (!B) return;
    const T = (R) => {
      g.current && !g.current.contains(R.target) && ye(!1);
    };
    return document.addEventListener("mousedown", T), () => document.removeEventListener("mousedown", T);
  }, [B]);
  const Te = () => V.findIndex((T) => !T.disabled), le = () => {
    for (let T = V.length - 1; T >= 0; T -= 1)
      if (!V[T].disabled) return T;
    return -1;
  }, Ce = (T, R) => {
    if (V.length === 0) return -1;
    if (T < 0 || T >= V.length)
      return R > 0 ? Te() : le();
    let re = T + R;
    for (; re >= 0 && re < V.length; ) {
      if (!V[re].disabled) return re;
      re += R;
    }
    return T;
  }, Me = (T = 1) => {
    if (c) return;
    let R = -1;
    H >= 0 && !V[H].disabled ? R = H : R = T < 0 ? le() : Te(), fe(R), ye(!0);
  }, me = (T) => {
    var R;
    !T || T.disabled || (J || ce(T.value), r == null || r(T.value, T), ye(!1), (R = q.current) == null || R.focus());
  }, ke = () => {
    c || (B ? ye(!1) : Me(1));
  }, pe = (T) => {
    var R;
    if (!c)
      switch (T.key) {
        case "Enter":
        case " ": {
          T.preventDefault(), B ? _e >= 0 && _e < V.length ? me(V[_e]) : ye(!1) : Me(1);
          break;
        }
        case "ArrowDown": {
          T.preventDefault(), B ? fe((re) => Ce(re, 1)) : Me(1);
          break;
        }
        case "ArrowUp": {
          T.preventDefault(), B ? fe((re) => Ce(re, -1)) : Me(-1);
          break;
        }
        case "Home": {
          B && (T.preventDefault(), fe(Te()));
          break;
        }
        case "End": {
          B && (T.preventDefault(), fe(le()));
          break;
        }
        case "Escape": {
          B && (T.preventDefault(), ye(!1), (R = q.current) == null || R.focus());
          break;
        }
        case "Tab": {
          B && ye(!1);
          break;
        }
      }
  };
  return /* @__PURE__ */ p(
    "div",
    {
      ref: g,
      className: "dmc-ui-select",
      "data-dmc-size": C,
      "data-open": B ? "true" : "false",
      "data-disabled": c ? "true" : "false",
      "data-error": l ? "true" : "false",
      style: X({ color: N.textPrimary }, M),
      ...S,
      children: [
        o ? /* @__PURE__ */ i(
          "label",
          {
            id: O,
            htmlFor: D,
            className: "dmc-ui-select-caption",
            style: { color: N.textSecondary },
            children: o
          }
        ) : null,
        x ? /* @__PURE__ */ i("input", { type: "hidden", name: x, value: ue ?? "" }) : null,
        /* @__PURE__ */ p("div", { className: "dmc-ui-select-control", children: [
          /* @__PURE__ */ p(
            "button",
            {
              ref: q,
              id: D,
              type: "button",
              className: "dmc-ui-select-trigger",
              role: "combobox",
              "aria-expanded": B,
              "aria-haspopup": "listbox",
              "aria-controls": F,
              "aria-activedescendant": be,
              "aria-labelledby": o ? O : void 0,
              "aria-label": o ? void 0 : f || s || "Выбор значения",
              "aria-invalid": l || void 0,
              "aria-describedby": Ne ? L : void 0,
              disabled: c,
              onClick: ke,
              onKeyDown: pe,
              children: [
                /* @__PURE__ */ i("span", { className: "dmc-ui-select-value", children: ae ? /* @__PURE__ */ p(Kt, { children: [
                  ae.color ? /* @__PURE__ */ i(
                    "span",
                    {
                      className: "dmc-ui-select-dot",
                      style: { backgroundColor: ae.color },
                      "aria-hidden": "true"
                    }
                  ) : null,
                  /* @__PURE__ */ i("span", { className: "dmc-ui-select-label", children: ae.label }),
                  So(ae.badge) ? /* @__PURE__ */ i(
                    "span",
                    {
                      className: "dmc-ui-select-badge",
                      "data-colored": ae.color ? "true" : void 0,
                      style: ae.color ? { "--dmc-select-badge-color": ae.color } : void 0,
                      children: ae.badge
                    }
                  ) : null
                ] }) : /* @__PURE__ */ i(
                  "span",
                  {
                    className: "dmc-ui-select-placeholder",
                    style: { color: N.textSecondary },
                    children: s
                  }
                ) }),
                /* @__PURE__ */ i("span", { className: "dmc-ui-select-arrow", "aria-hidden": "true", children: /* @__PURE__ */ i("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ i(
                  "path",
                  {
                    d: "M4 6L8 10L12 6",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                ) }) })
              ]
            }
          ),
          B ? /* @__PURE__ */ i(
            "ul",
            {
              id: F,
              className: "dmc-ui-select-dropdown",
              role: "listbox",
              "aria-labelledby": o ? O : void 0,
              children: V.length === 0 ? /* @__PURE__ */ i("li", { className: "dmc-ui-select-empty", role: "presentation", style: { color: N.textSecondary }, children: m }) : V.map((T, R) => {
                const re = H === R, De = R === _e;
                return /* @__PURE__ */ p(
                  "li",
                  {
                    id: `${F}-option-${R}`,
                    role: "option",
                    className: "dmc-ui-select-option",
                    "aria-selected": re,
                    "aria-disabled": T.disabled || void 0,
                    "data-selected": re ? "true" : "false",
                    "data-active": De ? "true" : "false",
                    "data-disabled": T.disabled ? "true" : "false",
                    onMouseEnter: () => {
                      T.disabled || fe(R);
                    },
                    onMouseDown: (E) => {
                      E.preventDefault();
                    },
                    onClick: () => me(T),
                    children: [
                      T.color ? /* @__PURE__ */ i(
                        "span",
                        {
                          className: "dmc-ui-select-dot",
                          style: { backgroundColor: T.color },
                          "aria-hidden": "true"
                        }
                      ) : null,
                      /* @__PURE__ */ i("span", { className: "dmc-ui-select-option-label", children: T.label }),
                      So(T.badge) ? /* @__PURE__ */ i(
                        "span",
                        {
                          className: "dmc-ui-select-badge",
                          "data-colored": T.color ? "true" : void 0,
                          style: T.color ? { "--dmc-select-badge-color": T.color } : void 0,
                          children: T.badge
                        }
                      ) : null,
                      re ? /* @__PURE__ */ i("span", { className: "dmc-ui-select-check", "aria-hidden": "true", children: "✓" }) : null
                    ]
                  },
                  String(T.value)
                );
              })
            }
          ) : null
        ] }),
        Ne ? /* @__PURE__ */ i("span", { id: L, className: "dmc-ui-select-error", children: u }) : null
      ]
    }
  );
}
function fl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ p(
    ot,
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
function ml({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ p(
    ot,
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
function pl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ p(
    ot,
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
const Ic = [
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
function hl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    ot,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: Ic.map(([r, o, s, c]) => /* @__PURE__ */ i("circle", { cx: r, cy: o, r: "12.5", fillOpacity: c, children: /* @__PURE__ */ i(
        "animate",
        {
          attributeName: "fill-opacity",
          begin: s,
          dur: "1s",
          values: "1;.2;1",
          calcMode: "linear",
          repeatCount: "indefinite"
        }
      ) }, `${r}-${o}`))
    }
  );
}
function gl({ size: e = "1em", color: t, className: n }) {
  const r = Yt().replace(/:/g, ""), o = `${r}-hourglass-clip1`, s = `${r}-hourglass-clip2`;
  return /* @__PURE__ */ i(
    ot,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: /* @__PURE__ */ p("g", { children: [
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
        /* @__PURE__ */ i("clipPath", { id: o, children: /* @__PURE__ */ p("rect", { x: "15", y: "20", width: "70", height: "25", children: [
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
        /* @__PURE__ */ i("clipPath", { id: s, children: /* @__PURE__ */ p("rect", { x: "15", y: "55", width: "70", height: "25", children: [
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
            clipPath: `url(#${s})`,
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
function yl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    ot,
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
function bl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    ot,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 38 38",
      stroke: "currentColor",
      children: /* @__PURE__ */ p("g", { transform: "translate(1 1)", strokeWidth: "2", fill: "none", fillRule: "evenodd", children: [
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
function vl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    ot,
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
function xl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    ot,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      fill: "currentColor",
      children: /* @__PURE__ */ p("g", { transform: "scale(0.55)", children: [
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
const Tn = {}, Zn = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Set();
let si = 0;
function No(e) {
  const t = Zn.get(e);
  if (t)
    for (const n of t)
      n();
}
function To() {
  si += 1;
  for (const e of kr)
    e();
}
const gt = {
  subscribe(e, t) {
    let n = Zn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Zn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Zn.delete(e);
    };
  },
  subscribeVersion(e) {
    return kr.add(e), () => {
      kr.delete(e);
    };
  },
  getVersion() {
    return si;
  },
  getSlot(e) {
    var t;
    return (t = Tn[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const o = Tn[e];
    o && o.owner === r && o.key === n || (Tn[e] = { node: t, key: n, owner: r }, No(e), To());
  },
  unregister(e, t) {
    const n = Tn[e];
    !n || n.owner !== t || (delete Tn[e], No(e), To());
  }
};
function ci(e) {
  const t = se(
    (r) => gt.subscribe(e, r),
    [e]
  ), n = se(() => gt.getSlot(e), [e]);
  return Wt(t, n, n);
}
function Lc() {
  return Wt(
    gt.subscribeVersion,
    gt.getVersion,
    gt.getVersion
  );
}
const Ac = 3;
function wr(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function Sr(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function li(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    Sr(r) || (n += `${r}=${wr(e[r])};`);
  return n;
}
function Oc(e, t) {
  const n = Object.keys(e).filter((o) => !Sr(o)), r = Object.keys(t).filter((o) => !Sr(o));
  if (n.length !== r.length) return !1;
  for (const o of r) {
    if (!Object.hasOwn(e, o)) return !1;
    const s = e[o], c = t[o];
    if (s !== c && wr(s) !== wr(c))
      return !1;
  }
  return !0;
}
function Nr(e, t = 0) {
  if (t > Ac) return "[deep]";
  if (e == null || typeof e == "boolean") return "";
  if (typeof e == "string" || typeof e == "number") return String(e);
  if (Array.isArray(e)) {
    let n = "";
    for (const r of e)
      n += `${Nr(r, t + 1)}|`;
    return n;
  }
  if (Ct(e)) {
    const n = e, r = n.type;
    let o = "Component";
    if (typeof r == "string") o = r;
    else if (typeof r == "function") {
      const s = r;
      o = s.displayName || s.name || "Component";
    }
    return `${o}:${li(n.props)}>${Nr(n.props.children, t + 1)}`;
  }
  return "?";
}
function jr(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ i(jt, { slot: e, children: n });
  };
}
function jt({ slot: e = "default", children: t, ...n }) {
  const r = Yt(), o = ge({ node: void 0, key: "" }), s = ge({
    snapshot: {},
    token: ""
  });
  let c;
  o.current.node === t ? c = o.current.key : (c = Nr(t), o.current = { node: t, key: c });
  let l = s.current.token;
  Oc(s.current.snapshot, n) || (l = li(n), s.current = { snapshot: n, token: l });
  const u = `${l}#${c}`, m = ge(n);
  m.current = n;
  const v = ge(t);
  return v.current = t, ht(() => () => {
    gt.unregister(e, r);
  }, [e, r]), ht(() => {
    const y = v.current, x = Ct(y) ? Mr(y, { key: r, ...m.current }) : y;
    gt.register(e, x, u, r);
  }, [e, u, r]), null;
}
jt.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const o = ci(e) ?? t;
  return typeof o == "function" ? o(n) : Ct(o) ? Object.keys(n).length === 0 ? o : Mr(o, { ...n, key: o.key }) : /* @__PURE__ */ i(Kt, { children: o });
};
jt.use = () => (Lc(), {
  get: (e) => gt.getSlot(e),
  has: (e) => gt.getSlot(e) != null
});
jt.Has = ({ name: e, children: t }) => ci(e) ? t : null;
jt.Title = jr("title");
jt.Header = jr("header");
jt.Footer = jr("footer");
const di = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function Fc(e) {
  return Object.hasOwn(di, e) ? e : "span";
}
function _l({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: o,
  fz: s,
  style: c,
  ...l
}) {
  const u = Fc(t), { tag: m } = di[u];
  return /* @__PURE__ */ i(
    Ae,
    {
      as: m,
      ...l,
      className: k("dmc-text"),
      "data-dmc-variant": u,
      c: r ?? n,
      fz: s ?? o,
      style: c,
      children: e
    }
  );
}
function kl({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = da,
  disabled: o = !1,
  style: s,
  id: c
}) {
  const { theme: l, setTheme: u } = Fe(), m = e ?? l, v = e !== void 0 && t !== void 0, y = c ?? Yt();
  return /* @__PURE__ */ p("label", { htmlFor: y, className: "dmc-theme-select", children: [
    n ? /* @__PURE__ */ i("span", { className: "dmc-theme-select-label", children: n }) : null,
    /* @__PURE__ */ i(
      "select",
      {
        id: y,
        value: m,
        onChange: (f) => {
          const M = f.target.value;
          if (v) {
            t(M);
            return;
          }
          u(M);
        },
        disabled: o,
        "aria-label": n || "Выбор темы",
        className: "dmc-theme-select-control",
        style: X(s),
        children: r.map(({ value: f, label: M }) => /* @__PURE__ */ i("option", { value: f, children: M }, f))
      }
    )
  ] });
}
function wl({
  active: e,
  label: t,
  variant: n = "switch",
  onClick: r,
  onChange: o,
  style: s,
  size: c,
  disabled: l = !1,
  ariaLabel: u,
  trackStartIcon: m,
  trackEndIcon: v
}) {
  const y = yt(c);
  if (n === "text")
    return t ? /* @__PURE__ */ i("span", { className: k("dmc-toggle", "dmc-toggle--text"), "data-dmc-size": y, style: s, children: /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const x = (f) => {
    f.preventDefault(), !l && (r == null || r(f), o == null || o(!e));
  };
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      className: k("dmc-toggle"),
      "data-dmc-size": y,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: X(s),
      onClick: x,
      "aria-pressed": !!e,
      "aria-label": u || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ p("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          m || v ? /* @__PURE__ */ p("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ i("span", { className: "dmc-toggle__track-icon", children: m }),
            /* @__PURE__ */ i("span", { className: "dmc-toggle__track-icon", children: v })
          ] }) : null,
          /* @__PURE__ */ i("span", { className: "dmc-toggle__knob" })
        ] }),
        t ? /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) : null
      ]
    }
  );
}
export {
  mr as ALL_RESIZE_EDGES,
  Hc as Alert,
  Ji as Box,
  We as Button,
  Kc as Container,
  Qc as ContainerBorderTitle,
  mo as DATA_TABLE_BREAKPOINTS,
  ec as DataTable,
  Hr as DataTableColumn,
  zo as FONT_SCALE,
  vs as GROUPED_INDENT_STEP,
  Xo as INPUT_NATIVE_TYPE,
  tl as Icon,
  vo as Input,
  Gc as LEGACY_M_TOKENS,
  Yc as LIGHT_GREY,
  nl as Layout,
  Wc as MAST_BLUE,
  Wo as MIN_COLUMN_WIDTH,
  xr as MODAL_MIN_HEIGHT,
  co as MODAL_MIN_WIDTH,
  rl as Main,
  w as MarkupTable,
  Aa as Message,
  qa as Modal,
  ts as Notification,
  ll as Progress,
  Mc as ProgressBar,
  Cc as ProgressCircle,
  dl as RadioBtn,
  rr as SIZE_KEYS,
  ul as Select,
  jc as SideDrawer,
  Fa as SideDrawerCloseButton,
  Oa as SiteModalHeader,
  Or as Spinner,
  ot as SpinnerBase,
  fl as SpinnerClock,
  ml as SpinnerComment,
  pl as SpinnerCube,
  hl as SpinnerGrid,
  gl as SpinnerHourglass,
  yl as SpinnerIos,
  bl as SpinnerOval,
  vl as SpinnerPie,
  xl as SpinnerRadio,
  da as THEME_OPTIONS,
  jt as Template,
  _l as Text,
  Uc as ThemeProvider,
  kl as ThemeSelect,
  wl as Toggle,
  ms as applyColumnResizePair,
  ss as breakpointQuery,
  un as cellText,
  cs as collectLeaves,
  Ho as collectSegments,
  Yn as compareDraft,
  Xc as controlSizes,
  Cs as createTableStorage,
  fs as dataColumnsSpan,
  Ko as dataSegmentsWithoutActions,
  ys as filterRows,
  qc as getFontScale,
  ua as getThemeColors,
  _r as groupNodes,
  ks as groupedIndentPx,
  _s as groupedIndentSteps,
  xs as groupedInlineLayout,
  Tt as headerText,
  cn as leafNodes,
  X as mergeStyle,
  ol as message,
  al as modal,
  el as nestedExpandLayout,
  Ms as nextSortRules,
  Ua as normalizeResizeEdges,
  Tc as notification,
  ds as orderLeaves,
  po as orderSegments,
  ws as paginateRows,
  us as partitionActionLeaves,
  ls as presentSegments,
  jo as readColumns,
  rn as readStored,
  bs as resolveGroupedPresentation,
  tc as resolveIconComponent,
  nc as resolveIconSrc,
  yt as resolveSize,
  Vc as rootMetrics,
  Jc as scalePx,
  Jn as segmentSpan,
  Ts as sortRows,
  ln as themes,
  ps as toCsv,
  Zc as tokens,
  il as useMessage,
  sl as useModal,
  cl as useNotification,
  Fe as useTheme,
  Ss as windowRows
};
