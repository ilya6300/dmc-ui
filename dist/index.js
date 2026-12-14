import { jsx as i, jsxs as h, Fragment as sn } from "react/jsx-runtime";
import { useState as P, useRef as ae, useCallback as J, useEffect as ce, createContext as Nr, Fragment as To, isValidElement as wt, cloneElement as Mr, createElement as Ni, useContext as Cr, forwardRef as be, useSyncExternalStore as Dt, useId as un, useLayoutEffect as ln, useMemo as dt, Children as Er } from "react";
import { createPortal as Pr } from "react-dom";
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
function Ar({
  life: e,
  sticky: t = !1,
  pauseOnHover: n = !1,
  showProgress: r = !1,
  onDismiss: o
}) {
  const [c, s] = P(!0), [l, u] = P(1), m = ae(0), y = ae(null), g = ae(null), v = ae(0), f = ae(!1), _ = J(() => {
    s(!1), o();
  }, [o]), T = J(() => {
    y.current != null && (window.clearTimeout(y.current), y.current = null), g.current = null;
  }, []), N = J(
    (L) => {
      if (T(), L <= 0) {
        _();
        return;
      }
      m.current = L, v.current = e ?? L, g.current = Date.now() + L, y.current = window.setTimeout(() => {
        _();
      }, L);
    },
    [T, _, e]
  );
  ce(() => {
    if (!(t || e == null || e <= 0))
      return m.current = e, v.current = e, N(e), () => {
        T();
      };
  }, [T, e, N, t]), ce(() => {
    if (!r || t || e == null || e <= 0 || f.current)
      return;
    let L = 0;
    const C = () => {
      const $ = g.current, b = v.current;
      if ($ == null || b <= 0)
        return;
      const V = Math.max(0, $ - Date.now());
      u(V / b), V > 0 && (L = window.requestAnimationFrame(C));
    };
    return L = window.requestAnimationFrame(C), () => {
      window.cancelAnimationFrame(L);
    };
  }, [e, r, t]);
  const M = J(() => {
    !n || t || e == null || e <= 0 || (f.current = !0, g.current != null && (m.current = Math.max(0, g.current - Date.now())), T());
  }, [T, e, n, t]), I = J(() => {
    !n || t || e == null || e <= 0 || (f.current = !1, N(m.current));
  }, [e, n, N, t]), B = r && e != null && e > 0 && !t;
  return {
    visible: c,
    dismiss: _,
    progressRatio: l,
    handlePause: M,
    handleResume: I,
    showProgressBar: B
  };
}
const Mi = {}.hasOwnProperty;
function Ci(e) {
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
    Mi.call(e, n) && e[n] && (t = No(t, n));
  return t;
}
function No(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function S(...e) {
  return e.reduce(
    (t, n) => No(t, Ci(n)),
    ""
  );
}
function j(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
function Ze({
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
function Or({ size: e = "1em", thickness: t = 5, color: n, className: r }) {
  return /* @__PURE__ */ i(
    Ze,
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
function Ei({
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
function Js({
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
  onClick: y,
  life: g,
  sticky: v = !1,
  loading: f = !1,
  pauseOnHover: _ = !1,
  showProgress: T = !1,
  style: N
}) {
  const M = J(() => {
    m == null || m();
  }, [m]), { visible: I, dismiss: B, progressRatio: L, handlePause: C, handleResume: $, showProgressBar: b } = Ar({
    life: g,
    sticky: v,
    pauseOnHover: _,
    showProgress: T,
    onDismiss: M
  });
  if (!I)
    return null;
  const V = c ?? !!l, re = t ?? null, G = f ? /* @__PURE__ */ i(Or, { size: 18, thickness: 4 }) : o || (V ? /* @__PURE__ */ i(Lr, { color: n }) : null);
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
      style: j(N, y ? { cursor: "pointer" } : void 0),
      onClick: y,
      onMouseEnter: C,
      onMouseLeave: $,
      children: [
        G ? /* @__PURE__ */ i("div", { className: "dmc-alert__icon", children: G }) : null,
        /* @__PURE__ */ h("div", { className: "dmc-alert__body", children: [
          e ? /* @__PURE__ */ i("div", { className: "dmc-alert__title", children: e }) : null,
          re ? /* @__PURE__ */ i("div", { className: "dmc-alert__description", children: re }) : null,
          s ? /* @__PURE__ */ i(
            "div",
            {
              className: "dmc-alert__action",
              onClick: (X) => {
                X.stopPropagation();
              },
              children: s
            }
          ) : null
        ] }),
        u ? /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-alert__close",
            onClick: (X) => {
              X.stopPropagation();
            },
            children: /* @__PURE__ */ i(Ei, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        b ? /* @__PURE__ */ i(
          Ir,
          {
            ratio: L,
            color: n,
            trackClassName: "dmc-alert__progress-track",
            barClassName: "dmc-alert__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function Mo({ as: e, to: t }) {
  return t ? "a" : e;
}
const Pi = {
  render: Mo
}, Ii = Nr(Pi);
function Li(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Ai(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function Qn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Gr(e) {
  if (typeof e == "string" || typeof e == "number" || Qn(e))
    return e;
}
function Xr(e) {
  return Qn(e) ? e : void 0;
}
function Oi() {
  return Cr(Ii);
}
function Di(e) {
  const t = e, n = be(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function Fi(e, t, n, r) {
  return typeof e != "function" ? e : Ai(t) ? (o) => e({ ...o, ...Qn(n) ? n : {} }, r) : e(Qn(n) ? n : {}, r);
}
function Co(e, t, n) {
  const r = Oi(), o = r.render ?? Mo, c = {
    ...Li(r),
    ...t,
    as: o(t)
  }, s = c.as, l = c.children, u = c.if, m = { ...c };
  if (delete m.as, delete m.children, delete m.if, delete m.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const y = s === void 0 ? e : s;
  if (!y)
    return null;
  const g = { ...m };
  for (const f of ["className", "style"])
    f in m && m[f] && typeof m[f] == "function" && (g[f] = Fi(m[f], y, n, m));
  g["aria-labelledby"] && g["aria-labelledby"] === g.id && delete g["aria-labelledby"];
  const v = typeof l == "function" ? l(n) : l;
  if (y === To) {
    if (!wt(v))
      return v;
    const f = v.props ?? {}, _ = Gr(
      typeof f.className == "function" ? f.className(n, g.className) : f.className
    ), T = Xr(
      typeof f.style == "function" ? f.style(n, g.style) : f.style
    ), N = Xr(g.style), M = S(_, Gr(g.className)), I = { ...T, ...N }, { className: B, style: L, ...C } = g, $ = { ...C };
    return M && ($.className = M), Object.keys(I).length > 0 && ($.style = I), Mr(v, $);
  }
  return Ni(y, g, v);
}
Co.displayName = "internal/render";
const zi = "_side_1icj5_1", Bi = {
  side: zi
}, rr = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], $i = /* @__PURE__ */ new Set([
  "base",
  ...rr.map((e) => e.key)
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
}, qr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Jr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Zr = {
  primary: "color-primary",
  secondary: "color-secondary",
  success: "color-success",
  warning: "color-warning",
  error: "color-error",
  surface: "color-surface"
}, Ri = {
  base: "base",
  xs: "xs",
  s: "s",
  m: "m",
  l: "l",
  xl: "xl"
}, Hi = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Wi = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), ji = /* @__PURE__ */ new Set([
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
function Qr() {
  const e = /* @__PURE__ */ new Set();
  if (typeof window > "u" || typeof window.matchMedia != "function")
    return e;
  for (const t of rr)
    window.matchMedia(t.query).matches && e.add(t.key);
  return e;
}
function Ki() {
  const [e, t] = P(Qr);
  return ce(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const n = rr.map((o) => window.matchMedia(o.query)), r = () => {
      const o = Qr();
      t((c) => c.size === o.size && [...o].every((s) => c.has(s)) ? c : o);
    };
    return n.forEach((o) => o.addEventListener("change", r)), r(), () => {
      n.forEach((o) => o.removeEventListener("change", r));
    };
  }, []), e;
}
function Eo(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => $i.has(t));
}
function Yi(e, t) {
  if (!Eo(e))
    return e;
  for (const n of rr) {
    const r = e[n.key];
    if (t.has(n.key) && r != null)
      return r;
  }
  return e.base;
}
function Hn(e, t) {
  return `var(--dmc-${t ? `${t}-` : ""}${e})`;
}
function Ui(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in qr)
    return qr[t];
  if (e === "justify" && t in Jr)
    return Jr[t];
  if ((e === "bg" || e === "c") && t in Zr)
    return Hn(Zr[t], n);
  if (t in Ri) {
    if (Hi.has(e))
      return Hn("padding", n);
    if (Wi.has(e))
      return Hn("margin", n);
    if (e === "bd")
      return Hn("border-radius", n);
  }
  return t;
}
function Vi(e, t, n) {
  const r = Ui(e, t, n);
  if (!(r == null || r === !1))
    return typeof r == "number" && ji.has(e) ? `${r}px` : String(r);
}
function Gi(e, t, n) {
  const r = {};
  for (const o of Object.keys(er)) {
    if (!(o in e))
      continue;
    const c = Vi(o, Yi(e[o], t), n);
    c != null && (r[er[o]] = c);
  }
  return r;
}
const Xi = /* @__PURE__ */ new Set();
function qi(e) {
  const t = e;
  for (const n of Object.keys(er))
    if (n in t && Eo(t[n]))
      return !0;
  return !1;
}
function Po(e, t, n, r, o, c, s) {
  const l = {};
  for (const u of Object.keys(t))
    u in er || (l[u] = t[u]);
  return Co(e ?? "div", {
    ...l,
    style: { ...Gi(t, c, s), ...n },
    children: r,
    ref: o
  });
}
const Ji = be(function({ as: t, style: n, children: r, prefix: o, ...c }, s) {
  return Po(t, c, n, r, s, Xi, o);
}), Zi = be(function({ as: t, style: n, children: r, prefix: o, ...c }, s) {
  const l = Ki();
  return Po(t, c, n, r, s, l, o);
}), ge = be(function(t, n) {
  return qi(t) ? /* @__PURE__ */ i(Zi, { ...t, ref: n }) : /* @__PURE__ */ i(Ji, { ...t, ref: n });
});
ge.displayName = "internal/Unstyled";
const Qi = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function ea({
  dense: e,
  size: t,
  noPadding: n
}) {
  let r = "8px 12px", o = 12, c, s;
  if (e && (r = "4px 8px", o = 8), t) {
    const l = Qi[t];
    r = l.p, o = l.gap, c = l.fz, s = l.lh;
  }
  return n && (r = 0, o = 0), { p: r, gap: o, fz: c, lh: s };
}
function eo(e) {
  return e ? /* @__PURE__ */ i(
    ge,
    {
      as: "span",
      className: Bi.side,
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
const Dr = Di(function({
  className: t,
  bodyClass: n,
  noPadding: r,
  col: o,
  row: c,
  noWrap: s,
  dense: l,
  square: u,
  size: m,
  align: y,
  justify: g,
  children: v,
  leftSection: f,
  rightSection: _,
  style: T,
  ...N
}, M) {
  const I = ea({ dense: l, size: m, noPadding: r }), B = S(typeof t == "function" ? t({}) : t), L = v ? /* @__PURE__ */ i(
    ge,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: c ? "row" : "column",
      align: y ?? "start",
      justify: g ?? "center",
      flex: "1 1 auto",
      children: v
    }
  ) : null;
  return /* @__PURE__ */ h(
    ge,
    {
      ...N,
      ref: M,
      d: "flex",
      wrap: s ? "nowrap" : "wrap",
      dir: o ? "column" : void 0,
      pos: "relative",
      p: I.p,
      gap: I.gap,
      fz: I.fz,
      lh: I.lh,
      className: B || void 0,
      style: { borderRadius: u ? 0 : 4, ...T },
      children: [
        eo(f),
        L,
        eo(_)
      ]
    }
  );
});
Dr.displayName = "internal/Sections";
function ta({
  children: e,
  style: t,
  title: n,
  w: r,
  shadow: o = 12,
  as: c = "div",
  ...s
}) {
  return /* @__PURE__ */ h(
    ge,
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
      style: j(
        {
          boxSizing: "border-box",
          borderRadius: 12,
          boxShadow: o === 0 ? "none" : `0 4px ${o}px var(--dmc-card-shadow-color)`
        },
        t
      ),
      children: [
        n ? /* @__PURE__ */ i(ge, { as: "span", fz: 16, c: "secondary", style: { fontWeight: 600 }, children: n }) : null,
        e
      ]
    }
  );
}
const na = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" }
};
function ra(e, t) {
  if (e == null)
    return { variant: "filled", color: t };
  const n = na[e];
  return n ? { variant: n.variant, color: n.color } : e === "outline" ? { variant: "outline", color: t } : { variant: e, color: t };
}
function Pe({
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
  leftSection: y,
  rightSection: g,
  type: v = "button",
  style: f,
  onClick: _,
  className: T,
  ...N
}) {
  const { variant: M, color: I } = ra(t, n), B = u || l, L = !e && !!y != !!g, C = L || o === "round", $ = (b) => {
    if (B) {
      b.preventDefault();
      return;
    }
    _ == null || _(b);
  };
  return /* @__PURE__ */ i(
    ge,
    {
      as: "button",
      type: v,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: C ? 0 : r,
      ...N,
      "data-dmc-size": r,
      "data-color": I,
      className: S(
        "dmc-button",
        `dmc-button--${M}`,
        o !== "default" ? `dmc-button--${o}` : void 0,
        c ? "dmc-button--block" : void 0,
        s ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        m ? "dmc-button--active" : void 0,
        L ? "dmc-button--icon" : void 0,
        T
      ),
      style: f,
      disabled: B,
      "aria-busy": l || void 0,
      "aria-pressed": m || void 0,
      onClick: $,
      children: /* @__PURE__ */ i(
        Dr,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: y,
          rightSection: g,
          style: { padding: 0, borderRadius: 0 },
          children: e
        }
      )
    }
  );
}
const oa = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]), ia = /* @__PURE__ */ new Set(["start", "end", "center", "stretch"]), aa = {
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function ca(e) {
  return oa.has(e) ? e : "start";
}
function sa(e) {
  return e === "between" || e === "around" || e === "evenly" ? { alignItems: aa[e] } : ia.has(e) ? { align: e } : { align: "stretch" };
}
function Zs({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: o = "start",
  align: c = "stretch",
  gap: s = 10,
  ...l
}) {
  const u = sa(c);
  return /* @__PURE__ */ i(
    ge,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: ca(o),
      align: u.align,
      gap: s,
      w: n ?? "100%",
      c: "primary",
      style: j(
        { boxSizing: "border-box" },
        u.alignItems ? { alignItems: u.alignItems } : void 0,
        t
      ),
      children: e
    }
  );
}
const Io = {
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
}, la = Object.fromEntries(
  Object.entries(Io).map(([e, t]) => [t, e])
);
({
  ...la
});
const Lo = ["xs", "s", "m", "l", "xl"], qe = {
  spacing: "--dmc-spacing",
  padding: "--dmc-padding",
  margin: "--dmc-margin",
  radius: "--dmc-border-radius",
  fontSize: "--dmc-font-size"
}, Ao = {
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
  Object.entries(Ao).map(([e, t]) => [t, e])
);
function Fr(e, t) {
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
function da(e, t) {
  return Fr(e, `[data-dmc-theme="${t}"]`);
}
function ua(e) {
  return Fr(e, ":root");
}
function Oo(e, t) {
  return Fr(e, `[data-dmc-size="${t}"]`);
}
function tr(e) {
  const t = {}, n = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    t[r[1]] = r[2].trim();
  return t;
}
function or(e, t, n = 0) {
  if (n > 8) return e;
  const r = /^var\(\s*(--[\w-]+)\s*\)$/.exec(e);
  if (!r) return e;
  const o = t[r[1]];
  return o === void 0 ? e : or(o, t, n + 1);
}
function fa(e) {
  const t = tr(e), n = {};
  for (const [r, o] of Object.entries(Io)) {
    const c = t[r];
    c !== void 0 && (n[o] = or(c, t));
  }
  return n;
}
const ma = /\[data-dmc-theme="([^"]+)"\]\s*\{/g;
function pa(e) {
  const t = [];
  let n;
  for (; (n = ma.exec(e)) !== null; )
    t.push(n[1]);
  return t;
}
function ha(e) {
  const t = {};
  for (const n of pa(e))
    t[n] = fa(da(e, n));
  return t;
}
function Sn() {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}
function Je(e, t) {
  const n = e[t];
  return n === void 0 ? "" : or(n, e);
}
function ga(e, t) {
  const n = tr(ua(e)), r = Sn(), o = Sn(), c = Sn(), s = Sn(), l = Sn(), u = Je(n, qe.spacing), m = Je(n, qe.padding), y = Je(n, qe.margin), g = Je(n, qe.radius), v = Je(n, qe.fontSize);
  r.base = u, r.m = u, o.base = m, o.m = m, c.base = y, c.m = y, s.base = g, s.m = g, l.base = v, l.m = v;
  for (const f of Lo) {
    const _ = tr(Oo(t, f));
    r[f] = Je(_, qe.spacing) || r[f], o[f] = Je(_, qe.padding) || o[f], c[f] = Je(_, qe.margin) || c[f], s[f] = Je(_, qe.radius) || s[f], l[f] = Je(_, qe.fontSize) || l[f];
  }
  return { spacing: r, padding: o, margin: c, radius: s, fontSize: l };
}
function ba(e) {
  const t = tr(e), n = {};
  for (const [r, o] of Object.entries(Ao)) {
    const c = t[r];
    c !== void 0 && (n[o] = or(c, t));
  }
  return n;
}
function ya(e) {
  const t = {};
  for (const n of Lo) {
    const r = ba(Oo(e, n));
    t[n] = r;
  }
  return t;
}
const Do = `/* Единственный источник литералов тем: CSS (dmc-*) и JS (useTheme / themes) читают отсюда. */\r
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
`, Fo = `/* Size scale: data-dmc-size on component roots — фиксированные --dmc-* без суффиксов */\r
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
`, va = 4, gr = ha(Do);
function xa(e, t = 12) {
  if (t === 0) return "none";
  const n = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${va}px ${t}px ${n}`;
}
function _a(e) {
  var t;
  return {
    ...e,
    cardShadow: xa(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: `1px solid ${e.border}`,
    lightGrey: ((t = gr.light) == null ? void 0 : t.border) ?? e.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function ka() {
  const e = {};
  for (const t of Object.keys(gr))
    e[t] = _a(gr[t]);
  return e;
}
const an = ka();
var wo;
const Qs = ((wo = an.light) == null ? void 0 : wo.primary) ?? "#2196f3";
var So;
const el = ((So = an.light) == null ? void 0 : So.border) ?? "#e2e8f0", wa = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function Sa(e) {
  return e && Object.hasOwn(an, e) ? an[e] : an.light;
}
function Ta(e, t) {
  return {
    theme: e.theme,
    setTheme: t,
    colors: Sa(e.theme)
  };
}
const zo = () => ({
  theme: "light"
});
let kt = zo(), rn = { controlled: !1 }, Mn = null;
const br = /* @__PURE__ */ new Set();
let Vn = !1, Tn = 0;
function Gn() {
  Mn = null;
  for (const e of br)
    e();
}
function Na(e) {
  var n;
  const t = typeof e == "function" ? e(kt.theme) : e;
  !rn.controlled && kt.theme !== t && (kt = { theme: t }, Gn()), (n = rn.onThemeChange) == null || n.call(rn, t);
}
const Ma = (e) => {
  Na(e);
};
function to() {
  kt = zo(), rn = { controlled: !1 }, Vn = !1, Mn = null;
}
function no() {
  return Mn || (Mn = Ta(kt, Ma)), Mn;
}
const cn = {
  subscribe(e) {
    return br.add(e), () => {
      br.delete(e);
    };
  },
  getSnapshot() {
    return no();
  },
  getServerSnapshot() {
    return no();
  },
  syncController(e) {
    const t = e.theme !== void 0;
    rn = {
      controlled: t,
      onThemeChange: e.onThemeChange
    };
    let n = !1;
    t ? (kt.theme !== e.theme && (kt = { theme: e.theme }, n = !0), Vn = !0) : Vn || (kt = { theme: e.defaultTheme ?? "light" }, Vn = !0, n = !0), n && Gn();
  },
  incProvider() {
    Tn += 1;
  },
  decProvider() {
    Tn <= 0 || (Tn -= 1, Tn === 0 && (to(), Gn()));
  },
  /** Только для unit-тестов. */
  resetForTests() {
    Tn = 0, to(), Gn();
  }
}, ro = 24, zr = 1, Bo = "topRight", $o = "top", Ca = [
  "top",
  "topLeft",
  "topRight",
  "bottom",
  "bottomLeft",
  "bottomRight",
  "center",
  "centerLeft",
  "centerRight"
], Ea = [
  "top",
  "bottom",
  "center",
  "centerLeft",
  "centerRight"
];
function Br() {
  return {
    notification: { placement: Bo },
    message: { placement: $o, maxCount: zr }
  };
}
function Pa(e, t) {
  return e ?? t.placement ?? Bo;
}
function Ia(e, t) {
  return e ?? t.placement ?? $o;
}
function La(e) {
  return e === "top" || e.startsWith("top");
}
function Aa(e) {
  return e === "bottom" || e.startsWith("bottom");
}
function Oa(e) {
  return e === "center" || e.startsWith("center");
}
function oo(e, t) {
  return Oa(e) ? {} : La(e) ? { top: t.top ?? ro, bottom: void 0 } : Aa(e) ? { bottom: t.bottom ?? ro, top: void 0 } : {};
}
const Da = [], Fa = [], za = [];
let Ie = [], ie = [], Te = [], yr = 0, Xn = !1;
const Lt = /* @__PURE__ */ new Map();
let he = Br();
const At = /* @__PURE__ */ new Map(), je = /* @__PURE__ */ new Map(), qn = /* @__PURE__ */ new Map(), vr = /* @__PURE__ */ new Set();
function pe(e) {
  const t = qn.get(e);
  if (t)
    for (const n of t)
      n();
}
function sr() {
  for (const e of vr)
    e();
}
function $r() {
  return yr += 1, yr;
}
function Ot(e) {
  var t;
  (t = e == null ? void 0 : e.onClose) == null || t.call(e);
}
function Cn(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function lr(e) {
  const t = Ie.find((n) => n._messageId === e);
  t && (Cn(t, At), Ot(t), Ie = Ie.filter((n) => n._messageId !== e), pe("notification"));
}
function Wn(e) {
  const t = ie.find((n) => n._messageId === e);
  t && (Cn(t, je), Ot(t), ie = ie.filter((n) => n._messageId !== e), pe("message"));
}
function Ba(e) {
  if (!(e != null && e._key))
    return;
  Lt.get(e._key) === e._modalId && Lt.delete(e._key);
}
function dr(e) {
  const t = Te.find((n) => n._modalId === e);
  t && (Ba(t), Te = Te.filter((n) => n._modalId !== e), pe("modal"));
}
function $a() {
  const e = he.notification.maxCount;
  if (e == null || e <= 0)
    return;
  const t = new Set(Ie.map((r) => r._placement));
  let n = Ie;
  for (const r of t) {
    const o = n.filter((l) => l._placement === r);
    if (o.length <= e)
      continue;
    const c = o.slice(0, o.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Cn(l, At), Ot(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  Ie = n;
}
function io() {
  const e = he.message.maxCount ?? zr;
  if (e <= 0)
    return;
  const t = new Set(ie.map((r) => r._placement));
  let n = ie;
  for (const r of t) {
    const o = n.filter((l) => l._placement === r);
    if (o.length <= e)
      continue;
    const c = o.slice(0, o.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Cn(l, je), Ot(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  ie = n;
}
function Ra(e, t) {
  const n = Pa(
    t == null ? void 0 : t.placement,
    he.notification
  );
  return {
    ...e,
    _messageId: $r(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function ur(e, t) {
  const n = Ia(t == null ? void 0 : t.placement, he.message);
  return {
    ...e,
    _messageId: $r(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function jn(e) {
  var t;
  Xn || typeof process < "u" && ((t = process.env) == null ? void 0 : t.NODE_ENV) !== "production" && console.warn(
    `[dmc-ui] ${e} вызван до mount FeedbackHost (ThemeProvider); событие буферизуется в store.`
  );
}
const W = {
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
    return he;
  },
  patchNotificationConfig(e) {
    he = {
      ...he,
      notification: {
        ...he.notification,
        ...e,
        placement: e.placement ?? he.notification.placement
      }
    }, sr();
  },
  patchMessageConfig(e) {
    he = {
      ...he,
      message: {
        ...he.message,
        ...e,
        placement: e.placement ?? he.message.placement,
        maxCount: e.maxCount ?? he.message.maxCount
      }
    }, sr();
  },
  getNotificationSnapshot() {
    return Ie;
  },
  getMessageSnapshot() {
    return ie;
  },
  getModalSnapshot() {
    return Te;
  },
  setHostReady(e) {
    Xn = e;
  },
  isHostReady() {
    return Xn;
  },
  showModal(e) {
    jn("modal");
    const t = e.key;
    if (t) {
      const r = Lt.get(t);
      r != null && dr(r);
    }
    const n = {
      ...e,
      _modalId: $r(),
      _key: t,
      _type: e.type ?? "open",
      _confirmLoading: !1
    };
    return t && Lt.set(t, n._modalId), Te = [...Te, n], pe("modal"), n._modalId;
  },
  updateModal(e, t) {
    const n = Te.findIndex((c) => c._modalId === e);
    if (n < 0)
      return;
    const r = Te[n], o = { ...r, ...t, _modalId: r._modalId, _key: r._key, _type: r._type };
    Te = [...Te.slice(0, n), o, ...Te.slice(n + 1)], pe("modal");
  },
  removeModal(e) {
    Te.every((t) => t._modalId !== e) || dr(e);
  },
  destroyModal(e) {
    if (e == null) {
      Te = [], Lt.clear(), pe("modal");
      return;
    }
    const t = Lt.get(e);
    t != null && dr(t);
  },
  pushNotification(e, t) {
    if (jn("notification"), t != null && t.key) {
      const r = At.get(t.key);
      r != null && lr(r);
    }
    const n = Ra(e, t);
    return t != null && t.key && At.set(t.key, n._messageId), Ie = [...Ie, n], $a(), pe("notification"), n._messageId;
  },
  removeNotification(e) {
    Ie.every((t) => t._messageId !== e) || lr(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of Ie)
        Ot(n);
      Ie = [], At.clear(), pe("notification");
      return;
    }
    const t = At.get(e);
    t != null && lr(t);
  },
  clearNotifications() {
    W.destroyNotification();
  },
  replaceMessage(e, t) {
    if (jn("message"), t != null && t.key) {
      const r = je.get(t.key);
      r != null && Wn(r);
      const o = ur(e, t);
      return je.set(t.key, o._messageId), ie = [...ie, o], io(), pe("message"), o._messageId;
    }
    for (const r of ie)
      Cn(r, je), Ot(r);
    je.clear();
    const n = ur(e, t);
    return ie = [n], pe("message"), n._messageId;
  },
  showMessage(e, t) {
    if (jn("message"), t != null && t.key) {
      const r = je.get(t.key);
      r != null && Wn(r);
    }
    const n = ur(e, t);
    return t != null && t.key && je.set(t.key, n._messageId), ie = [...ie, n], io(), pe("message"), n._messageId;
  },
  removeMessage(e) {
    ie.every((t) => t._messageId !== e) || Wn(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of ie)
        Ot(n);
      ie = [], je.clear(), pe("message");
      return;
    }
    const t = je.get(e);
    t != null && Wn(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    Ie = [], ie = [], Te = [], yr = 0, Xn = !1, At.clear(), je.clear(), Lt.clear(), he = Br(), pe("notification"), pe("message"), pe("modal"), sr();
  }
};
function Ha() {
  const e = J(
    (r) => W.subscribe("notification", r),
    []
  ), t = J(() => W.getNotificationSnapshot(), []), n = J(() => Da, []);
  return Dt(e, t, n);
}
function Wa() {
  const e = J(
    (r) => W.subscribe("message", r),
    []
  ), t = J(() => W.getMessageSnapshot(), []), n = J(() => Fa, []);
  return Dt(e, t, n);
}
function ja() {
  const e = J(
    (r) => W.subscribe("modal", r),
    []
  ), t = J(() => W.getModalSnapshot(), []), n = J(() => za, []);
  return Dt(e, t, n);
}
const Ka = Br();
function Ya() {
  const e = J(
    (r) => W.subscribeConfig(r),
    []
  ), t = J(() => W.getConfigSnapshot(), []), n = J(() => Ka, []);
  return Dt(e, t, n);
}
const Ro = Nr(null);
function Ho() {
  return Cr(Ro);
}
function Ua({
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
  showProgress: y = !1,
  style: g,
  _messageId: v
}) {
  const f = Ho(), _ = J(() => {
    v != null && (f == null || f.remove(v)), l == null || l();
  }, [v, l, f]), { visible: T, progressRatio: N, handlePause: M, handleResume: I, showProgressBar: B } = Ar({
    life: c,
    sticky: s,
    pauseOnHover: m,
    showProgress: y,
    onDismiss: _
  });
  if (!T)
    return null;
  const L = r ?? (n == null && !o), C = o ? /* @__PURE__ */ i(Or, { size: 18, thickness: 4 }) : n || (L ? /* @__PURE__ */ i(Lr, { color: t }) : null);
  return /* @__PURE__ */ h(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: S("dmc-message", B ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: j(g, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: M,
      onMouseLeave: I,
      children: [
        C ? /* @__PURE__ */ i("div", { className: "dmc-message__icon", children: C }) : null,
        /* @__PURE__ */ i("div", { className: "dmc-message__content", children: e }),
        B ? /* @__PURE__ */ i(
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
function ye() {
  return Dt(
    cn.subscribe,
    cn.getSnapshot,
    cn.getServerSnapshot
  );
}
const Va = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0
}, Ga = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexShrink: 0
}, Xa = {
  margin: 0,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.3
};
function qa({
  title: e,
  titleId: t,
  toolbar: n,
  toolbarWrap: r = !0,
  style: o
}) {
  const { colors: c } = ye(), s = j(Xa, { color: c.mastBlue });
  return /* @__PURE__ */ h("header", { style: j(Va, o), children: [
    /* @__PURE__ */ i("h2", { id: t, style: s, children: e }),
    n ? r ? /* @__PURE__ */ i("div", { style: Ga, children: n }) : n : null
  ] });
}
const Ja = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 36,
  height: 36,
  padding: 0,
  borderRadius: 6,
  cursor: "pointer",
  transition: "border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease"
}, Za = { outline: "none" };
function Qa({ onClick: e, title: t = "Закрыть", style: n }) {
  const { colors: r } = ye(), [o, c] = P(!1), [s, l] = P(!1), u = o || s;
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      title: t,
      "aria-label": t,
      onClick: e,
      style: j(
        Ja,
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
        s && Za,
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
const ec = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  flex: 1,
  minHeight: 0
}, tc = {
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minHeight: 0,
  gap: 16,
  width: "100%"
}, nc = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  justifyContent: "flex-end",
  width: "100%",
  marginTop: 16
}, rc = {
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
function tl({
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
  layoutStyle: y,
  rootStyle: g,
  usePortal: v = !0,
  closeOnBackdrop: f = !0
}) {
  const { colors: _ } = ye(), [T, N] = P(!1);
  if (ce(() => {
    if (!e) {
      N(!1);
      return;
    }
    const C = requestAnimationFrame(() => N(!0));
    return () => cancelAnimationFrame(C);
  }, [e]), ce(() => {
    if (!e)
      return;
    const C = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = C;
    };
  }, [e]), ce(() => {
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
  }, I = o ?? c, B = {
    transform: T ? "translateX(0)" : "translateX(100%)",
    opacity: T ? 1 : 0.92
  }, L = /* @__PURE__ */ i(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": r,
      onClick: M,
      style: j(
        rc,
        { background: _.bgCard, color: _.textPrimary },
        B,
        u != null && { width: u },
        g
      ),
      children: /* @__PURE__ */ h(
        "div",
        {
          style: j(ec, y),
          onClick: (C) => C.stopPropagation(),
          children: [
            /* @__PURE__ */ h(
              "section",
              {
                style: j(tc, m),
                "aria-labelledby": r,
                children: [
                  n ? /* @__PURE__ */ i(
                    qa,
                    {
                      title: n,
                      titleId: r,
                      toolbar: I
                    }
                  ) : null,
                  s
                ]
              }
            ),
            l ? /* @__PURE__ */ i("div", { style: nc, children: l }) : null
          ]
        }
      )
    }
  );
  return v ? Pr(L, document.body) : L;
}
const fr = [
  "n",
  "s",
  "e",
  "w",
  "ne",
  "nw",
  "se",
  "sw"
], ao = 280, xr = 160;
function oc(e) {
  return e ? e === !0 ? [...fr] : typeof e == "string" ? fr.includes(e) ? [e] : [] : e.filter((t) => fr.includes(t)) : [];
}
function co(e, t) {
  return e == null ? `${t}px` : typeof e == "number" ? `${e}px` : e;
}
function ic(e, t) {
  if (typeof e == "number" && Number.isFinite(e))
    return e;
  if (typeof e == "string") {
    const n = Number.parseFloat(e);
    if (Number.isFinite(n))
      return n;
  }
  return t;
}
function nr(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function ac(e) {
  const {
    onSave: t,
    onApply: n,
    onCancel: r,
    onClose: o,
    okText: c = "Сохранить",
    applyText: s = "Применить",
    cancelText: l = "Отменить",
    confirmLoading: u = !1
  } = e;
  if (!t && !n && !r)
    return null;
  const m = r != null || t != null || n != null;
  return /* @__PURE__ */ h("div", { className: "dmc-modal-footer", children: [
    m ? /* @__PURE__ */ i(Pe, { variant: "outline", onClick: () => {
      var g;
      (g = r ?? o) == null || g();
    }, disabled: u, children: l }) : null,
    n ? /* @__PURE__ */ i(Pe, { variant: "outline", color: "primary", onClick: n, loading: u, children: s }) : null,
    t ? /* @__PURE__ */ i(Pe, { onClick: t, loading: u, children: c }) : null
  ] });
}
function cc(e, t, n, r) {
  let { left: o, top: c, width: s, height: l } = e;
  return t.includes("e") && (s = Math.max(ao, e.width + n)), t.includes("s") && (l = Math.max(xr, e.height + r)), t.includes("w") && (s = Math.max(ao, e.width - n), o = e.left + (e.width - s)), t.includes("n") && (l = Math.max(xr, e.height - r), c = e.top + (e.height - l)), o = nr(o, 0, Math.max(0, window.innerWidth - s)), c = nr(c, 0, Math.max(0, window.innerHeight - l)), { left: o, top: c, width: s, height: l };
}
function sc({
  open: e = !1,
  onClose: t,
  title: n,
  titleId: r,
  children: o,
  footer: c,
  onSave: s,
  onApply: l,
  onCancel: u,
  okText: m,
  applyText: y,
  cancelText: g,
  confirmLoading: v = !1,
  width: f = 520,
  height: _,
  centered: T = !0,
  mask: N = !0,
  maskClosable: M = !0,
  keyboard: I = !0,
  destroyOnClose: B = !1,
  zIndex: L = 1e3,
  resize: C = !1,
  draggable: $ = !1,
  style: b,
  bodyStyle: V,
  maskStyle: re,
  wrapStyle: G,
  closable: X = !0
}) {
  const { colors: q } = ye(), Le = un(), Y = r ?? Le, ve = ae(null), [se, Ke] = P(!1), [xe, de] = P(null), Ne = ae(null), Me = oc(C);
  if (ce(() => {
    if (!e) {
      Ke(!1), de(null);
      return;
    }
    const F = requestAnimationFrame(() => Ke(!0));
    return () => cancelAnimationFrame(F);
  }, [e]), ce(() => {
    if (!e)
      return;
    const F = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = F;
    };
  }, [e]), ce(() => {
    if (!e || !I || !t)
      return;
    const F = (k) => {
      k.key === "Escape" && t();
    };
    return window.addEventListener("keydown", F), () => window.removeEventListener("keydown", F);
  }, [e, I, t]), ce(() => {
    const F = (Z) => {
      const O = Ne.current;
      if (!O)
        return;
      const $e = Z.clientX - O.startX, ee = Z.clientY - O.startY;
      if (O.kind === "drag") {
        const le = {
          ...O.origin,
          left: nr(O.origin.left + $e, 0, Math.max(0, window.innerWidth - O.origin.width)),
          top: nr(O.origin.top + ee, 0, Math.max(0, window.innerHeight - O.origin.height))
        };
        de(le);
        return;
      }
      de(cc(O.origin, O.edge, $e, ee));
    }, k = () => {
      Ne.current = null;
    };
    return window.addEventListener("pointermove", F), window.addEventListener("pointerup", k), () => {
      window.removeEventListener("pointermove", F), window.removeEventListener("pointerup", k);
    };
  }, []), !e && B || typeof document > "u")
    return null;
  const ue = !e, Qe = () => {
    const F = ve.current;
    if (!F)
      return null;
    const k = F.getBoundingClientRect();
    return {
      left: k.left,
      top: k.top,
      width: k.width,
      height: k.height
    };
  }, fe = (F) => {
    if (!$ || F.button !== 0 || F.target.closest("button"))
      return;
    const Z = xe ?? Qe();
    Z && (F.preventDefault(), Ne.current = {
      kind: "drag",
      startX: F.clientX,
      startY: F.clientY,
      origin: Z
    }, de(Z));
  }, ze = (F) => (k) => {
    if (k.button !== 0)
      return;
    const Z = xe ?? Qe();
    Z && (k.preventDefault(), k.stopPropagation(), Ne.current = {
      kind: "resize",
      edge: F,
      startX: k.clientX,
      startY: k.clientY,
      origin: Z
    }, de(Z));
  }, Be = () => {
    M && t && t();
  }, Ye = (F) => {
    F.stopPropagation();
  }, ft = c === void 0 ? ac({
    onSave: s,
    onApply: l,
    onCancel: u,
    onClose: t,
    okText: m,
    applyText: y,
    cancelText: g,
    confirmLoading: v
  }) : null, oe = c === void 0 ? ft : c, Ue = xe != null, Ce = j(
    Ue ? {
      position: "fixed",
      left: xe.left,
      top: xe.top,
      width: xe.width,
      height: xe.height,
      margin: 0,
      background: q.bgCard,
      color: q.textPrimary
    } : {
      width: co(f, 520),
      height: _ != null ? co(_, ic(_, xr)) : void 0,
      background: q.bgCard,
      color: q.textPrimary
    },
    b
  ), _e = /* @__PURE__ */ h(
    "div",
    {
      className: "dmc-modal-root",
      style: j({ zIndex: L }, ue && { display: "none" }),
      "aria-hidden": ue || void 0,
      children: [
        N ? /* @__PURE__ */ i("div", { className: "dmc-modal-mask", style: re, onClick: Be }) : null,
        /* @__PURE__ */ i(
          "div",
          {
            className: S(
              "dmc-modal-wrap",
              T && !Ue ? "dmc-modal-wrap--centered" : void 0
            ),
            style: G,
            onClick: N ? Be : void 0,
            children: /* @__PURE__ */ h(
              "div",
              {
                ref: ve,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": n != null ? Y : void 0,
                className: S("dmc-modal-panel", se && e ? "dmc-modal-panel--enter" : void 0),
                onClick: Ye,
                style: Ce,
                children: [
                  n != null || X ? /* @__PURE__ */ h(
                    "div",
                    {
                      className: S("dmc-modal-header", $ ? "dmc-modal-header--draggable" : void 0),
                      onPointerDown: fe,
                      children: [
                        n != null ? /* @__PURE__ */ i("h2", { id: Y, className: "dmc-modal-title", style: { color: q.textPrimary }, children: n }) : /* @__PURE__ */ i("span", {}),
                        X && t ? /* @__PURE__ */ i(Qa, { onClick: t }) : null
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ i("div", { className: "dmc-modal-body", style: V, children: o }),
                  oe,
                  Me.map((F) => /* @__PURE__ */ i(
                    "div",
                    {
                      className: S("dmc-modal-resize", `dmc-modal-resize--${F}`),
                      onPointerDown: ze(F)
                    },
                    F
                  ))
                ]
              }
            )
          }
        )
      ]
    }
  );
  return Pr(_e, document.body);
}
const lc = {
  open: "",
  confirm: "Подтверждение",
  info: "Информация",
  success: "Успех",
  error: "Ошибка",
  warning: "Предупреждение"
};
function dc({ item: e }) {
  const [t, n] = P(!!e._confirmLoading), r = e.okCancel === !0, o = lc[e._type], c = e.title ?? (o || void 0), s = e.okText ?? "OK", l = e.cancelText ?? "Отменить", u = () => {
    W.removeModal(e._modalId);
  }, m = async () => {
    if (!e.onOk) {
      u();
      return;
    }
    try {
      const v = e.onOk();
      v && typeof v.then == "function" && (n(!0), W.updateModal(e._modalId, { _confirmLoading: !0 }), await v), u();
    } catch {
      n(!1), W.updateModal(e._modalId, { _confirmLoading: !1 });
    }
  }, y = () => {
    var v;
    (v = e.onCancel) == null || v.call(e), u();
  }, g = /* @__PURE__ */ i("div", { className: "dmc-modal-footer", children: /* @__PURE__ */ i(Pe, { onClick: m, loading: t, children: s }) });
  return /* @__PURE__ */ i(
    sc,
    {
      open: !0,
      title: c,
      onClose: y,
      width: e.width,
      maskClosable: e.maskClosable ?? !0,
      keyboard: e.keyboard ?? !0,
      zIndex: e.zIndex ?? 1e3,
      destroyOnClose: !0,
      closable: !0,
      resize: !1,
      draggable: !1,
      confirmLoading: t,
      footer: r ? void 0 : g,
      onSave: r ? m : void 0,
      onCancel: r ? y : void 0,
      okText: s,
      cancelText: l,
      children: e.content
    }
  );
}
function uc() {
  const e = ja();
  return /* @__PURE__ */ i(sn, { children: e.map((t) => /* @__PURE__ */ i(dc, { item: t }, t._modalId)) });
}
function fc({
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
function mc({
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
  onClose: y,
  onClick: g,
  pauseOnHover: v = !1,
  showProgress: f = !1,
  style: _,
  _messageId: T
}) {
  const N = Ho(), M = J(() => {
    T != null && (N == null || N.remove(T)), y == null || y();
  }, [T, y, N]), { visible: I, dismiss: B, progressRatio: L, handlePause: C, handleResume: $, showProgressBar: b } = Ar({
    life: u,
    sticky: m,
    pauseOnHover: v,
    showProgress: f,
    onDismiss: M
  });
  if (!I)
    return null;
  const V = c ?? (o == null && !l), re = s || T != null && N != null, G = l ? /* @__PURE__ */ i(Or, { size: 18, thickness: 4 }) : o || (V ? /* @__PURE__ */ i(Lr, { color: r }) : null);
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
      style: j(_, g ? { cursor: "pointer" } : void 0),
      onClick: g,
      onMouseEnter: C,
      onMouseLeave: $,
      children: [
        G ? /* @__PURE__ */ i("div", { className: "dmc-notification__icon", children: G }) : null,
        /* @__PURE__ */ h("div", { className: "dmc-notification__body", children: [
          e ? /* @__PURE__ */ i("div", { className: "dmc-notification__title", children: e }) : null,
          t ? /* @__PURE__ */ i("div", { className: "dmc-notification__description", children: t }) : null,
          n ? /* @__PURE__ */ i(
            "div",
            {
              className: "dmc-notification__action",
              onClick: (X) => {
                X.stopPropagation();
              },
              children: n
            }
          ) : null
        ] }),
        re ? /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-notification__close",
            onClick: (X) => {
              X.stopPropagation();
            },
            children: /* @__PURE__ */ i(fc, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        b ? /* @__PURE__ */ i(
          Ir,
          {
            ratio: L,
            color: r,
            trackClassName: "dmc-notification__progress-track",
            barClassName: "dmc-notification__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function pc(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function hc(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function so({
  channel: e,
  placement: t,
  items: n,
  remove: r,
  offsetStyle: o
}) {
  const c = dt(() => ({ remove: r }), [r]);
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
      children: /* @__PURE__ */ i(Ro.Provider, { value: c, children: e === "message" ? n.map((u) => /* @__PURE__ */ i(Ua, { ...pc(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ i(mc, { ...hc(u) }, u._messageId)) })
    }
  );
}
function gc() {
  const e = Ha(), t = Wa(), n = Ya();
  return ln(() => (W.setHostReady(!0), () => {
    W.setHostReady(!1);
  }), []), /* @__PURE__ */ h(sn, { children: [
    Ca.map((r) => /* @__PURE__ */ i(
      so,
      {
        channel: "notification",
        placement: r,
        items: e.filter((o) => o._placement === r),
        remove: (o) => W.removeNotification(o),
        offsetStyle: oo(r, n.notification)
      },
      `notification-${r}`
    )),
    Ea.map((r) => /* @__PURE__ */ i(
      so,
      {
        channel: "message",
        placement: r,
        items: t.filter((o) => o._placement === r),
        remove: (o) => W.removeMessage(o),
        offsetStyle: oo(r, n.message)
      },
      `message-${r}`
    )),
    /* @__PURE__ */ i(uc, {})
  ] });
}
function nl({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light"
}) {
  cn.syncController({
    theme: t,
    defaultTheme: r,
    onThemeChange: n
  });
  const { theme: o } = ye();
  return ln(() => (cn.incProvider(), () => {
    cn.decProvider();
  }), []), /* @__PURE__ */ h("div", { className: "dmc-root", "data-dmc-theme": o, children: [
    e,
    /* @__PURE__ */ i(gc, {})
  ] });
}
const rl = ga(Do, Fo), Wo = ya(Fo), jo = ["xs", "s", "m", "l", "xl"];
function we(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const Se = Wo.m, ol = {
  controlMinHeight: we(Se.controlMinHeight),
  controlPaddingY: we(Se.controlPaddingY),
  controlPaddingX: we(Se.controlPaddingX),
  controlFontSize: we(Se.controlFontSize),
  captionFontSize: we(Se.captionFontSize),
  chipPaddingY: we(Se.chipPaddingY),
  chipPaddingX: we(Se.chipPaddingX),
  chipMinHeight: we(Se.chipMinHeight),
  groupGap: we(Se.gap),
  toggleTrackW: we(Se.toggleTrackW),
  toggleTrackH: we(Se.toggleTrackH),
  toggleKnob: we(Se.toggleKnob),
  toggleKnobTranslate: we(Se.toggleKnobTranslate),
  iconSize: we(Se.iconSize)
}, Ko = jo.reduce(
  (e, t) => {
    var n;
    return e[t] = Number.parseFloat(((n = Wo[t]) == null ? void 0 : n.fontScale) ?? "1") || 1, e;
  },
  {}
);
function Ft(e) {
  return jo.includes(e ?? "") ? e : "m";
}
function il(e) {
  return Ko[Ft(e)];
}
function al(e, t) {
  return Math.round(e * Ko[Ft(t)]);
}
const cl = an.light, lo = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function bc(e) {
  return `(max-width: ${e in lo ? lo[e] : e})`;
}
function _t(e, t) {
  return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
function dn(e, t) {
  const n = e[t];
  return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
}
function mr(e) {
  return !!e && !e.startsWith(".");
}
function pr(e, t) {
  return {
    field: e.field,
    header: e.header ?? e.field,
    source: e,
    segmentId: t
  };
}
function yc(e) {
  return Yo(e).flatMap((t) => t.leaves);
}
function Yo(e) {
  const t = [];
  return e.forEach((n, r) => {
    const o = n.nested.filter((s) => mr(s.field)), c = n.nested.filter((s) => !mr(s.field));
    if (o.length > 0) {
      const s = n.field ?? `group:${r}:${_t(n.header, String(r))}`;
      t.push({
        id: s,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: o.map((l) => pr(l, s)),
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
        leaves: [pr(n, n.field)],
        subheaders: c.map((s) => s.header ?? s.field ?? "")
      });
      return;
    }
    mr(n.field) && t.push({
      id: n.field,
      kind: "leaf",
      header: n.header ?? n.field,
      source: n,
      leaves: [pr(n, n.field)],
      subheaders: []
    });
  }), t;
}
function Jn(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function uo(e, t, n) {
  const r = new Map(e.map((s) => [s.id, s])), o = t.filter((s) => r.has(s)), c = e.map((s) => s.id).filter((s) => !o.includes(s));
  return [...o, ...c].map((s) => {
    const l = r.get(s);
    return l.kind !== "group" ? l : { ...l, leaves: xc(l.leaves, n) };
  });
}
function vc(e, t) {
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
function xc(e, t) {
  const n = new Map(e.map((c) => [c.field, c])), r = t.filter((c) => n.has(c)), o = e.map((c) => c.field).filter((c) => !r.includes(c));
  return [...r, ...o].map((c) => n.get(c));
}
function _c(e, t) {
  const n = e.filter((s) => s.source.actions), r = n.filter((s) => (s.source.actionsAt ?? t) === "start"), o = n.filter((s) => (s.source.actionsAt ?? t) === "end");
  return { dataLeaves: e.filter((s) => !s.source.actions), actionLeavesStart: r, actionLeavesEnd: o };
}
function Uo(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function kc(e) {
  return Uo(e).reduce((t, n) => t + Jn(n), 0);
}
const Vo = 80;
function wc(e, t, n, r = Vo) {
  const o = e - r, c = t - r, s = Math.max(-o, Math.min(n, c));
  return {
    width: e + s,
    nextWidth: t - s
  };
}
const Go = "dmc-data-table-column";
function Rr(e) {
  return null;
}
Rr.displayName = Go;
function Xo(e) {
  const t = [];
  return Er.forEach(e, (n) => {
    if (!wt(n) || n.type.displayName !== Go && n.type !== Rr) return;
    const o = n.props;
    t.push({ ...o, nested: Xo(o.children) });
  }), t;
}
function fo(e) {
  return /[",\n;]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
}
function Sc(e, t) {
  const n = t.map((o) => fo(_t(o.header, o.field))).join(","), r = e.map((o) => t.map((c) => fo(dn(o, c.field))).join(","));
  return [n, ...r].join(`
`);
}
function Kn(e) {
  return e && qo(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function qo(e) {
  return !e || Array.isArray(e) || typeof e != "object" || !("op" in e) ? !1 : e.op === "gt" || e.op === "lt" || e.op === "gte" || e.op === "lte" || e.op === "eq";
}
function Tc(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : "op" in e && "value" in e ? String(e.value).trim() === "" : Object.keys(e).length === 0;
}
function Nc(e, t, n, r) {
  var c, s;
  if (n.onFilter) return n.onFilter(r, t);
  const o = ((c = n.filter) == null ? void 0 : c.type) ?? "search";
  if (o === "search" || typeof r == "string") {
    const l = typeof r == "string" ? r.trim() : "";
    return (((s = n.filter) == null ? void 0 : s.type) === "search" ? n.filter.operator ?? "contains" : "contains") === "equals" ? e === l : e.toLowerCase().includes(l.toLowerCase());
  }
  if (o === "compare" && qo(r)) {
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
function Mc(e, t, n) {
  const r = t.filter((o) => {
    if (!o.field) return !1;
    const c = n[o.field];
    return c != null && !Tc(c);
  });
  return r.length === 0 ? e : e.filter(
    (o) => r.every(
      (c) => Nc(dn(o.row, c.field), o.row, c, n[c.field])
    )
  );
}
function _r(e, t, n = 0) {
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
    const l = dn(s.row, r), u = c.get(l);
    u ? u.push(s) : c.set(l, [s]);
  }
  return [...c.entries()].map(([s, l]) => ({
    data: l[0].row,
    index: `g:${r}:${s}`,
    isParent: !0,
    isChildren: n > 0,
    nodes: _r(l, o, n + 1),
    groupLevel: n,
    expandKey: `${r}:${s}`,
    label: s
  }));
}
function on(e) {
  return e.flatMap((t) => t.isParent ? on(t.nodes) : [t]);
}
function Cc(e, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!e) return "inline";
  const r = t.find((o) => o.field === e);
  return r != null && r.source.group && r.source.grouped ? "nested-table" : "inline";
}
const Ec = 16;
function Pc(e) {
  return { level: Math.max(0, e) };
}
function Ic(e, t) {
  return e <= 0 || t < 0 ? 0 : Math.max(0, e - t);
}
function Lc(e, t) {
  const n = Ic(e, t);
  return n > 0 ? 8 + n * Ec : 0;
}
function sl(e, t, n = "start", r = "grouped") {
  if (t < 0 || e <= 0)
    return { padStart: 0, padEnd: 0, nestedColspan: Math.max(e, 0), leafOffset: 0 };
  const o = r === "group" ? t + 1 : t, c = Math.min(Math.max(o, 0), e), s = e - c;
  return n === "end" ? { padStart: 0, padEnd: c, nestedColspan: s, leafOffset: c } : { padStart: c, padEnd: 0, nestedColspan: s, leafOffset: c };
}
function Ac(e, t, n) {
  const r = n > 0 ? n : e.length || 1, o = Math.max(0, t - 1) * r;
  return e.slice(o, o + r);
}
function Oc(e, t, n, r) {
  const o = Math.max(0, Math.floor(t / r) - 2), c = Math.ceil(n / r) + 4, s = e.slice(o, o + c);
  return {
    items: s,
    padTop: o * r,
    padBottom: Math.max(0, (e.length - o - s.length) * r)
  };
}
function Dc(e, t) {
  const n = Number(e), r = Number(t);
  return e !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(r) ? n - r : e.localeCompare(t, "ru");
}
function Fc(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, o) => {
    for (const c of t) {
      const s = Dc(dn(r.row, c.key), dn(o.row, c.key));
      if (s !== 0) return c.descending ? -s : s;
    }
    return 0;
  }), n;
}
function zc(e, t, n) {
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
function Bc(e) {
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
function en(e, t, n) {
  if (!e) return n;
  const r = e.getItem(t);
  return r ?? n;
}
function Jo(e) {
  if (e === "center") return "dmc-markup-table__align-center";
  if (e === "end") return "dmc-markup-table__align-end";
}
const $c = be(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ i("div", { ref: r, ...n, children: t });
}), Rc = be(
  function({ className: t, children: n, ...r }, o) {
    return /* @__PURE__ */ i("caption", { ref: o, className: S("dmc-markup-table__caption", t), ...r, children: n });
  }
), Hc = be(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("span", { ref: o, className: S("dmc-markup-table__cell-title", t), ...r, children: n });
}), Wc = be(function({ className: t, children: n, bg: r, c: o, style: c, ...s }, l) {
  return /* @__PURE__ */ i(
    ge,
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
}), jc = be(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ i("col", { ref: r, className: S("dmc-markup-table__col", t), ...n });
}), Kc = be(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("thead", { ref: o, className: S("dmc-markup-table__thead", t), ...r, children: n });
}), Yc = be(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tbody", { ref: o, className: S("dmc-markup-table__tbody", t), ...r, children: n });
}), Uc = be(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tfoot", { ref: o, className: S("dmc-markup-table__tfoot", t), ...r, children: n });
}), Vc = be(function({ className: t, children: n, bg: r, c: o, style: c, ...s }, l) {
  return /* @__PURE__ */ i(
    ge,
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
}), Gc = be(
  function({ className: t, align: n, children: r, bg: o, c, style: s, ...l }, u) {
    return /* @__PURE__ */ i(
      ge,
      {
        ...l,
        as: "th",
        ref: u,
        className: S("dmc-markup-table__th", Jo(n), t),
        bg: o,
        c,
        style: j(s),
        children: r
      }
    );
  }
), Xc = be(
  function({ className: t, align: n, children: r, bg: o, c, style: s, ...l }, u) {
    return /* @__PURE__ */ i(
      ge,
      {
        ...l,
        as: "td",
        ref: u,
        className: S("dmc-markup-table__td", Jo(n), t),
        bg: o,
        c,
        style: j(s),
        children: r
      }
    );
  }
);
function qc(e, t, n, r) {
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
  borders: c,
  rowBorder: s,
  colBorder: l,
  border: u,
  showTitle: m = !1,
  layout: y = "fixed",
  stickyHeader: g = !1,
  style: v,
  className: f,
  ..._
}) {
  const { colors: T } = ye(), N = typeof g == "object" ? g.top : 0, M = qc(c, s, l, u);
  return /* @__PURE__ */ i(
    "div",
    {
      ..._,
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
      "data-dmc-size": Ft(t),
      "data-layout": y,
      "data-sticky": g ? "true" : void 0,
      style: j(
        { color: T.textPrimary },
        g ? { "--dmc-markup-sticky-top": `${N}px` } : void 0,
        v
      ),
      children: e
    }
  );
}
w.Container = $c;
w.Table = Wc;
w.Caption = Rc;
w.CellTitle = Hc;
w.Col = jc;
w.Thead = Kc;
w.Tbody = Yc;
w.Tfoot = Uc;
w.Tr = Vc;
w.Th = Gc;
w.Td = Xc;
const Zo = {
  text: "text",
  number: "number",
  key: "number"
}, Jc = {
  text: { minWidth: 132, maxWidth: 500 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, Zc = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function Qc(e) {
  return Object.hasOwn(Zo, e) ? e : "text";
}
function mo(e) {
  return {
    target: { value: e },
    currentTarget: { value: e }
  };
}
function po(e, t = 0) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function es(e, t, n) {
  let r = e;
  return t != null && Number.isFinite(t) && (r = Math.max(t, r)), n != null && Number.isFinite(n) && (r = Math.min(n, r)), r;
}
function ts(e, t) {
  var r;
  if (!Number.isFinite(t) || t <= 0)
    return String(e);
  const n = String(t).includes(".") ? ((r = String(t).split(".")[1]) == null ? void 0 : r.length) ?? 0 : 0;
  return n > 0 ? e.toFixed(n) : String(Math.round(e));
}
function ho({ digit: e, disabled: t, onPress: n, wide: r }) {
  const [o, c] = P(!1), s = () => c(!1);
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
const ns = 4, rs = 180;
function os({ disabled: e, onDigit: t, placement: n = "bottom" }) {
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
        Zc.flatMap(
          (r, o) => r.map((c) => /* @__PURE__ */ i(
            ho,
            {
              digit: c,
              disabled: e,
              onPress: t
            },
            `${o}-${c}`
          ))
        ),
        /* @__PURE__ */ i(ho, { digit: "0", disabled: e, onPress: t, wide: !0 })
      ]
    }
  );
}
function is(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : rs;
  return window.innerHeight - t.bottom >= r + ns ? "bottom" : "top";
}
function go({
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
  id: y,
  style: g,
  inputStyle: v,
  className: f,
  size: _,
  min: T = 0,
  max: N,
  step: M = 1,
  wheel: I = !1,
  error: B = !1,
  msg: L,
  hint: C,
  hideHint: $ = !1,
  hideMessage: b = !1,
  leftSection: V,
  rightSection: re,
  before: G,
  after: X,
  color: q,
  outline: Le = !1,
  filled: Y = !1,
  underlined: ve = !1,
  square: se = !1,
  stackLabel: Ke = !1,
  dense: xe = !1,
  "aria-label": de
}) {
  const Ne = un(), Me = y ?? Ne, ue = ae(null), Qe = ae(null), [fe, ze] = P(!1), [Be, Ye] = P("bottom"), ft = Ft(_), oe = Qc(e), Ue = Zo[oe], Ce = Jc[oe], _e = n !== void 0, [F, k] = P(r ?? ""), Z = _e ? n ?? "" : F, O = String(Z), $e = O.length > 0, ee = !!t && (Ke || fe || $e), le = !!(B && L), Bt = !!C && !$ && !le, fn = !b && (le || !!(C && !$)), St = `${Me}-error`, me = `${Me}-hint`, et = [Bt ? me : null, le ? St : null].filter(Boolean).join(" ") || void 0, Ae = s || l, $t = (ne) => {
    _e || k(ne.target.value), o == null || o(ne);
  }, Ve = (ne) => {
    _e || k(ne), o == null || o(mo(ne));
  }, mn = (ne) => {
    Ae || Ve(`${O}${ne}`);
  }, mt = T == null || T === "" ? void 0 : Number(T), Rt = N == null || N === "" ? void 0 : Number(N), tt = Number.isFinite(M) && M > 0 ? M : 1, Ht = I && !Ae && (oe === "number" || oe === "key"), Wt = ae({
    enabled: Ht,
    focused: fe,
    currentValue: Z,
    stepValue: tt,
    minBound: mt,
    maxBound: Rt,
    isControlled: _e,
    onChange: o
  });
  Wt.current = {
    enabled: Ht,
    focused: fe,
    currentValue: Z,
    stepValue: tt,
    minBound: mt,
    maxBound: Rt,
    isControlled: _e,
    onChange: o
  }, ce(() => {
    const ne = ue.current;
    if (!ne || !I)
      return;
    const Oe = (nt) => {
      var Xe;
      const Q = Wt.current;
      if (!Q.enabled || !Q.focused)
        return;
      nt.preventDefault();
      const rt = nt.deltaY < 0 ? 1 : nt.deltaY > 0 ? -1 : 0;
      if (rt === 0)
        return;
      const ht = po(Q.currentValue, po(Q.minBound ?? 0)), hn = es(ht + rt * Q.stepValue, Q.minBound, Q.maxBound), Re = ts(hn, Q.stepValue);
      Q.isControlled || k(Re), (Xe = Q.onChange) == null || Xe.call(Q, mo(Re));
    };
    return ne.addEventListener("wheel", Oe, { passive: !1 }), () => {
      ne.removeEventListener("wheel", Oe);
    };
  }, [I]);
  const Tt = Ue === "number" ? {
    min: T,
    step: tt,
    ...N != null ? { max: N } : {}
  } : {}, jt = S(
    "dmc-input",
    q ? `dmc-input--${q}` : void 0,
    Le ? "dmc-input--outline" : void 0,
    Y ? "dmc-input--filled" : void 0,
    ve ? "dmc-input--underlined" : void 0,
    se ? "dmc-input--square" : void 0,
    Ke ? "dmc-input--stack-label" : void 0,
    xe ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    B ? "dmc-input--error" : void 0,
    oe === "key" ? "dmc-input--key" : void 0,
    f
  ), pn = /* @__PURE__ */ h(
    Dr,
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
          ge,
          {
            as: "input",
            ref: ue,
            id: Me,
            className: "dmc-input__native",
            type: Ue,
            name: m,
            ...Tt,
            value: Z,
            disabled: s,
            readOnly: l,
            required: u || void 0,
            placeholder: c || " ",
            "aria-label": t ? void 0 : de || void 0,
            "aria-invalid": B || void 0,
            "aria-describedby": et,
            style: j(
              {
                minWidth: Ce.minWidth,
                maxWidth: Ce.maxWidth
              },
              v
            ),
            onChange: $t,
            onFocus: () => ze(!0),
            onBlur: () => ze(!1)
          }
        ),
        t ? /* @__PURE__ */ h(
          "label",
          {
            htmlFor: Me,
            className: S("dmc-input__label", ee ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ i("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), Ge = fn ? /* @__PURE__ */ h(
    "div",
    {
      className: S(
        "dmc-input__messages",
        le ? "dmc-input__messages--error" : void 0,
        Bt ? "dmc-input__messages--hint" : void 0
      ),
      role: le ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        C && !$ ? /* @__PURE__ */ i("span", { id: me, className: "dmc-input__hint", children: C }) : null,
        le ? /* @__PURE__ */ i("span", { id: St, className: "dmc-input__error", children: L }) : null
      ]
    }
  ) : null, Kt = /* @__PURE__ */ h(sn, { children: [
    G ? /* @__PURE__ */ i("div", { className: "dmc-input__before", children: G }) : null,
    pn,
    X ? /* @__PURE__ */ i("div", { className: "dmc-input__after", children: X }) : null,
    Ge
  ] }), pt = /* @__PURE__ */ i(
    ge,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: jt,
      "data-dmc-size": ft,
      style: j({ maxWidth: Ce.maxWidth }, oe === "key" ? void 0 : g),
      children: Kt
    }
  ), Nt = oe === "key" && fe && !Ae;
  return ln(() => {
    if (!Nt) {
      Ye("bottom");
      return;
    }
    const ne = Qe.current;
    if (!ne) return;
    let Oe = 0;
    const nt = () => {
      Oe = 0;
      const rt = is(ne);
      Ye((ht) => ht === rt ? ht : rt);
    }, Q = () => {
      Oe || (Oe = window.requestAnimationFrame(nt));
    };
    return Q(), window.addEventListener("resize", Q), window.addEventListener("scroll", Q, !0), () => {
      Oe && window.cancelAnimationFrame(Oe), window.removeEventListener("resize", Q), window.removeEventListener("scroll", Q, !0);
    };
  }, [Nt]), oe === "key" ? /* @__PURE__ */ h(
    "div",
    {
      ref: Qe,
      className: "dmc-input--key-shell",
      "data-dmc-size": ft,
      style: j(g),
      children: [
        pt,
        Nt ? /* @__PURE__ */ i(
          os,
          {
            disabled: Ae,
            onDigit: mn,
            placement: Be
          }
        ) : null
      ]
    }
  ) : pt;
}
const as = ["gt", "gte", "eq", "lte", "lt"];
function cs({
  anchor: e,
  column: t,
  value: n,
  onApply: r,
  onClear: o,
  onClose: c
}) {
  const { colors: s } = ye(), l = t.source.filter ?? { type: "search" }, [u, m] = P(
    n ?? (l.type === "select" ? [] : l.type === "compare" ? { op: "eq", value: "" } : "")
  ), [y, g] = P({ top: 0, left: 0 });
  ln(() => {
    if (!e) return;
    const f = e.getBoundingClientRect();
    g({ top: f.bottom + 4, left: f.left });
  }, [e]);
  const v = {
    selectedKeys: u == null ? [] : [u],
    setSelectedKeys: (f) => m(f[0] ?? null),
    confirm: () => r(u),
    clearFilters: o,
    close: c
  };
  return Pr(
    /* @__PURE__ */ h(
      "div",
      {
        className: "dmc-data-table__filter",
        role: "dialog",
        "aria-label": `Фильтр ${_t(t.header, t.field)}`,
        style: {
          top: y.top,
          left: y.left,
          background: s.surface,
          color: s.textPrimary,
          border: `1px solid ${s.border}`
        },
        children: [
          l.type === "search" ? /* @__PURE__ */ i(
            go,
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
                value: Kn(u).op,
                onChange: (f) => m({
                  op: f.target.value,
                  value: Kn(u).value
                }),
                children: (l.operators ?? as).map((f) => /* @__PURE__ */ i("option", { value: f, children: f }, f))
              }
            ),
            /* @__PURE__ */ i(
              go,
              {
                type: l.valueType === "date" ? "text" : "number",
                value: Kn(u).value,
                onChange: (f) => m({
                  op: Kn(u).op,
                  value: f.target.value
                })
              }
            )
          ] }) : null,
          l.type === "select" ? /* @__PURE__ */ i("div", { className: "dmc-data-table__select-list", children: l.filters.map((f) => {
            const _ = Array.isArray(u) ? u : [], T = _.includes(f.value);
            return /* @__PURE__ */ h("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: l.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: T,
                  onChange: () => {
                    if (l.multiple) {
                      m(T ? _.filter((N) => N !== f.value) : [..._, f.value]);
                      return;
                    }
                    m([f.value]);
                  }
                }
              ),
              f.text
            ] }, String(f.value));
          }) }) : null,
          l.type === "custom" ? l.filterDropdown(v) : null,
          l.type === "custom" ? null : /* @__PURE__ */ h("div", { className: "dmc-data-table__filter-actions", children: [
            /* @__PURE__ */ i(Pe, { type: "button", onClick: () => r(u), children: "Ок" }),
            /* @__PURE__ */ i(Pe, { type: "button", variant: "text", onClick: o, children: "Сброс" })
          ] })
        ]
      }
    ),
    document.body
  );
}
function Yn(e, t) {
  return typeof e == "function" ? e(t) : !!e;
}
function ss(e) {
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
    rowActions: y,
    rowActionsPanel: g,
    rowActionsAt: v,
    rowActionsOnHover: f,
    showHoverSlot: _,
    hoverSlotStart: T,
    hoverSlotEnd: N,
    actionLeavesStart: M,
    actionLeavesEnd: I,
    dataSegments: B,
    bulkActions: L,
    breakpoint: C,
    layout: $,
    onRow: b,
    maxBodyHeight: V,
    limits: re,
    groupLayout: G,
    groupAt: X,
    editMode: q,
    multiSort: Le,
    selected: Y,
    setSelected: ve,
    edit: se,
    draft: Ke,
    setDraft: xe,
    startEdit: de,
    saveEdit: Ne,
    openArrays: Me,
    setOpenArrays: ue,
    menuKey: Qe,
    setMenuKey: fe,
    toggleExpand: ze,
    filters: Be,
    setFilters: Ye,
    openFilter: ft,
    setOpenFilter: oe,
    filterAnchors: Ue,
    rules: Ce,
    commitRules: _e,
    setPage: F,
    widths: k,
    startResize: Z,
    drag: O,
    setDrag: $e,
    dragOver: ee,
    setDragOver: le,
    dropSegment: Bt,
    dropField: fn,
    segments: St,
    ordered: me,
    keys: et,
    pageNodes: Ae,
    bodyNodes: $t,
    windowed: Ve,
    busy: mn,
    colSpan: mt,
    source: Rt,
    leaves: tt,
    columnsOpen: Ht,
    setColumnsOpen: Wt,
    hideField: Tt,
    hidden: jt,
    downloadCsv: pn,
    safePage: Ge,
    isFetcher: Kt,
    remotePages: pt,
    pageCount: Nt,
    clientPageCount: ne,
    pageSize: Oe,
    setLimitState: nt,
    setScrollTop: Q,
    compact: rt,
    expanded: ht,
    markup: hn
  } = e, Re = on(Ae).map((a) => a.index), Xe = Re.length > 0 && Re.every((a) => Y.includes(a)), En = dt(
    () => me.filter((a) => !a.source.actions).map((a) => a.field),
    [me]
  ), gn = (a, d) => {
    if (!d) return !1;
    const p = En.indexOf(a);
    return p >= 0 && p < En.length - 1;
  }, Yt = (a) => {
    ve(Y.includes(a) ? Y.filter((d) => d !== a) : [...Y, a]);
  }, bn = () => {
    if (Xe) {
      ve(Y.filter((a) => !Re.includes(a)));
      return;
    }
    ve([.../* @__PURE__ */ new Set([...Y, ...Re])]);
  }, Ut = (a) => /* @__PURE__ */ i(w.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ i(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${a}`,
      checked: Y.includes(a),
      onChange: () => Yt(a)
    }
  ) }), gt = (a, d, p) => {
    if ((se == null ? void 0 : se.index) === p && (q === "row" || se.field === d.field) && Ke && d.source.editor)
      return d.source.editor(
        Ke,
        d.source,
        (z) => xe((R) => R && { ...R, [d.field]: z }),
        Ne
      );
    if (d.source.body) return d.source.body(a, d.source);
    const E = a[d.field];
    if (d.source.group && Array.isArray(E)) {
      const z = `${p}:${d.field}`;
      return /* @__PURE__ */ h("button", { type: "button", className: "dmc-data-table__expand", onClick: () => ue((R) => R.includes(z) ? R.filter((H) => H !== z) : [...R, z]), children: [
        Me.includes(z) ? "▾" : "▸",
        " ",
        E.length
      ] });
    }
    return dn(a, d.field);
  }, Pn = (a) => (y ?? []).filter((d) => !Yn(d.hidden, a)), ir = me.some((a) => a.source.editor), yn = (a) => q === "row" && ir && !a.isParent, In = (a) => {
    yn(a) && (se == null ? void 0 : se.index) !== a.index && de(a.data, a.index);
  }, ar = (a, d) => Yn(a.disabled, d) || !!(a.edit && !yn(d)), vn = (a, d, p) => {
    var A;
    if (p == null || p.stopPropagation(), a.edit) {
      In(d);
      return;
    }
    (A = a.onClick) == null || A.call(a, d.data, d);
  }, Ln = (a) => (se == null ? void 0 : se.index) === a.index && q === "row", An = (a, d) => {
    const p = Pn(a), A = Ln(a), E = p.some((K) => K.edit);
    if (g)
      return g({
        node: a,
        actions: p,
        beginEdit: In,
        editingRow: A,
        saveEdit: A ? Ne : void 0
      });
    const z = /* @__PURE__ */ i(
      Pe,
      {
        type: "button",
        variant: "text",
        onClick: (K) => {
          K.stopPropagation(), Ne();
        },
        children: "Сохранить"
      },
      "__save__"
    ), R = A && p.length === 0 ? [z] : p.map((K) => A && K.edit ? z : /* @__PURE__ */ i(
      Pe,
      {
        type: "button",
        variant: "text",
        disabled: ar(K, a),
        onClick: (Ee) => vn(K, a, Ee),
        children: K.label
      },
      K.id
    ));
    if (A && !E && p.length > 0 && R.push(z), !d) return R;
    const H = Qe === a.expandKey;
    return /* @__PURE__ */ h("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": H, onClick: () => fe(H ? null : a.expandKey), children: "⋯" }),
      H ? /* @__PURE__ */ i("div", { className: "dmc-data-table__menu-list", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: R }) : null
    ] });
  }, On = (G === "unified" && et.length > 0 ? 1 : 0) + (m === "start" ? 1 : 0) + M.length + (T ? 1 : 0), xn = (N ? 1 : 0) + I.length + (m === "end" ? 1 : 0), Vt = (a) => (a.source.actionsAt ?? v) === "start" ? "flex-start" : "flex-end", Dn = (a) => ({
    onClick: b != null && b.onClick ? (d) => b.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var p;
      q === "row" && de(a.data, a.index), (p = b == null ? void 0 : b.onDoubleClick) == null || p.call(b, d, a.data, a);
    },
    onMouseEnter: b != null && b.onMouseEnter ? (d) => b.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: b != null && b.onMouseLeave ? (d) => b.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: b != null && b.onContextMenu ? (d) => b.onContextMenu(d, a.data, a) : void 0
  }), Fn = (a) => ({
    onClick: b != null && b.onClick ? (d) => b.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var p;
      q === "row" && de(a.data, a.index), (p = b == null ? void 0 : b.onDoubleClick) == null || p.call(b, d, a.data, a);
    },
    onMouseEnter: b != null && b.onMouseEnter ? (d) => b.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: b != null && b.onMouseLeave ? (d) => b.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: b != null && b.onContextMenu ? (d) => b.onContextMenu(d, a.data, a) : void 0
  }), ot = (a, d, p, A, E = 0) => {
    const z = A ? Lc(A.level, E) : 0;
    return /* @__PURE__ */ i(
      w.Td,
      {
        className: S(
          d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
          d.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          z > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: z > 0 ? { paddingLeft: `${z}px` } : void 0,
        onDoubleClick: () => {
          q === "cell" && d.source.editor && de(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ i("span", { style: { display: "flex", justifyContent: Vt(d) }, children: An(a, !!d.source.actionsMenu) }) : (p == null ? void 0 : p.field) === d.field ? /* @__PURE__ */ h("span", { className: "dmc-data-table__group-cell", children: [
          X === "end" ? null : /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": p.open, onClick: () => ze(a.expandKey), children: p.open ? "▾" : "▸" }),
          /* @__PURE__ */ i("strong", { style: { fontWeight: p.open ? 700 : 400 }, children: a.label ?? gt(a.data, d, a.index) }),
          X === "end" ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": p.open, onClick: () => ze(a.expandKey), children: p.open ? "▾" : "▸" }) : null
        ] }) : gt(a.data, d, a.index)
      },
      d.field
    );
  }, _n = (a, d, p, A) => {
    const E = A ? 0 : On, z = A ? 0 : xn;
    return /* @__PURE__ */ h(w.Tr, { className: "dmc-data-table__nest-row", children: [
      E > 0 ? /* @__PURE__ */ i(w.Td, { colSpan: E, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ i(w.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ h(w.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ i(w.Thead, { children: /* @__PURE__ */ i(w.Tr, { children: d.map((R) => /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__th", children: _t(R.header, R.field) }, R.field)) }) }),
        /* @__PURE__ */ i(w.Tbody, { children: p })
      ] }) }),
      z > 0 ? /* @__PURE__ */ i(w.Td, { colSpan: z, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, Gt = (a, d, p, A = !1, E) => {
    const z = a.data, R = d.filter(
      (H) => H.source.group && !H.source.grouped && Me.includes(`${a.index}:${H.field}`)
    );
    return /* @__PURE__ */ h(To, { children: [
      /* @__PURE__ */ h(
        w.Tr,
        {
          className: S(
            Y.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !A && (T || N) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": Y.includes(a.index) ? "true" : void 0,
          ...Dn(a),
          children: [
            !A && G === "unified" && et.length > 0 ? /* @__PURE__ */ i(w.Td, {}) : null,
            !A && m === "start" ? Ut(a.index) : null,
            !A && d === me ? M.map((H) => ot(a, H, p, E, 0)) : null,
            !A && T ? bt(a, "start") : null,
            yt(a, z, d, p, E),
            !A && N ? bt(a, "end") : null,
            !A && d === me ? I.map((H) => ot(a, H, p, E, 0)) : null,
            !A && m === "end" ? Ut(a.index) : null
          ]
        }
      ),
      R.map((H) => {
        const K = z[H.field], Ee = Array.isArray(K) ? K : [];
        return _n(
          `${a.expandKey}-${H.field}-group`,
          d,
          Ee.map((He, ct) => {
            const st = `${a.index}:${H.field}:${ct}`;
            return He && typeof He == "object" ? Gt({
              data: He,
              index: st,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: st
            }, d, void 0, !0) : /* @__PURE__ */ i(w.Tr, { children: /* @__PURE__ */ i(w.Td, { colSpan: Math.max(d.length, 1), children: String(He) }) }, st);
          }),
          A
        );
      })
    ] }, a.expandKey);
  }, bt = (a, d) => {
    const p = Pn(a).length > 0 || Ln(a);
    return /* @__PURE__ */ i(w.Td, { className: "dmc-data-table__hover-slot", children: p ? /* @__PURE__ */ i("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: An(a, !1) }) : null }, `hover-${d}`);
  }, yt = (a, d, p, A, E) => {
    const z = (H) => {
      const K = p.findIndex((Ee) => Ee.field === H.field);
      return ot(a, H, A, E, Math.max(0, K));
    };
    return p !== me ? p.map((H) => z(H)) : ((H) => H.flatMap(
      (K) => K.kind === "split" ? /* @__PURE__ */ i(
        w.Td,
        {
          colSpan: Jn(K),
          className: S(K.source.align ? `dmc-data-table__align-${K.source.align}` : void 0, K.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            q === "cell" && K.source.editor && de(d, a.index, K.leaves[0].field);
          },
          children: gt(d, K.leaves[0], a.index)
        },
        K.id
      ) : K.leaves.map((Ee) => z(Ee))
    ))(B);
  }, kn = (a, d, p = !1, A = 0) => a.flatMap((E) => {
    const z = Pc(A);
    if (!E.isParent)
      return [Gt(E, d, void 0, p, z)];
    const R = ht.includes(E.expandKey), H = et[E.groupLevel], Ee = (H ? d.findIndex((st) => st.field === H) : -1) >= 0, He = Cc(H, d, G), ct = Ee ? Gt(E, d, { field: H, open: R }, p, z) : /* @__PURE__ */ h(w.Tr, { className: "dmc-data-table__group", children: [
      !p && G === "unified" ? /* @__PURE__ */ i(w.Td, { children: /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": R, onClick: () => ze(E.expandKey), children: R ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ i(
        w.Td,
        {
          colSpan: Math.max(
            d.length + (p ? 0 : On + xn) - (!p && G === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ h("span", { className: "dmc-data-table__group-cell", children: [
            X === "end" ? /* @__PURE__ */ h("span", { children: [
              E.label,
              " (",
              on(E.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": R, onClick: () => ze(E.expandKey), children: R ? "▾" : "▸" }),
            X === "start" ? /* @__PURE__ */ h("span", { children: [
              E.label,
              " (",
              on(E.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, E.expandKey);
    return R ? He === "nested-table" ? [
      ct,
      _n(`${E.expandKey}-nest`, d, kn(E.nodes, d, !0, 0), p)
    ] : [ct, ...kn(E.nodes, d, p, A + 1)] : [ct];
  }), it = B.some((a) => a.kind !== "leaf"), wn = (a) => /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__th", style: { width: k[a.field] ?? a.source.width }, children: Mt(a) }, a.field), zn = (a) => {
    const d = Ce.find((p) => p.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, Xt = (a) => Ce.some((d) => d.key === a), vt = (a) => {
    _e(zc(Ce, a, Le)), F(1);
  }, qt = (a, d) => /* @__PURE__ */ i(
    "span",
    {
      className: "dmc-data-table__drag-handle",
      role: "button",
      tabIndex: 0,
      draggable: !0,
      "aria-label": `Перетащить ${a}`,
      onDragStart: d,
      onDragEnd: () => {
        $e(null), le(null);
      },
      children: "⠿"
    }
  ), Mt = (a, d) => {
    const p = _t(a.header, a.field), A = !!(d || a.source.sortable || a.source.filterable || a.source.toggleable);
    return /* @__PURE__ */ h(sn, { children: [
      /* @__PURE__ */ h("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header ?? p }),
        A ? /* @__PURE__ */ h("span", { className: "dmc-data-table__head-actions", children: [
          d ? qt(p, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: S("dmc-data-table__sort", Xt(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${p}`,
              onClick: () => vt(a.field),
              children: zn(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              ref: (E) => {
                Ue.current[a.field] = E;
              },
              className: S("dmc-data-table__filter-btn", Be[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${p}`,
              onClick: () => oe((E) => E === a.field ? null : a.field),
              children: "▾"
            }
          ) : null,
          a.source.toggleable ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${p}`, onClick: () => Tt(a.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      gn(a.field, a.source.resizable) ? /* @__PURE__ */ i(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${p}`,
          onPointerDown: (E) => {
            const z = E.currentTarget;
            z.classList.add("dmc-data-table__resizer--active");
            const R = () => {
              z.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", R, { once: !0 }), window.addEventListener("pointercancel", R, { once: !0 }), Z(a.field, E);
          }
        }
      ) : null,
      ft === a.field ? /* @__PURE__ */ i(
        cs,
        {
          anchor: Ue.current[a.field] ?? null,
          column: a,
          value: Be[a.field],
          onApply: (E) => {
            Ye({ ...Be, [a.field]: E }), oe(null);
          },
          onClear: () => {
            Ye({ ...Be, [a.field]: void 0 }), oe(null);
          },
          onClose: () => oe(null)
        }
      ) : null
    ] });
  }, cr = B.map((a) => {
    var z, R, H;
    const d = Jn(a), p = (z = a.leaves[0]) == null ? void 0 : z.field, A = _t(a.header, p ?? a.id), E = !!a.source.draggable;
    return /* @__PURE__ */ i(
      w.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && it ? 2 : void 0,
        onDragOver: (K) => {
          var ct;
          const Ee = !!(a.source.draggable || (ct = a.leaves[0]) != null && ct.source.draggable), He = (O == null ? void 0 : O.kind) === "segment" && O.id === a.id;
          !Ee || (O == null ? void 0 : O.kind) !== "segment" || He || (K.preventDefault(), le({ kind: "segment", id: a.id }));
        },
        onDragLeave: (K) => {
          K.currentTarget.contains(K.relatedTarget) || le(null);
        },
        onDrop: () => Bt(a.id),
        className: S(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (ee == null ? void 0 : ee.kind) === "segment" && ee.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: k[((R = a.leaves[0]) == null ? void 0 : R.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ h("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header }),
          E || a.source.sortable && p ? /* @__PURE__ */ h("span", { className: "dmc-data-table__head-actions", children: [
            E ? qt(A, () => $e({ kind: "segment", id: a.id })) : null,
            a.source.sortable && p ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: S("dmc-data-table__sort", Xt(p) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${A}`,
                onClick: () => vt(p),
                children: zn(p)
              }
            ) : null
          ] }) : null
        ] }) : Mt(
          a.leaves[0],
          a.source.draggable || (H = a.leaves[0]) != null && H.source.draggable ? {
            onDragStart: () => $e({ kind: "segment", id: a.id })
          } : void 0
        )
      },
      a.id
    );
  }), Bn = B.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, p) => /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${p}`)) : a.leaves.map((d) => /* @__PURE__ */ i(
    w.Th,
    {
      onDragOver: (p) => {
        const A = (O == null ? void 0 : O.kind) === "field" && O.segmentId === a.id && O.field === d.field;
        !d.source.draggable || (O == null ? void 0 : O.kind) !== "field" || O.segmentId !== a.id || A || (p.preventDefault(), le({ kind: "field", segmentId: a.id, field: d.field }));
      },
      onDragLeave: (p) => {
        p.currentTarget.contains(p.relatedTarget) || le(null);
      },
      onDrop: (p) => {
        p.stopPropagation(), fn(a.id, d.field);
      },
      className: S(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (ee == null ? void 0 : ee.kind) === "field" && ee.segmentId === a.id && ee.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: k[d.field] ?? d.source.width },
      children: Mt(
        d,
        d.source.draggable ? {
          onDragStart: (p) => {
            p.stopPropagation(), $e({ kind: "field", segmentId: a.id, field: d.field });
          }
        } : void 0
      )
    },
    d.field
  ))), Jt = { items: Rt.filter((a, d) => Y.includes(d)), indexes: Y }, at = /* @__PURE__ */ i("div", { className: "dmc-data-table__cards", children: on(Ae).map((a) => /* @__PURE__ */ i(ta, { style: { cursor: b ? "pointer" : void 0 }, ...Fn(a), children: me.map((d) => /* @__PURE__ */ h("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ i("span", { children: _t(d.header, d.field) }),
    /* @__PURE__ */ i("strong", { children: gt(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), Ct = /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: V ? { maxHeight: V } : void 0,
      onScroll: (a) => Q(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ i(w, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...hn, children: /* @__PURE__ */ h(w.Table, { className: "dmc-data-table__table", children: [
        s ? /* @__PURE__ */ h(w.Thead, { children: [
          /* @__PURE__ */ h(w.Tr, { children: [
            G === "unified" && et.length > 0 ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__select" }) : null,
            m === "start" ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__select", rowSpan: it ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Xe, onChange: bn }) }) : null,
            M.map((a) => wn(a)),
            T ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__hover-slot", rowSpan: it ? 2 : void 0, "aria-hidden": !0 }) : null,
            cr,
            N ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__hover-slot", rowSpan: it ? 2 : void 0, "aria-hidden": !0 }) : null,
            I.map((a) => wn(a)),
            m === "end" ? /* @__PURE__ */ i(w.Th, { className: "dmc-data-table__select", rowSpan: it ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Xe, onChange: bn }) }) : null
          ] }),
          it ? /* @__PURE__ */ i(w.Tr, { children: Bn }) : null
        ] }) : null,
        /* @__PURE__ */ i(w.Tbody, { children: mn ? /* @__PURE__ */ i(w.Tr, { children: /* @__PURE__ */ i(w.Td, { colSpan: mt, className: "dmc-data-table__empty", children: "Загрузка" }) }) : o ? /* @__PURE__ */ i(w.Tr, { children: /* @__PURE__ */ i(w.Td, { colSpan: mt, className: "dmc-data-table__empty", children: o }) }) : Ae.length === 0 ? /* @__PURE__ */ i(w.Tr, { children: /* @__PURE__ */ i(w.Td, { colSpan: mt, className: "dmc-data-table__empty", children: r }) }) : /* @__PURE__ */ h(sn, { children: [
          Ve && Ve.padTop > 0 ? /* @__PURE__ */ i(w.Tr, { "aria-hidden": "true", style: { height: Ve.padTop } }) : null,
          et.length > 0 ? kn($t, me) : $t.map((a) => Gt(a, me)),
          Ve && Ve.padBottom > 0 ? /* @__PURE__ */ i(w.Tr, { "aria-hidden": "true", style: { height: Ve.padBottom } }) : null
        ] }) }),
        St.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ i(w.Tfoot, { children: /* @__PURE__ */ i(w.Tr, { children: St.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ i(w.Td, { colSpan: Jn(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ i(w.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), Zt = !!C && rt;
  return /* @__PURE__ */ h("div", { className: "dmc-data-table", style: j({ color: t.textPrimary }, n), children: [
    /* @__PURE__ */ h("div", { className: "dmc-data-table__toolbar", children: [
      l && tt.some((a) => a.source.toggleable) ? /* @__PURE__ */ h("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ i(Pe, { type: "button", variant: "outline", onClick: () => Wt((a) => !a), children: "Колонки" }),
        Ht ? /* @__PURE__ */ i("div", { className: "dmc-data-table__columns-menu", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: tt.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ h("label", { children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: !jt.includes(a.field),
              onChange: () => Tt(a.field, !jt.includes(a.field))
            }
          ),
          _t(a.header, a.field)
        ] }, a.field)) }) : null
      ] }) : null,
      u ? /* @__PURE__ */ i(Pe, { type: "button", variant: "outline", onClick: pn, children: "Скачать CSV" }) : null,
      L && Y.length > 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__bulk", children: L.filter((a) => !Yn(a.hidden, Jt)).map((a) => /* @__PURE__ */ i(
        Pe,
        {
          type: "button",
          variant: "text",
          disabled: Yn(a.disabled, Jt),
          onClick: () => a.onClick(Jt),
          children: a.label
        },
        a.id
      )) }) : null
    ] }),
    Zt ? $ ? $({ nodes: Ae, columns: me, onRow: b }) : Ae.length === 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__empty", children: r }) : at : Ct,
    c ? /* @__PURE__ */ h("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ i(Pe, { type: "button", variant: "outline", disabled: Ge <= 1, onClick: () => F(Ge - 1), children: "Назад" }),
      /* @__PURE__ */ h("span", { children: [
        Ge,
        " / ",
        Kt && pt == null ? "…" : Nt
      ] }),
      /* @__PURE__ */ i(Pe, { type: "button", variant: "outline", disabled: Kt ? pt != null && Ge >= pt : Ge >= ne, onClick: () => F(Ge + 1), children: "Дальше" }),
      /* @__PURE__ */ h("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ i(
          "select",
          {
            "aria-label": "Размер страницы",
            value: Oe,
            onChange: (a) => {
              nt(Number(a.target.value)), F(1);
            },
            children: re.map((a) => /* @__PURE__ */ i("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
const ls = 40;
function ds(e) {
  const [t, n] = P(!1);
  return ce(() => {
    if (!e || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const r = window.matchMedia(bc(e)), o = () => n(r.matches);
    return o(), r.addEventListener("change", o), () => r.removeEventListener("change", o);
  }, [e]), t;
}
function us({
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
  withPagination: y = !0,
  withHeader: g = !0,
  withHeaderToggling: v = !0,
  withExcelExport: f = !1,
  excelFileName: _ = "table",
  selectable: T,
  selectedRows: N,
  onSelectedRowsChange: M,
  storage: I,
  hiddenColumns: B,
  onToggleColumn: L,
  columnOrder: C,
  onColumnOrder: $,
  columnWidths: b,
  onColumnResize: V,
  columnFilters: re,
  onColumnFiltersChange: G,
  filterMode: X,
  sortKey: q,
  sortDesc: Le = !1,
  sortRules: Y,
  onSortRulesChange: ve,
  multiSort: se = !1,
  groupKeys: Ke,
  groupLayout: xe = "default",
  groupAt: de = "start",
  editMode: Ne,
  onRowEditComplete: Me,
  rowActions: ue,
  rowActionsPanel: Qe,
  rowActionsAt: fe = "end",
  rowActionsOnHover: ze,
  bulkActions: Be,
  breakpoint: Ye,
  layout: ft,
  onRow: oe,
  markup: Ue,
  virtualizeThreshold: Ce,
  maxBodyHeight: _e
}) {
  const { colors: F } = ye(), k = dt(() => I ? Bc(I) : void 0, [I]), Z = dt(() => Xo(t), [t]), O = dt(() => yc(Z), [Z]), $e = ds(Ye), ee = typeof e == "function", le = X ?? (ee ? "server" : "client"), [Bt, fn] = P(() => en(k, "columns.hidden", [])), [St, me] = P(() => en(k, "columns.sorted", [])), [et, Ae] = P(() => en(k, "columns.segments", [])), [$t, Ve] = P(
    () => en(k, "columns.sort", Y ?? (q ? [{ key: q, descending: Le }] : []))
  ), [mn, mt] = P(
    () => en(k, "columns.filters", {})
  ), [Rt, tt] = P({}), [Ht, Wt] = P(() => en(k, "nodes.selected", [])), [Tt, jt] = P(s), [pn, Ge] = P(1), [Kt, pt] = P(null), [Nt, ne] = P(!1), [Oe, nt] = P([]), [Q, rt] = P([]), [ht, hn] = P(null), [Re, Xe] = P(null), [En, gn] = P(null), [Yt, bn] = P(null), [Ut, gt] = P(null), [Pn, ir] = P([]), [yn, In] = P(), [ar, vn] = P(!1), [Ln, An] = P(0), On = ae({}), xn = ae(!1), Vt = B ?? Bt, Dn = C ?? St, Fn = Y ?? $t, ot = re ?? mn, _n = { ...Rt, ...b }, Gt = N ?? Ht, bt = u ?? pn, yt = Tt > 0 ? Tt : 15;
  ce(() => {
    if (!k || xn.current) return;
    xn.current = !0;
    const x = {};
    for (const D of O) {
      const U = k.getItem(`columns.${D.field}.width`);
      typeof U == "number" && (x[D.field] = U);
    }
    Object.keys(x).length > 0 && tt(x);
  }, [k, O]);
  const kn = JSON.stringify(ot);
  ce(() => {
    if (typeof e != "function") return;
    let x = !1;
    return vn(!0), e({ limit: yt, page: bt, filters: ot }).then((D) => {
      x || (ir(D.data), In(D.pages ?? (D.total != null ? Math.max(1, Math.ceil(D.total / yt)) : void 0)), vn(!1));
    }).catch(() => {
      x || vn(!1);
    }), () => {
      x = !0;
    };
  }, [e, bt, yt, kn, ot]);
  const it = ee ? Pn : e, wn = it.map((x, D) => ({ row: x, index: D })), zn = le === "client" ? Mc(wn, O.map((x) => x.source), ot) : wn, Xt = Fc(zn, Fn), vt = Ke ?? O.filter((x) => x.source.grouped).map((x) => x.field), qt = vt.length > 0 ? _r(Xt, vt) : _r(Xt, []), Mt = Math.max(1, Math.ceil(qt.length / yt)), cr = ee ? yn ?? bt : Mt, Bn = ee ? bt : Math.min(bt, Mt), $n = ee ? qt : Ac(qt, Bn, yt), Jt = dt(() => Yo(Z), [Z]), at = vc(uo(Jt, et, Dn), Vt), Ct = at.flatMap((x) => x.leaves), Zt = Ct.some((x) => x.source.actions), a = ze ?? (!!(ue != null && ue.length) && !Zt), d = a && !Zt && !!(ue != null && ue.length), p = Ne === "row" && Yt !== null && !Zt && !d, A = d && fe === "start" || p && fe === "start", E = d && fe === "end" || p && fe === "end", { actionLeavesStart: z, actionLeavesEnd: R } = _c(Ct, fe), H = dt(() => Uo(at), [at]), Ee = kc(at) + (T ? 1 : 0) + z.length + R.length + (A ? 1 : 0) + (E ? 1 : 0) + (xe === "unified" && vt.length > 0 ? 1 : 0), He = on($n), st = vt.length === 0 && Ce != null && _e != null && He.length >= Ce && _e != null ? Oc(He, Ln, _e, ls) : null, Yr = st ? st.items : $n, hi = o || ar, Ur = (x) => {
    m == null || m(x), u === void 0 && Ge(x);
  }, gi = (x) => {
    M == null || M(x), N === void 0 && (Wt(x), k == null || k.setItem("nodes.selected", x));
  }, bi = (x) => {
    G == null || G(x), re === void 0 && (mt(x), k == null || k.setItem("columns.filters", x)), Ur(1);
  }, yi = (x, D) => {
    const U = D ? [.../* @__PURE__ */ new Set([...Vt, x])] : Vt.filter((ke) => ke !== x);
    L == null || L(x, D), B === void 0 && (fn(U), k == null || k.setItem("columns.hidden", U));
  }, vi = (x) => {
    ve == null || ve(x), Y === void 0 && (Ve(x), k == null || k.setItem("columns.sort", x));
  }, xi = (x) => {
    nt((D) => D.includes(x) ? D.filter((U) => U !== x) : [...D, x]);
  }, _i = (x, D, U) => {
    bn({ index: D, field: U }), gt({ ...x });
  }, ki = () => {
    !Yt || !Ut || (Me == null || Me(Ut, Yt.index), bn(null), gt(null));
  }, wi = () => {
    const x = Sc(Xt.map((te) => te.row), Ct), D = new Blob([x], { type: "text/csv;charset=utf-8" }), U = URL.createObjectURL(D), ke = document.createElement("a");
    ke.href = U, ke.download = `${_}.csv`, ke.click(), URL.revokeObjectURL(U);
  }, Si = (x, D) => {
    D.preventDefault(), D.stopPropagation();
    const U = Ct.filter((Fe) => !Fe.source.actions).map((Fe) => Fe.field), ke = U.indexOf(x), te = ke >= 0 ? U[ke + 1] : void 0;
    if (!te) return;
    const De = D.clientX, Et = (Fe) => {
      var xt;
      return _n[Fe] ?? ((xt = O.find((It) => It.field === Fe)) == null ? void 0 : xt.source.width) ?? 160;
    }, Pt = Et(x), We = Et(te), Qt = (Fe) => {
      const { width: xt, nextWidth: It } = wc(Pt, We, Fe, Vo);
      return tt((Ti) => ({ ...Ti, [x]: xt, [te]: It })), { width: xt, nextWidth: It };
    }, Rn = (Fe) => {
      Qt(Fe.clientX - De);
    }, lt = (Fe) => {
      const { width: xt, nextWidth: It } = Qt(Fe.clientX - De);
      V == null || V(x, xt), V == null || V(te, It), k == null || k.setItem(`columns.${x}.width`, xt), k == null || k.setItem(`columns.${te}.width`, It), window.removeEventListener("pointermove", Rn), window.removeEventListener("pointerup", lt);
    };
    window.addEventListener("pointermove", Rn), window.addEventListener("pointerup", lt);
  }, Vr = (x, D) => {
    $ == null || $(D), C === void 0 && (me(D), k == null || k.setItem("columns.sorted", D)), Ae(x), k == null || k.setItem("columns.segments", x);
  };
  return /* @__PURE__ */ i(
    ss,
    {
      colors: F,
      style: n,
      noDataText: r,
      error: c,
      withPagination: y,
      withHeader: g,
      withHeaderToggling: v,
      withExcelExport: f,
      selectable: T,
      rowActions: ue,
      rowActionsPanel: Qe,
      rowActionsAt: fe,
      rowActionsOnHover: a,
      hasActionsColumn: Zt,
      showHoverSlot: d,
      hoverSlotStart: A,
      hoverSlotEnd: E,
      actionLeavesStart: z,
      actionLeavesEnd: R,
      dataSegments: H,
      bulkActions: Be,
      breakpoint: Ye,
      layout: ft,
      onRow: oe,
      maxBodyHeight: _e,
      limits: l,
      groupLayout: xe,
      groupAt: de,
      editMode: Ne,
      multiSort: se,
      selected: Gt,
      setSelected: gi,
      edit: Yt,
      draft: Ut,
      setDraft: gt,
      startEdit: _i,
      saveEdit: ki,
      openArrays: Q,
      setOpenArrays: rt,
      menuKey: ht,
      setMenuKey: hn,
      toggleExpand: xi,
      filters: ot,
      setFilters: bi,
      openFilter: Kt,
      setOpenFilter: pt,
      filterAnchors: On,
      rules: Fn,
      commitRules: vi,
      setPage: Ur,
      widths: _n,
      startResize: Si,
      drag: Re,
      setDrag: Xe,
      dragOver: En,
      setDragOver: gn,
      dropSegment: (x) => {
        const D = Re;
        if (Xe(null), gn(null), !D || D.kind !== "segment" || D.id === x) return;
        const U = at.map((We) => We.id), ke = U.indexOf(D.id), te = U.indexOf(x);
        if (ke < 0 || te < 0) return;
        const De = [...U], [Et] = De.splice(ke, 1);
        De.splice(te, 0, Et);
        const Pt = uo(Jt, De, Dn);
        Vr(
          Pt.map((We) => We.id),
          Pt.flatMap((We) => We.leaves.map((Qt) => Qt.field))
        );
      },
      dropField: (x, D) => {
        const U = Re;
        if (Xe(null), gn(null), !U || U.kind !== "field" || U.segmentId !== x || U.field === D) return;
        const ke = at.map((te) => {
          if (te.id !== x) return te;
          const De = te.leaves.map((lt) => lt.field), Et = De.indexOf(U.field), Pt = De.indexOf(D);
          if (Et < 0 || Pt < 0) return te;
          const We = [...De], [Qt] = We.splice(Et, 1);
          We.splice(Pt, 0, Qt);
          const Rn = new Map(te.leaves.map((lt) => [lt.field, lt]));
          return { ...te, leaves: We.map((lt) => Rn.get(lt)) };
        });
        Vr(
          ke.map((te) => te.id),
          ke.flatMap((te) => te.leaves.map((De) => De.field))
        );
      },
      segments: at,
      ordered: Ct,
      keys: vt,
      pageNodes: $n,
      bodyNodes: Yr,
      windowed: st,
      busy: hi,
      colSpan: Ee,
      source: it,
      leaves: O,
      columnsOpen: Nt,
      setColumnsOpen: ne,
      hideField: yi,
      hidden: Vt,
      downloadCsv: wi,
      safePage: Bn,
      isFetcher: ee,
      remotePages: yn,
      pageCount: cr,
      clientPageCount: Mt,
      pageSize: yt,
      setLimitState: jt,
      setScrollTop: An,
      compact: $e,
      expanded: Oe,
      markup: Ue
    }
  );
}
us.Column = Rr;
function fs(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function ms(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function ll({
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
  const { theme: y } = ye(), g = Ft(u), v = fs(y, { component: n, darkComponent: r }), f = s != null || l != null, _ = f ? { width: s, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (v)
    return /* @__PURE__ */ i(
      v,
      {
        className: S("dmc-icon"),
        "data-dmc-size": f ? void 0 : g,
        style: j(_, c),
        "aria-hidden": o ? void 0 : !0,
        role: o ? "img" : void 0,
        "aria-label": o || void 0,
        ...m
      }
    );
  const T = ms(y, { src: e, darkSrc: t });
  return T ? /* @__PURE__ */ i(
    "img",
    {
      src: T,
      alt: o,
      width: s,
      height: l,
      className: S("dmc-icon"),
      "data-dmc-size": f ? void 0 : g,
      style: j(_, c),
      ...m
    }
  ) : null;
}
const Qo = Nr({ animate: !1 });
function ps() {
  return Cr(Qo);
}
const Hr = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, ei = "transform 0.6s ease, opacity 0.6s ease", hs = {
  transform: "translateX(100%)",
  opacity: 0.92
}, gs = {
  transform: "translateX(0)",
  opacity: 1,
  transition: ei
};
function Wr(e) {
  const [t, n] = P(!e);
  return ce(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const o = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(o);
  }, [e]), e ? t ? gs : { ...hs, transition: ei } : null;
}
function ti({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = ye();
  return /* @__PURE__ */ i(
    "header",
    {
      className: S("dmc-layout-header", n),
      style: j(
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
ti.__DMC_LAYOUT_PART = "header";
function ni({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = ye();
  return /* @__PURE__ */ i(
    "footer",
    {
      className: S("dmc-layout-footer", n),
      style: j(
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
ni.__DMC_LAYOUT_PART = "footer";
function ri({ children: e, style: t, className: n, animate: r, ...o }) {
  const { colors: c } = ye(), { animate: s } = ps(), u = Wr(r ?? s);
  return /* @__PURE__ */ i(
    "main",
    {
      className: S("dmc-layout-content", "dmc-ui-layout", n),
      style: j(
        Hr,
        { color: c.textPrimary },
        u,
        t
      ),
      ...o,
      children: e
    }
  );
}
ri.__DMC_LAYOUT_PART = "content";
const bs = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function ys(e) {
  return bs[e];
}
function jr(e) {
  return e.type;
}
function vs(e) {
  return wt(e) ? jr(e).__DMC_LAYOUT_PART != null : !1;
}
function xs(e) {
  return wt(e) ? jr(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function _s(e) {
  return Er.toArray(e).some((t) => vs(t) || xs(t));
}
function ks(e) {
  return Er.toArray(e).some((t) => wt(t) ? jr(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function bo(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function ws({
  collapsed: e,
  reverseArrow: t,
  onClick: n
}) {
  const { colors: r } = ye(), o = t ? !e : e;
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
function Ss(e, t) {
  const [n, r] = P(!1);
  return ce(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const c = `(max-width: ${ys(e) - 1}px)`, s = window.matchMedia(c), l = (m) => {
      r(m), t == null || t(m);
    };
    l(s.matches);
    const u = (m) => {
      l(m.matches);
    };
    return s.addEventListener("change", u), () => s.removeEventListener("change", u);
  }, [e, t]), n;
}
function oi({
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
  zeroWidthTriggerStyle: y,
  style: g,
  className: v,
  onCollapse: f,
  onBreakpoint: _,
  ...T
}) {
  const { colors: N } = ye(), M = Ss(m, _), I = o !== void 0, [B, L] = P(c), C = ae(M), $ = I ? o : B, b = M || $;
  ce(() => {
    const Y = C.current;
    M && !Y ? f == null || f(!0, "responsive") : !M && Y && !I && (L(c), f == null || f(c, "responsive")), C.current = M;
  }, [M, I, c, f]);
  const V = J(
    (Y, ve) => {
      I || L(Y), f == null || f(Y, ve);
    },
    [I, f]
  ), re = (Y) => {
    Y.stopPropagation(), !M && V(!$, "clickTrigger");
  }, G = bo(t, 200), X = bo(n, 80), q = b && (n === 0 || X === "0px"), Le = u === null ? null : u ?? /* @__PURE__ */ i(
    ws,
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
        q ? "dmc-layout-sider--zero-width" : void 0,
        v
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": b ? "true" : "false",
      style: j(
        {
          width: b ? X : G,
          flexBasis: b ? X : G,
          color: N.textPrimary
        },
        g
      ),
      ...T,
      children: [
        /* @__PURE__ */ i("div", { className: "dmc-layout-sider-children", children: e }),
        r && Le && !q ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-trigger", children: Le }) : null,
        r && Le && q ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-zero-trigger", style: y, children: Le }) : null
      ]
    }
  );
}
oi.__DMC_LAYOUT_PART = "sider";
const Ts = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function Ns({
  children: e,
  outlet: t,
  style: n,
  animate: r = !1,
  className: o,
  ...c
}) {
  const s = Wr(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-ui-layout", o),
      style: j(Hr, s, n),
      ...c,
      children: l
    }
  );
}
function Ms({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: o,
  animate: c = !1,
  className: s,
  ...l
}) {
  const u = Wr(c), m = n !== void 0 ? n : e;
  return /* @__PURE__ */ h("div", { className: S("dmc-ui-layout-shell", s), style: r, ...l, children: [
    /* @__PURE__ */ i("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ i(
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: j(Hr, u, o),
        children: m
      }
    )
  ] });
}
function Cs({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: o,
  ...c
}) {
  const s = r ?? ks(e);
  return /* @__PURE__ */ i(Qo.Provider, { value: { animate: n }, children: /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-layout", s ? "dmc-layout--has-sider" : void 0, o),
      style: j(Ts, t),
      ...c,
      children: e
    }
  ) });
}
function ii({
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
    Ms,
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
  ) : _s(e) ? /* @__PURE__ */ i(
    Cs,
    {
      animate: c,
      hasSider: s,
      style: r,
      className: l,
      ...u,
      children: e
    }
  ) : /* @__PURE__ */ i(
    Ns,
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
ii.__DMC_LAYOUT_ROOT = !0;
const dl = Object.assign(ii, {
  Header: ti,
  Sider: oi,
  Content: ri,
  Footer: ni
}), Es = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function ul({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ i("div", { style: j(Es, t), ...n, children: e });
}
function ai(e) {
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
const Ps = 4.5, Is = 3;
function ci(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function Ls(e) {
  const t = e.type ?? "info", { notification: n } = W.getConfigSnapshot();
  return {
    title: e.title,
    children: e.message,
    color: ai(t),
    closable: !0,
    icon: e.icon,
    action: e.actions,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null ? !0 : void 0,
    life: ci(
      e.duration ?? n.duration,
      Ps,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function As(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = W.getConfigSnapshot();
  return {
    children: e.content,
    color: ai(t),
    loading: n,
    sticky: n,
    icon: e.icon,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null && !n ? !0 : void 0,
    life: ci(
      e.duration ?? r.duration,
      Is,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const Os = { destroy: () => {
} };
function Ds(e) {
  return { placement: e.placement, key: e.key };
}
function si() {
  const e = (n) => {
    const r = As(n), o = Ds(n), c = W.getConfigSnapshot().message.maxCount ?? zr;
    if (n.type === "loading") {
      const l = W.showMessage(r, o);
      return {
        destroy: () => {
          W.removeMessage(l);
        }
      };
    }
    if (c === 1 && !n.key) {
      W.replaceMessage(r, o);
      return;
    }
    const s = W.showMessage(r, o);
    return n.key ? {
      destroy: () => {
        W.destroyMessage(n.key);
      }
    } : {
      destroy: () => {
        W.removeMessage(s);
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
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? Os,
    config: (n) => {
      W.patchMessageConfig(n);
    },
    destroy: (n) => {
      W.destroyMessage(n);
    }
  };
}
const fl = si();
function ml() {
  return dt(() => si(), []);
}
function tn(e, t) {
  const n = t.okCancel ?? e === "confirm", r = W.showModal({
    ...t,
    type: e,
    okCancel: n
  });
  return {
    destroy: () => {
      W.removeModal(r);
    },
    update: (o) => {
      W.updateModal(r, o);
    }
  };
}
function li() {
  return {
    open: (e) => tn("open", e),
    confirm: (e) => tn("confirm", { ...e, okCancel: e.okCancel ?? !0 }),
    info: (e) => tn("info", e),
    success: (e) => tn("success", e),
    error: (e) => tn("error", e),
    warning: (e) => tn("warning", e),
    destroy: (e) => {
      W.destroyModal(e);
    }
  };
}
const pl = li();
function hl() {
  return dt(() => li(), []);
}
const hr = /* @__PURE__ */ new Map(), yo = 3e3;
function Fs(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = hr.get(e);
  return n != null && t - n < yo ? !1 : (hr.set(e, t), setTimeout(() => {
    hr.delete(e);
  }, yo), !0);
}
function di(e) {
  !e.key && !Fs(e.message) || W.pushNotification(Ls(e), {
    placement: e.placement,
    key: e.key
  });
}
function nn(e, t, n, r) {
  di({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const zs = {
  /** Как antd `notification.open`. */
  open: (e) => {
    di(e);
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
    W.patchNotificationConfig(e);
  },
  /** Как antd `notification.destroy`. Без `key` — закрыть все. */
  destroy: (e) => {
    W.destroyNotification(e);
  }
};
function gl() {
  return zs;
}
function vo(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function Bs({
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
  reverse: y = !1,
  border: g = !1,
  style: v
}) {
  const f = vo(n), _ = vo(r);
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
        y ? "dmc-progress-bar--reverse" : void 0,
        g ? "dmc-progress-bar--border" : void 0,
        t
      ),
      style: { height: m, ...v },
      children: [
        /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-progress-bar__track",
            style: {
              width: r != null && !u ? `${_}%` : void 0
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
function xo(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function $s({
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
  border: y = !1,
  style: g
}) {
  const v = un().replace(/:/g, ""), f = l > 0 ? l : 128, _ = u > 0 ? u : 5, T = f / 2 - _ / 2, N = 2 * Math.PI * T, M = xo(n), I = xo(r), B = (100 - M) / 100 * N, L = (100 - I) / 100 * N, C = T / (1 - _ / f) * 2, $ = _ / f * C, b = m ? "-" : "";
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
        y ? "dmc-progress-circular--border" : void 0,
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
              /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ h("linearGradient", { id: v || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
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
                  r: T,
                  strokeWidth: $,
                  strokeDasharray: N,
                  strokeDashoffset: b + (s ? 0 : L)
                }
              ),
              /* @__PURE__ */ i(
                "circle",
                {
                  className: "dmc-progress-circular__overlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: T,
                  strokeWidth: $,
                  strokeDasharray: N,
                  strokeDashoffset: b + B,
                  style: o === "gradient" ? { stroke: `url(#${v || "dmc-progress-gradient"})` } : void 0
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
function bl({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ i($s, { ...t }) : /* @__PURE__ */ i(Bs, { ...t });
}
function Rs({ name: e, active: t, action: n }) {
  const [r, o] = P(!1), [c, s] = P(!1), l = r || c, u = (m) => {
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
function yl({ items: e, style: t, size: n }) {
  const r = Ft(n);
  return /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-radio-btn"),
      "data-dmc-size": r,
      style: j(t),
      children: e == null ? void 0 : e.map((o) => /* @__PURE__ */ i(Rs, { name: o.name, active: o.active, action: o.action }, o.name))
    }
  );
}
function vl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    Ze,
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
function xl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    Ze,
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
function _l({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    Ze,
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
const Hs = [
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
function kl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Ze,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: Hs.map(([r, o, c, s]) => /* @__PURE__ */ i("circle", { cx: r, cy: o, r: "12.5", fillOpacity: s, children: /* @__PURE__ */ i(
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
function wl({ size: e = "1em", color: t, className: n }) {
  const r = un().replace(/:/g, ""), o = `${r}-hourglass-clip1`, c = `${r}-hourglass-clip2`;
  return /* @__PURE__ */ i(
    Ze,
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
function Sl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Ze,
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
function Tl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Ze,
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
function Nl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Ze,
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
function Ml({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Ze,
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
const Nn = {}, Zn = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Set();
let ui = 0;
function _o(e) {
  const t = Zn.get(e);
  if (t)
    for (const n of t)
      n();
}
function ko() {
  ui += 1;
  for (const e of kr)
    e();
}
const ut = {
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
    return ui;
  },
  getSlot(e) {
    var t;
    return (t = Nn[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const o = Nn[e];
    o && o.owner === r && o.key === n || (Nn[e] = { node: t, key: n, owner: r }, _o(e), ko());
  },
  unregister(e, t) {
    const n = Nn[e];
    !n || n.owner !== t || (delete Nn[e], _o(e), ko());
  }
};
function fi(e) {
  const t = J(
    (r) => ut.subscribe(e, r),
    [e]
  ), n = J(() => ut.getSlot(e), [e]);
  return Dt(t, n, n);
}
function Ws() {
  return Dt(
    ut.subscribeVersion,
    ut.getVersion,
    ut.getVersion
  );
}
const js = 3;
function wr(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function Sr(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function mi(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    Sr(r) || (n += `${r}=${wr(e[r])};`);
  return n;
}
function Ks(e, t) {
  const n = Object.keys(e).filter((o) => !Sr(o)), r = Object.keys(t).filter((o) => !Sr(o));
  if (n.length !== r.length) return !1;
  for (const o of r) {
    if (!Object.hasOwn(e, o)) return !1;
    const c = e[o], s = t[o];
    if (c !== s && wr(c) !== wr(s))
      return !1;
  }
  return !0;
}
function Tr(e, t = 0) {
  if (t > js) return "[deep]";
  if (e == null || typeof e == "boolean") return "";
  if (typeof e == "string" || typeof e == "number") return String(e);
  if (Array.isArray(e)) {
    let n = "";
    for (const r of e)
      n += `${Tr(r, t + 1)}|`;
    return n;
  }
  if (wt(e)) {
    const n = e, r = n.type;
    let o = "Component";
    if (typeof r == "string") o = r;
    else if (typeof r == "function") {
      const c = r;
      o = c.displayName || c.name || "Component";
    }
    return `${o}:${mi(n.props)}>${Tr(n.props.children, t + 1)}`;
  }
  return "?";
}
function Kr(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ i(zt, { slot: e, children: n });
  };
}
function zt({ slot: e = "default", children: t, ...n }) {
  const r = un(), o = ae({ node: void 0, key: "" }), c = ae({
    snapshot: {},
    token: ""
  });
  let s;
  o.current.node === t ? s = o.current.key : (s = Tr(t), o.current = { node: t, key: s });
  let l = c.current.token;
  Ks(c.current.snapshot, n) || (l = mi(n), c.current = { snapshot: n, token: l });
  const u = `${l}#${s}`, m = ae(n);
  m.current = n;
  const y = ae(t);
  return y.current = t, ln(() => () => {
    ut.unregister(e, r);
  }, [e, r]), ln(() => {
    const g = y.current, v = wt(g) ? Mr(g, { key: r, ...m.current }) : g;
    ut.register(e, v, u, r);
  }, [e, u, r]), null;
}
zt.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const o = fi(e) ?? t;
  return typeof o == "function" ? o(n) : wt(o) ? Object.keys(n).length === 0 ? o : Mr(o, { ...n, key: o.key }) : /* @__PURE__ */ i(sn, { children: o });
};
zt.use = () => (Ws(), {
  get: (e) => ut.getSlot(e),
  has: (e) => ut.getSlot(e) != null
});
zt.Has = ({ name: e, children: t }) => fi(e) ? t : null;
zt.Title = Kr("title");
zt.Header = Kr("header");
zt.Footer = Kr("footer");
const pi = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function Ys(e) {
  return Object.hasOwn(pi, e) ? e : "span";
}
function Cl({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: o,
  fz: c,
  style: s,
  ...l
}) {
  const u = Ys(t), { tag: m } = pi[u];
  return /* @__PURE__ */ i(
    ge,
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
function El({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = wa,
  disabled: o = !1,
  style: c,
  id: s
}) {
  const { theme: l, setTheme: u } = ye(), m = e ?? l, y = e !== void 0 && t !== void 0, g = s ?? un();
  return /* @__PURE__ */ h("label", { htmlFor: g, className: "dmc-theme-select", children: [
    n ? /* @__PURE__ */ i("span", { className: "dmc-theme-select-label", children: n }) : null,
    /* @__PURE__ */ i(
      "select",
      {
        id: g,
        value: m,
        onChange: (f) => {
          const _ = f.target.value;
          if (y) {
            t(_);
            return;
          }
          u(_);
        },
        disabled: o,
        "aria-label": n || "Выбор темы",
        className: "dmc-theme-select-control",
        style: j(c),
        children: r.map(({ value: f, label: _ }) => /* @__PURE__ */ i("option", { value: f, children: _ }, f))
      }
    )
  ] });
}
function Pl({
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
  trackEndIcon: y
}) {
  const g = Ft(s);
  if (n === "text")
    return t ? /* @__PURE__ */ i("span", { className: S("dmc-toggle", "dmc-toggle--text"), "data-dmc-size": g, style: c, children: /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const v = (f) => {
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
      style: j(c),
      onClick: v,
      "aria-pressed": !!e,
      "aria-label": u || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ h("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          m || y ? /* @__PURE__ */ h("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ i("span", { className: "dmc-toggle__track-icon", children: m }),
            /* @__PURE__ */ i("span", { className: "dmc-toggle__track-icon", children: y })
          ] }) : null,
          /* @__PURE__ */ i("span", { className: "dmc-toggle__knob" })
        ] }),
        t ? /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) : null
      ]
    }
  );
}
export {
  fr as ALL_RESIZE_EDGES,
  Js as Alert,
  ta as Box,
  Pe as Button,
  Zs as Container,
  lo as DATA_TABLE_BREAKPOINTS,
  us as DataTable,
  Rr as DataTableColumn,
  Ko as FONT_SCALE,
  Ec as GROUPED_INDENT_STEP,
  Zo as INPUT_NATIVE_TYPE,
  ll as Icon,
  go as Input,
  ol as LEGACY_M_TOKENS,
  el as LIGHT_GREY,
  dl as Layout,
  Qs as MAST_BLUE,
  Vo as MIN_COLUMN_WIDTH,
  xr as MODAL_MIN_HEIGHT,
  ao as MODAL_MIN_WIDTH,
  ul as Main,
  w as MarkupTable,
  Ua as Message,
  sc as Modal,
  mc as Notification,
  bl as Progress,
  Bs as ProgressBar,
  $s as ProgressCircle,
  yl as RadioBtn,
  jo as SIZE_KEYS,
  tl as SideDrawer,
  Qa as SideDrawerCloseButton,
  qa as SiteModalHeader,
  Or as Spinner,
  Ze as SpinnerBase,
  vl as SpinnerClock,
  xl as SpinnerComment,
  _l as SpinnerCube,
  kl as SpinnerGrid,
  wl as SpinnerHourglass,
  Sl as SpinnerIos,
  Tl as SpinnerOval,
  Nl as SpinnerPie,
  Ml as SpinnerRadio,
  wa as THEME_OPTIONS,
  zt as Template,
  Cl as Text,
  nl as ThemeProvider,
  El as ThemeSelect,
  Pl as Toggle,
  wc as applyColumnResizePair,
  bc as breakpointQuery,
  dn as cellText,
  yc as collectLeaves,
  Yo as collectSegments,
  Kn as compareDraft,
  Wo as controlSizes,
  Bc as createTableStorage,
  kc as dataColumnsSpan,
  Uo as dataSegmentsWithoutActions,
  Mc as filterRows,
  il as getFontScale,
  Sa as getThemeColors,
  _r as groupNodes,
  Lc as groupedIndentPx,
  Ic as groupedIndentSteps,
  Pc as groupedInlineLayout,
  _t as headerText,
  on as leafNodes,
  j as mergeStyle,
  fl as message,
  pl as modal,
  sl as nestedExpandLayout,
  zc as nextSortRules,
  oc as normalizeResizeEdges,
  zs as notification,
  xc as orderLeaves,
  uo as orderSegments,
  Ac as paginateRows,
  _c as partitionActionLeaves,
  vc as presentSegments,
  Xo as readColumns,
  en as readStored,
  Cc as resolveGroupedPresentation,
  fs as resolveIconComponent,
  ms as resolveIconSrc,
  Ft as resolveSize,
  rl as rootMetrics,
  al as scalePx,
  Jn as segmentSpan,
  Fc as sortRows,
  an as themes,
  Sc as toCsv,
  cl as tokens,
  ml as useMessage,
  hl as useModal,
  gl as useNotification,
  ye as useTheme,
  Oc as windowRows
};
