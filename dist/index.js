import { jsx as i, jsxs as h, Fragment as Sn } from "react/jsx-runtime";
import { useState as A, useRef as ae, useCallback as J, useEffect as ye, createContext as vr, Fragment as po, isValidElement as bt, cloneElement as xr, createElement as gi, useContext as _r, forwardRef as se, useSyncExternalStore as an, useLayoutEffect as rn, useMemo as pt, Children as kr, useId as wn } from "react";
import { createPortal as ho } from "react-dom";
function Sr({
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
function wr({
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
function Tr({
  life: e,
  sticky: t = !1,
  pauseOnHover: n = !1,
  showProgress: r = !1,
  onDismiss: o
}) {
  const [c, s] = A(!0), [l, u] = A(1), m = ae(0), x = ae(null), b = ae(null), w = ae(0), f = ae(!1), _ = J(() => {
    s(!1), o();
  }, [o]), k = J(() => {
    x.current != null && (window.clearTimeout(x.current), x.current = null), b.current = null;
  }, []), T = J(
    (I) => {
      if (k(), I <= 0) {
        _();
        return;
      }
      m.current = I, w.current = e ?? I, b.current = Date.now() + I, x.current = window.setTimeout(() => {
        _();
      }, I);
    },
    [k, _, e]
  );
  ye(() => {
    if (!(t || e == null || e <= 0))
      return m.current = e, w.current = e, T(e), () => {
        k();
      };
  }, [k, e, T, t]), ye(() => {
    if (!r || t || e == null || e <= 0 || f.current)
      return;
    let I = 0;
    const C = () => {
      const R = b.current, g = w.current;
      if (R == null || g <= 0)
        return;
      const U = Math.max(0, R - Date.now());
      u(U / g), U > 0 && (I = window.requestAnimationFrame(C));
    };
    return I = window.requestAnimationFrame(C), () => {
      window.cancelAnimationFrame(I);
    };
  }, [e, r, t]);
  const M = J(() => {
    !n || t || e == null || e <= 0 || (f.current = !0, b.current != null && (m.current = Math.max(0, b.current - Date.now())), k());
  }, [k, e, n, t]), L = J(() => {
    !n || t || e == null || e <= 0 || (f.current = !1, T(m.current));
  }, [e, n, T, t]), B = r && e != null && e > 0 && !t;
  return {
    visible: c,
    dismiss: _,
    progressRatio: l,
    handlePause: M,
    handleResume: L,
    showProgressBar: B
  };
}
const bi = {}.hasOwnProperty;
function yi(e) {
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
    bi.call(e, n) && e[n] && (t = go(t, n));
  return t;
}
function go(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function S(...e) {
  return e.reduce(
    (t, n) => go(t, yi(n)),
    ""
  );
}
function H(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
function Re({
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
function Nr({ size: e = "1em", thickness: t = 5, color: n, className: r }) {
  return /* @__PURE__ */ i(
    Re,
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
function vi({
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
function Es({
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
  life: b,
  sticky: w = !1,
  loading: f = !1,
  pauseOnHover: _ = !1,
  showProgress: k = !1,
  style: T
}) {
  const M = J(() => {
    m == null || m();
  }, [m]), { visible: L, dismiss: B, progressRatio: I, handlePause: C, handleResume: R, showProgressBar: g } = Tr({
    life: b,
    sticky: w,
    pauseOnHover: _,
    showProgress: k,
    onDismiss: M
  });
  if (!L)
    return null;
  const U = c ?? !!l, ne = t ?? null, V = f ? /* @__PURE__ */ i(Nr, { size: 18, thickness: 4 }) : o || (U ? /* @__PURE__ */ i(wr, { color: n }) : null);
  return /* @__PURE__ */ h(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: S(
        "dmc-alert",
        l ? "dmc-alert--banner" : void 0,
        g ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": n,
      "data-variant": r,
      style: H(T, x ? { cursor: "pointer" } : void 0),
      onClick: x,
      onMouseEnter: C,
      onMouseLeave: R,
      children: [
        V ? /* @__PURE__ */ i("div", { className: "dmc-alert__icon", children: V }) : null,
        /* @__PURE__ */ h("div", { className: "dmc-alert__body", children: [
          e ? /* @__PURE__ */ i("div", { className: "dmc-alert__title", children: e }) : null,
          ne ? /* @__PURE__ */ i("div", { className: "dmc-alert__description", children: ne }) : null,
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
            children: /* @__PURE__ */ i(vi, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        g ? /* @__PURE__ */ i(
          Sr,
          {
            ratio: I,
            color: n,
            trackClassName: "dmc-alert__progress-track",
            barClassName: "dmc-alert__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function bo({ as: e, to: t }) {
  return t ? "a" : e;
}
const xi = {
  render: bo
}, _i = vr(xi);
function ki(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Si(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function qn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function $r(e) {
  if (typeof e == "string" || typeof e == "number" || qn(e))
    return e;
}
function Rr(e) {
  return qn(e) ? e : void 0;
}
function wi() {
  return _r(_i);
}
function Ti(e) {
  const t = e, n = se(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function Ni(e, t, n, r) {
  return typeof e != "function" ? e : Si(t) ? (o) => e({ ...o, ...qn(n) ? n : {} }, r) : e(qn(n) ? n : {}, r);
}
function yo(e, t, n) {
  const r = wi(), o = r.render ?? bo, c = {
    ...ki(r),
    ...t,
    as: o(t)
  }, s = c.as, l = c.children, u = c.if, m = { ...c };
  if (delete m.as, delete m.children, delete m.if, delete m.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const x = s === void 0 ? e : s;
  if (!x)
    return null;
  const b = { ...m };
  for (const f of ["className", "style"])
    f in m && m[f] && typeof m[f] == "function" && (b[f] = Ni(m[f], x, n, m));
  b["aria-labelledby"] && b["aria-labelledby"] === b.id && delete b["aria-labelledby"];
  const w = typeof l == "function" ? l(n) : l;
  if (x === po) {
    if (!bt(w))
      return w;
    const f = w.props ?? {}, _ = $r(
      typeof f.className == "function" ? f.className(n, b.className) : f.className
    ), k = Rr(
      typeof f.style == "function" ? f.style(n, b.style) : f.style
    ), T = Rr(b.style), M = S(_, $r(b.className)), L = { ...k, ...T }, { className: B, style: I, ...C } = b, R = { ...C };
    return M && (R.className = M), Object.keys(L).length > 0 && (R.style = L), xr(w, R);
  }
  return gi(x, b, w);
}
yo.displayName = "internal/render";
const Mi = "_side_1icj5_1", Ci = {
  side: Mi
}, Zn = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], Ei = /* @__PURE__ */ new Set([
  "base",
  ...Zn.map((e) => e.key)
]), Xn = {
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
}, Hr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Wr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, jr = {
  primary: "color-primary",
  secondary: "color-secondary",
  success: "color-success",
  warning: "color-warning",
  error: "color-error",
  surface: "color-surface"
}, Pi = {
  base: "base",
  xs: "xs",
  s: "s",
  m: "m",
  l: "l",
  xl: "xl"
}, Ai = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Li = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), Ii = /* @__PURE__ */ new Set([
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
function Kr() {
  const e = /* @__PURE__ */ new Set();
  if (typeof window > "u" || typeof window.matchMedia != "function")
    return e;
  for (const t of Zn)
    window.matchMedia(t.query).matches && e.add(t.key);
  return e;
}
function Oi() {
  const [e, t] = A(Kr);
  return ye(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const n = Zn.map((o) => window.matchMedia(o.query)), r = () => {
      const o = Kr();
      t((c) => c.size === o.size && [...o].every((s) => c.has(s)) ? c : o);
    };
    return n.forEach((o) => o.addEventListener("change", r)), r(), () => {
      n.forEach((o) => o.removeEventListener("change", r));
    };
  }, []), e;
}
function vo(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => Ei.has(t));
}
function Di(e, t) {
  if (!vo(e))
    return e;
  for (const n of Zn) {
    const r = e[n.key];
    if (t.has(n.key) && r != null)
      return r;
  }
  return e.base;
}
function Bn(e, t) {
  return `var(--dmc-${t ? `${t}-` : ""}${e})`;
}
function Fi(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in Hr)
    return Hr[t];
  if (e === "justify" && t in Wr)
    return Wr[t];
  if ((e === "bg" || e === "c") && t in jr)
    return Bn(jr[t], n);
  if (t in Pi) {
    if (Ai.has(e))
      return Bn("padding", n);
    if (Li.has(e))
      return Bn("margin", n);
    if (e === "bd")
      return Bn("border-radius", n);
  }
  return t;
}
function zi(e, t, n) {
  const r = Fi(e, t, n);
  if (!(r == null || r === !1))
    return typeof r == "number" && Ii.has(e) ? `${r}px` : String(r);
}
function Bi(e, t, n) {
  const r = {};
  for (const o of Object.keys(Xn)) {
    if (!(o in e))
      continue;
    const c = zi(o, Di(e[o], t), n);
    c != null && (r[Xn[o]] = c);
  }
  return r;
}
const $i = /* @__PURE__ */ new Set();
function Ri(e) {
  const t = e;
  for (const n of Object.keys(Xn))
    if (n in t && vo(t[n]))
      return !0;
  return !1;
}
function xo(e, t, n, r, o, c, s) {
  const l = {};
  for (const u of Object.keys(t))
    u in Xn || (l[u] = t[u]);
  return yo(e ?? "div", {
    ...l,
    style: { ...Bi(t, c, s), ...n },
    children: r,
    ref: o
  });
}
const Hi = se(function({ as: t, style: n, children: r, prefix: o, ...c }, s) {
  return xo(t, c, n, r, s, $i, o);
}), Wi = se(function({ as: t, style: n, children: r, prefix: o, ...c }, s) {
  const l = Oi();
  return xo(t, c, n, r, s, l, o);
}), ce = se(function(t, n) {
  return Ri(t) ? /* @__PURE__ */ i(Wi, { ...t, ref: n }) : /* @__PURE__ */ i(Hi, { ...t, ref: n });
});
ce.displayName = "internal/Unstyled";
const ji = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function Ki({
  dense: e,
  size: t,
  noPadding: n
}) {
  let r = "8px 12px", o = 12, c, s;
  if (e && (r = "4px 8px", o = 8), t) {
    const l = ji[t];
    r = l.p, o = l.gap, c = l.fz, s = l.lh;
  }
  return n && (r = 0, o = 0), { p: r, gap: o, fz: c, lh: s };
}
function Yr(e) {
  return e ? /* @__PURE__ */ i(
    ce,
    {
      as: "span",
      className: Ci.side,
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
const Mr = Ti(function({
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
  justify: b,
  children: w,
  leftSection: f,
  rightSection: _,
  style: k,
  ...T
}, M) {
  const L = Ki({ dense: l, size: m, noPadding: r }), B = S(typeof t == "function" ? t({}) : t), I = w ? /* @__PURE__ */ i(
    ce,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: c ? "row" : "column",
      align: x ?? "start",
      justify: b ?? "center",
      flex: "1 1 auto",
      children: w
    }
  ) : null;
  return /* @__PURE__ */ h(
    ce,
    {
      ...T,
      ref: M,
      d: "flex",
      wrap: s ? "nowrap" : "wrap",
      dir: o ? "column" : void 0,
      pos: "relative",
      p: L.p,
      gap: L.gap,
      fz: L.fz,
      lh: L.lh,
      className: B || void 0,
      style: { borderRadius: u ? 0 : 4, ...k },
      children: [
        Yr(f),
        I,
        Yr(_)
      ]
    }
  );
});
Mr.displayName = "internal/Sections";
function Yi({
  children: e,
  style: t,
  title: n,
  w: r,
  shadow: o = 12,
  as: c = "div",
  ...s
}) {
  return /* @__PURE__ */ h(
    ce,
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
        n ? /* @__PURE__ */ i(ce, { as: "span", fz: 16, c: "secondary", style: { fontWeight: 600 }, children: n }) : null,
        e
      ]
    }
  );
}
const Ui = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" }
};
function Vi(e, t) {
  if (e == null)
    return { variant: "filled", color: t };
  const n = Ui[e];
  return n ? { variant: n.variant, color: n.color } : e === "outline" ? { variant: "outline", color: t } : { variant: e, color: t };
}
function Qe({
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
  rightSection: b,
  type: w = "button",
  style: f,
  onClick: _,
  className: k,
  ...T
}) {
  const { variant: M, color: L } = Vi(t, n), B = u || l, I = !e && !!x != !!b, C = I || o === "round", R = (g) => {
    if (B) {
      g.preventDefault();
      return;
    }
    _ == null || _(g);
  };
  return /* @__PURE__ */ i(
    ce,
    {
      as: "button",
      type: w,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: C ? 0 : r,
      ...T,
      "data-dmc-size": r,
      "data-color": L,
      className: S(
        "dmc-button",
        `dmc-button--${M}`,
        o !== "default" ? `dmc-button--${o}` : void 0,
        c ? "dmc-button--block" : void 0,
        s ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        m ? "dmc-button--active" : void 0,
        I ? "dmc-button--icon" : void 0,
        k
      ),
      style: f,
      disabled: B,
      "aria-busy": l || void 0,
      "aria-pressed": m || void 0,
      onClick: R,
      children: /* @__PURE__ */ i(
        Mr,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: x,
          rightSection: b,
          style: { padding: 0, borderRadius: 0 },
          children: e
        }
      )
    }
  );
}
const Gi = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]), qi = /* @__PURE__ */ new Set(["start", "end", "center", "stretch"]), Xi = {
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function Ji(e) {
  return Gi.has(e) ? e : "start";
}
function Zi(e) {
  return e === "between" || e === "around" || e === "evenly" ? { alignItems: Xi[e] } : qi.has(e) ? { align: e } : { align: "stretch" };
}
function Ps({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: o = "start",
  align: c = "stretch",
  gap: s = 10,
  ...l
}) {
  const u = Zi(c);
  return /* @__PURE__ */ i(
    ce,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: Ji(o),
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
const _o = {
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
}, Qi = Object.fromEntries(
  Object.entries(_o).map(([e, t]) => [t, e])
);
({
  ...Qi
});
const ko = ["xs", "s", "m", "l", "xl"], ze = {
  spacing: "--dmc-spacing",
  padding: "--dmc-padding",
  margin: "--dmc-margin",
  radius: "--dmc-border-radius",
  fontSize: "--dmc-font-size"
}, So = {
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
  Object.entries(So).map(([e, t]) => [t, e])
);
function Cr(e, t) {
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
function ea(e, t) {
  return Cr(e, `[data-dmc-theme="${t}"]`);
}
function ta(e) {
  return Cr(e, ":root");
}
function wo(e, t) {
  return Cr(e, `[data-dmc-size="${t}"]`);
}
function Jn(e) {
  const t = {}, n = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    t[r[1]] = r[2].trim();
  return t;
}
function Qn(e, t, n = 0) {
  if (n > 8) return e;
  const r = /^var\(\s*(--[\w-]+)\s*\)$/.exec(e);
  if (!r) return e;
  const o = t[r[1]];
  return o === void 0 ? e : Qn(o, t, n + 1);
}
function na(e) {
  const t = Jn(e), n = {};
  for (const [r, o] of Object.entries(_o)) {
    const c = t[r];
    c !== void 0 && (n[o] = Qn(c, t));
  }
  return n;
}
const ra = /\[data-dmc-theme="([^"]+)"\]\s*\{/g;
function oa(e) {
  const t = [];
  let n;
  for (; (n = ra.exec(e)) !== null; )
    t.push(n[1]);
  return t;
}
function ia(e) {
  const t = {};
  for (const n of oa(e))
    t[n] = na(ea(e, n));
  return t;
}
function vn() {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}
function Be(e, t) {
  const n = e[t];
  return n === void 0 ? "" : Qn(n, e);
}
function aa(e, t) {
  const n = Jn(ta(e)), r = vn(), o = vn(), c = vn(), s = vn(), l = vn(), u = Be(n, ze.spacing), m = Be(n, ze.padding), x = Be(n, ze.margin), b = Be(n, ze.radius), w = Be(n, ze.fontSize);
  r.base = u, r.m = u, o.base = m, o.m = m, c.base = x, c.m = x, s.base = b, s.m = b, l.base = w, l.m = w;
  for (const f of ko) {
    const _ = Jn(wo(t, f));
    r[f] = Be(_, ze.spacing) || r[f], o[f] = Be(_, ze.padding) || o[f], c[f] = Be(_, ze.margin) || c[f], s[f] = Be(_, ze.radius) || s[f], l[f] = Be(_, ze.fontSize) || l[f];
  }
  return { spacing: r, padding: o, margin: c, radius: s, fontSize: l };
}
function ca(e) {
  const t = Jn(e), n = {};
  for (const [r, o] of Object.entries(So)) {
    const c = t[r];
    c !== void 0 && (n[o] = Qn(c, t));
  }
  return n;
}
function sa(e) {
  const t = {};
  for (const n of ko) {
    const r = ca(wo(e, n));
    t[n] = r;
  }
  return t;
}
const To = `/* Единственный источник литералов тем: CSS (dmc-*) и JS (useTheme / themes) читают отсюда. */\r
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
`, No = `/* Size scale: data-dmc-size on component roots — фиксированные --dmc-* без суффиксов */\r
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
`, la = 4, dr = ia(To);
function da(e, t = 12) {
  if (t === 0) return "none";
  const n = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${la}px ${t}px ${n}`;
}
function ua(e) {
  var t;
  return {
    ...e,
    cardShadow: da(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: `1px solid ${e.border}`,
    lightGrey: ((t = dr.light) == null ? void 0 : t.border) ?? e.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function fa() {
  const e = {};
  for (const t of Object.keys(dr))
    e[t] = ua(dr[t]);
  return e;
}
const tn = fa();
var fo;
const As = ((fo = tn.light) == null ? void 0 : fo.primary) ?? "#2196f3";
var mo;
const Ls = ((mo = tn.light) == null ? void 0 : mo.border) ?? "#e2e8f0", ma = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function pa(e) {
  return e && Object.hasOwn(tn, e) ? tn[e] : tn.light;
}
function ha(e, t) {
  return {
    theme: e.theme,
    setTheme: t,
    colors: pa(e.theme)
  };
}
const Mo = () => ({
  theme: "light"
});
let gt = Mo(), Qt = { controlled: !1 }, kn = null;
const ur = /* @__PURE__ */ new Set();
let jn = !1, xn = 0;
function Kn() {
  kn = null;
  for (const e of ur)
    e();
}
function ga(e) {
  var n;
  const t = typeof e == "function" ? e(gt.theme) : e;
  !Qt.controlled && gt.theme !== t && (gt = { theme: t }, Kn()), (n = Qt.onThemeChange) == null || n.call(Qt, t);
}
const ba = (e) => {
  ga(e);
};
function Ur() {
  gt = Mo(), Qt = { controlled: !1 }, jn = !1, kn = null;
}
function Vr() {
  return kn || (kn = ha(gt, ba)), kn;
}
const nn = {
  subscribe(e) {
    return ur.add(e), () => {
      ur.delete(e);
    };
  },
  getSnapshot() {
    return Vr();
  },
  getServerSnapshot() {
    return Vr();
  },
  syncController(e) {
    const t = e.theme !== void 0;
    Qt = {
      controlled: t,
      onThemeChange: e.onThemeChange
    };
    let n = !1;
    t ? (gt.theme !== e.theme && (gt = { theme: e.theme }, n = !0), jn = !0) : jn || (gt = { theme: e.defaultTheme ?? "light" }, jn = !0, n = !0), n && Kn();
  },
  incProvider() {
    xn += 1;
  },
  decProvider() {
    xn <= 0 || (xn -= 1, xn === 0 && (Ur(), Kn()));
  },
  /** Только для unit-тестов. */
  resetForTests() {
    xn = 0, Ur(), Kn();
  }
}, Gr = 24, Er = 1, Co = "topRight", Eo = "top", ya = [
  "top",
  "topLeft",
  "topRight",
  "bottom",
  "bottomLeft",
  "bottomRight",
  "center",
  "centerLeft",
  "centerRight"
], va = [
  "top",
  "bottom",
  "center",
  "centerLeft",
  "centerRight"
];
function Pr() {
  return {
    notification: { placement: Co },
    message: { placement: Eo, maxCount: Er }
  };
}
function xa(e, t) {
  return e ?? t.placement ?? Co;
}
function _a(e, t) {
  return e ?? t.placement ?? Eo;
}
function ka(e) {
  return e === "top" || e.startsWith("top");
}
function Sa(e) {
  return e === "bottom" || e.startsWith("bottom");
}
function wa(e) {
  return e === "center" || e.startsWith("center");
}
function qr(e, t) {
  return wa(e) ? {} : ka(e) ? { top: t.top ?? Gr, bottom: void 0 } : Sa(e) ? { bottom: t.bottom ?? Gr, top: void 0 } : {};
}
const Ta = [], Na = [];
let be = [], te = [], fr = 0, Yn = !1, ie = Pr();
const Ct = /* @__PURE__ */ new Map(), Le = /* @__PURE__ */ new Map(), Un = /* @__PURE__ */ new Map(), mr = /* @__PURE__ */ new Set();
function $e(e) {
  const t = Un.get(e);
  if (t)
    for (const n of t)
      n();
}
function rr() {
  for (const e of mr)
    e();
}
function Po() {
  return fr += 1, fr;
}
function Et(e) {
  var t;
  (t = e == null ? void 0 : e.onClose) == null || t.call(e);
}
function Tn(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function or(e) {
  const t = be.find((n) => n._messageId === e);
  t && (Tn(t, Ct), Et(t), be = be.filter((n) => n._messageId !== e), $e("notification"));
}
function $n(e) {
  const t = te.find((n) => n._messageId === e);
  t && (Tn(t, Le), Et(t), te = te.filter((n) => n._messageId !== e), $e("message"));
}
function Ma() {
  const e = ie.notification.maxCount;
  if (e == null || e <= 0)
    return;
  const t = new Set(be.map((r) => r._placement));
  let n = be;
  for (const r of t) {
    const o = n.filter((l) => l._placement === r);
    if (o.length <= e)
      continue;
    const c = o.slice(0, o.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Tn(l, Ct), Et(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  be = n;
}
function Xr() {
  const e = ie.message.maxCount ?? Er;
  if (e <= 0)
    return;
  const t = new Set(te.map((r) => r._placement));
  let n = te;
  for (const r of t) {
    const o = n.filter((l) => l._placement === r);
    if (o.length <= e)
      continue;
    const c = o.slice(0, o.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Tn(l, Le), Et(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  te = n;
}
function Ca(e, t) {
  const n = xa(
    t == null ? void 0 : t.placement,
    ie.notification
  );
  return {
    ...e,
    _messageId: Po(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function ir(e, t) {
  const n = _a(t == null ? void 0 : t.placement, ie.message);
  return {
    ...e,
    _messageId: Po(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function ar(e) {
  var t;
  Yn || typeof process < "u" && ((t = process.env) == null ? void 0 : t.NODE_ENV) !== "production" && console.warn(
    `[dmc-ui] ${e} вызван до mount FeedbackHost (ThemeProvider); событие буферизуется в store.`
  );
}
const Y = {
  subscribe(e, t) {
    let n = Un.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Un.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Un.delete(e);
    };
  },
  subscribeConfig(e) {
    return mr.add(e), () => {
      mr.delete(e);
    };
  },
  getConfigSnapshot() {
    return ie;
  },
  patchNotificationConfig(e) {
    ie = {
      ...ie,
      notification: {
        ...ie.notification,
        ...e,
        placement: e.placement ?? ie.notification.placement
      }
    }, rr();
  },
  patchMessageConfig(e) {
    ie = {
      ...ie,
      message: {
        ...ie.message,
        ...e,
        placement: e.placement ?? ie.message.placement,
        maxCount: e.maxCount ?? ie.message.maxCount
      }
    }, rr();
  },
  getNotificationSnapshot() {
    return be;
  },
  getMessageSnapshot() {
    return te;
  },
  setHostReady(e) {
    Yn = e;
  },
  isHostReady() {
    return Yn;
  },
  pushNotification(e, t) {
    if (ar("notification"), t != null && t.key) {
      const r = Ct.get(t.key);
      r != null && or(r);
    }
    const n = Ca(e, t);
    return t != null && t.key && Ct.set(t.key, n._messageId), be = [...be, n], Ma(), $e("notification"), n._messageId;
  },
  removeNotification(e) {
    be.every((t) => t._messageId !== e) || or(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of be)
        Et(n);
      be = [], Ct.clear(), $e("notification");
      return;
    }
    const t = Ct.get(e);
    t != null && or(t);
  },
  clearNotifications() {
    Y.destroyNotification();
  },
  replaceMessage(e, t) {
    if (ar("message"), t != null && t.key) {
      const r = Le.get(t.key);
      r != null && $n(r);
      const o = ir(e, t);
      return Le.set(t.key, o._messageId), te = [...te, o], Xr(), $e("message"), o._messageId;
    }
    for (const r of te)
      Tn(r, Le), Et(r);
    Le.clear();
    const n = ir(e, t);
    return te = [n], $e("message"), n._messageId;
  },
  showMessage(e, t) {
    if (ar("message"), t != null && t.key) {
      const r = Le.get(t.key);
      r != null && $n(r);
    }
    const n = ir(e, t);
    return t != null && t.key && Le.set(t.key, n._messageId), te = [...te, n], Xr(), $e("message"), n._messageId;
  },
  removeMessage(e) {
    te.every((t) => t._messageId !== e) || $n(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of te)
        Et(n);
      te = [], Le.clear(), $e("message");
      return;
    }
    const t = Le.get(e);
    t != null && $n(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    be = [], te = [], fr = 0, Yn = !1, Ct.clear(), Le.clear(), ie = Pr(), $e("notification"), $e("message"), rr();
  }
};
function Ea() {
  const e = J(
    (r) => Y.subscribe("notification", r),
    []
  ), t = J(() => Y.getNotificationSnapshot(), []), n = J(() => Ta, []);
  return an(e, t, n);
}
function Pa() {
  const e = J(
    (r) => Y.subscribe("message", r),
    []
  ), t = J(() => Y.getMessageSnapshot(), []), n = J(() => Na, []);
  return an(e, t, n);
}
const Aa = Pr();
function La() {
  const e = J(
    (r) => Y.subscribeConfig(r),
    []
  ), t = J(() => Y.getConfigSnapshot(), []), n = J(() => Aa, []);
  return an(e, t, n);
}
const Ao = vr(null);
function Lo() {
  return _r(Ao);
}
function Ia({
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
  style: b,
  _messageId: w
}) {
  const f = Lo(), _ = J(() => {
    w != null && (f == null || f.remove(w)), l == null || l();
  }, [w, l, f]), { visible: k, progressRatio: T, handlePause: M, handleResume: L, showProgressBar: B } = Tr({
    life: c,
    sticky: s,
    pauseOnHover: m,
    showProgress: x,
    onDismiss: _
  });
  if (!k)
    return null;
  const I = r ?? (n == null && !o), C = o ? /* @__PURE__ */ i(Nr, { size: 18, thickness: 4 }) : n || (I ? /* @__PURE__ */ i(wr, { color: t }) : null);
  return /* @__PURE__ */ h(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: S("dmc-message", B ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: H(b, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: M,
      onMouseLeave: L,
      children: [
        C ? /* @__PURE__ */ i("div", { className: "dmc-message__icon", children: C }) : null,
        /* @__PURE__ */ i("div", { className: "dmc-message__content", children: e }),
        B ? /* @__PURE__ */ i(
          Sr,
          {
            ratio: T,
            color: t,
            trackClassName: "dmc-message__progress-track",
            barClassName: "dmc-message__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function Oa({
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
function Da({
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
  onClick: b,
  pauseOnHover: w = !1,
  showProgress: f = !1,
  style: _,
  _messageId: k
}) {
  const T = Lo(), M = J(() => {
    k != null && (T == null || T.remove(k)), x == null || x();
  }, [k, x, T]), { visible: L, dismiss: B, progressRatio: I, handlePause: C, handleResume: R, showProgressBar: g } = Tr({
    life: u,
    sticky: m,
    pauseOnHover: w,
    showProgress: f,
    onDismiss: M
  });
  if (!L)
    return null;
  const U = c ?? (o == null && !l), ne = s || k != null && T != null, V = l ? /* @__PURE__ */ i(Nr, { size: 18, thickness: 4 }) : o || (U ? /* @__PURE__ */ i(wr, { color: r }) : null);
  return /* @__PURE__ */ h(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: S(
        "dmc-notification",
        g ? "dmc-notification--with-progress" : void 0
      ),
      "data-color": r,
      style: H(_, b ? { cursor: "pointer" } : void 0),
      onClick: b,
      onMouseEnter: C,
      onMouseLeave: R,
      children: [
        V ? /* @__PURE__ */ i("div", { className: "dmc-notification__icon", children: V }) : null,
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
        ne ? /* @__PURE__ */ i(
          "div",
          {
            className: "dmc-notification__close",
            onClick: (q) => {
              q.stopPropagation();
            },
            children: /* @__PURE__ */ i(Oa, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        g ? /* @__PURE__ */ i(
          Sr,
          {
            ratio: I,
            color: r,
            trackClassName: "dmc-notification__progress-track",
            barClassName: "dmc-notification__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function Fa(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function za(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function Jr({
  channel: e,
  placement: t,
  items: n,
  remove: r,
  offsetStyle: o
}) {
  const c = pt(() => ({ remove: r }), [r]);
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
      children: /* @__PURE__ */ i(Ao.Provider, { value: c, children: e === "message" ? n.map((u) => /* @__PURE__ */ i(Ia, { ...Fa(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ i(Da, { ...za(u) }, u._messageId)) })
    }
  );
}
function Ba() {
  const e = Ea(), t = Pa(), n = La();
  return rn(() => (Y.setHostReady(!0), () => {
    Y.setHostReady(!1);
  }), []), /* @__PURE__ */ h(Sn, { children: [
    ya.map((r) => /* @__PURE__ */ i(
      Jr,
      {
        channel: "notification",
        placement: r,
        items: e.filter((o) => o._placement === r),
        remove: (o) => Y.removeNotification(o),
        offsetStyle: qr(r, n.notification)
      },
      `notification-${r}`
    )),
    va.map((r) => /* @__PURE__ */ i(
      Jr,
      {
        channel: "message",
        placement: r,
        items: t.filter((o) => o._placement === r),
        remove: (o) => Y.removeMessage(o),
        offsetStyle: qr(r, n.message)
      },
      `message-${r}`
    ))
  ] });
}
function pe() {
  return an(
    nn.subscribe,
    nn.getSnapshot,
    nn.getServerSnapshot
  );
}
function Is({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light"
}) {
  nn.syncController({
    theme: t,
    defaultTheme: r,
    onThemeChange: n
  });
  const { theme: o } = pe();
  return rn(() => (nn.incProvider(), () => {
    nn.decProvider();
  }), []), /* @__PURE__ */ h("div", { className: "dmc-root", "data-dmc-theme": o, children: [
    e,
    /* @__PURE__ */ i(Ba, {})
  ] });
}
const Os = aa(To, No), Io = sa(No), Oo = ["xs", "s", "m", "l", "xl"];
function fe(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const me = Io.m, Ds = {
  controlMinHeight: fe(me.controlMinHeight),
  controlPaddingY: fe(me.controlPaddingY),
  controlPaddingX: fe(me.controlPaddingX),
  controlFontSize: fe(me.controlFontSize),
  captionFontSize: fe(me.captionFontSize),
  chipPaddingY: fe(me.chipPaddingY),
  chipPaddingX: fe(me.chipPaddingX),
  chipMinHeight: fe(me.chipMinHeight),
  groupGap: fe(me.gap),
  toggleTrackW: fe(me.toggleTrackW),
  toggleTrackH: fe(me.toggleTrackH),
  toggleKnob: fe(me.toggleKnob),
  toggleKnobTranslate: fe(me.toggleKnobTranslate),
  iconSize: fe(me.iconSize)
}, Do = Oo.reduce(
  (e, t) => {
    var n;
    return e[t] = Number.parseFloat(((n = Io[t]) == null ? void 0 : n.fontScale) ?? "1") || 1, e;
  },
  {}
);
function Pt(e) {
  return Oo.includes(e ?? "") ? e : "m";
}
function Fs(e) {
  return Do[Pt(e)];
}
function zs(e, t) {
  return Math.round(e * Do[Pt(t)]);
}
const Bs = tn.light, Zr = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function $a(e) {
  return `(max-width: ${e in Zr ? Zr[e] : e})`;
}
function ht(e, t) {
  return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
function on(e, t) {
  const n = e[t];
  return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
}
function cr(e) {
  return !!e && !e.startsWith(".");
}
function sr(e, t) {
  return {
    field: e.field,
    header: e.header ?? e.field,
    source: e,
    segmentId: t
  };
}
function Ra(e) {
  return Fo(e).flatMap((t) => t.leaves);
}
function Fo(e) {
  const t = [];
  return e.forEach((n, r) => {
    const o = n.nested.filter((s) => cr(s.field)), c = n.nested.filter((s) => !cr(s.field));
    if (o.length > 0) {
      const s = n.field ?? `group:${r}:${ht(n.header, String(r))}`;
      t.push({
        id: s,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: o.map((l) => sr(l, s)),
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
        leaves: [sr(n, n.field)],
        subheaders: c.map((s) => s.header ?? s.field ?? "")
      });
      return;
    }
    cr(n.field) && t.push({
      id: n.field,
      kind: "leaf",
      header: n.header ?? n.field,
      source: n,
      leaves: [sr(n, n.field)],
      subheaders: []
    });
  }), t;
}
function Vn(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function Qr(e, t, n) {
  const r = new Map(e.map((s) => [s.id, s])), o = t.filter((s) => r.has(s)), c = e.map((s) => s.id).filter((s) => !o.includes(s));
  return [...o, ...c].map((s) => {
    const l = r.get(s);
    return l.kind !== "group" ? l : { ...l, leaves: Wa(l.leaves, n) };
  });
}
function Ha(e, t) {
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
function Wa(e, t) {
  const n = new Map(e.map((c) => [c.field, c])), r = t.filter((c) => n.has(c)), o = e.map((c) => c.field).filter((c) => !r.includes(c));
  return [...r, ...o].map((c) => n.get(c));
}
function ja(e, t) {
  const n = e.filter((s) => s.source.actions), r = n.filter((s) => (s.source.actionsAt ?? t) === "start"), o = n.filter((s) => (s.source.actionsAt ?? t) === "end");
  return { dataLeaves: e.filter((s) => !s.source.actions), actionLeavesStart: r, actionLeavesEnd: o };
}
function zo(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function Ka(e) {
  return zo(e).reduce((t, n) => t + Vn(n), 0);
}
const Bo = 80;
function Ya(e, t, n, r = Bo) {
  const o = e - r, c = t - r, s = Math.max(-o, Math.min(n, c));
  return {
    width: e + s,
    nextWidth: t - s
  };
}
const $o = "dmc-data-table-column";
function Ar(e) {
  return null;
}
Ar.displayName = $o;
function Ro(e) {
  const t = [];
  return kr.forEach(e, (n) => {
    if (!bt(n) || n.type.displayName !== $o && n.type !== Ar) return;
    const o = n.props;
    t.push({ ...o, nested: Ro(o.children) });
  }), t;
}
function eo(e) {
  return /[",\n;]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
}
function Ua(e, t) {
  const n = t.map((o) => eo(ht(o.header, o.field))).join(","), r = e.map((o) => t.map((c) => eo(on(o, c.field))).join(","));
  return [n, ...r].join(`
`);
}
function Rn(e) {
  return e && Ho(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function Ho(e) {
  return !e || Array.isArray(e) || typeof e != "object" || !("op" in e) ? !1 : e.op === "gt" || e.op === "lt" || e.op === "gte" || e.op === "lte" || e.op === "eq";
}
function Va(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : "op" in e && "value" in e ? String(e.value).trim() === "" : Object.keys(e).length === 0;
}
function Ga(e, t, n, r) {
  var c, s;
  if (n.onFilter) return n.onFilter(r, t);
  const o = ((c = n.filter) == null ? void 0 : c.type) ?? "search";
  if (o === "search" || typeof r == "string") {
    const l = typeof r == "string" ? r.trim() : "";
    return (((s = n.filter) == null ? void 0 : s.type) === "search" ? n.filter.operator ?? "contains" : "contains") === "equals" ? e === l : e.toLowerCase().includes(l.toLowerCase());
  }
  if (o === "compare" && Ho(r)) {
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
function qa(e, t, n) {
  const r = t.filter((o) => {
    if (!o.field) return !1;
    const c = n[o.field];
    return c != null && !Va(c);
  });
  return r.length === 0 ? e : e.filter(
    (o) => r.every(
      (c) => Ga(on(o.row, c.field), o.row, c, n[c.field])
    )
  );
}
function pr(e, t, n = 0) {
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
    const l = on(s.row, r), u = c.get(l);
    u ? u.push(s) : c.set(l, [s]);
  }
  return [...c.entries()].map(([s, l]) => ({
    data: l[0].row,
    index: `g:${r}:${s}`,
    isParent: !0,
    isChildren: n > 0,
    nodes: pr(l, o, n + 1),
    groupLevel: n,
    expandKey: `${r}:${s}`,
    label: s
  }));
}
function en(e) {
  return e.flatMap((t) => t.isParent ? en(t.nodes) : [t]);
}
function Xa(e, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!e) return "inline";
  const r = t.find((o) => o.field === e);
  return r != null && r.source.group && r.source.grouped ? "nested-table" : "inline";
}
const Ja = 16;
function Za(e) {
  return { level: Math.max(0, e) };
}
function Qa(e, t) {
  return e <= 0 || t < 0 ? 0 : Math.max(0, e - t);
}
function ec(e, t) {
  const n = Qa(e, t);
  return n > 0 ? 8 + n * Ja : 0;
}
function $s(e, t, n = "start", r = "grouped") {
  if (t < 0 || e <= 0)
    return { padStart: 0, padEnd: 0, nestedColspan: Math.max(e, 0), leafOffset: 0 };
  const o = r === "group" ? t + 1 : t, c = Math.min(Math.max(o, 0), e), s = e - c;
  return n === "end" ? { padStart: 0, padEnd: c, nestedColspan: s, leafOffset: c } : { padStart: c, padEnd: 0, nestedColspan: s, leafOffset: c };
}
function tc(e, t, n) {
  const r = n > 0 ? n : e.length || 1, o = Math.max(0, t - 1) * r;
  return e.slice(o, o + r);
}
function nc(e, t, n, r) {
  const o = Math.max(0, Math.floor(t / r) - 2), c = Math.ceil(n / r) + 4, s = e.slice(o, o + c);
  return {
    items: s,
    padTop: o * r,
    padBottom: Math.max(0, (e.length - o - s.length) * r)
  };
}
function rc(e, t) {
  const n = Number(e), r = Number(t);
  return e !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(r) ? n - r : e.localeCompare(t, "ru");
}
function oc(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, o) => {
    for (const c of t) {
      const s = rc(on(r.row, c.key), on(o.row, c.key));
      if (s !== 0) return c.descending ? -s : s;
    }
    return 0;
  }), n;
}
function ic(e, t, n) {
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
function ac(e) {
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
function Jt(e, t, n) {
  if (!e) return n;
  const r = e.getItem(t);
  return r ?? n;
}
function Wo(e) {
  if (e === "center") return "dmc-markup-table__align-center";
  if (e === "end") return "dmc-markup-table__align-end";
}
const cc = se(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ i("div", { ref: r, ...n, children: t });
}), sc = se(
  function({ className: t, children: n, ...r }, o) {
    return /* @__PURE__ */ i("caption", { ref: o, className: S("dmc-markup-table__caption", t), ...r, children: n });
  }
), lc = se(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("span", { ref: o, className: S("dmc-markup-table__cell-title", t), ...r, children: n });
}), dc = se(function({ className: t, children: n, bg: r, c: o, style: c, ...s }, l) {
  return /* @__PURE__ */ i(
    ce,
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
}), uc = se(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ i("col", { ref: r, className: S("dmc-markup-table__col", t), ...n });
}), fc = se(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("thead", { ref: o, className: S("dmc-markup-table__thead", t), ...r, children: n });
}), mc = se(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tbody", { ref: o, className: S("dmc-markup-table__tbody", t), ...r, children: n });
}), pc = se(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tfoot", { ref: o, className: S("dmc-markup-table__tfoot", t), ...r, children: n });
}), hc = se(function({ className: t, children: n, bg: r, c: o, style: c, ...s }, l) {
  return /* @__PURE__ */ i(
    ce,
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
}), gc = se(
  function({ className: t, align: n, children: r, bg: o, c, style: s, ...l }, u) {
    return /* @__PURE__ */ i(
      ce,
      {
        ...l,
        as: "th",
        ref: u,
        className: S("dmc-markup-table__th", Wo(n), t),
        bg: o,
        c,
        style: H(s),
        children: r
      }
    );
  }
), bc = se(
  function({ className: t, align: n, children: r, bg: o, c, style: s, ...l }, u) {
    return /* @__PURE__ */ i(
      ce,
      {
        ...l,
        as: "td",
        ref: u,
        className: S("dmc-markup-table__td", Wo(n), t),
        bg: o,
        c,
        style: H(s),
        children: r
      }
    );
  }
);
function yc(e, t, n, r) {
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
  stickyHeader: b = !1,
  style: w,
  className: f,
  ..._
}) {
  const { colors: k } = pe(), T = typeof b == "object" ? b.top : 0, M = yc(c, s, l, u);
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
      "data-dmc-size": Pt(t),
      "data-layout": x,
      "data-sticky": b ? "true" : void 0,
      style: H(
        { color: k.textPrimary },
        b ? { "--dmc-markup-sticky-top": `${T}px` } : void 0,
        w
      ),
      children: e
    }
  );
}
v.Container = cc;
v.Table = dc;
v.Caption = sc;
v.CellTitle = lc;
v.Col = uc;
v.Thead = fc;
v.Tbody = mc;
v.Tfoot = pc;
v.Tr = hc;
v.Th = gc;
v.Td = bc;
const jo = {
  text: "text",
  number: "number",
  key: "number"
}, vc = {
  text: { minWidth: 132, maxWidth: 500 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, xc = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function _c(e) {
  return Object.hasOwn(jo, e) ? e : "text";
}
function to(e) {
  return {
    target: { value: e },
    currentTarget: { value: e }
  };
}
function no(e, t = 0) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function kc(e, t, n) {
  let r = e;
  return t != null && Number.isFinite(t) && (r = Math.max(t, r)), n != null && Number.isFinite(n) && (r = Math.min(n, r)), r;
}
function Sc(e, t) {
  var r;
  if (!Number.isFinite(t) || t <= 0)
    return String(e);
  const n = String(t).includes(".") ? ((r = String(t).split(".")[1]) == null ? void 0 : r.length) ?? 0 : 0;
  return n > 0 ? e.toFixed(n) : String(Math.round(e));
}
function ro({ digit: e, disabled: t, onPress: n, wide: r }) {
  const [o, c] = A(!1), s = () => c(!1);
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
const wc = 4, Tc = 180;
function Nc({ disabled: e, onDigit: t, placement: n = "bottom" }) {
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
        xc.flatMap(
          (r, o) => r.map((c) => /* @__PURE__ */ i(
            ro,
            {
              digit: c,
              disabled: e,
              onPress: t
            },
            `${o}-${c}`
          ))
        ),
        /* @__PURE__ */ i(ro, { digit: "0", disabled: e, onPress: t, wide: !0 })
      ]
    }
  );
}
function Mc(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : Tc;
  return window.innerHeight - t.bottom >= r + wc ? "bottom" : "top";
}
function oo({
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
  style: b,
  inputStyle: w,
  className: f,
  size: _,
  min: k = 0,
  max: T,
  step: M = 1,
  wheel: L = !1,
  error: B = !1,
  msg: I,
  hint: C,
  hideHint: R = !1,
  hideMessage: g = !1,
  leftSection: U,
  rightSection: ne,
  before: V,
  after: q,
  color: ee,
  outline: Ie = !1,
  filled: W = !1,
  underlined: Te = !1,
  square: le = !1,
  stackLabel: yt = !1,
  dense: Lt = !1,
  "aria-label": He
}) {
  const tt = wn(), Ne = x ?? tt, ve = ae(null), It = ae(null), [he, We] = A(!1), [nt, rt] = A("bottom"), Ot = Pt(_), re = _c(e), vt = jo[re], Me = vc[re], xe = n !== void 0, [ot, E] = A(r ?? ""), Ce = xe ? n ?? "" : ot, j = String(Ce), it = j.length > 0, Z = !!t && (yt || he || it), de = !!(B && I), Dt = !!C && !R && !de, cn = !g && (de || !!(C && !R)), xt = `${Ne}-error`, oe = `${Ne}-hint`, je = [Dt ? oe : null, de ? xt : null].filter(Boolean).join(" ") || void 0, _e = s || l, Ft = (Q) => {
    xe || E(Q.target.value), o == null || o(Q);
  }, Oe = (Q) => {
    xe || E(Q), o == null || o(to(Q));
  }, sn = (Q) => {
    _e || Oe(`${j}${Q}`);
  }, at = k == null || k === "" ? void 0 : Number(k), zt = T == null || T === "" ? void 0 : Number(T), Ke = Number.isFinite(M) && M > 0 ? M : 1, Bt = L && !_e && (re === "number" || re === "key"), $t = ae({
    enabled: Bt,
    focused: he,
    currentValue: Ce,
    stepValue: Ke,
    minBound: at,
    maxBound: zt,
    isControlled: xe,
    onChange: o
  });
  $t.current = {
    enabled: Bt,
    focused: he,
    currentValue: Ce,
    stepValue: Ke,
    minBound: at,
    maxBound: zt,
    isControlled: xe,
    onChange: o
  }, ye(() => {
    const Q = ve.current;
    if (!Q || !L)
      return;
    const ke = (Ye) => {
      var Fe;
      const G = $t.current;
      if (!G.enabled || !G.focused)
        return;
      Ye.preventDefault();
      const Ue = Ye.deltaY < 0 ? 1 : Ye.deltaY > 0 ? -1 : 0;
      if (Ue === 0)
        return;
      const st = no(G.currentValue, no(G.minBound ?? 0)), dn = kc(st + Ue * G.stepValue, G.minBound, G.maxBound), Ee = Sc(dn, G.stepValue);
      G.isControlled || E(Ee), (Fe = G.onChange) == null || Fe.call(G, to(Ee));
    };
    return Q.addEventListener("wheel", ke, { passive: !1 }), () => {
      Q.removeEventListener("wheel", ke);
    };
  }, [L]);
  const _t = vt === "number" ? {
    min: k,
    step: Ke,
    ...T != null ? { max: T } : {}
  } : {}, Rt = S(
    "dmc-input",
    ee ? `dmc-input--${ee}` : void 0,
    Ie ? "dmc-input--outline" : void 0,
    W ? "dmc-input--filled" : void 0,
    Te ? "dmc-input--underlined" : void 0,
    le ? "dmc-input--square" : void 0,
    yt ? "dmc-input--stack-label" : void 0,
    Lt ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    B ? "dmc-input--error" : void 0,
    re === "key" ? "dmc-input--key" : void 0,
    f
  ), ln = /* @__PURE__ */ h(
    Mr,
    {
      className: S(
        "dmc-input__field",
        U ? "dmc-input__field--with-left" : void 0,
        ne ? "dmc-input__field--with-right" : void 0
      ),
      noWrap: !0,
      noPadding: !0,
      align: "center",
      justify: "start",
      bodyClass: "dmc-input__control",
      leftSection: U ? /* @__PURE__ */ i("span", { className: "dmc-input__section", children: U }) : void 0,
      rightSection: ne ? /* @__PURE__ */ i("span", { className: "dmc-input__section", children: ne }) : void 0,
      style: { padding: 0, borderRadius: "inherit", maxWidth: Me.maxWidth, gap: 0 },
      children: [
        /* @__PURE__ */ i(
          ce,
          {
            as: "input",
            ref: ve,
            id: Ne,
            className: "dmc-input__native",
            type: vt,
            name: m,
            ..._t,
            value: Ce,
            disabled: s,
            readOnly: l,
            required: u || void 0,
            placeholder: c || " ",
            "aria-label": t ? void 0 : He || void 0,
            "aria-invalid": B || void 0,
            "aria-describedby": je,
            style: H(
              {
                minWidth: Me.minWidth,
                maxWidth: Me.maxWidth
              },
              w
            ),
            onChange: Ft,
            onFocus: () => We(!0),
            onBlur: () => We(!1)
          }
        ),
        t ? /* @__PURE__ */ h(
          "label",
          {
            htmlFor: Ne,
            className: S("dmc-input__label", Z ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ i("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), De = cn ? /* @__PURE__ */ h(
    "div",
    {
      className: S(
        "dmc-input__messages",
        de ? "dmc-input__messages--error" : void 0,
        Dt ? "dmc-input__messages--hint" : void 0
      ),
      role: de ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        C && !R ? /* @__PURE__ */ i("span", { id: oe, className: "dmc-input__hint", children: C }) : null,
        de ? /* @__PURE__ */ i("span", { id: xt, className: "dmc-input__error", children: I }) : null
      ]
    }
  ) : null, Ht = /* @__PURE__ */ h(Sn, { children: [
    V ? /* @__PURE__ */ i("div", { className: "dmc-input__before", children: V }) : null,
    ln,
    q ? /* @__PURE__ */ i("div", { className: "dmc-input__after", children: q }) : null,
    De
  ] }), ct = /* @__PURE__ */ i(
    ce,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: Rt,
      "data-dmc-size": Ot,
      style: H({ maxWidth: Me.maxWidth }, re === "key" ? void 0 : b),
      children: Ht
    }
  ), kt = re === "key" && he && !_e;
  return rn(() => {
    if (!kt) {
      rt("bottom");
      return;
    }
    const Q = It.current;
    if (!Q) return;
    let ke = 0;
    const Ye = () => {
      ke = 0;
      const Ue = Mc(Q);
      rt((st) => st === Ue ? st : Ue);
    }, G = () => {
      ke || (ke = window.requestAnimationFrame(Ye));
    };
    return G(), window.addEventListener("resize", G), window.addEventListener("scroll", G, !0), () => {
      ke && window.cancelAnimationFrame(ke), window.removeEventListener("resize", G), window.removeEventListener("scroll", G, !0);
    };
  }, [kt]), re === "key" ? /* @__PURE__ */ h(
    "div",
    {
      ref: It,
      className: "dmc-input--key-shell",
      "data-dmc-size": Ot,
      style: H(b),
      children: [
        ct,
        kt ? /* @__PURE__ */ i(
          Nc,
          {
            disabled: _e,
            onDigit: sn,
            placement: nt
          }
        ) : null
      ]
    }
  ) : ct;
}
const Cc = ["gt", "gte", "eq", "lte", "lt"];
function Ec({
  anchor: e,
  column: t,
  value: n,
  onApply: r,
  onClear: o,
  onClose: c
}) {
  const { colors: s } = pe(), l = t.source.filter ?? { type: "search" }, [u, m] = A(
    n ?? (l.type === "select" ? [] : l.type === "compare" ? { op: "eq", value: "" } : "")
  ), [x, b] = A({ top: 0, left: 0 });
  rn(() => {
    if (!e) return;
    const f = e.getBoundingClientRect();
    b({ top: f.bottom + 4, left: f.left });
  }, [e]);
  const w = {
    selectedKeys: u == null ? [] : [u],
    setSelectedKeys: (f) => m(f[0] ?? null),
    confirm: () => r(u),
    clearFilters: o,
    close: c
  };
  return ho(
    /* @__PURE__ */ h(
      "div",
      {
        className: "dmc-data-table__filter",
        role: "dialog",
        "aria-label": `Фильтр ${ht(t.header, t.field)}`,
        style: {
          top: x.top,
          left: x.left,
          background: s.surface,
          color: s.textPrimary,
          border: `1px solid ${s.border}`
        },
        children: [
          l.type === "search" ? /* @__PURE__ */ i(
            oo,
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
                value: Rn(u).op,
                onChange: (f) => m({
                  op: f.target.value,
                  value: Rn(u).value
                }),
                children: (l.operators ?? Cc).map((f) => /* @__PURE__ */ i("option", { value: f, children: f }, f))
              }
            ),
            /* @__PURE__ */ i(
              oo,
              {
                type: l.valueType === "date" ? "text" : "number",
                value: Rn(u).value,
                onChange: (f) => m({
                  op: Rn(u).op,
                  value: f.target.value
                })
              }
            )
          ] }) : null,
          l.type === "select" ? /* @__PURE__ */ i("div", { className: "dmc-data-table__select-list", children: l.filters.map((f) => {
            const _ = Array.isArray(u) ? u : [], k = _.includes(f.value);
            return /* @__PURE__ */ h("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: l.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: k,
                  onChange: () => {
                    if (l.multiple) {
                      m(k ? _.filter((T) => T !== f.value) : [..._, f.value]);
                      return;
                    }
                    m([f.value]);
                  }
                }
              ),
              f.text
            ] }, String(f.value));
          }) }) : null,
          l.type === "custom" ? l.filterDropdown(w) : null,
          l.type === "custom" ? null : /* @__PURE__ */ h("div", { className: "dmc-data-table__filter-actions", children: [
            /* @__PURE__ */ i(Qe, { type: "button", onClick: () => r(u), children: "Ок" }),
            /* @__PURE__ */ i(Qe, { type: "button", variant: "text", onClick: o, children: "Сброс" })
          ] })
        ]
      }
    ),
    document.body
  );
}
function Hn(e, t) {
  return typeof e == "function" ? e(t) : !!e;
}
function Pc(e) {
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
    rowActionsPanel: b,
    rowActionsAt: w,
    rowActionsOnHover: f,
    showHoverSlot: _,
    hoverSlotStart: k,
    hoverSlotEnd: T,
    actionLeavesStart: M,
    actionLeavesEnd: L,
    dataSegments: B,
    bulkActions: I,
    breakpoint: C,
    layout: R,
    onRow: g,
    maxBodyHeight: U,
    limits: ne,
    groupLayout: V,
    groupAt: q,
    editMode: ee,
    multiSort: Ie,
    selected: W,
    setSelected: Te,
    edit: le,
    draft: yt,
    setDraft: Lt,
    startEdit: He,
    saveEdit: tt,
    openArrays: Ne,
    setOpenArrays: ve,
    menuKey: It,
    setMenuKey: he,
    toggleExpand: We,
    filters: nt,
    setFilters: rt,
    openFilter: Ot,
    setOpenFilter: re,
    filterAnchors: vt,
    rules: Me,
    commitRules: xe,
    setPage: ot,
    widths: E,
    startResize: Ce,
    drag: j,
    setDrag: it,
    dragOver: Z,
    setDragOver: de,
    dropSegment: Dt,
    dropField: cn,
    segments: xt,
    ordered: oe,
    keys: je,
    pageNodes: _e,
    bodyNodes: Ft,
    windowed: Oe,
    busy: sn,
    colSpan: at,
    source: zt,
    leaves: Ke,
    columnsOpen: Bt,
    setColumnsOpen: $t,
    hideField: _t,
    hidden: Rt,
    downloadCsv: ln,
    safePage: De,
    isFetcher: Ht,
    remotePages: ct,
    pageCount: kt,
    clientPageCount: Q,
    pageSize: ke,
    setLimitState: Ye,
    setScrollTop: G,
    compact: Ue,
    expanded: st,
    markup: dn
  } = e, Ee = en(_e).map((a) => a.index), Fe = Ee.length > 0 && Ee.every((a) => W.includes(a)), Nn = pt(
    () => oe.filter((a) => !a.source.actions).map((a) => a.field),
    [oe]
  ), un = (a, d) => {
    if (!d) return !1;
    const p = Nn.indexOf(a);
    return p >= 0 && p < Nn.length - 1;
  }, Wt = (a) => {
    Te(W.includes(a) ? W.filter((d) => d !== a) : [...W, a]);
  }, fn = () => {
    if (Fe) {
      Te(W.filter((a) => !Ee.includes(a)));
      return;
    }
    Te([.../* @__PURE__ */ new Set([...W, ...Ee])]);
  }, jt = (a) => /* @__PURE__ */ i(v.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ i(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${a}`,
      checked: W.includes(a),
      onChange: () => Wt(a)
    }
  ) }), lt = (a, d, p) => {
    if ((le == null ? void 0 : le.index) === p && (ee === "row" || le.field === d.field) && yt && d.source.editor)
      return d.source.editor(
        yt,
        d.source,
        (D) => Lt((F) => F && { ...F, [d.field]: D }),
        tt
      );
    if (d.source.body) return d.source.body(a, d.source);
    const N = a[d.field];
    if (d.source.group && Array.isArray(N)) {
      const D = `${p}:${d.field}`;
      return /* @__PURE__ */ h("button", { type: "button", className: "dmc-data-table__expand", onClick: () => ve((F) => F.includes(D) ? F.filter((z) => z !== D) : [...F, D]), children: [
        Ne.includes(D) ? "▾" : "▸",
        " ",
        N.length
      ] });
    }
    return on(a, d.field);
  }, Mn = (a) => (x ?? []).filter((d) => !Hn(d.hidden, a)), er = oe.some((a) => a.source.editor), mn = (a) => ee === "row" && er && !a.isParent, Cn = (a) => {
    mn(a) && (le == null ? void 0 : le.index) !== a.index && He(a.data, a.index);
  }, tr = (a, d) => Hn(a.disabled, d) || !!(a.edit && !mn(d)), pn = (a, d, p) => {
    var P;
    if (p == null || p.stopPropagation(), a.edit) {
      Cn(d);
      return;
    }
    (P = a.onClick) == null || P.call(a, d.data, d);
  }, En = (a) => (le == null ? void 0 : le.index) === a.index && ee === "row", Pn = (a, d) => {
    const p = Mn(a), P = En(a), N = p.some(($) => $.edit);
    if (b)
      return b({
        node: a,
        actions: p,
        beginEdit: Cn,
        editingRow: P,
        saveEdit: P ? tt : void 0
      });
    const D = /* @__PURE__ */ i(
      Qe,
      {
        type: "button",
        variant: "text",
        onClick: ($) => {
          $.stopPropagation(), tt();
        },
        children: "Сохранить"
      },
      "__save__"
    ), F = P && p.length === 0 ? [D] : p.map(($) => P && $.edit ? D : /* @__PURE__ */ i(
      Qe,
      {
        type: "button",
        variant: "text",
        disabled: tr($, a),
        onClick: (ge) => pn($, a, ge),
        children: $.label
      },
      $.id
    ));
    if (P && !N && p.length > 0 && F.push(D), !d) return F;
    const z = It === a.expandKey;
    return /* @__PURE__ */ h("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": z, onClick: () => he(z ? null : a.expandKey), children: "⋯" }),
      z ? /* @__PURE__ */ i("div", { className: "dmc-data-table__menu-list", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: F }) : null
    ] });
  }, An = (V === "unified" && je.length > 0 ? 1 : 0) + (m === "start" ? 1 : 0) + M.length + (k ? 1 : 0), hn = (T ? 1 : 0) + L.length + (m === "end" ? 1 : 0), Kt = (a) => (a.source.actionsAt ?? w) === "start" ? "flex-start" : "flex-end", Ln = (a) => ({
    onClick: g != null && g.onClick ? (d) => g.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var p;
      ee === "row" && He(a.data, a.index), (p = g == null ? void 0 : g.onDoubleClick) == null || p.call(g, d, a.data, a);
    },
    onMouseEnter: g != null && g.onMouseEnter ? (d) => g.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: g != null && g.onMouseLeave ? (d) => g.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: g != null && g.onContextMenu ? (d) => g.onContextMenu(d, a.data, a) : void 0
  }), In = (a) => ({
    onClick: g != null && g.onClick ? (d) => g.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var p;
      ee === "row" && He(a.data, a.index), (p = g == null ? void 0 : g.onDoubleClick) == null || p.call(g, d, a.data, a);
    },
    onMouseEnter: g != null && g.onMouseEnter ? (d) => g.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: g != null && g.onMouseLeave ? (d) => g.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: g != null && g.onContextMenu ? (d) => g.onContextMenu(d, a.data, a) : void 0
  }), Ve = (a, d, p, P, N = 0) => {
    const D = P ? ec(P.level, N) : 0;
    return /* @__PURE__ */ i(
      v.Td,
      {
        className: S(
          d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
          d.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          D > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: D > 0 ? { paddingLeft: `${D}px` } : void 0,
        onDoubleClick: () => {
          ee === "cell" && d.source.editor && He(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ i("span", { style: { display: "flex", justifyContent: Kt(d) }, children: Pn(a, !!d.source.actionsMenu) }) : (p == null ? void 0 : p.field) === d.field ? /* @__PURE__ */ h("span", { className: "dmc-data-table__group-cell", children: [
          q === "end" ? null : /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": p.open, onClick: () => We(a.expandKey), children: p.open ? "▾" : "▸" }),
          /* @__PURE__ */ i("strong", { style: { fontWeight: p.open ? 700 : 400 }, children: a.label ?? lt(a.data, d, a.index) }),
          q === "end" ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": p.open, onClick: () => We(a.expandKey), children: p.open ? "▾" : "▸" }) : null
        ] }) : lt(a.data, d, a.index)
      },
      d.field
    );
  }, gn = (a, d, p, P) => {
    const N = P ? 0 : An, D = P ? 0 : hn;
    return /* @__PURE__ */ h(v.Tr, { className: "dmc-data-table__nest-row", children: [
      N > 0 ? /* @__PURE__ */ i(v.Td, { colSpan: N, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ i(v.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ h(v.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ i(v.Thead, { children: /* @__PURE__ */ i(v.Tr, { children: d.map((F) => /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__th", children: ht(F.header, F.field) }, F.field)) }) }),
        /* @__PURE__ */ i(v.Tbody, { children: p })
      ] }) }),
      D > 0 ? /* @__PURE__ */ i(v.Td, { colSpan: D, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, Yt = (a, d, p, P = !1, N) => {
    const D = a.data, F = d.filter(
      (z) => z.source.group && !z.source.grouped && Ne.includes(`${a.index}:${z.field}`)
    );
    return /* @__PURE__ */ h(po, { children: [
      /* @__PURE__ */ h(
        v.Tr,
        {
          className: S(
            W.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !P && (k || T) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": W.includes(a.index) ? "true" : void 0,
          ...Ln(a),
          children: [
            !P && V === "unified" && je.length > 0 ? /* @__PURE__ */ i(v.Td, {}) : null,
            !P && m === "start" ? jt(a.index) : null,
            !P && d === oe ? M.map((z) => Ve(a, z, p, N, 0)) : null,
            !P && k ? dt(a, "start") : null,
            ut(a, D, d, p, N),
            !P && T ? dt(a, "end") : null,
            !P && d === oe ? L.map((z) => Ve(a, z, p, N, 0)) : null,
            !P && m === "end" ? jt(a.index) : null
          ]
        }
      ),
      F.map((z) => {
        const $ = D[z.field], ge = Array.isArray($) ? $ : [];
        return gn(
          `${a.expandKey}-${z.field}-group`,
          d,
          ge.map((Pe, Xe) => {
            const Je = `${a.index}:${z.field}:${Xe}`;
            return Pe && typeof Pe == "object" ? Yt({
              data: Pe,
              index: Je,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: Je
            }, d, void 0, !0) : /* @__PURE__ */ i(v.Tr, { children: /* @__PURE__ */ i(v.Td, { colSpan: Math.max(d.length, 1), children: String(Pe) }) }, Je);
          }),
          P
        );
      })
    ] }, a.expandKey);
  }, dt = (a, d) => {
    const p = Mn(a).length > 0 || En(a);
    return /* @__PURE__ */ i(v.Td, { className: "dmc-data-table__hover-slot", children: p ? /* @__PURE__ */ i("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: Pn(a, !1) }) : null }, `hover-${d}`);
  }, ut = (a, d, p, P, N) => {
    const D = (z) => {
      const $ = p.findIndex((ge) => ge.field === z.field);
      return Ve(a, z, P, N, Math.max(0, $));
    };
    return p !== oe ? p.map((z) => D(z)) : ((z) => z.flatMap(
      ($) => $.kind === "split" ? /* @__PURE__ */ i(
        v.Td,
        {
          colSpan: Vn($),
          className: S($.source.align ? `dmc-data-table__align-${$.source.align}` : void 0, $.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            ee === "cell" && $.source.editor && He(d, a.index, $.leaves[0].field);
          },
          children: lt(d, $.leaves[0], a.index)
        },
        $.id
      ) : $.leaves.map((ge) => D(ge))
    ))(B);
  }, bn = (a, d, p = !1, P = 0) => a.flatMap((N) => {
    const D = Za(P);
    if (!N.isParent)
      return [Yt(N, d, void 0, p, D)];
    const F = st.includes(N.expandKey), z = je[N.groupLevel], ge = (z ? d.findIndex((Je) => Je.field === z) : -1) >= 0, Pe = Xa(z, d, V), Xe = ge ? Yt(N, d, { field: z, open: F }, p, D) : /* @__PURE__ */ h(v.Tr, { className: "dmc-data-table__group", children: [
      !p && V === "unified" ? /* @__PURE__ */ i(v.Td, { children: /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": F, onClick: () => We(N.expandKey), children: F ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ i(
        v.Td,
        {
          colSpan: Math.max(
            d.length + (p ? 0 : An + hn) - (!p && V === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ h("span", { className: "dmc-data-table__group-cell", children: [
            q === "end" ? /* @__PURE__ */ h("span", { children: [
              N.label,
              " (",
              en(N.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": F, onClick: () => We(N.expandKey), children: F ? "▾" : "▸" }),
            q === "start" ? /* @__PURE__ */ h("span", { children: [
              N.label,
              " (",
              en(N.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, N.expandKey);
    return F ? Pe === "nested-table" ? [
      Xe,
      gn(`${N.expandKey}-nest`, d, bn(N.nodes, d, !0, 0), p)
    ] : [Xe, ...bn(N.nodes, d, p, P + 1)] : [Xe];
  }), Ge = B.some((a) => a.kind !== "leaf"), yn = (a) => /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__th", style: { width: E[a.field] ?? a.source.width }, children: St(a) }, a.field), On = (a) => {
    const d = Me.find((p) => p.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, Ut = (a) => Me.some((d) => d.key === a), ft = (a) => {
    xe(ic(Me, a, Ie)), ot(1);
  }, Vt = (a, d) => /* @__PURE__ */ i(
    "span",
    {
      className: "dmc-data-table__drag-handle",
      role: "button",
      tabIndex: 0,
      draggable: !0,
      "aria-label": `Перетащить ${a}`,
      onDragStart: d,
      onDragEnd: () => {
        it(null), de(null);
      },
      children: "⠿"
    }
  ), St = (a, d) => {
    const p = ht(a.header, a.field), P = !!(d || a.source.sortable || a.source.filterable || a.source.toggleable);
    return /* @__PURE__ */ h(Sn, { children: [
      /* @__PURE__ */ h("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header ?? p }),
        P ? /* @__PURE__ */ h("span", { className: "dmc-data-table__head-actions", children: [
          d ? Vt(p, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: S("dmc-data-table__sort", Ut(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${p}`,
              onClick: () => ft(a.field),
              children: On(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              ref: (N) => {
                vt.current[a.field] = N;
              },
              className: S("dmc-data-table__filter-btn", nt[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${p}`,
              onClick: () => re((N) => N === a.field ? null : a.field),
              children: "▾"
            }
          ) : null,
          a.source.toggleable ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${p}`, onClick: () => _t(a.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      un(a.field, a.source.resizable) ? /* @__PURE__ */ i(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${p}`,
          onPointerDown: (N) => {
            const D = N.currentTarget;
            D.classList.add("dmc-data-table__resizer--active");
            const F = () => {
              D.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", F, { once: !0 }), window.addEventListener("pointercancel", F, { once: !0 }), Ce(a.field, N);
          }
        }
      ) : null,
      Ot === a.field ? /* @__PURE__ */ i(
        Ec,
        {
          anchor: vt.current[a.field] ?? null,
          column: a,
          value: nt[a.field],
          onApply: (N) => {
            rt({ ...nt, [a.field]: N }), re(null);
          },
          onClear: () => {
            rt({ ...nt, [a.field]: void 0 }), re(null);
          },
          onClose: () => re(null)
        }
      ) : null
    ] });
  }, nr = B.map((a) => {
    var D, F, z;
    const d = Vn(a), p = (D = a.leaves[0]) == null ? void 0 : D.field, P = ht(a.header, p ?? a.id), N = !!a.source.draggable;
    return /* @__PURE__ */ i(
      v.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && Ge ? 2 : void 0,
        onDragOver: ($) => {
          var Xe;
          const ge = !!(a.source.draggable || (Xe = a.leaves[0]) != null && Xe.source.draggable), Pe = (j == null ? void 0 : j.kind) === "segment" && j.id === a.id;
          !ge || (j == null ? void 0 : j.kind) !== "segment" || Pe || ($.preventDefault(), de({ kind: "segment", id: a.id }));
        },
        onDragLeave: ($) => {
          $.currentTarget.contains($.relatedTarget) || de(null);
        },
        onDrop: () => Dt(a.id),
        className: S(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (Z == null ? void 0 : Z.kind) === "segment" && Z.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: E[((F = a.leaves[0]) == null ? void 0 : F.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ h("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header }),
          N || a.source.sortable && p ? /* @__PURE__ */ h("span", { className: "dmc-data-table__head-actions", children: [
            N ? Vt(P, () => it({ kind: "segment", id: a.id })) : null,
            a.source.sortable && p ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: S("dmc-data-table__sort", Ut(p) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${P}`,
                onClick: () => ft(p),
                children: On(p)
              }
            ) : null
          ] }) : null
        ] }) : St(
          a.leaves[0],
          a.source.draggable || (z = a.leaves[0]) != null && z.source.draggable ? {
            onDragStart: () => it({ kind: "segment", id: a.id })
          } : void 0
        )
      },
      a.id
    );
  }), Dn = B.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, p) => /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${p}`)) : a.leaves.map((d) => /* @__PURE__ */ i(
    v.Th,
    {
      onDragOver: (p) => {
        const P = (j == null ? void 0 : j.kind) === "field" && j.segmentId === a.id && j.field === d.field;
        !d.source.draggable || (j == null ? void 0 : j.kind) !== "field" || j.segmentId !== a.id || P || (p.preventDefault(), de({ kind: "field", segmentId: a.id, field: d.field }));
      },
      onDragLeave: (p) => {
        p.currentTarget.contains(p.relatedTarget) || de(null);
      },
      onDrop: (p) => {
        p.stopPropagation(), cn(a.id, d.field);
      },
      className: S(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (Z == null ? void 0 : Z.kind) === "field" && Z.segmentId === a.id && Z.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: E[d.field] ?? d.source.width },
      children: St(
        d,
        d.source.draggable ? {
          onDragStart: (p) => {
            p.stopPropagation(), it({ kind: "field", segmentId: a.id, field: d.field });
          }
        } : void 0
      )
    },
    d.field
  ))), Gt = { items: zt.filter((a, d) => W.includes(d)), indexes: W }, qe = /* @__PURE__ */ i("div", { className: "dmc-data-table__cards", children: en(_e).map((a) => /* @__PURE__ */ i(Yi, { style: { cursor: g ? "pointer" : void 0 }, ...In(a), children: oe.map((d) => /* @__PURE__ */ h("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ i("span", { children: ht(d.header, d.field) }),
    /* @__PURE__ */ i("strong", { children: lt(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), wt = /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: U ? { maxHeight: U } : void 0,
      onScroll: (a) => G(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ i(v, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...dn, children: /* @__PURE__ */ h(v.Table, { className: "dmc-data-table__table", children: [
        s ? /* @__PURE__ */ h(v.Thead, { children: [
          /* @__PURE__ */ h(v.Tr, { children: [
            V === "unified" && je.length > 0 ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__select" }) : null,
            m === "start" ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__select", rowSpan: Ge ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Fe, onChange: fn }) }) : null,
            M.map((a) => yn(a)),
            k ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__hover-slot", rowSpan: Ge ? 2 : void 0, "aria-hidden": !0 }) : null,
            nr,
            T ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__hover-slot", rowSpan: Ge ? 2 : void 0, "aria-hidden": !0 }) : null,
            L.map((a) => yn(a)),
            m === "end" ? /* @__PURE__ */ i(v.Th, { className: "dmc-data-table__select", rowSpan: Ge ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Fe, onChange: fn }) }) : null
          ] }),
          Ge ? /* @__PURE__ */ i(v.Tr, { children: Dn }) : null
        ] }) : null,
        /* @__PURE__ */ i(v.Tbody, { children: sn ? /* @__PURE__ */ i(v.Tr, { children: /* @__PURE__ */ i(v.Td, { colSpan: at, className: "dmc-data-table__empty", children: "Загрузка" }) }) : o ? /* @__PURE__ */ i(v.Tr, { children: /* @__PURE__ */ i(v.Td, { colSpan: at, className: "dmc-data-table__empty", children: o }) }) : _e.length === 0 ? /* @__PURE__ */ i(v.Tr, { children: /* @__PURE__ */ i(v.Td, { colSpan: at, className: "dmc-data-table__empty", children: r }) }) : /* @__PURE__ */ h(Sn, { children: [
          Oe && Oe.padTop > 0 ? /* @__PURE__ */ i(v.Tr, { "aria-hidden": "true", style: { height: Oe.padTop } }) : null,
          je.length > 0 ? bn(Ft, oe) : Ft.map((a) => Yt(a, oe)),
          Oe && Oe.padBottom > 0 ? /* @__PURE__ */ i(v.Tr, { "aria-hidden": "true", style: { height: Oe.padBottom } }) : null
        ] }) }),
        xt.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ i(v.Tfoot, { children: /* @__PURE__ */ i(v.Tr, { children: xt.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ i(v.Td, { colSpan: Vn(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ i(v.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), qt = !!C && Ue;
  return /* @__PURE__ */ h("div", { className: "dmc-data-table", style: H({ color: t.textPrimary }, n), children: [
    /* @__PURE__ */ h("div", { className: "dmc-data-table__toolbar", children: [
      l && Ke.some((a) => a.source.toggleable) ? /* @__PURE__ */ h("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ i(Qe, { type: "button", variant: "outline", onClick: () => $t((a) => !a), children: "Колонки" }),
        Bt ? /* @__PURE__ */ i("div", { className: "dmc-data-table__columns-menu", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: Ke.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ h("label", { children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: !Rt.includes(a.field),
              onChange: () => _t(a.field, !Rt.includes(a.field))
            }
          ),
          ht(a.header, a.field)
        ] }, a.field)) }) : null
      ] }) : null,
      u ? /* @__PURE__ */ i(Qe, { type: "button", variant: "outline", onClick: ln, children: "Скачать CSV" }) : null,
      I && W.length > 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__bulk", children: I.filter((a) => !Hn(a.hidden, Gt)).map((a) => /* @__PURE__ */ i(
        Qe,
        {
          type: "button",
          variant: "text",
          disabled: Hn(a.disabled, Gt),
          onClick: () => a.onClick(Gt),
          children: a.label
        },
        a.id
      )) }) : null
    ] }),
    qt ? R ? R({ nodes: _e, columns: oe, onRow: g }) : _e.length === 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__empty", children: r }) : qe : wt,
    c ? /* @__PURE__ */ h("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ i(Qe, { type: "button", variant: "outline", disabled: De <= 1, onClick: () => ot(De - 1), children: "Назад" }),
      /* @__PURE__ */ h("span", { children: [
        De,
        " / ",
        Ht && ct == null ? "…" : kt
      ] }),
      /* @__PURE__ */ i(Qe, { type: "button", variant: "outline", disabled: Ht ? ct != null && De >= ct : De >= Q, onClick: () => ot(De + 1), children: "Дальше" }),
      /* @__PURE__ */ h("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ i(
          "select",
          {
            "aria-label": "Размер страницы",
            value: ke,
            onChange: (a) => {
              Ye(Number(a.target.value)), ot(1);
            },
            children: ne.map((a) => /* @__PURE__ */ i("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
const Ac = 40;
function Lc(e) {
  const [t, n] = A(!1);
  return ye(() => {
    if (!e || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const r = window.matchMedia($a(e)), o = () => n(r.matches);
    return o(), r.addEventListener("change", o), () => r.removeEventListener("change", o);
  }, [e]), t;
}
function Ic({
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
  withHeader: b = !0,
  withHeaderToggling: w = !0,
  withExcelExport: f = !1,
  excelFileName: _ = "table",
  selectable: k,
  selectedRows: T,
  onSelectedRowsChange: M,
  storage: L,
  hiddenColumns: B,
  onToggleColumn: I,
  columnOrder: C,
  onColumnOrder: R,
  columnWidths: g,
  onColumnResize: U,
  columnFilters: ne,
  onColumnFiltersChange: V,
  filterMode: q,
  sortKey: ee,
  sortDesc: Ie = !1,
  sortRules: W,
  onSortRulesChange: Te,
  multiSort: le = !1,
  groupKeys: yt,
  groupLayout: Lt = "default",
  groupAt: He = "start",
  editMode: tt,
  onRowEditComplete: Ne,
  rowActions: ve,
  rowActionsPanel: It,
  rowActionsAt: he = "end",
  rowActionsOnHover: We,
  bulkActions: nt,
  breakpoint: rt,
  layout: Ot,
  onRow: re,
  markup: vt,
  virtualizeThreshold: Me,
  maxBodyHeight: xe
}) {
  const { colors: ot } = pe(), E = pt(() => L ? ac(L) : void 0, [L]), Ce = pt(() => Ro(t), [t]), j = pt(() => Ra(Ce), [Ce]), it = Lc(rt), Z = typeof e == "function", de = q ?? (Z ? "server" : "client"), [Dt, cn] = A(() => Jt(E, "columns.hidden", [])), [xt, oe] = A(() => Jt(E, "columns.sorted", [])), [je, _e] = A(() => Jt(E, "columns.segments", [])), [Ft, Oe] = A(
    () => Jt(E, "columns.sort", W ?? (ee ? [{ key: ee, descending: Ie }] : []))
  ), [sn, at] = A(
    () => Jt(E, "columns.filters", {})
  ), [zt, Ke] = A({}), [Bt, $t] = A(() => Jt(E, "nodes.selected", [])), [_t, Rt] = A(s), [ln, De] = A(1), [Ht, ct] = A(null), [kt, Q] = A(!1), [ke, Ye] = A([]), [G, Ue] = A([]), [st, dn] = A(null), [Ee, Fe] = A(null), [Nn, un] = A(null), [Wt, fn] = A(null), [jt, lt] = A(null), [Mn, er] = A([]), [mn, Cn] = A(), [tr, pn] = A(!1), [En, Pn] = A(0), An = ae({}), hn = ae(!1), Kt = B ?? Dt, Ln = C ?? xt, In = W ?? Ft, Ve = ne ?? sn, gn = { ...zt, ...g }, Yt = T ?? Bt, dt = u ?? ln, ut = _t > 0 ? _t : 15;
  ye(() => {
    if (!E || hn.current) return;
    hn.current = !0;
    const y = {};
    for (const O of j) {
      const K = E.getItem(`columns.${O.field}.width`);
      typeof K == "number" && (y[O.field] = K);
    }
    Object.keys(y).length > 0 && Ke(y);
  }, [E, j]);
  const bn = JSON.stringify(Ve);
  ye(() => {
    if (typeof e != "function") return;
    let y = !1;
    return pn(!0), e({ limit: ut, page: dt, filters: Ve }).then((O) => {
      y || (er(O.data), Cn(O.pages ?? (O.total != null ? Math.max(1, Math.ceil(O.total / ut)) : void 0)), pn(!1));
    }).catch(() => {
      y || pn(!1);
    }), () => {
      y = !0;
    };
  }, [e, dt, ut, bn, Ve]);
  const Ge = Z ? Mn : e, yn = Ge.map((y, O) => ({ row: y, index: O })), On = de === "client" ? qa(yn, j.map((y) => y.source), Ve) : yn, Ut = oc(On, In), ft = yt ?? j.filter((y) => y.source.grouped).map((y) => y.field), Vt = ft.length > 0 ? pr(Ut, ft) : pr(Ut, []), St = Math.max(1, Math.ceil(Vt.length / ut)), nr = Z ? mn ?? dt : St, Dn = Z ? dt : Math.min(dt, St), Fn = Z ? Vt : tc(Vt, Dn, ut), Gt = pt(() => Fo(Ce), [Ce]), qe = Ha(Qr(Gt, je, Ln), Kt), wt = qe.flatMap((y) => y.leaves), qt = wt.some((y) => y.source.actions), a = We ?? (!!(ve != null && ve.length) && !qt), d = a && !qt && !!(ve != null && ve.length), p = tt === "row" && Wt !== null && !qt && !d, P = d && he === "start" || p && he === "start", N = d && he === "end" || p && he === "end", { actionLeavesStart: D, actionLeavesEnd: F } = ja(wt, he), z = pt(() => zo(qe), [qe]), ge = Ka(qe) + (k ? 1 : 0) + D.length + F.length + (P ? 1 : 0) + (N ? 1 : 0) + (Lt === "unified" && ft.length > 0 ? 1 : 0), Pe = en(Fn), Je = ft.length === 0 && Me != null && xe != null && Pe.length >= Me && xe != null ? nc(Pe, En, xe, Ac) : null, Fr = Je ? Je.items : Fn, ii = o || tr, zr = (y) => {
    m == null || m(y), u === void 0 && De(y);
  }, ai = (y) => {
    M == null || M(y), T === void 0 && ($t(y), E == null || E.setItem("nodes.selected", y));
  }, ci = (y) => {
    V == null || V(y), ne === void 0 && (at(y), E == null || E.setItem("columns.filters", y)), zr(1);
  }, si = (y, O) => {
    const K = O ? [.../* @__PURE__ */ new Set([...Kt, y])] : Kt.filter((ue) => ue !== y);
    I == null || I(y, O), B === void 0 && (cn(K), E == null || E.setItem("columns.hidden", K));
  }, li = (y) => {
    Te == null || Te(y), W === void 0 && (Oe(y), E == null || E.setItem("columns.sort", y));
  }, di = (y) => {
    Ye((O) => O.includes(y) ? O.filter((K) => K !== y) : [...O, y]);
  }, ui = (y, O, K) => {
    fn({ index: O, field: K }), lt({ ...y });
  }, fi = () => {
    !Wt || !jt || (Ne == null || Ne(jt, Wt.index), fn(null), lt(null));
  }, mi = () => {
    const y = Ua(Ut.map((X) => X.row), wt), O = new Blob([y], { type: "text/csv;charset=utf-8" }), K = URL.createObjectURL(O), ue = document.createElement("a");
    ue.href = K, ue.download = `${_}.csv`, ue.click(), URL.revokeObjectURL(K);
  }, pi = (y, O) => {
    O.preventDefault(), O.stopPropagation();
    const K = wt.filter((we) => !we.source.actions).map((we) => we.field), ue = K.indexOf(y), X = ue >= 0 ? K[ue + 1] : void 0;
    if (!X) return;
    const Se = O.clientX, Tt = (we) => {
      var mt;
      return gn[we] ?? ((mt = j.find((Mt) => Mt.field === we)) == null ? void 0 : mt.source.width) ?? 160;
    }, Nt = Tt(y), Ae = Tt(X), Xt = (we) => {
      const { width: mt, nextWidth: Mt } = Ya(Nt, Ae, we, Bo);
      return Ke((hi) => ({ ...hi, [y]: mt, [X]: Mt })), { width: mt, nextWidth: Mt };
    }, zn = (we) => {
      Xt(we.clientX - Se);
    }, Ze = (we) => {
      const { width: mt, nextWidth: Mt } = Xt(we.clientX - Se);
      U == null || U(y, mt), U == null || U(X, Mt), E == null || E.setItem(`columns.${y}.width`, mt), E == null || E.setItem(`columns.${X}.width`, Mt), window.removeEventListener("pointermove", zn), window.removeEventListener("pointerup", Ze);
    };
    window.addEventListener("pointermove", zn), window.addEventListener("pointerup", Ze);
  }, Br = (y, O) => {
    R == null || R(O), C === void 0 && (oe(O), E == null || E.setItem("columns.sorted", O)), _e(y), E == null || E.setItem("columns.segments", y);
  };
  return /* @__PURE__ */ i(
    Pc,
    {
      colors: ot,
      style: n,
      noDataText: r,
      error: c,
      withPagination: x,
      withHeader: b,
      withHeaderToggling: w,
      withExcelExport: f,
      selectable: k,
      rowActions: ve,
      rowActionsPanel: It,
      rowActionsAt: he,
      rowActionsOnHover: a,
      hasActionsColumn: qt,
      showHoverSlot: d,
      hoverSlotStart: P,
      hoverSlotEnd: N,
      actionLeavesStart: D,
      actionLeavesEnd: F,
      dataSegments: z,
      bulkActions: nt,
      breakpoint: rt,
      layout: Ot,
      onRow: re,
      maxBodyHeight: xe,
      limits: l,
      groupLayout: Lt,
      groupAt: He,
      editMode: tt,
      multiSort: le,
      selected: Yt,
      setSelected: ai,
      edit: Wt,
      draft: jt,
      setDraft: lt,
      startEdit: ui,
      saveEdit: fi,
      openArrays: G,
      setOpenArrays: Ue,
      menuKey: st,
      setMenuKey: dn,
      toggleExpand: di,
      filters: Ve,
      setFilters: ci,
      openFilter: Ht,
      setOpenFilter: ct,
      filterAnchors: An,
      rules: In,
      commitRules: li,
      setPage: zr,
      widths: gn,
      startResize: pi,
      drag: Ee,
      setDrag: Fe,
      dragOver: Nn,
      setDragOver: un,
      dropSegment: (y) => {
        const O = Ee;
        if (Fe(null), un(null), !O || O.kind !== "segment" || O.id === y) return;
        const K = qe.map((Ae) => Ae.id), ue = K.indexOf(O.id), X = K.indexOf(y);
        if (ue < 0 || X < 0) return;
        const Se = [...K], [Tt] = Se.splice(ue, 1);
        Se.splice(X, 0, Tt);
        const Nt = Qr(Gt, Se, Ln);
        Br(
          Nt.map((Ae) => Ae.id),
          Nt.flatMap((Ae) => Ae.leaves.map((Xt) => Xt.field))
        );
      },
      dropField: (y, O) => {
        const K = Ee;
        if (Fe(null), un(null), !K || K.kind !== "field" || K.segmentId !== y || K.field === O) return;
        const ue = qe.map((X) => {
          if (X.id !== y) return X;
          const Se = X.leaves.map((Ze) => Ze.field), Tt = Se.indexOf(K.field), Nt = Se.indexOf(O);
          if (Tt < 0 || Nt < 0) return X;
          const Ae = [...Se], [Xt] = Ae.splice(Tt, 1);
          Ae.splice(Nt, 0, Xt);
          const zn = new Map(X.leaves.map((Ze) => [Ze.field, Ze]));
          return { ...X, leaves: Ae.map((Ze) => zn.get(Ze)) };
        });
        Br(
          ue.map((X) => X.id),
          ue.flatMap((X) => X.leaves.map((Se) => Se.field))
        );
      },
      segments: qe,
      ordered: wt,
      keys: ft,
      pageNodes: Fn,
      bodyNodes: Fr,
      windowed: Je,
      busy: ii,
      colSpan: ge,
      source: Ge,
      leaves: j,
      columnsOpen: kt,
      setColumnsOpen: Q,
      hideField: si,
      hidden: Kt,
      downloadCsv: mi,
      safePage: Dn,
      isFetcher: Z,
      remotePages: mn,
      pageCount: nr,
      clientPageCount: St,
      pageSize: ut,
      setLimitState: Rt,
      setScrollTop: Pn,
      compact: it,
      expanded: ke,
      markup: vt
    }
  );
}
Ic.Column = Ar;
function Oc(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function Dc(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function Rs({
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
  const { theme: x } = pe(), b = Pt(u), w = Oc(x, { component: n, darkComponent: r }), f = s != null || l != null, _ = f ? { width: s, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (w)
    return /* @__PURE__ */ i(
      w,
      {
        className: S("dmc-icon"),
        "data-dmc-size": f ? void 0 : b,
        style: H(_, c),
        "aria-hidden": o ? void 0 : !0,
        role: o ? "img" : void 0,
        "aria-label": o || void 0,
        ...m
      }
    );
  const k = Dc(x, { src: e, darkSrc: t });
  return k ? /* @__PURE__ */ i(
    "img",
    {
      src: k,
      alt: o,
      width: s,
      height: l,
      className: S("dmc-icon"),
      "data-dmc-size": f ? void 0 : b,
      style: H(_, c),
      ...m
    }
  ) : null;
}
const Ko = vr({ animate: !1 });
function Fc() {
  return _r(Ko);
}
const Lr = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, Yo = "transform 0.6s ease, opacity 0.6s ease", zc = {
  transform: "translateX(100%)",
  opacity: 0.92
}, Bc = {
  transform: "translateX(0)",
  opacity: 1,
  transition: Yo
};
function Ir(e) {
  const [t, n] = A(!e);
  return ye(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const o = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(o);
  }, [e]), e ? t ? Bc : { ...zc, transition: Yo } : null;
}
function Uo({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = pe();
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
Uo.__DMC_LAYOUT_PART = "header";
function Vo({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = pe();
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
Vo.__DMC_LAYOUT_PART = "footer";
function Go({ children: e, style: t, className: n, animate: r, ...o }) {
  const { colors: c } = pe(), { animate: s } = Fc(), u = Ir(r ?? s);
  return /* @__PURE__ */ i(
    "main",
    {
      className: S("dmc-layout-content", "dmc-ui-layout", n),
      style: H(
        Lr,
        { color: c.textPrimary },
        u,
        t
      ),
      ...o,
      children: e
    }
  );
}
Go.__DMC_LAYOUT_PART = "content";
const $c = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function Rc(e) {
  return $c[e];
}
function Or(e) {
  return e.type;
}
function Hc(e) {
  return bt(e) ? Or(e).__DMC_LAYOUT_PART != null : !1;
}
function Wc(e) {
  return bt(e) ? Or(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function jc(e) {
  return kr.toArray(e).some((t) => Hc(t) || Wc(t));
}
function Kc(e) {
  return kr.toArray(e).some((t) => bt(t) ? Or(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function io(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function Yc({
  collapsed: e,
  reverseArrow: t,
  onClick: n
}) {
  const { colors: r } = pe(), o = t ? !e : e;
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
function Uc(e, t) {
  const [n, r] = A(!1);
  return ye(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const c = `(max-width: ${Rc(e) - 1}px)`, s = window.matchMedia(c), l = (m) => {
      r(m), t == null || t(m);
    };
    l(s.matches);
    const u = (m) => {
      l(m.matches);
    };
    return s.addEventListener("change", u), () => s.removeEventListener("change", u);
  }, [e, t]), n;
}
function qo({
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
  style: b,
  className: w,
  onCollapse: f,
  onBreakpoint: _,
  ...k
}) {
  const { colors: T } = pe(), M = Uc(m, _), L = o !== void 0, [B, I] = A(c), C = ae(M), R = L ? o : B, g = M || R;
  ye(() => {
    const W = C.current;
    M && !W ? f == null || f(!0, "responsive") : !M && W && !L && (I(c), f == null || f(c, "responsive")), C.current = M;
  }, [M, L, c, f]);
  const U = J(
    (W, Te) => {
      L || I(W), f == null || f(W, Te);
    },
    [L, f]
  ), ne = (W) => {
    W.stopPropagation(), !M && U(!R, "clickTrigger");
  }, V = io(t, 200), q = io(n, 80), ee = g && (n === 0 || q === "0px"), Ie = u === null ? null : u ?? /* @__PURE__ */ i(
    Yc,
    {
      collapsed: g,
      reverseArrow: s,
      onClick: ne
    }
  );
  return /* @__PURE__ */ h(
    "aside",
    {
      className: S(
        "dmc-layout-sider",
        g ? "dmc-layout-sider--collapsed" : void 0,
        s ? "dmc-layout-sider--reverse" : void 0,
        ee ? "dmc-layout-sider--zero-width" : void 0,
        w
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": g ? "true" : "false",
      style: H(
        {
          width: g ? q : V,
          flexBasis: g ? q : V,
          color: T.textPrimary
        },
        b
      ),
      ...k,
      children: [
        /* @__PURE__ */ i("div", { className: "dmc-layout-sider-children", children: e }),
        r && Ie && !ee ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-trigger", children: Ie }) : null,
        r && Ie && ee ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-zero-trigger", style: x, children: Ie }) : null
      ]
    }
  );
}
qo.__DMC_LAYOUT_PART = "sider";
const Vc = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function Gc({
  children: e,
  outlet: t,
  style: n,
  animate: r = !1,
  className: o,
  ...c
}) {
  const s = Ir(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-ui-layout", o),
      style: H(Lr, s, n),
      ...c,
      children: l
    }
  );
}
function qc({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: o,
  animate: c = !1,
  className: s,
  ...l
}) {
  const u = Ir(c), m = n !== void 0 ? n : e;
  return /* @__PURE__ */ h("div", { className: S("dmc-ui-layout-shell", s), style: r, ...l, children: [
    /* @__PURE__ */ i("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ i(
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: H(Lr, u, o),
        children: m
      }
    )
  ] });
}
function Xc({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: o,
  ...c
}) {
  const s = r ?? Kc(e);
  return /* @__PURE__ */ i(Ko.Provider, { value: { animate: n }, children: /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-layout", s ? "dmc-layout--has-sider" : void 0, o),
      style: H(Vc, t),
      ...c,
      children: e
    }
  ) });
}
function Xo({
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
    qc,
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
  ) : jc(e) ? /* @__PURE__ */ i(
    Xc,
    {
      animate: c,
      hasSider: s,
      style: r,
      className: l,
      ...u,
      children: e
    }
  ) : /* @__PURE__ */ i(
    Gc,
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
Xo.__DMC_LAYOUT_ROOT = !0;
const Hs = Object.assign(Xo, {
  Header: Uo,
  Sider: qo,
  Content: Go,
  Footer: Vo
}), Jc = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function Ws({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ i("div", { style: H(Jc, t), ...n, children: e });
}
function Jo(e) {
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
const Zc = 4.5, Qc = 3;
function Zo(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function es(e) {
  const t = e.type ?? "info", { notification: n } = Y.getConfigSnapshot();
  return {
    title: e.title,
    children: e.message,
    color: Jo(t),
    closable: !0,
    icon: e.icon,
    action: e.actions,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null ? !0 : void 0,
    life: Zo(
      e.duration ?? n.duration,
      Zc,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function ts(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = Y.getConfigSnapshot();
  return {
    children: e.content,
    color: Jo(t),
    loading: n,
    sticky: n,
    icon: e.icon,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null && !n ? !0 : void 0,
    life: Zo(
      e.duration ?? r.duration,
      Qc,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const ns = { destroy: () => {
} };
function rs(e) {
  return { placement: e.placement, key: e.key };
}
function Qo() {
  const e = (n) => {
    const r = ts(n), o = rs(n), c = Y.getConfigSnapshot().message.maxCount ?? Er;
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
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? ns,
    config: (n) => {
      Y.patchMessageConfig(n);
    },
    destroy: (n) => {
      Y.destroyMessage(n);
    }
  };
}
const js = Qo();
function Ks() {
  return pt(() => Qo(), []);
}
const lr = /* @__PURE__ */ new Map(), ao = 3e3;
function os(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = lr.get(e);
  return n != null && t - n < ao ? !1 : (lr.set(e, t), setTimeout(() => {
    lr.delete(e);
  }, ao), !0);
}
function ei(e) {
  !e.key && !os(e.message) || Y.pushNotification(es(e), {
    placement: e.placement,
    key: e.key
  });
}
function Zt(e, t, n, r) {
  ei({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const is = {
  /** Как antd `notification.open`. */
  open: (e) => {
    ei(e);
  },
  error: (e, t, n) => {
    Zt("error", e, t, n);
  },
  success: (e, t, n) => {
    Zt("success", e, t, n);
  },
  info: (e, t, n) => {
    Zt("info", e, t, n);
  },
  warning: (e, t, n) => {
    Zt("warning", e, t, n);
  },
  /** Алиас lk-client. */
  danger: (e, t, n) => {
    Zt("warning", e, t, n);
  },
  /** Алиас lk-client (= `info`). */
  alert: (e, t, n) => {
    Zt("info", e, t, n);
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
function Ys() {
  return is;
}
function co(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function as({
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
  border: b = !1,
  style: w
}) {
  const f = co(n), _ = co(r);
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
        b ? "dmc-progress-bar--border" : void 0,
        t
      ),
      style: { height: m, ...w },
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
function so(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function cs({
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
  style: b
}) {
  const w = wn().replace(/:/g, ""), f = l > 0 ? l : 128, _ = u > 0 ? u : 5, k = f / 2 - _ / 2, T = 2 * Math.PI * k, M = so(n), L = so(r), B = (100 - M) / 100 * T, I = (100 - L) / 100 * T, C = k / (1 - _ / f) * 2, R = _ / f * C, g = m ? "-" : "";
  return /* @__PURE__ */ h(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": s ? void 0 : M,
      style: { width: C, height: C, ...b },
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
              /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ h("linearGradient", { id: w || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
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
                  strokeWidth: R,
                  strokeDasharray: T,
                  strokeDashoffset: g + (s ? 0 : I)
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
                  strokeWidth: R,
                  strokeDasharray: T,
                  strokeDashoffset: g + B,
                  style: o === "gradient" ? { stroke: `url(#${w || "dmc-progress-gradient"})` } : void 0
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
function Us({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ i(cs, { ...t }) : /* @__PURE__ */ i(as, { ...t });
}
function ss({ name: e, active: t, action: n }) {
  const [r, o] = A(!1), [c, s] = A(!1), l = r || c, u = (m) => {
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
function Vs({ items: e, style: t, size: n }) {
  const r = Pt(n);
  return /* @__PURE__ */ i(
    "div",
    {
      className: S("dmc-radio-btn"),
      "data-dmc-size": r,
      style: H(t),
      children: e == null ? void 0 : e.map((o) => /* @__PURE__ */ i(ss, { name: o.name, active: o.active, action: o.action }, o.name))
    }
  );
}
const ls = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0
}, ds = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexShrink: 0
}, us = {
  margin: 0,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.3
};
function fs({
  title: e,
  titleId: t,
  toolbar: n,
  toolbarWrap: r = !0,
  style: o
}) {
  const { colors: c } = pe(), s = H(us, { color: c.mastBlue });
  return /* @__PURE__ */ h("header", { style: H(ls, o), children: [
    /* @__PURE__ */ i("h2", { id: t, style: s, children: e }),
    n ? r ? /* @__PURE__ */ i("div", { style: ds, children: n }) : n : null
  ] });
}
const ms = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 36,
  height: 36,
  padding: 0,
  borderRadius: 6,
  cursor: "pointer",
  transition: "border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease"
}, ps = { outline: "none" };
function Gs({ onClick: e, title: t = "Закрыть", style: n }) {
  const { colors: r } = pe(), [o, c] = A(!1), [s, l] = A(!1), u = o || s;
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      title: t,
      "aria-label": t,
      onClick: e,
      style: H(
        ms,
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
        s && ps,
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
const hs = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  flex: 1,
  minHeight: 0
}, gs = {
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minHeight: 0,
  gap: 16,
  width: "100%"
}, bs = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  justifyContent: "flex-end",
  width: "100%",
  marginTop: 16
}, ys = {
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
function qs({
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
  rootStyle: b,
  usePortal: w = !0,
  closeOnBackdrop: f = !0
}) {
  const { colors: _ } = pe(), [k, T] = A(!1);
  if (ye(() => {
    if (!e) {
      T(!1);
      return;
    }
    const C = requestAnimationFrame(() => T(!0));
    return () => cancelAnimationFrame(C);
  }, [e]), ye(() => {
    if (!e)
      return;
    const C = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = C;
    };
  }, [e]), ye(() => {
    if (!e || !t)
      return;
    const C = (R) => {
      R.key === "Escape" && t();
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [e, t]), !e)
    return null;
  const M = (C) => {
    f && t && C.target === C.currentTarget && t();
  }, L = o ?? c, B = {
    transform: k ? "translateX(0)" : "translateX(100%)",
    opacity: k ? 1 : 0.92
  }, I = /* @__PURE__ */ i(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": r,
      onClick: M,
      style: H(
        ys,
        { background: _.bgCard, color: _.textPrimary },
        B,
        u != null && { width: u },
        b
      ),
      children: /* @__PURE__ */ h(
        "div",
        {
          style: H(hs, x),
          onClick: (C) => C.stopPropagation(),
          children: [
            /* @__PURE__ */ h(
              "section",
              {
                style: H(gs, m),
                "aria-labelledby": r,
                children: [
                  n ? /* @__PURE__ */ i(
                    fs,
                    {
                      title: n,
                      titleId: r,
                      toolbar: L
                    }
                  ) : null,
                  s
                ]
              }
            ),
            l ? /* @__PURE__ */ i("div", { style: bs, children: l }) : null
          ]
        }
      )
    }
  );
  return w ? ho(I, document.body) : I;
}
function Xs({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    Re,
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
function Js({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    Re,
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
function Wn({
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
function Zs({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ h(
    Re,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ i("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ i(Wn, { x: 25, y: 25, opacity: "0.9", begin: "0s" }),
        /* @__PURE__ */ i(Wn, { x: 75, y: 25, opacity: "0.8", begin: "0.1s" }),
        /* @__PURE__ */ i(Wn, { x: 25, y: 75, opacity: "0.7", begin: "0.3s" }),
        /* @__PURE__ */ i(Wn, { x: 75, y: 75, opacity: "0.6", begin: "0.2s" })
      ]
    }
  );
}
const vs = [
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
function Qs({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Re,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: vs.map(([r, o, c, s]) => /* @__PURE__ */ i("circle", { cx: r, cy: o, r: "12.5", fillOpacity: s, children: /* @__PURE__ */ i(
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
function el({ size: e = "1em", color: t, className: n }) {
  const r = wn().replace(/:/g, ""), o = `${r}-hourglass-clip1`, c = `${r}-hourglass-clip2`;
  return /* @__PURE__ */ i(
    Re,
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
function tl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Re,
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
function nl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Re,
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
function rl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Re,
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
function ol({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    Re,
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
const _n = {}, Gn = /* @__PURE__ */ new Map(), hr = /* @__PURE__ */ new Set();
let ti = 0;
function lo(e) {
  const t = Gn.get(e);
  if (t)
    for (const n of t)
      n();
}
function uo() {
  ti += 1;
  for (const e of hr)
    e();
}
const et = {
  subscribe(e, t) {
    let n = Gn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Gn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Gn.delete(e);
    };
  },
  subscribeVersion(e) {
    return hr.add(e), () => {
      hr.delete(e);
    };
  },
  getVersion() {
    return ti;
  },
  getSlot(e) {
    var t;
    return (t = _n[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const o = _n[e];
    o && o.owner === r && o.key === n || (_n[e] = { node: t, key: n, owner: r }, lo(e), uo());
  },
  unregister(e, t) {
    const n = _n[e];
    !n || n.owner !== t || (delete _n[e], lo(e), uo());
  }
};
function ni(e) {
  const t = J(
    (r) => et.subscribe(e, r),
    [e]
  ), n = J(() => et.getSlot(e), [e]);
  return an(t, n, n);
}
function xs() {
  return an(
    et.subscribeVersion,
    et.getVersion,
    et.getVersion
  );
}
const _s = 3;
function gr(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function br(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function ri(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    br(r) || (n += `${r}=${gr(e[r])};`);
  return n;
}
function ks(e, t) {
  const n = Object.keys(e).filter((o) => !br(o)), r = Object.keys(t).filter((o) => !br(o));
  if (n.length !== r.length) return !1;
  for (const o of r) {
    if (!Object.hasOwn(e, o)) return !1;
    const c = e[o], s = t[o];
    if (c !== s && gr(c) !== gr(s))
      return !1;
  }
  return !0;
}
function yr(e, t = 0) {
  if (t > _s) return "[deep]";
  if (e == null || typeof e == "boolean") return "";
  if (typeof e == "string" || typeof e == "number") return String(e);
  if (Array.isArray(e)) {
    let n = "";
    for (const r of e)
      n += `${yr(r, t + 1)}|`;
    return n;
  }
  if (bt(e)) {
    const n = e, r = n.type;
    let o = "Component";
    if (typeof r == "string") o = r;
    else if (typeof r == "function") {
      const c = r;
      o = c.displayName || c.name || "Component";
    }
    return `${o}:${ri(n.props)}>${yr(n.props.children, t + 1)}`;
  }
  return "?";
}
function Dr(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ i(At, { slot: e, children: n });
  };
}
function At({ slot: e = "default", children: t, ...n }) {
  const r = wn(), o = ae({ node: void 0, key: "" }), c = ae({
    snapshot: {},
    token: ""
  });
  let s;
  o.current.node === t ? s = o.current.key : (s = yr(t), o.current = { node: t, key: s });
  let l = c.current.token;
  ks(c.current.snapshot, n) || (l = ri(n), c.current = { snapshot: n, token: l });
  const u = `${l}#${s}`, m = ae(n);
  m.current = n;
  const x = ae(t);
  return x.current = t, rn(() => () => {
    et.unregister(e, r);
  }, [e, r]), rn(() => {
    const b = x.current, w = bt(b) ? xr(b, { key: r, ...m.current }) : b;
    et.register(e, w, u, r);
  }, [e, u, r]), null;
}
At.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const o = ni(e) ?? t;
  return typeof o == "function" ? o(n) : bt(o) ? Object.keys(n).length === 0 ? o : xr(o, { ...n, key: o.key }) : /* @__PURE__ */ i(Sn, { children: o });
};
At.use = () => (xs(), {
  get: (e) => et.getSlot(e),
  has: (e) => et.getSlot(e) != null
});
At.Has = ({ name: e, children: t }) => ni(e) ? t : null;
At.Title = Dr("title");
At.Header = Dr("header");
At.Footer = Dr("footer");
const oi = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function Ss(e) {
  return Object.hasOwn(oi, e) ? e : "span";
}
function il({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: o,
  fz: c,
  style: s,
  ...l
}) {
  const u = Ss(t), { tag: m } = oi[u];
  return /* @__PURE__ */ i(
    ce,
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
function al({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = ma,
  disabled: o = !1,
  style: c,
  id: s
}) {
  const { theme: l, setTheme: u } = pe(), m = e ?? l, x = e !== void 0 && t !== void 0, b = s ?? wn();
  return /* @__PURE__ */ h("label", { htmlFor: b, className: "dmc-theme-select", children: [
    n ? /* @__PURE__ */ i("span", { className: "dmc-theme-select-label", children: n }) : null,
    /* @__PURE__ */ i(
      "select",
      {
        id: b,
        value: m,
        onChange: (f) => {
          const _ = f.target.value;
          if (x) {
            t(_);
            return;
          }
          u(_);
        },
        disabled: o,
        "aria-label": n || "Выбор темы",
        className: "dmc-theme-select-control",
        style: H(c),
        children: r.map(({ value: f, label: _ }) => /* @__PURE__ */ i("option", { value: f, children: _ }, f))
      }
    )
  ] });
}
function cl({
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
  const b = Pt(s);
  if (n === "text")
    return t ? /* @__PURE__ */ i("span", { className: S("dmc-toggle", "dmc-toggle--text"), "data-dmc-size": b, style: c, children: /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const w = (f) => {
    f.preventDefault(), !l && (r == null || r(f), o == null || o(!e));
  };
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: S("dmc-toggle"),
      "data-dmc-size": b,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: H(c),
      onClick: w,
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
  Es as Alert,
  Yi as Box,
  Qe as Button,
  Ps as Container,
  Zr as DATA_TABLE_BREAKPOINTS,
  Ic as DataTable,
  Ar as DataTableColumn,
  Do as FONT_SCALE,
  Ja as GROUPED_INDENT_STEP,
  jo as INPUT_NATIVE_TYPE,
  Rs as Icon,
  oo as Input,
  Ds as LEGACY_M_TOKENS,
  Ls as LIGHT_GREY,
  Hs as Layout,
  As as MAST_BLUE,
  Bo as MIN_COLUMN_WIDTH,
  Ws as Main,
  v as MarkupTable,
  Ia as Message,
  Da as Notification,
  Us as Progress,
  as as ProgressBar,
  cs as ProgressCircle,
  Vs as RadioBtn,
  Oo as SIZE_KEYS,
  qs as SideDrawer,
  Gs as SideDrawerCloseButton,
  fs as SiteModalHeader,
  Nr as Spinner,
  Re as SpinnerBase,
  Xs as SpinnerClock,
  Js as SpinnerComment,
  Zs as SpinnerCube,
  Qs as SpinnerGrid,
  el as SpinnerHourglass,
  tl as SpinnerIos,
  nl as SpinnerOval,
  rl as SpinnerPie,
  ol as SpinnerRadio,
  ma as THEME_OPTIONS,
  At as Template,
  il as Text,
  Is as ThemeProvider,
  al as ThemeSelect,
  cl as Toggle,
  Ya as applyColumnResizePair,
  $a as breakpointQuery,
  on as cellText,
  Ra as collectLeaves,
  Fo as collectSegments,
  Rn as compareDraft,
  Io as controlSizes,
  ac as createTableStorage,
  Ka as dataColumnsSpan,
  zo as dataSegmentsWithoutActions,
  qa as filterRows,
  Fs as getFontScale,
  pa as getThemeColors,
  pr as groupNodes,
  ec as groupedIndentPx,
  Qa as groupedIndentSteps,
  Za as groupedInlineLayout,
  ht as headerText,
  en as leafNodes,
  H as mergeStyle,
  js as message,
  $s as nestedExpandLayout,
  ic as nextSortRules,
  is as notification,
  Wa as orderLeaves,
  Qr as orderSegments,
  tc as paginateRows,
  ja as partitionActionLeaves,
  Ha as presentSegments,
  Ro as readColumns,
  Jt as readStored,
  Xa as resolveGroupedPresentation,
  Oc as resolveIconComponent,
  Dc as resolveIconSrc,
  Pt as resolveSize,
  Os as rootMetrics,
  zs as scalePx,
  Vn as segmentSpan,
  oc as sortRows,
  tn as themes,
  Ua as toCsv,
  Bs as tokens,
  Ks as useMessage,
  Ys as useNotification,
  pe as useTheme,
  nc as windowRows
};
