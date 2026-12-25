import { jsx as o, jsxs as b, Fragment as zt } from "react/jsx-runtime";
import { useState as E, useRef as oe, useCallback as se, useEffect as me, createContext as wn, Fragment as Mo, isValidElement as Tt, cloneElement as Nr, createElement as Mi, useContext as ln, forwardRef as Le, useSyncExternalStore as Ht, useId as Nt, useLayoutEffect as nt, useMemo as tt, Children as Mr } from "react";
import { createPortal as Cr } from "react-dom";
function Er({
  ratio: e,
  color: t,
  trackClassName: n,
  barClassName: r
}) {
  return /* @__PURE__ */ o("div", { className: n, "aria-hidden": "true", children: /* @__PURE__ */ o(
    "div",
    {
      className: r,
      "data-color": t,
      style: { width: `${Math.max(0, Math.min(1, e)) * 100}%` }
    }
  ) });
}
function Pr({
  color: e,
  size: t = 20
}) {
  switch (e) {
    case "success":
      return /* @__PURE__ */ b("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ o("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ o(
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
      return /* @__PURE__ */ b("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ o("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ o("path", { d: "M7 7l6 6M13 7l-6 6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
    case "warning":
      return /* @__PURE__ */ b("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: "M10 3.5 17.5 16H2.5L10 3.5z",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ o("path", { d: "M10 8v4M10 14.5h.01", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
    case "secondary":
    case "primary":
    default:
      return /* @__PURE__ */ b("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ o("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ o("path", { d: "M10 9v5M10 6.5h.01", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
  }
}
function Lr({
  life: e,
  sticky: t = !1,
  pauseOnHover: n = !1,
  showProgress: r = !1,
  onDismiss: i
}) {
  const [c, s] = E(!0), [l, u] = E(1), f = oe(0), y = oe(null), m = oe(null), p = oe(0), h = oe(!1), N = se(() => {
    s(!1), i();
  }, [i]), S = se(() => {
    y.current != null && (window.clearTimeout(y.current), y.current = null), m.current = null;
  }, []), x = se(
    (g) => {
      if (S(), g <= 0) {
        N();
        return;
      }
      f.current = g, p.current = e ?? g, m.current = Date.now() + g, y.current = window.setTimeout(() => {
        N();
      }, g);
    },
    [S, N, e]
  );
  me(() => {
    if (!(t || e == null || e <= 0))
      return f.current = e, p.current = e, x(e), () => {
        S();
      };
  }, [S, e, x, t]), me(() => {
    if (!r || t || e == null || e <= 0 || h.current)
      return;
    let g = 0;
    const O = () => {
      const L = m.current, B = p.current;
      if (L == null || B <= 0)
        return;
      const P = Math.max(0, L - Date.now());
      u(P / B), P > 0 && (g = window.requestAnimationFrame(O));
    };
    return g = window.requestAnimationFrame(O), () => {
      window.cancelAnimationFrame(g);
    };
  }, [e, r, t]);
  const A = se(() => {
    !n || t || e == null || e <= 0 || (h.current = !0, m.current != null && (f.current = Math.max(0, m.current - Date.now())), S());
  }, [S, e, n, t]), D = se(() => {
    !n || t || e == null || e <= 0 || (h.current = !1, x(f.current));
  }, [e, n, x, t]), $ = r && e != null && e > 0 && !t;
  return {
    visible: c,
    dismiss: N,
    progressRatio: l,
    handlePause: A,
    handleResume: D,
    showProgressBar: $
  };
}
const Ci = {}.hasOwnProperty;
function Ei(e) {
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
    Ci.call(e, n) && e[n] && (t = Co(t, n));
  return t;
}
function Co(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function k(...e) {
  return e.reduce(
    (t, n) => Co(t, Ei(n)),
    ""
  );
}
function q(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
function st({
  children: e,
  className: t,
  size: n = "1em",
  color: r,
  viewBox: i = "0 0 100 100",
  style: c,
  ...s
}) {
  return /* @__PURE__ */ o(
    "svg",
    {
      ...s,
      className: k("dmc-spinner", r ? `dmc-spinner--${r}` : void 0, t),
      width: n,
      height: n,
      viewBox: i,
      xmlns: "http://www.w3.org/2000/svg",
      role: "status",
      "aria-hidden": s["aria-label"] || s["aria-labelledby"] ? void 0 : !0,
      style: c,
      children: e
    }
  );
}
function Ir({ size: e = "1em", thickness: t = 5, color: n, className: r }) {
  return /* @__PURE__ */ o(
    st,
    {
      className: k("dmc-spinner--mat", r),
      size: e,
      color: n,
      viewBox: "25 25 50 50",
      children: /* @__PURE__ */ o(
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
function Pi({
  onClick: e,
  label: t
}) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: "dmc-alert__close-btn",
      "aria-label": t,
      title: t,
      onClick: e,
      children: /* @__PURE__ */ o("svg", { width: "14", height: "14", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ o(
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
function el({
  title: e,
  children: t,
  color: n = "primary",
  variant: r = "tonal",
  icon: i,
  showIcon: c,
  action: s,
  banner: l = !1,
  closable: u = !1,
  onClose: f,
  onClick: y,
  life: m,
  sticky: p = !1,
  loading: h = !1,
  pauseOnHover: N = !1,
  showProgress: S = !1,
  style: x
}) {
  const A = se(() => {
    f == null || f();
  }, [f]), { visible: D, dismiss: $, progressRatio: g, handlePause: O, handleResume: L, showProgressBar: B } = Lr({
    life: m,
    sticky: p,
    pauseOnHover: N,
    showProgress: S,
    onDismiss: A
  });
  if (!D)
    return null;
  const P = c ?? !!l, Q = t ?? null, pe = h ? /* @__PURE__ */ o(Ir, { size: 18, thickness: 4 }) : i || (P ? /* @__PURE__ */ o(Pr, { color: n }) : null);
  return /* @__PURE__ */ b(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: k(
        "dmc-alert",
        l ? "dmc-alert--banner" : void 0,
        B ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": n,
      "data-variant": r,
      style: q(x, y ? { cursor: "pointer" } : void 0),
      onClick: y,
      onMouseEnter: O,
      onMouseLeave: L,
      children: [
        pe ? /* @__PURE__ */ o("div", { className: "dmc-alert__icon", children: pe }) : null,
        /* @__PURE__ */ b("div", { className: "dmc-alert__body", children: [
          e ? /* @__PURE__ */ o("div", { className: "dmc-alert__title", children: e }) : null,
          Q ? /* @__PURE__ */ o("div", { className: "dmc-alert__description", children: Q }) : null,
          s ? /* @__PURE__ */ o(
            "div",
            {
              className: "dmc-alert__action",
              onClick: (V) => {
                V.stopPropagation();
              },
              children: s
            }
          ) : null
        ] }),
        u ? /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-alert__close",
            onClick: (V) => {
              V.stopPropagation();
            },
            children: /* @__PURE__ */ o(Pi, { label: "Закрыть", onClick: () => $() })
          }
        ) : null,
        B ? /* @__PURE__ */ o(
          Er,
          {
            ratio: g,
            color: n,
            trackClassName: "dmc-alert__progress-track",
            barClassName: "dmc-alert__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function Eo({ as: e, to: t }) {
  return t ? "a" : e;
}
const Li = {
  render: Eo
}, Ii = wn(Li);
function Ai(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Oi(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function Gn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Xr(e) {
  if (typeof e == "string" || typeof e == "number" || Gn(e))
    return e;
}
function Gr(e) {
  return Gn(e) ? e : void 0;
}
function Di() {
  return ln(Ii);
}
function Fi(e) {
  const t = e, n = Le(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function $i(e, t, n, r) {
  return typeof e != "function" ? e : Oi(t) ? (i) => e({ ...i, ...Gn(n) ? n : {} }, r) : e(Gn(n) ? n : {}, r);
}
function Po(e, t, n) {
  const r = Di(), i = r.render ?? Eo, c = {
    ...Ai(r),
    ...t,
    as: i(t)
  }, s = c.as, l = c.children, u = c.if, f = { ...c };
  if (delete f.as, delete f.children, delete f.if, delete f.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const y = s === void 0 ? e : s;
  if (!y)
    return null;
  const m = { ...f };
  for (const h of ["className", "style"])
    h in f && f[h] && typeof f[h] == "function" && (m[h] = $i(f[h], y, n, f));
  m["aria-labelledby"] && m["aria-labelledby"] === m.id && delete m["aria-labelledby"];
  const p = typeof l == "function" ? l(n) : l;
  if (y === Mo) {
    if (!Tt(p))
      return p;
    const h = p.props ?? {}, N = Xr(
      typeof h.className == "function" ? h.className(n, m.className) : h.className
    ), S = Gr(
      typeof h.style == "function" ? h.style(n, m.style) : h.style
    ), x = Gr(m.style), A = k(N, Xr(m.className)), D = { ...S, ...x }, { className: $, style: g, ...O } = m, L = { ...O };
    return A && (L.className = A), Object.keys(D).length > 0 && (L.style = D), Nr(p, L);
  }
  return Mi(y, m, p);
}
Po.displayName = "internal/render";
const Bi = "_side_1icj5_1", Ri = {
  side: Bi
}, Qn = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], zi = /* @__PURE__ */ new Set([
  "base",
  ...Qn.map((e) => e.key)
]), qn = {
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
}, Jn = {
  primary: "color-primary",
  secondary: "color-secondary",
  success: "color-success",
  warning: "color-warning",
  error: "color-error",
  surface: "color-surface"
}, Lo = {
  base: "base",
  xs: "xs",
  s: "s",
  m: "m",
  l: "l",
  xl: "xl"
}, Io = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Ao = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), Hi = /* @__PURE__ */ new Set([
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
function Zr() {
  const e = /* @__PURE__ */ new Set();
  if (typeof window > "u" || typeof window.matchMedia != "function")
    return e;
  for (const t of Qn)
    window.matchMedia(t.query).matches && e.add(t.key);
  return e;
}
function Ki() {
  const [e, t] = E(Zr);
  return me(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const n = Qn.map((i) => window.matchMedia(i.query)), r = () => {
      const i = Zr();
      t((c) => c.size === i.size && [...i].every((s) => c.has(s)) ? c : i);
    };
    return n.forEach((i) => i.addEventListener("change", r)), r(), () => {
      n.forEach((i) => i.removeEventListener("change", r));
    };
  }, []), e;
}
function Oo(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => zi.has(t));
}
function Wi(e, t) {
  if (!Oo(e))
    return e;
  for (const n of Qn) {
    const r = e[n.key];
    if (t.has(n.key) && r != null)
      return r;
  }
  return e.base;
}
function $n(e, t) {
  return `var(--dmc-${t ? `${t}-` : ""}${e})`;
}
function Yi(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in qr)
    return qr[t];
  if (e === "justify" && t in Jr)
    return Jr[t];
  if ((e === "bg" || e === "c") && t in Jn)
    return $n(Jn[t], n);
  if (t in Lo) {
    if (Io.has(e))
      return $n("padding", n);
    if (Ao.has(e))
      return $n("margin", n);
    if (e === "bd")
      return $n("border-radius", n);
  }
  return t;
}
function ji(e, t, n) {
  const r = Yi(e, t, n);
  if (!(r == null || r === !1))
    return typeof r == "number" && Hi.has(e) ? `${r}px` : String(r);
}
const Ui = {
  primary: "bg-dmc-primary",
  secondary: "bg-dmc-secondary",
  success: "bg-dmc-success",
  warning: "bg-dmc-warning",
  error: "bg-dmc-error",
  surface: "bg-dmc-surface"
}, Vi = {
  primary: "text-dmc-primary",
  secondary: "text-dmc-secondary",
  success: "text-dmc-success",
  warning: "text-dmc-warning",
  error: "text-dmc-error",
  surface: "text-dmc-surface"
}, Xi = {
  primary: "bg-[var(--dmc-button-color-primary)]",
  secondary: "bg-[var(--dmc-button-color-secondary)]",
  success: "bg-[var(--dmc-button-color-success)]",
  warning: "bg-[var(--dmc-button-color-warning)]",
  error: "bg-[var(--dmc-button-color-error)]",
  surface: "bg-[var(--dmc-button-color-surface)]"
}, Gi = {
  primary: "text-[var(--dmc-button-color-primary)]",
  secondary: "text-[var(--dmc-button-color-secondary)]",
  success: "text-[var(--dmc-button-color-success)]",
  warning: "text-[var(--dmc-button-color-warning)]",
  error: "text-[var(--dmc-button-color-error)]",
  surface: "text-[var(--dmc-button-color-surface)]"
}, qi = {
  p: "p-[var(--dmc-padding)]",
  px: "px-[var(--dmc-padding)]",
  py: "py-[var(--dmc-padding)]",
  pt: "pt-[var(--dmc-padding)]",
  pr: "pr-[var(--dmc-padding)]",
  pb: "pb-[var(--dmc-padding)]",
  pl: "pl-[var(--dmc-padding)]"
}, Ji = {
  p: "p-[var(--dmc-button-padding)]",
  px: "px-[var(--dmc-button-padding)]",
  py: "py-[var(--dmc-button-padding)]",
  pt: "pt-[var(--dmc-button-padding)]",
  pr: "pr-[var(--dmc-button-padding)]",
  pb: "pb-[var(--dmc-button-padding)]",
  pl: "pl-[var(--dmc-button-padding)]"
}, Zi = {
  m: "m-[var(--dmc-margin)]",
  mx: "mx-[var(--dmc-margin)]",
  my: "my-[var(--dmc-margin)]",
  mt: "mt-[var(--dmc-margin)]",
  mr: "mr-[var(--dmc-margin)]",
  mb: "mb-[var(--dmc-margin)]",
  ml: "ml-[var(--dmc-margin)]"
}, Qi = {
  m: "m-[var(--dmc-button-margin)]",
  mx: "mx-[var(--dmc-button-margin)]",
  my: "my-[var(--dmc-button-margin)]",
  mt: "mt-[var(--dmc-button-margin)]",
  mr: "mr-[var(--dmc-button-margin)]",
  mb: "mb-[var(--dmc-button-margin)]",
  ml: "ml-[var(--dmc-button-margin)]"
};
function ea(e, t, n) {
  if (typeof t == "string") {
    if (e === "c" && t === "var(--dmc-color-text-primary)")
      return "text-dmc-text-primary";
    if (e === "bd" && t === "1px solid var(--dmc-color-border)")
      return "border border-solid border-dmc-border";
    if (e === "bg" && t in Jn) {
      if (!n) return Ui[t];
      if (n === "button") return Xi[t];
    }
    if (e === "c" && t in Jn) {
      if (!n) return Vi[t];
      if (n === "button") return Gi[t];
    }
    if (t in Lo) {
      if (Io.has(e)) {
        if (!n) return qi[e];
        if (n === "button") return Ji[e];
      }
      if (Ao.has(e)) {
        if (!n) return Zi[e];
        if (n === "button") return Qi[e];
      }
      if (e === "bd") {
        if (!n) return "[border:var(--dmc-border-radius)]";
        if (n === "button") return "[border:var(--dmc-button-border-radius)]";
      }
    }
  }
}
function ta(e, t, n) {
  const r = {}, i = [];
  for (const c of Object.keys(qn)) {
    if (!(c in e))
      continue;
    const s = Wi(e[c], t), l = ea(c, s, n);
    if (l) {
      i.push(l);
      continue;
    }
    const u = ji(c, s, n);
    u != null && (r[qn[c]] = u);
  }
  return { style: r, classNames: i };
}
const na = /* @__PURE__ */ new Set();
function ra(e) {
  const t = e;
  for (const n of Object.keys(qn))
    if (n in t && Oo(t[n]))
      return !0;
  return !1;
}
function Do(e, t, n, r, i, c, s) {
  const l = {};
  for (const m of Object.keys(t))
    m in qn || (l[m] = t[m]);
  const { style: u, classNames: f } = ta(t, c, s), y = k(
    typeof l.className == "string" ? l.className : void 0,
    ...f
  );
  return Po(e ?? "div", {
    ...l,
    className: y || void 0,
    style: { ...u, ...n },
    children: r,
    ref: i
  });
}
const oa = Le(function({ as: t, style: n, children: r, prefix: i, ...c }, s) {
  return Do(t, c, n, r, s, na, i);
}), ia = Le(function({ as: t, style: n, children: r, prefix: i, ...c }, s) {
  const l = Ki();
  return Do(t, c, n, r, s, l, i);
}), Pe = Le(function(t, n) {
  return ra(t) ? /* @__PURE__ */ o(ia, { ...t, ref: n }) : /* @__PURE__ */ o(oa, { ...t, ref: n });
});
Pe.displayName = "internal/Unstyled";
const aa = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function sa({
  dense: e,
  size: t,
  noPadding: n
}) {
  let r = "8px 12px", i = 12, c, s;
  if (e && (r = "4px 8px", i = 8), t) {
    const l = aa[t];
    r = l.p, i = l.gap, c = l.fz, s = l.lh;
  }
  return n && (r = 0, i = 0), { p: r, gap: i, fz: c, lh: s };
}
function Qr(e) {
  return e ? /* @__PURE__ */ o(
    Pe,
    {
      as: "span",
      className: Ri.side,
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
const Ar = Fi(function({
  className: t,
  bodyClass: n,
  noPadding: r,
  col: i,
  row: c,
  noWrap: s,
  dense: l,
  square: u,
  size: f,
  align: y,
  justify: m,
  children: p,
  leftSection: h,
  rightSection: N,
  style: S,
  ...x
}, A) {
  const D = sa({ dense: l, size: f, noPadding: r }), $ = k(typeof t == "function" ? t({}) : t), g = p ? /* @__PURE__ */ o(
    Pe,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: c ? "row" : "column",
      align: y ?? "start",
      justify: m ?? "center",
      flex: "1 1 auto",
      children: p
    }
  ) : null;
  return /* @__PURE__ */ b(
    Pe,
    {
      ...x,
      ref: A,
      d: "flex",
      wrap: s ? "nowrap" : "wrap",
      dir: i ? "column" : void 0,
      pos: "relative",
      p: D.p,
      gap: D.gap,
      fz: D.fz,
      lh: D.lh,
      className: $ || void 0,
      style: { borderRadius: u ? 0 : 4, ...S },
      children: [
        Qr(h),
        g,
        Qr(N)
      ]
    }
  );
});
Ar.displayName = "internal/Sections";
function ca({
  children: e,
  style: t,
  title: n,
  w: r,
  shadow: i = 12,
  as: c = "div",
  ...s
}) {
  return /* @__PURE__ */ b(
    Pe,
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
      style: q(
        {
          boxSizing: "border-box",
          borderRadius: 12,
          boxShadow: i === 0 ? "none" : `0 4px ${i}px var(--dmc-card-shadow-color)`
        },
        t
      ),
      children: [
        n ? /* @__PURE__ */ o(Pe, { as: "span", fz: 16, c: "secondary", style: { fontWeight: 600 }, children: n }) : null,
        e
      ]
    }
  );
}
const la = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" }
};
function da(e, t) {
  if (e == null)
    return { variant: "filled", color: t };
  const n = la[e];
  return n ? { variant: n.variant, color: n.color } : e === "outline" ? { variant: "outline", color: t } : { variant: e, color: t };
}
function Ye({
  children: e,
  variant: t = "filled",
  color: n = "primary",
  size: r = "m",
  shape: i = "default",
  block: c = !1,
  flat: s = !1,
  loading: l = !1,
  disabled: u = !1,
  active: f = !1,
  leftSection: y,
  rightSection: m,
  type: p = "button",
  style: h,
  onClick: N,
  className: S,
  ...x
}) {
  const { variant: A, color: D } = da(t, n), $ = u || l, g = !e && !!y != !!m, O = g || i === "round", L = (B) => {
    if ($) {
      B.preventDefault();
      return;
    }
    N == null || N(B);
  };
  return /* @__PURE__ */ o(
    Pe,
    {
      as: "button",
      type: p,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: O ? 0 : r,
      ...x,
      "data-dmc-size": r,
      "data-color": D,
      className: k(
        "dmc-button",
        `size-${r}`,
        `dmc-button--${A}`,
        i !== "default" ? `dmc-button--${i}` : void 0,
        c ? "dmc-button--block" : void 0,
        s ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        f ? "dmc-button--active" : void 0,
        g ? "dmc-button--icon" : void 0,
        S
      ),
      style: h,
      disabled: $,
      "aria-busy": l || void 0,
      "aria-pressed": f || void 0,
      onClick: L,
      children: /* @__PURE__ */ o(
        Ar,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: y,
          rightSection: m,
          style: { padding: 0, borderRadius: 0 },
          children: e
        }
      )
    }
  );
}
const ua = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]), fa = /* @__PURE__ */ new Set(["start", "end", "center", "stretch"]), ma = {
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function pa(e) {
  return ua.has(e) ? e : "start";
}
function ha(e) {
  return e === "between" || e === "around" || e === "evenly" ? { alignItems: ma[e] } : fa.has(e) ? { align: e } : { align: "stretch" };
}
function tl({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: i = "start",
  align: c = "stretch",
  gap: s = 10,
  ...l
}) {
  const u = ha(c);
  return /* @__PURE__ */ o(
    Pe,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: pa(i),
      align: u.align,
      gap: s,
      w: n ?? "100%",
      c: "primary",
      style: q(
        { boxSizing: "border-box" },
        u.alignItems ? { alignItems: u.alignItems } : void 0,
        t
      ),
      children: e
    }
  );
}
const vn = {
  blueLg: "#2196f3",
  blue: "#236192",
  yellow: "#f0b323",
  error: "#df2727",
  green: "#3cab42"
}, sr = {
  primary: vn.blueLg,
  secondary: vn.blue,
  success: vn.green,
  warning: vn.yellow,
  error: vn.error,
  knob: "#ffffff",
  textSuccess: "#ffffff",
  textWarning: "#ffffff",
  textError: "#ffffff"
}, Or = {
  light: {
    ...sr,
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
    ...sr,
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
    ...sr,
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
}, ga = 4;
function ba(e, t = 12) {
  if (t === 0) return "none";
  const n = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${ga}px ${t}px ${n}`;
}
function ya(e) {
  const t = Or[e];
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
function va(e) {
  return {
    ...e,
    cardShadow: ba(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: `1px solid ${e.border}`,
    lightGrey: Or.light.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function xa() {
  const e = {};
  for (const t of Object.keys(Or))
    e[t] = va(ya(t));
  return e;
}
const an = xa();
var To;
const nl = ((To = an.light) == null ? void 0 : To.primary) ?? "#2196f3";
var No;
const rl = ((No = an.light) == null ? void 0 : No.border) ?? "#e2e8f0", _a = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function ka(e) {
  return e && Object.hasOwn(an, e) ? an[e] : an.light;
}
function Fo(e, t) {
  return {
    theme: e.theme,
    setTheme: t,
    colors: ka(e.theme)
  };
}
const $o = () => ({
  theme: "light"
});
let wt = $o(), rn = { controlled: !1 }, Sn = null;
const gr = /* @__PURE__ */ new Set();
let Wn = !1, xn = 0;
function Yn() {
  Sn = null;
  for (const e of gr)
    e();
}
function Sa(e) {
  var n;
  const t = typeof e == "function" ? e(wt.theme) : e;
  !rn.controlled && wt.theme !== t && (wt = { theme: t }, Yn()), (n = rn.onThemeChange) == null || n.call(rn, t);
}
const wa = (e) => {
  Sa(e);
};
function eo() {
  wt = $o(), rn = { controlled: !1 }, Wn = !1, Sn = null;
}
function to() {
  return Sn || (Sn = Fo(wt, wa)), Sn;
}
const sn = {
  subscribe(e) {
    return gr.add(e), () => {
      gr.delete(e);
    };
  },
  getSnapshot() {
    return to();
  },
  getServerSnapshot() {
    return to();
  },
  syncController(e) {
    const t = e.theme !== void 0;
    rn = {
      controlled: t,
      onThemeChange: e.onThemeChange
    };
    let n = !1;
    t ? (wt.theme !== e.theme && (wt = { theme: e.theme }, n = !0), Wn = !0) : Wn || (wt = { theme: e.defaultTheme ?? "light" }, Wn = !0, n = !0), n && Yn();
  },
  incProvider() {
    xn += 1;
  },
  decProvider() {
    xn <= 0 || (xn -= 1, xn === 0 && (eo(), Yn()));
  },
  /** Только для unit-тестов. */
  resetForTests() {
    xn = 0, eo(), Yn();
  }
}, no = 24, Dr = 1, Bo = "topRight", Ro = "top", Ta = [
  "top",
  "topLeft",
  "topRight",
  "bottom",
  "bottomLeft",
  "bottomRight",
  "center",
  "centerLeft",
  "centerRight"
], Na = [
  "top",
  "bottom",
  "center",
  "centerLeft",
  "centerRight"
];
function Fr() {
  return {
    notification: { placement: Bo },
    message: { placement: Ro, maxCount: Dr }
  };
}
function Ma(e, t) {
  return e ?? t.placement ?? Bo;
}
function Ca(e, t) {
  return e ?? t.placement ?? Ro;
}
function Ea(e) {
  return e === "top" || e.startsWith("top");
}
function Pa(e) {
  return e === "bottom" || e.startsWith("bottom");
}
function La(e) {
  return e === "center" || e.startsWith("center");
}
function ro(e, t) {
  return La(e) ? {} : Ea(e) ? { top: t.top ?? no, bottom: void 0 } : Pa(e) ? { bottom: t.bottom ?? no, top: void 0 } : {};
}
const Ia = [], Aa = [], Oa = [];
let je = [], we = [], $e = [], br = 0, jn = !1;
const Ft = /* @__PURE__ */ new Map();
let Ee = Fr();
const $t = /* @__PURE__ */ new Map(), et = /* @__PURE__ */ new Map(), Un = /* @__PURE__ */ new Map(), yr = /* @__PURE__ */ new Set();
function Ce(e) {
  const t = Un.get(e);
  if (t)
    for (const n of t)
      n();
}
function cr() {
  for (const e of yr)
    e();
}
function $r() {
  return br += 1, br;
}
function Rt(e) {
  var t;
  (t = e == null ? void 0 : e.onClose) == null || t.call(e);
}
function Tn(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function lr(e) {
  const t = je.find((n) => n._messageId === e);
  t && (Tn(t, $t), Rt(t), je = je.filter((n) => n._messageId !== e), Ce("notification"));
}
function Bn(e) {
  const t = we.find((n) => n._messageId === e);
  t && (Tn(t, et), Rt(t), we = we.filter((n) => n._messageId !== e), Ce("message"));
}
function Da(e) {
  if (!(e != null && e._key))
    return;
  Ft.get(e._key) === e._modalId && Ft.delete(e._key);
}
function dr(e) {
  const t = $e.find((n) => n._modalId === e);
  t && (Da(t), $e = $e.filter((n) => n._modalId !== e), Ce("modal"));
}
function Fa() {
  const e = Ee.notification.maxCount;
  if (e == null || e <= 0)
    return;
  const t = new Set(je.map((r) => r._placement));
  let n = je;
  for (const r of t) {
    const i = n.filter((l) => l._placement === r);
    if (i.length <= e)
      continue;
    const c = i.slice(0, i.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Tn(l, $t), Rt(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  je = n;
}
function oo() {
  const e = Ee.message.maxCount ?? Dr;
  if (e <= 0)
    return;
  const t = new Set(we.map((r) => r._placement));
  let n = we;
  for (const r of t) {
    const i = n.filter((l) => l._placement === r);
    if (i.length <= e)
      continue;
    const c = i.slice(0, i.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Tn(l, et), Rt(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  we = n;
}
function $a(e, t) {
  const n = Ma(
    t == null ? void 0 : t.placement,
    Ee.notification
  );
  return {
    ...e,
    _messageId: $r(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function ur(e, t) {
  const n = Ca(t == null ? void 0 : t.placement, Ee.message);
  return {
    ...e,
    _messageId: $r(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function Rn(e) {
  var t;
  jn || typeof process < "u" && ((t = process.env) == null ? void 0 : t.NODE_ENV) !== "production" && console.warn(
    `[dmc-ui] ${e} вызван до mount FeedbackHost (ThemeProvider); событие буферизуется в store.`
  );
}
const j = {
  subscribe(e, t) {
    let n = Un.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Un.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Un.delete(e);
    };
  },
  subscribeConfig(e) {
    return yr.add(e), () => {
      yr.delete(e);
    };
  },
  getConfigSnapshot() {
    return Ee;
  },
  patchNotificationConfig(e) {
    Ee = {
      ...Ee,
      notification: {
        ...Ee.notification,
        ...e,
        placement: e.placement ?? Ee.notification.placement
      }
    }, cr();
  },
  patchMessageConfig(e) {
    Ee = {
      ...Ee,
      message: {
        ...Ee.message,
        ...e,
        placement: e.placement ?? Ee.message.placement,
        maxCount: e.maxCount ?? Ee.message.maxCount
      }
    }, cr();
  },
  getNotificationSnapshot() {
    return je;
  },
  getMessageSnapshot() {
    return we;
  },
  getModalSnapshot() {
    return $e;
  },
  setHostReady(e) {
    jn = e;
  },
  isHostReady() {
    return jn;
  },
  showModal(e) {
    Rn("modal");
    const t = e.key;
    if (t) {
      const r = Ft.get(t);
      r != null && dr(r);
    }
    const n = {
      ...e,
      _modalId: $r(),
      _key: t,
      _type: e.type ?? "open",
      _confirmLoading: !1
    };
    return t && Ft.set(t, n._modalId), $e = [...$e, n], Ce("modal"), n._modalId;
  },
  updateModal(e, t) {
    const n = $e.findIndex((c) => c._modalId === e);
    if (n < 0)
      return;
    const r = $e[n], i = { ...r, ...t, _modalId: r._modalId, _key: r._key, _type: r._type };
    $e = [...$e.slice(0, n), i, ...$e.slice(n + 1)], Ce("modal");
  },
  removeModal(e) {
    $e.every((t) => t._modalId !== e) || dr(e);
  },
  destroyModal(e) {
    if (e == null) {
      $e = [], Ft.clear(), Ce("modal");
      return;
    }
    const t = Ft.get(e);
    t != null && dr(t);
  },
  pushNotification(e, t) {
    if (Rn("notification"), t != null && t.key) {
      const r = $t.get(t.key);
      r != null && lr(r);
    }
    const n = $a(e, t);
    return t != null && t.key && $t.set(t.key, n._messageId), je = [...je, n], Fa(), Ce("notification"), n._messageId;
  },
  removeNotification(e) {
    je.every((t) => t._messageId !== e) || lr(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of je)
        Rt(n);
      je = [], $t.clear(), Ce("notification");
      return;
    }
    const t = $t.get(e);
    t != null && lr(t);
  },
  clearNotifications() {
    j.destroyNotification();
  },
  replaceMessage(e, t) {
    if (Rn("message"), t != null && t.key) {
      const r = et.get(t.key);
      r != null && Bn(r);
      const i = ur(e, t);
      return et.set(t.key, i._messageId), we = [...we, i], oo(), Ce("message"), i._messageId;
    }
    for (const r of we)
      Tn(r, et), Rt(r);
    et.clear();
    const n = ur(e, t);
    return we = [n], Ce("message"), n._messageId;
  },
  showMessage(e, t) {
    if (Rn("message"), t != null && t.key) {
      const r = et.get(t.key);
      r != null && Bn(r);
    }
    const n = ur(e, t);
    return t != null && t.key && et.set(t.key, n._messageId), we = [...we, n], oo(), Ce("message"), n._messageId;
  },
  removeMessage(e) {
    we.every((t) => t._messageId !== e) || Bn(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of we)
        Rt(n);
      we = [], et.clear(), Ce("message");
      return;
    }
    const t = et.get(e);
    t != null && Bn(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    je = [], we = [], $e = [], br = 0, jn = !1, $t.clear(), et.clear(), Ft.clear(), Ee = Fr(), Ce("notification"), Ce("message"), Ce("modal"), cr();
  }
};
function Ba() {
  const e = se(
    (r) => j.subscribe("notification", r),
    []
  ), t = se(() => j.getNotificationSnapshot(), []), n = se(() => Ia, []);
  return Ht(e, t, n);
}
function Ra() {
  const e = se(
    (r) => j.subscribe("message", r),
    []
  ), t = se(() => j.getMessageSnapshot(), []), n = se(() => Aa, []);
  return Ht(e, t, n);
}
function za() {
  const e = se(
    (r) => j.subscribe("modal", r),
    []
  ), t = se(() => j.getModalSnapshot(), []), n = se(() => Oa, []);
  return Ht(e, t, n);
}
const Ha = Fr();
function Ka() {
  const e = se(
    (r) => j.subscribeConfig(r),
    []
  ), t = se(() => j.getConfigSnapshot(), []), n = se(() => Ha, []);
  return Ht(e, t, n);
}
const zo = wn(null);
function Ho() {
  return ln(zo);
}
function Wa({
  children: e,
  color: t = "primary",
  icon: n,
  showIcon: r,
  loading: i = !1,
  life: c,
  sticky: s = !1,
  onClose: l,
  onClick: u,
  pauseOnHover: f = !1,
  showProgress: y = !1,
  style: m,
  _messageId: p
}) {
  const h = Ho(), N = se(() => {
    p != null && (h == null || h.remove(p)), l == null || l();
  }, [p, l, h]), { visible: S, progressRatio: x, handlePause: A, handleResume: D, showProgressBar: $ } = Lr({
    life: c,
    sticky: s,
    pauseOnHover: f,
    showProgress: y,
    onDismiss: N
  });
  if (!S)
    return null;
  const g = r ?? (n == null && !i), O = i ? /* @__PURE__ */ o(Ir, { size: 18, thickness: 4 }) : n || (g ? /* @__PURE__ */ o(Pr, { color: t }) : null);
  return /* @__PURE__ */ b(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: k("dmc-message", $ ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: q(m, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: A,
      onMouseLeave: D,
      children: [
        O ? /* @__PURE__ */ o("div", { className: "dmc-message__icon", children: O }) : null,
        /* @__PURE__ */ o("div", { className: "dmc-message__content", children: e }),
        $ ? /* @__PURE__ */ o(
          Er,
          {
            ratio: x,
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
  title: e,
  titleId: t,
  toolbar: n,
  toolbarWrap: r = !0,
  style: i
}) {
  return /* @__PURE__ */ b("header", { className: "dmc-ui-modal-header", style: q(void 0, i), children: [
    /* @__PURE__ */ o("h2", { id: t, className: "dmc-ui-modal-header-title", children: e }),
    n ? r ? /* @__PURE__ */ o("div", { className: "dmc-ui-modal-header-toolbar", children: n }) : n : null
  ] });
}
function ja({ onClick: e, title: t = "Закрыть", style: n }) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: "dmc-ui-drawer-close",
      title: t,
      "aria-label": t,
      onClick: e,
      style: q(void 0, n),
      children: /* @__PURE__ */ o("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ o(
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
function ol({
  open: e = !0,
  onClose: t,
  animation_background: n = 2,
  title: r,
  titleId: i,
  toolbar: c,
  headerActions: s,
  children: l,
  footer: u,
  w: f,
  style: y,
  layoutStyle: m,
  rootStyle: p,
  usePortal: h = !0,
  closeOnBackdrop: N = !0
}) {
  const { theme: S } = Rr(), [x, A] = E(!1);
  if (me(() => {
    if (!e) {
      A(!1);
      return;
    }
    const L = requestAnimationFrame(() => A(!0));
    return () => cancelAnimationFrame(L);
  }, [e]), me(() => {
    if (!e)
      return;
    const L = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = L;
    };
  }, [e]), me(() => {
    if (!e || !t)
      return;
    const L = (B) => {
      B.key === "Escape" && t();
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [e, t]), !e)
    return null;
  const D = (L) => {
    N && t && L.target === L.currentTarget && t();
  }, $ = c ?? s, g = Number.isInteger(Number(n)) && Number(n) >= 0 && Number(n) <= 5 ? Number(n) : 2, O = /* @__PURE__ */ o(
    "div",
    {
      className: "dmc-ui-modal-background",
      "data-animation-background": g,
      onClick: D,
      children: /* @__PURE__ */ o(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": i,
          className: "dmc-ui-drawer",
          "data-dmc-theme": S,
          "data-entered": x ? "true" : "false",
          style: q(f != null ? { width: f } : void 0, p),
          children: /* @__PURE__ */ b("div", { className: "dmc-ui-drawer-layout", style: m, children: [
            /* @__PURE__ */ b("section", { className: "dmc-ui-drawer-body", style: y, "aria-labelledby": i, children: [
              r ? /* @__PURE__ */ o(Ya, { title: r, titleId: i, toolbar: $ }) : null,
              l
            ] }),
            u ? /* @__PURE__ */ o("div", { className: "dmc-ui-drawer-footer", children: u }) : null
          ] })
        }
      )
    }
  );
  return h ? Cr(O, document.body) : O;
}
let Bt = null, io = !1;
function Ua(e) {
  return typeof window > "u" ? !1 : e.x >= 0 && e.y >= 0 && e.x <= window.innerWidth && e.y <= window.innerHeight;
}
function Va() {
  return typeof window > "u" ? { x: 0, y: 0 } : { x: window.innerWidth / 2, y: 0 };
}
function Xa(e) {
  Bt = { x: e.clientX, y: e.clientY };
}
function Ga(e) {
  Bt = { x: e.clientX, y: e.clientY };
}
function qa(e) {
  e.relatedTarget == null && (Bt = null);
}
function Br() {
  io || typeof window > "u" || (io = !0, window.addEventListener("pointerdown", Xa, !0), window.addEventListener("pointermove", Ga, !0), document.addEventListener("pointerout", qa, !0));
}
function Ja(e) {
  return e == null ? null : typeof e == "object" && "current" in e ? e.current : e;
}
function Za(e) {
  const t = Ja(e);
  if (!t || typeof t.getBoundingClientRect != "function")
    return null;
  const n = t.getBoundingClientRect();
  return {
    x: n.left + n.width / 2,
    y: n.top + n.height / 2
  };
}
function Qa(e) {
  Br();
  const t = Za(e);
  return t || (Bt && Ua(Bt) ? { x: Bt.x, y: Bt.y } : Va());
}
function es(e, t) {
  return {
    x: t.x - (e.left + e.width / 2),
    y: t.y - (e.top + e.height / 2)
  };
}
const ts = 400;
Br();
const fr = [
  "n",
  "s",
  "e",
  "w",
  "ne",
  "nw",
  "se",
  "sw"
], ao = 280, vr = 160;
function ns(e) {
  return e ? e === !0 ? [...fr] : typeof e == "string" ? fr.includes(e) ? [e] : [] : e.filter((t) => fr.includes(t)) : [];
}
function so(e, t) {
  return e == null ? `${t}px` : typeof e == "number" ? `${e}px` : e;
}
function rs(e, t) {
  if (typeof e == "number" && Number.isFinite(e))
    return e;
  if (typeof e == "string") {
    const n = Number.parseFloat(e);
    if (Number.isFinite(n))
      return n;
  }
  return t;
}
function Zn(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function os(e) {
  const {
    onSave: t,
    onApply: n,
    onCancel: r,
    onClose: i,
    okText: c = "Сохранить",
    applyText: s = "Применить",
    cancelText: l = "Отменить",
    confirmLoading: u = !1
  } = e;
  if (!t && !n && !r)
    return null;
  const f = r != null || t != null || n != null;
  return /* @__PURE__ */ b("div", { className: "dmc-modal-footer", children: [
    f ? /* @__PURE__ */ o(Ye, { variant: "outline", onClick: () => {
      var m;
      (m = r ?? i) == null || m();
    }, disabled: u, children: l }) : null,
    n ? /* @__PURE__ */ o(Ye, { variant: "outline", color: "primary", onClick: n, loading: u, children: s }) : null,
    t ? /* @__PURE__ */ o(Ye, { onClick: t, loading: u, children: c }) : null
  ] });
}
function is(e, t, n, r) {
  let { left: i, top: c, width: s, height: l } = e;
  return t.includes("e") && (s = Math.max(ao, e.width + n)), t.includes("s") && (l = Math.max(vr, e.height + r)), t.includes("w") && (s = Math.max(ao, e.width - n), i = e.left + (e.width - s)), t.includes("n") && (l = Math.max(vr, e.height - r), c = e.top + (e.height - l)), i = Zn(i, 0, Math.max(0, window.innerWidth - s)), c = Zn(c, 0, Math.max(0, window.innerHeight - l)), { left: i, top: c, width: s, height: l };
}
function co(e, t) {
  const n = e.getBoundingClientRect(), r = es(n, t);
  return {
    "--dmc-modal-dx": `${r.x}px`,
    "--dmc-modal-dy": `${r.y}px`
  };
}
function as({
  open: e = !1,
  onClose: t,
  title: n,
  titleId: r,
  children: i,
  footer: c,
  onSave: s,
  onApply: l,
  onCancel: u,
  okText: f,
  applyText: y,
  cancelText: m,
  confirmLoading: p = !1,
  width: h = 520,
  height: N,
  centered: S = !0,
  mask: x = !0,
  maskClosable: A = !0,
  keyboard: D = !0,
  destroyOnClose: $ = !1,
  zIndex: g = 1e3,
  resize: O = !1,
  draggable: L = !1,
  anchor: B,
  style: P,
  bodyStyle: Q,
  maskStyle: pe,
  wrapStyle: V,
  closable: le = !0
}) {
  const J = Nt(), ee = r ?? J, ie = oe(null), Z = oe({ x: 0, y: 0 }), ge = oe(e), [be, Be] = E(!1), [U, ve] = E(!1), [ne, xe] = E(!1), [he, Ie] = E({}), [de, ye] = E(null), ke = oe(null), T = ns(O), z = e || U || ne || !e && be;
  if (me(() => {
    Br();
  }, []), nt(() => {
    e ? (Z.current = Qa(B), xe(!1), ve(!1), Be(!1), ye(null)) : ge.current && xe(!0), ge.current = e;
  }, [e, B]), nt(() => {
    if (!e || U || ne)
      return;
    const _ = ie.current;
    if (!_)
      return;
    _.style.transition = "none", _.style.transform = "none", _.style.opacity = "0", _.offsetWidth;
    const X = co(_, Z.current), ae = String(X["--dmc-modal-dx"] ?? "0px"), te = String(X["--dmc-modal-dy"] ?? "0px");
    _.style.setProperty("--dmc-modal-dx", ae), _.style.setProperty("--dmc-modal-dy", te), Ie(X), _.style.transform = `translate(${ae}, ${te}) scale(0.05)`, _.style.opacity = "0", _.offsetWidth, _.style.transition = "";
    let Ae = 0;
    const Me = requestAnimationFrame(() => {
      Ae = requestAnimationFrame(() => {
        _.style.transform = "", _.style.opacity = "", Be(!0);
      });
    });
    return () => {
      cancelAnimationFrame(Me), cancelAnimationFrame(Ae);
    };
  }, [e, U, ne, h, N, S]), nt(() => {
    if (!ne)
      return;
    if (!be) {
      xe(!1), ve(!1), Be(!1), ye(null);
      return;
    }
    const _ = ie.current;
    if (_ && de != null) {
      const X = _.style.transform, ae = _.style.transition;
      _.style.transition = "none", _.style.transform = "none", _.offsetWidth;
      const te = co(_, Z.current);
      _.style.transform = X, _.style.transition = ae;
      const Ae = String(te["--dmc-modal-dx"] ?? "0px"), Me = String(te["--dmc-modal-dy"] ?? "0px");
      _.style.setProperty("--dmc-modal-dx", Ae), _.style.setProperty("--dmc-modal-dy", Me), Ie(te), _.offsetWidth;
    } else _ && _.offsetWidth;
    Be(!1), ve(!0), xe(!1);
  }, [ne, be, de]), me(() => {
    if (!U)
      return;
    const _ = window.setTimeout(() => {
      ve(!1), ye(null);
    }, ts + 50);
    return () => window.clearTimeout(_);
  }, [U]), me(() => {
    if (!z)
      return;
    const _ = document.body.style.overflow, X = document.body.style.paddingRight, ae = window.innerWidth - document.documentElement.clientWidth;
    return document.body.style.overflow = "hidden", ae > 0 && (document.body.style.paddingRight = `${ae}px`), () => {
      document.body.style.overflow = _, document.body.style.paddingRight = X;
    };
  }, [z]), me(() => {
    if (!e || !D || !t)
      return;
    const _ = (X) => {
      X.key === "Escape" && t();
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [e, D, t]), me(() => {
    const _ = (ae) => {
      const te = ke.current;
      if (!te)
        return;
      const Ae = ae.clientX - te.startX, Me = ae.clientY - te.startY;
      if (te.kind === "drag") {
        const lt = {
          ...te.origin,
          left: Zn(te.origin.left + Ae, 0, Math.max(0, window.innerWidth - te.origin.width)),
          top: Zn(te.origin.top + Me, 0, Math.max(0, window.innerHeight - te.origin.height))
        };
        ye(lt);
        return;
      }
      ye(is(te.origin, te.edge, Ae, Me));
    }, X = () => {
      ke.current = null;
    };
    return window.addEventListener("pointermove", _), window.addEventListener("pointerup", X), () => {
      window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", X);
    };
  }, []), !z && $ || typeof document > "u")
    return null;
  const G = !z, Ue = () => {
    U && (ve(!1), ye(null));
  }, M = (_) => {
    _.target === _.currentTarget && (_.propertyName !== "transform" && _.propertyName !== "opacity" || !e && U && Ue());
  }, Se = () => {
    const _ = ie.current;
    if (!_)
      return null;
    const X = _.getBoundingClientRect();
    return {
      left: X.left,
      top: X.top,
      width: X.width,
      height: X.height
    };
  }, ue = (_) => {
    if (!L || _.button !== 0 || !e || U || _.target.closest("button"))
      return;
    const ae = de ?? Se();
    ae && (_.preventDefault(), ke.current = {
      kind: "drag",
      startX: _.clientX,
      startY: _.clientY,
      origin: ae
    }, ye(ae));
  }, Je = (_) => (X) => {
    if (X.button !== 0 || !e || U)
      return;
    const ae = de ?? Se();
    ae && (X.preventDefault(), X.stopPropagation(), ke.current = {
      kind: "resize",
      edge: _,
      startX: X.clientX,
      startY: X.clientY,
      origin: ae
    }, ye(ae));
  }, Re = () => {
    A && t && e && !U && t();
  }, Ve = (_) => {
    _.stopPropagation();
  }, ct = c === void 0 ? os({
    onSave: s,
    onApply: l,
    onCancel: u,
    onClose: t,
    okText: f,
    applyText: y,
    cancelText: m,
    confirmLoading: p
  }) : null, Te = c === void 0 ? ct : c, ze = de != null, He = be && !U, vt = q(
    ze ? {
      position: "fixed",
      left: de.left,
      top: de.top,
      width: de.width,
      height: de.height,
      margin: 0
    } : {
      width: so(h, 520),
      height: N != null ? so(N, rs(N, vr)) : void 0
    },
    he,
    P
  ), Ne = /* @__PURE__ */ b(
    "div",
    {
      className: "dmc-modal-root",
      style: q({ zIndex: g }, G && { display: "none" }),
      "aria-hidden": G || void 0,
      children: [
        x ? /* @__PURE__ */ o(
          "div",
          {
            className: k("dmc-modal-mask", He ? "dmc-modal-mask--visible" : void 0),
            style: pe,
            onClick: Re
          }
        ) : null,
        /* @__PURE__ */ o(
          "div",
          {
            className: k(
              "dmc-modal-wrap",
              S && !ze ? "dmc-modal-wrap--centered" : void 0
            ),
            style: V,
            onClick: x ? Re : void 0,
            children: /* @__PURE__ */ b(
              "div",
              {
                ref: ie,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": n != null ? ee : void 0,
                className: k("dmc-modal-panel", He ? "dmc-modal-panel--visible" : void 0),
                onClick: Ve,
                onTransitionEnd: M,
                style: vt,
                children: [
                  n != null || le ? /* @__PURE__ */ b(
                    "div",
                    {
                      className: k("dmc-modal-header", L ? "dmc-modal-header--draggable" : void 0),
                      onPointerDown: ue,
                      children: [
                        n != null ? /* @__PURE__ */ o("h2", { id: ee, className: "dmc-modal-title", children: n }) : /* @__PURE__ */ o("span", {}),
                        le && t ? /* @__PURE__ */ o(ja, { onClick: t }) : null
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ o("div", { className: "dmc-modal-body", style: Q, children: i }),
                  Te,
                  T.map((_) => /* @__PURE__ */ o(
                    "div",
                    {
                      className: k("dmc-modal-resize", `dmc-modal-resize--${_}`),
                      onPointerDown: Je(_)
                    },
                    _
                  ))
                ]
              }
            )
          }
        )
      ]
    }
  );
  return Cr(Ne, document.body);
}
const ss = {
  open: "",
  confirm: "Подтверждение",
  info: "Информация",
  success: "Успех",
  error: "Ошибка",
  warning: "Предупреждение"
};
function cs({ item: e }) {
  const [t, n] = E(!!e._confirmLoading), r = e.okCancel === !0, i = ss[e._type], c = e.title ?? (i || void 0), s = e.okText ?? "OK", l = e.cancelText ?? "Отменить", u = () => {
    j.removeModal(e._modalId);
  }, f = async () => {
    if (!e.onOk) {
      u();
      return;
    }
    try {
      const p = e.onOk();
      p && typeof p.then == "function" && (n(!0), j.updateModal(e._modalId, { _confirmLoading: !0 }), await p), u();
    } catch {
      n(!1), j.updateModal(e._modalId, { _confirmLoading: !1 });
    }
  }, y = () => {
    var p;
    (p = e.onCancel) == null || p.call(e), u();
  }, m = /* @__PURE__ */ o("div", { className: "dmc-modal-footer", children: /* @__PURE__ */ o(Ye, { onClick: f, loading: t, children: s }) });
  return /* @__PURE__ */ o(
    as,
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
      footer: r ? void 0 : m,
      onSave: r ? f : void 0,
      onCancel: r ? y : void 0,
      okText: s,
      cancelText: l,
      children: e.content
    }
  );
}
function ls() {
  const e = za();
  return /* @__PURE__ */ o(zt, { children: e.map((t) => /* @__PURE__ */ o(cs, { item: t }, t._modalId)) });
}
function ds({
  onClick: e,
  label: t,
  className: n
}) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: k("dmc-feedback-close-btn", n),
      "aria-label": t,
      title: t,
      onClick: e,
      children: /* @__PURE__ */ o("svg", { width: "14", height: "14", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ o(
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
function us({
  title: e,
  children: t,
  action: n,
  color: r = "primary",
  icon: i,
  showIcon: c,
  closable: s = !0,
  loading: l = !1,
  life: u,
  sticky: f = !1,
  onClose: y,
  onClick: m,
  pauseOnHover: p = !1,
  showProgress: h = !1,
  style: N,
  _messageId: S
}) {
  const x = Ho(), A = se(() => {
    S != null && (x == null || x.remove(S)), y == null || y();
  }, [S, y, x]), { visible: D, dismiss: $, progressRatio: g, handlePause: O, handleResume: L, showProgressBar: B } = Lr({
    life: u,
    sticky: f,
    pauseOnHover: p,
    showProgress: h,
    onDismiss: A
  });
  if (!D)
    return null;
  const P = c ?? (i == null && !l), Q = s || S != null && x != null, pe = l ? /* @__PURE__ */ o(Ir, { size: 18, thickness: 4 }) : i || (P ? /* @__PURE__ */ o(Pr, { color: r }) : null);
  return /* @__PURE__ */ b(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: k(
        "dmc-notification",
        B ? "dmc-notification--with-progress" : void 0
      ),
      "data-color": r,
      style: q(N, m ? { cursor: "pointer" } : void 0),
      onClick: m,
      onMouseEnter: O,
      onMouseLeave: L,
      children: [
        pe ? /* @__PURE__ */ o("div", { className: "dmc-notification__icon", children: pe }) : null,
        /* @__PURE__ */ b("div", { className: "dmc-notification__body", children: [
          e ? /* @__PURE__ */ o("div", { className: "dmc-notification__title", children: e }) : null,
          t ? /* @__PURE__ */ o("div", { className: "dmc-notification__description", children: t }) : null,
          n ? /* @__PURE__ */ o(
            "div",
            {
              className: "dmc-notification__action",
              onClick: (V) => {
                V.stopPropagation();
              },
              children: n
            }
          ) : null
        ] }),
        Q ? /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-notification__close",
            onClick: (V) => {
              V.stopPropagation();
            },
            children: /* @__PURE__ */ o(ds, { label: "Закрыть", onClick: () => $() })
          }
        ) : null,
        B ? /* @__PURE__ */ o(
          Er,
          {
            ratio: g,
            color: r,
            trackClassName: "dmc-notification__progress-track",
            barClassName: "dmc-notification__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function fs(e) {
  const { _messageId: t, _placement: n, _key: r, ...i } = e;
  return { ...i, _messageId: t };
}
function ms(e) {
  const { _messageId: t, _placement: n, _key: r, ...i } = e;
  return { ...i, _messageId: t };
}
function lo({
  channel: e,
  placement: t,
  items: n,
  remove: r,
  offsetStyle: i
}) {
  const c = tt(() => ({ remove: r }), [r]);
  if (n.length === 0)
    return null;
  const s = e === "message" ? `dmc-feedback-host--message-${t}` : `dmc-feedback-host--${t}`;
  return /* @__PURE__ */ o(
    "div",
    {
      className: k(
        "dmc-feedback-host",
        e === "notification" ? "dmc-feedback-host--notification" : "dmc-feedback-host--message",
        s,
        t === "bottom" || t === "bottomLeft" || t === "bottomRight" ? "dmc-feedback-host--from-bottom" : void 0
      ),
      style: i,
      "aria-live": "polite",
      children: /* @__PURE__ */ o(zo.Provider, { value: c, children: e === "message" ? n.map((u) => /* @__PURE__ */ o(Wa, { ...fs(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ o(us, { ...ms(u) }, u._messageId)) })
    }
  );
}
function ps() {
  const e = Ba(), t = Ra(), n = Ka();
  return nt(() => (j.setHostReady(!0), () => {
    j.setHostReady(!1);
  }), []), /* @__PURE__ */ b(zt, { children: [
    Ta.map((r) => /* @__PURE__ */ o(
      lo,
      {
        channel: "notification",
        placement: r,
        items: e.filter((i) => i._placement === r),
        remove: (i) => j.removeNotification(i),
        offsetStyle: ro(r, n.notification)
      },
      `notification-${r}`
    )),
    Na.map((r) => /* @__PURE__ */ o(
      lo,
      {
        channel: "message",
        placement: r,
        items: t.filter((i) => i._placement === r),
        remove: (i) => j.removeMessage(i),
        offsetStyle: ro(r, n.message)
      },
      `message-${r}`
    )),
    /* @__PURE__ */ o(ls, {})
  ] });
}
const xr = wn(null), hs = () => () => {
};
function Rr() {
  const e = ln(xr), t = Ht(
    e === null ? sn.subscribe : hs,
    sn.getSnapshot,
    sn.getServerSnapshot
  );
  return e ?? t;
}
const gs = ["light", "dark", "gray"];
function il({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light"
}) {
  const c = ln(xr) === null, s = t !== void 0, [l, u] = E(r), f = s ? t : l, y = oe(f);
  y.current = f;
  const m = oe(s);
  m.current = s;
  const p = oe(n);
  p.current = n;
  const h = se((S) => {
    var A;
    const x = typeof S == "function" ? S(y.current) : S;
    m.current || (y.current = x, u(x)), (A = p.current) == null || A.call(p, x);
  }, []), N = tt(
    () => Fo({ theme: f }, h),
    [f, h]
  );
  return nt(() => {
    if (!c || typeof document > "u")
      return;
    const { classList: S } = document.documentElement;
    for (const x of gs)
      x !== f && S.remove(x);
    S.add(f);
  }, [c, f]), nt(() => {
    c && sn.syncController({
      theme: f,
      onThemeChange: h
    });
  }, [c, f, h]), nt(() => {
    if (c)
      return sn.incProvider(), () => {
        sn.decProvider();
      };
  }, [c]), /* @__PURE__ */ o(xr.Provider, { value: N, children: /* @__PURE__ */ b("div", { className: "dmc-ui-root", "data-dmc-theme": f, children: [
    e,
    /* @__PURE__ */ o(ps, {})
  ] }) });
}
const er = ["xs", "s", "m", "l", "xl"], tr = {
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
function bs() {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}
function _n(e) {
  const t = bs();
  for (const n of er)
    t[n] = e(tr[n]);
  return t.base = t.m, t;
}
function ys(e) {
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
const al = {
  spacing: _n((e) => e.spacing),
  padding: _n((e) => e.padding),
  margin: _n((e) => e.margin),
  radius: _n((e) => e.borderRadius),
  fontSize: _n((e) => e.fontSize)
}, sl = er.reduce(
  (e, t) => (e[t] = ys(tr[t]), e),
  {}
);
function De(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const Fe = tr.m, cl = {
  controlMinHeight: De(Fe.controlMinHeight),
  controlPaddingY: De(Fe.controlPaddingY),
  controlPaddingX: De(Fe.controlPaddingX),
  controlFontSize: De(Fe.controlFontSize),
  captionFontSize: De(Fe.captionFontSize),
  chipPaddingY: De(Fe.chipPaddingY),
  chipPaddingX: De(Fe.chipPaddingX),
  chipMinHeight: De(Fe.chipMinHeight),
  groupGap: De(Fe.gap),
  toggleTrackW: De(Fe.toggleTrackW),
  toggleTrackH: De(Fe.toggleTrackH),
  toggleKnob: De(Fe.toggleKnob),
  toggleKnobTranslate: De(Fe.toggleKnobTranslate),
  iconSize: De(Fe.iconSize)
}, Ko = er.reduce(
  (e, t) => (e[t] = Number.parseFloat(tr[t].fontScale) || 1, e),
  {}
);
function at(e) {
  return er.includes(e ?? "") ? e : "m";
}
function ll(e) {
  return Ko[at(e)];
}
function dl(e, t) {
  return Math.round(e * Ko[at(t)]);
}
const ul = an.light;
function fl({
  title: e,
  children: t,
  size: n,
  style: r,
  ...i
}) {
  const c = at(n);
  return /* @__PURE__ */ b(
    "div",
    {
      className: k("dmc-ui-container-border-title", `size-${c}`),
      "data-dmc-size": c,
      style: r,
      ...i,
      children: [
        e ? /* @__PURE__ */ o("span", { className: "dmc-ui-container-border-title-label", children: e }) : null,
        t
      ]
    }
  );
}
const uo = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function vs(e) {
  return `(max-width: ${e in uo ? uo[e] : e})`;
}
function St(e, t) {
  return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
function cn(e, t) {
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
function xs(e) {
  return Wo(e).flatMap((t) => t.leaves);
}
function Wo(e) {
  const t = [];
  return e.forEach((n, r) => {
    const i = n.nested.filter((s) => mr(s.field)), c = n.nested.filter((s) => !mr(s.field));
    if (i.length > 0) {
      const s = n.field ?? `group:${r}:${St(n.header, String(r))}`;
      t.push({
        id: s,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: i.map((l) => pr(l, s)),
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
function Vn(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function fo(e, t, n) {
  const r = new Map(e.map((s) => [s.id, s])), i = t.filter((s) => r.has(s)), c = e.map((s) => s.id).filter((s) => !i.includes(s));
  return [...i, ...c].map((s) => {
    const l = r.get(s);
    return l.kind !== "group" ? l : { ...l, leaves: ks(l.leaves, n) };
  });
}
function _s(e, t) {
  return e.flatMap((n) => {
    var i;
    if (n.kind === "split") {
      const c = (i = n.leaves[0]) == null ? void 0 : i.field;
      return !c || t.includes(c) ? [] : [n];
    }
    const r = n.leaves.filter((c) => !t.includes(c.field));
    return r.length === 0 ? [] : [{ ...n, leaves: r }];
  });
}
function ks(e, t) {
  const n = new Map(e.map((c) => [c.field, c])), r = t.filter((c) => n.has(c)), i = e.map((c) => c.field).filter((c) => !r.includes(c));
  return [...r, ...i].map((c) => n.get(c));
}
function Ss(e, t) {
  const n = e.filter((s) => s.source.actions), r = n.filter((s) => (s.source.actionsAt ?? t) === "start"), i = n.filter((s) => (s.source.actionsAt ?? t) === "end");
  return { dataLeaves: e.filter((s) => !s.source.actions), actionLeavesStart: r, actionLeavesEnd: i };
}
function Yo(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function ws(e) {
  return Yo(e).reduce((t, n) => t + Vn(n), 0);
}
const jo = 80;
function Ts(e, t, n, r = jo) {
  const i = e - r, c = t - r, s = Math.max(-i, Math.min(n, c));
  return {
    width: e + s,
    nextWidth: t - s
  };
}
const Uo = "dmc-data-table-column";
function zr(e) {
  return null;
}
zr.displayName = Uo;
function Vo(e) {
  const t = [];
  return Mr.forEach(e, (n) => {
    if (!Tt(n) || n.type.displayName !== Uo && n.type !== zr) return;
    const i = n.props;
    t.push({ ...i, nested: Vo(i.children) });
  }), t;
}
function mo(e) {
  return /[",\n;]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
}
function Ns(e, t) {
  const n = t.map((i) => mo(St(i.header, i.field))).join(","), r = e.map((i) => t.map((c) => mo(cn(i, c.field))).join(","));
  return [n, ...r].join(`
`);
}
function zn(e) {
  return e && Xo(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function Xo(e) {
  return !e || Array.isArray(e) || typeof e != "object" || !("op" in e) ? !1 : e.op === "gt" || e.op === "lt" || e.op === "gte" || e.op === "lte" || e.op === "eq";
}
function Ms(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : "op" in e && "value" in e ? String(e.value).trim() === "" : Object.keys(e).length === 0;
}
function Cs(e, t, n, r) {
  var c, s;
  if (n.onFilter) return n.onFilter(r, t);
  const i = ((c = n.filter) == null ? void 0 : c.type) ?? "search";
  if (i === "search" || typeof r == "string") {
    const l = typeof r == "string" ? r.trim() : "";
    return (((s = n.filter) == null ? void 0 : s.type) === "search" ? n.filter.operator ?? "contains" : "contains") === "equals" ? e === l : e.toLowerCase().includes(l.toLowerCase());
  }
  if (i === "compare" && Xo(r)) {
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
  if (i === "select" && Array.isArray(r)) {
    const l = t[n.field ?? ""];
    return r.some((u) => u === l || String(u) === e);
  }
  return !0;
}
function Es(e, t, n) {
  const r = t.filter((i) => {
    if (!i.field) return !1;
    const c = n[i.field];
    return c != null && !Ms(c);
  });
  return r.length === 0 ? e : e.filter(
    (i) => r.every(
      (c) => Cs(cn(i.row, c.field), i.row, c, n[c.field])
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
  const [r, ...i] = t, c = /* @__PURE__ */ new Map();
  for (const s of e) {
    const l = cn(s.row, r), u = c.get(l);
    u ? u.push(s) : c.set(l, [s]);
  }
  return [...c.entries()].map(([s, l]) => ({
    data: l[0].row,
    index: `g:${r}:${s}`,
    isParent: !0,
    isChildren: n > 0,
    nodes: _r(l, i, n + 1),
    groupLevel: n,
    expandKey: `${r}:${s}`,
    label: s
  }));
}
function on(e) {
  return e.flatMap((t) => t.isParent ? on(t.nodes) : [t]);
}
function Ps(e, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!e) return "inline";
  const r = t.find((i) => i.field === e);
  return r != null && r.source.group && r.source.grouped ? "nested-table" : "inline";
}
const Ls = 16;
function Is(e) {
  return { level: Math.max(0, e) };
}
function As(e, t) {
  return e <= 0 || t < 0 ? 0 : Math.max(0, e - t);
}
function Os(e, t) {
  const n = As(e, t);
  return n > 0 ? 8 + n * Ls : 0;
}
function ml(e, t, n = "start", r = "grouped") {
  if (t < 0 || e <= 0)
    return { padStart: 0, padEnd: 0, nestedColspan: Math.max(e, 0), leafOffset: 0 };
  const i = r === "group" ? t + 1 : t, c = Math.min(Math.max(i, 0), e), s = e - c;
  return n === "end" ? { padStart: 0, padEnd: c, nestedColspan: s, leafOffset: c } : { padStart: c, padEnd: 0, nestedColspan: s, leafOffset: c };
}
function Ds(e, t, n) {
  const r = n > 0 ? n : e.length || 1, i = Math.max(0, t - 1) * r;
  return e.slice(i, i + r);
}
function Fs(e, t, n, r) {
  const i = Math.max(0, Math.floor(t / r) - 2), c = Math.ceil(n / r) + 4, s = e.slice(i, i + c);
  return {
    items: s,
    padTop: i * r,
    padBottom: Math.max(0, (e.length - i - s.length) * r)
  };
}
function $s(e, t) {
  const n = Number(e), r = Number(t);
  return e !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(r) ? n - r : e.localeCompare(t, "ru");
}
function Bs(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, i) => {
    for (const c of t) {
      const s = $s(cn(r.row, c.key), cn(i.row, c.key));
      if (s !== 0) return c.descending ? -s : s;
    }
    return 0;
  }), n;
}
function Rs(e, t, n) {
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
function zs(e) {
  const t = `${e}.`;
  return {
    clear() {
      const n = [];
      for (let r = 0; r < localStorage.length; r += 1) {
        const i = localStorage.key(r);
        i != null && i.startsWith(t) && n.push(i);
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
function Go(e) {
  if (e === "center") return "dmc-markup-table__align-center";
  if (e === "end") return "dmc-markup-table__align-end";
}
const Hs = Le(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ o("div", { ref: r, ...n, children: t });
}), Ks = Le(
  function({ className: t, children: n, ...r }, i) {
    return /* @__PURE__ */ o("caption", { ref: i, className: k("dmc-markup-table__caption", t), ...r, children: n });
  }
), Ws = Le(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("span", { ref: i, className: k("dmc-markup-table__cell-title", t), ...r, children: n });
}), Ys = Le(function({ className: t, children: n, bg: r, c: i, style: c, ...s }, l) {
  return /* @__PURE__ */ o(
    Pe,
    {
      ...s,
      as: "table",
      ref: l,
      className: k("dmc-markup-table__table", t),
      bg: r,
      c: i,
      style: c,
      children: n
    }
  );
}), js = Le(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ o("col", { ref: r, className: k("dmc-markup-table__col", t), ...n });
}), Us = Le(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("thead", { ref: i, className: k("dmc-markup-table__thead", t), ...r, children: n });
}), Vs = Le(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("tbody", { ref: i, className: k("dmc-markup-table__tbody", t), ...r, children: n });
}), Xs = Le(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("tfoot", { ref: i, className: k("dmc-markup-table__tfoot", t), ...r, children: n });
}), Gs = Le(function({ className: t, children: n, bg: r, c: i, style: c, ...s }, l) {
  return /* @__PURE__ */ o(
    Pe,
    {
      ...s,
      as: "tr",
      ref: l,
      className: k("dmc-markup-table__tr", t),
      bg: r,
      c: i,
      style: c,
      children: n
    }
  );
}), qs = Le(
  function({ className: t, align: n, children: r, bg: i, c, style: s, ...l }, u) {
    return /* @__PURE__ */ o(
      Pe,
      {
        ...l,
        as: "th",
        ref: u,
        className: k("dmc-markup-table__th", Go(n), t),
        bg: i,
        c,
        style: q(s),
        children: r
      }
    );
  }
), Js = Le(
  function({ className: t, align: n, children: r, bg: i, c, style: s, ...l }, u) {
    return /* @__PURE__ */ o(
      Pe,
      {
        ...l,
        as: "td",
        ref: u,
        className: k("dmc-markup-table__td", Go(n), t),
        bg: i,
        c,
        style: q(s),
        children: r
      }
    );
  }
);
function Zs(e, t, n, r) {
  const i = e ?? "rows";
  return {
    row: t ?? (i === "rows" || i === "all"),
    col: n ?? (i === "columns" || i === "all"),
    outer: r ?? i === "all"
  };
}
function C({
  children: e,
  size: t = "m",
  striped: n = !1,
  hover: r = !1,
  dense: i = !1,
  borders: c,
  rowBorder: s,
  colBorder: l,
  border: u,
  showTitle: f = !1,
  layout: y = "fixed",
  stickyHeader: m = !1,
  style: p,
  className: h,
  ...N
}) {
  const S = typeof m == "object" ? m.top : 0, x = Zs(c, s, l, u);
  return /* @__PURE__ */ o(
    "div",
    {
      ...N,
      className: k(
        "dmc-markup-table",
        n ? "dmc-markup-table--striped" : void 0,
        r ? "dmc-markup-table--hover" : void 0,
        i ? "dmc-markup-table--dense" : void 0,
        x.row ? "dmc-markup-table--row-border" : void 0,
        x.col ? "dmc-markup-table--col-border" : void 0,
        x.outer ? "dmc-markup-table--border" : void 0,
        f ? "dmc-markup-table--show-title" : void 0,
        `size-${at(t)}`,
        h
      ),
      "data-dmc-size": at(t),
      "data-layout": y,
      "data-sticky": m ? "true" : void 0,
      style: q(
        m ? { "--dmc-markup-sticky-top": `${S}px` } : void 0,
        p
      ),
      children: e
    }
  );
}
C.Container = Hs;
C.Table = Ys;
C.Caption = Ks;
C.CellTitle = Ws;
C.Col = js;
C.Thead = Us;
C.Tbody = Vs;
C.Tfoot = Xs;
C.Tr = Gs;
C.Th = qs;
C.Td = Js;
const qo = {
  text: "text",
  number: "number",
  key: "number"
}, Qs = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function ec(e) {
  return Object.hasOwn(qo, e) ? e : "text";
}
function po(e) {
  return {
    target: { value: e },
    currentTarget: { value: e }
  };
}
function ho(e, t = 0) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function tc(e, t, n) {
  let r = e;
  return t != null && Number.isFinite(t) && (r = Math.max(t, r)), n != null && Number.isFinite(n) && (r = Math.min(n, r)), r;
}
function nc(e, t) {
  var r;
  if (!Number.isFinite(t) || t <= 0)
    return String(e);
  const n = String(t).includes(".") ? ((r = String(t).split(".")[1]) == null ? void 0 : r.length) ?? 0 : 0;
  return n > 0 ? e.toFixed(n) : String(Math.round(e));
}
function go({ digit: e, disabled: t, onPress: n, wide: r }) {
  const [i, c] = E(!1), s = () => c(!1);
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: k("dmc-input__keypad-btn", r ? "dmc-input__keypad-btn--wide" : void 0),
      "data-pressed": i && !t ? "true" : "false",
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
const rc = 4, oc = 180;
function ic({ disabled: e, onDigit: t, placement: n = "bottom" }) {
  return /* @__PURE__ */ b(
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
        Qs.flatMap(
          (r, i) => r.map((c) => /* @__PURE__ */ o(
            go,
            {
              digit: c,
              disabled: e,
              onPress: t
            },
            `${i}-${c}`
          ))
        ),
        /* @__PURE__ */ o(go, { digit: "0", disabled: e, onPress: t, wide: !0 })
      ]
    }
  );
}
function ac(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : oc;
  return window.innerHeight - t.bottom >= r + rc ? "bottom" : "top";
}
function bo({
  type: e = "text",
  label: t,
  value: n,
  defaultValue: r,
  onChange: i,
  placeholder: c = " ",
  disabled: s = !1,
  readOnly: l = !1,
  required: u = !1,
  name: f,
  id: y,
  style: m,
  inputStyle: p,
  className: h,
  size: N,
  min: S = 0,
  max: x,
  step: A = 1,
  wheel: D = !1,
  error: $ = !1,
  msg: g,
  hint: O,
  hideHint: L = !1,
  hideMessage: B = !1,
  leftSection: P,
  rightSection: Q,
  before: pe,
  after: V,
  color: le,
  outline: J = !1,
  filled: ee = !1,
  underlined: ie = !1,
  square: Z = !1,
  stackLabel: ge = !1,
  dense: be = !1,
  "aria-label": Be
}) {
  const U = Nt(), ve = y ?? U, ne = oe(null), xe = oe(null), [he, Ie] = E(!1), [de, ye] = E("bottom"), ke = at(N), T = ec(e), z = qo[T], G = n !== void 0, [Ue, M] = E(r ?? ""), Se = G ? n ?? "" : Ue, ue = String(Se), Je = ue.length > 0, Re = !!t && (ge || he || Je), Ve = !!($ && g), ct = !!O && !L && !Ve, Te = !B && (Ve || !!(O && !L)), ze = `${ve}-error`, He = `${ve}-hint`, vt = [ct ? He : null, Ve ? ze : null].filter(Boolean).join(" ") || void 0, Ne = s || l, _ = (_e) => {
    G || M(_e.target.value), i == null || i(_e);
  }, X = (_e) => {
    G || M(_e), i == null || i(po(_e));
  }, ae = (_e) => {
    Ne || X(`${ue}${_e}`);
  }, te = S == null || S === "" ? void 0 : Number(S), Ae = x == null || x === "" ? void 0 : Number(x), Me = Number.isFinite(A) && A > 0 ? A : 1, lt = D && !Ne && (T === "number" || T === "key"), Mt = oe({
    enabled: lt,
    focused: he,
    currentValue: Se,
    stepValue: Me,
    minBound: te,
    maxBound: Ae,
    isControlled: G,
    onChange: i
  });
  Mt.current = {
    enabled: lt,
    focused: he,
    currentValue: Se,
    stepValue: Me,
    minBound: te,
    maxBound: Ae,
    isControlled: G,
    onChange: i
  }, me(() => {
    const _e = ne.current;
    if (!_e || !D)
      return;
    const Xe = (dt) => {
      var xt;
      const ce = Mt.current;
      if (!ce.enabled || !ce.focused)
        return;
      dt.preventDefault();
      const ut = dt.deltaY < 0 ? 1 : dt.deltaY > 0 ? -1 : 0;
      if (ut === 0)
        return;
      const Ze = ho(ce.currentValue, ho(ce.minBound ?? 0)), Pt = tc(Ze + ut * ce.stepValue, ce.minBound, ce.maxBound), ft = nc(Pt, ce.stepValue);
      ce.isControlled || M(ft), (xt = ce.onChange) == null || xt.call(ce, po(ft));
    };
    return _e.addEventListener("wheel", Xe, { passive: !1 }), () => {
      _e.removeEventListener("wheel", Xe);
    };
  }, [D]);
  const Wt = z === "number" ? {
    min: S,
    step: Me,
    ...x != null ? { max: x } : {}
  } : {}, rt = k(
    "dmc-input",
    le ? `dmc-input--${le}` : void 0,
    J ? "dmc-input--outline" : void 0,
    ee ? "dmc-input--filled" : void 0,
    ie ? "dmc-input--underlined" : void 0,
    Z ? "dmc-input--square" : void 0,
    ge ? "dmc-input--stack-label" : void 0,
    be ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    $ ? "dmc-input--error" : void 0,
    T === "key" ? "dmc-input--key" : void 0,
    h
  ), Yt = /* @__PURE__ */ b(
    Ar,
    {
      className: k(
        "dmc-input__field",
        P ? "dmc-input__field--with-left" : void 0,
        Q ? "dmc-input__field--with-right" : void 0
      ),
      noWrap: !0,
      noPadding: !0,
      square: Z,
      align: "center",
      justify: "start",
      bodyClass: "dmc-input__control",
      leftSection: P ? /* @__PURE__ */ o("span", { className: "dmc-input__section", children: P }) : void 0,
      rightSection: Q ? /* @__PURE__ */ o("span", { className: "dmc-input__section", children: Q }) : void 0,
      style: {
        padding: 0,
        gap: 0,
        borderRadius: Z ? 0 : "var(--dmc-input-radius)"
      },
      children: [
        /* @__PURE__ */ o(
          Pe,
          {
            as: "input",
            ref: ne,
            id: ve,
            className: "dmc-input__native",
            type: z,
            name: f,
            ...Wt,
            value: Se,
            disabled: s,
            readOnly: l,
            required: u || void 0,
            placeholder: c || " ",
            "aria-label": t ? void 0 : Be || void 0,
            "aria-invalid": $ || void 0,
            "aria-describedby": vt,
            style: q(
              p
            ),
            onChange: _,
            onFocus: () => Ie(!0),
            onBlur: () => Ie(!1)
          }
        ),
        t ? /* @__PURE__ */ b(
          "label",
          {
            htmlFor: ve,
            className: k("dmc-input__label", Re ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ o("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), Ct = Te ? /* @__PURE__ */ b(
    "div",
    {
      className: k(
        "dmc-input__messages",
        Ve ? "dmc-input__messages--error" : void 0,
        ct ? "dmc-input__messages--hint" : void 0
      ),
      role: Ve ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        O && !L ? /* @__PURE__ */ o("span", { id: He, className: "dmc-input__hint", children: O }) : null,
        Ve ? /* @__PURE__ */ o("span", { id: ze, className: "dmc-input__error", children: g }) : null
      ]
    }
  ) : null, dn = /* @__PURE__ */ b(zt, { children: [
    pe ? /* @__PURE__ */ o("div", { className: "dmc-input__before", children: pe }) : null,
    Yt,
    V ? /* @__PURE__ */ o("div", { className: "dmc-input__after", children: V }) : null,
    Ct
  ] }), jt = /* @__PURE__ */ o(
    Pe,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: k(rt, `size-${ke}`),
      "data-dmc-size": ke,
      style: q(T === "key" ? void 0 : m),
      children: dn
    }
  ), Et = T === "key" && he && !Ne;
  return nt(() => {
    if (!Et) {
      ye("bottom");
      return;
    }
    const _e = xe.current;
    if (!_e) return;
    let Xe = 0;
    const dt = () => {
      Xe = 0;
      const ut = ac(_e);
      ye((Ze) => Ze === ut ? Ze : ut);
    }, ce = () => {
      Xe || (Xe = window.requestAnimationFrame(dt));
    };
    return ce(), window.addEventListener("resize", ce), window.addEventListener("scroll", ce, !0), () => {
      Xe && window.cancelAnimationFrame(Xe), window.removeEventListener("resize", ce), window.removeEventListener("scroll", ce, !0);
    };
  }, [Et]), T === "key" ? /* @__PURE__ */ b(
    "div",
    {
      ref: xe,
      className: k("dmc-input--key-shell", Z ? "dmc-input--square" : void 0, `size-${ke}`),
      "data-dmc-size": ke,
      style: q(m),
      children: [
        jt,
        Et ? /* @__PURE__ */ o(
          ic,
          {
            disabled: Ne,
            onDigit: ae,
            placement: de
          }
        ) : null
      ]
    }
  ) : jt;
}
const sc = ["gt", "gte", "eq", "lte", "lt"];
function cc({
  anchor: e,
  column: t,
  value: n,
  onApply: r,
  onClear: i,
  onClose: c
}) {
  const s = t.source.filter ?? { type: "search" }, [l, u] = E(
    n ?? (s.type === "select" ? [] : s.type === "compare" ? { op: "eq", value: "" } : "")
  ), [f, y] = E({ top: 0, left: 0 });
  nt(() => {
    if (!e) return;
    const p = e.getBoundingClientRect();
    y({ top: p.bottom + 4, left: p.left });
  }, [e]);
  const m = {
    selectedKeys: l == null ? [] : [l],
    setSelectedKeys: (p) => u(p[0] ?? null),
    confirm: () => r(l),
    clearFilters: i,
    close: c
  };
  return Cr(
    /* @__PURE__ */ b(
      "div",
      {
        className: "dmc-data-table__filter",
        role: "dialog",
        "aria-label": `Фильтр ${St(t.header, t.field)}`,
        style: {
          top: f.top,
          left: f.left
        },
        children: [
          s.type === "search" ? /* @__PURE__ */ o(
            bo,
            {
              placeholder: s.placeholder ?? "Поиск",
              value: typeof l == "string" ? l : "",
              onChange: (p) => u(p.target.value)
            }
          ) : null,
          s.type === "compare" ? /* @__PURE__ */ b("div", { className: "dmc-data-table__compare", children: [
            /* @__PURE__ */ o(
              "select",
              {
                "aria-label": "Оператор",
                value: zn(l).op,
                onChange: (p) => u({
                  op: p.target.value,
                  value: zn(l).value
                }),
                children: (s.operators ?? sc).map((p) => /* @__PURE__ */ o("option", { value: p, children: p }, p))
              }
            ),
            /* @__PURE__ */ o(
              bo,
              {
                type: s.valueType === "date" ? "text" : "number",
                value: zn(l).value,
                onChange: (p) => u({
                  op: zn(l).op,
                  value: p.target.value
                })
              }
            )
          ] }) : null,
          s.type === "select" ? /* @__PURE__ */ o("div", { className: "dmc-data-table__select-list", children: s.filters.map((p) => {
            const h = Array.isArray(l) ? l : [], N = h.includes(p.value);
            return /* @__PURE__ */ b("label", { children: [
              /* @__PURE__ */ o(
                "input",
                {
                  type: s.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: N,
                  onChange: () => {
                    if (s.multiple) {
                      u(N ? h.filter((S) => S !== p.value) : [...h, p.value]);
                      return;
                    }
                    u([p.value]);
                  }
                }
              ),
              p.text
            ] }, String(p.value));
          }) }) : null,
          s.type === "custom" ? s.filterDropdown(m) : null,
          s.type === "custom" ? null : /* @__PURE__ */ b("div", { className: "dmc-data-table__filter-actions", children: [
            /* @__PURE__ */ o(Ye, { type: "button", onClick: () => r(l), children: "Ок" }),
            /* @__PURE__ */ o(Ye, { type: "button", variant: "text", onClick: i, children: "Сброс" })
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
function lc(e) {
  const {
    style: t,
    noDataText: n,
    error: r,
    withPagination: i,
    withHeader: c,
    withHeaderToggling: s,
    withExcelExport: l,
    selectable: u,
    rowActions: f,
    rowActionsPanel: y,
    rowActionsAt: m,
    hoverSlotStart: p,
    hoverSlotEnd: h,
    actionLeavesStart: N,
    actionLeavesEnd: S,
    dataSegments: x,
    bulkActions: A,
    breakpoint: D,
    layout: $,
    onRow: g,
    maxBodyHeight: O,
    limits: L,
    groupLayout: B,
    groupAt: P,
    editMode: Q,
    multiSort: pe,
    selected: V,
    setSelected: le,
    edit: J,
    draft: ee,
    setDraft: ie,
    startEdit: Z,
    saveEdit: ge,
    openArrays: be,
    setOpenArrays: Be,
    menuKey: U,
    setMenuKey: ve,
    toggleExpand: ne,
    filters: xe,
    setFilters: he,
    openFilter: Ie,
    setOpenFilter: de,
    filterAnchors: ye,
    rules: ke,
    commitRules: T,
    setPage: z,
    widths: G,
    startResize: Ue,
    drag: M,
    setDrag: Se,
    dragOver: ue,
    setDragOver: Je,
    dropSegment: Re,
    dropField: Ve,
    segments: ct,
    ordered: Te,
    keys: ze,
    pageNodes: He,
    bodyNodes: vt,
    windowed: Ne,
    busy: _,
    colSpan: X,
    source: ae,
    leaves: te,
    columnsOpen: Ae,
    setColumnsOpen: Me,
    hideField: lt,
    hidden: Mt,
    downloadCsv: Wt,
    safePage: rt,
    isFetcher: Yt,
    remotePages: Ct,
    pageCount: dn,
    clientPageCount: jt,
    pageSize: Et,
    setLimitState: _e,
    setScrollTop: Xe,
    compact: dt,
    expanded: ce,
    markup: ut
  } = e, Ze = on(He).map((a) => a.index), Pt = Ze.length > 0 && Ze.every((a) => V.includes(a)), ft = tt(
    () => Te.filter((a) => !a.source.actions).map((a) => a.field),
    [Te]
  ), xt = (a, d) => {
    if (!d) return !1;
    const v = ft.indexOf(a);
    return v >= 0 && v < ft.length - 1;
  }, nr = (a) => {
    le(V.includes(a) ? V.filter((d) => d !== a) : [...V, a]);
  }, Ut = () => {
    if (Pt) {
      le(V.filter((a) => !Ze.includes(a)));
      return;
    }
    le([.../* @__PURE__ */ new Set([...V, ...Ze])]);
  }, Lt = (a) => /* @__PURE__ */ o(C.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ o(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${a}`,
      checked: V.includes(a),
      onChange: () => nr(a)
    }
  ) }), It = (a, d, v) => {
    if ((J == null ? void 0 : J.index) === v && (Q === "row" || J.field === d.field) && ee && d.source.editor)
      return d.source.editor(
        ee,
        d.source,
        (H) => ie((W) => W && { ...W, [d.field]: H }),
        ge
      );
    if (d.source.body) return d.source.body(a, d.source);
    const I = a[d.field];
    if (d.source.group && Array.isArray(I)) {
      const H = `${v}:${d.field}`;
      return /* @__PURE__ */ b("button", { type: "button", className: "dmc-data-table__expand", onClick: () => Be((W) => W.includes(H) ? W.filter((K) => K !== H) : [...W, H]), children: [
        be.includes(H) ? "▾" : "▸",
        " ",
        I.length
      ] });
    }
    return cn(a, d.field);
  }, Vt = (a) => (f ?? []).filter((d) => !Hn(d.hidden, a)), un = Te.some((a) => a.source.editor), Nn = (a) => Q === "row" && un && !a.isParent, Mn = (a) => {
    Nn(a) && (J == null ? void 0 : J.index) !== a.index && Z(a.data, a.index);
  }, Cn = (a, d) => Hn(a.disabled, d) || !!(a.edit && !Nn(d)), rr = (a, d, v) => {
    var F;
    if (v == null || v.stopPropagation(), a.edit) {
      Mn(d);
      return;
    }
    (F = a.onClick) == null || F.call(a, d.data, d);
  }, En = (a) => (J == null ? void 0 : J.index) === a.index && Q === "row", Xt = (a, d) => {
    const v = Vt(a), F = En(a), I = v.some((Y) => Y.edit);
    if (y)
      return y({
        node: a,
        actions: v,
        beginEdit: Mn,
        editingRow: F,
        saveEdit: F ? ge : void 0
      });
    const H = /* @__PURE__ */ o(
      Ye,
      {
        type: "button",
        variant: "text",
        onClick: (Y) => {
          Y.stopPropagation(), ge();
        },
        children: "Сохранить"
      },
      "__save__"
    ), W = F && v.length === 0 ? [H] : v.map((Y) => F && Y.edit ? H : /* @__PURE__ */ o(
      Ye,
      {
        type: "button",
        variant: "text",
        disabled: Cn(Y, a),
        onClick: (We) => rr(Y, a, We),
        children: Y.label
      },
      Y.id
    ));
    if (F && !I && v.length > 0 && W.push(H), !d) return W;
    const K = U === a.expandKey;
    return /* @__PURE__ */ b("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": K, onClick: () => ve(K ? null : a.expandKey), children: "⋯" }),
      K ? /* @__PURE__ */ o("div", { className: "dmc-data-table__menu-list", children: W }) : null
    ] });
  }, Pn = (B === "unified" && ze.length > 0 ? 1 : 0) + (u === "start" ? 1 : 0) + N.length + (p ? 1 : 0), Ln = (h ? 1 : 0) + S.length + (u === "end" ? 1 : 0), or = (a) => (a.source.actionsAt ?? m) === "start" ? "flex-start" : "flex-end", In = (a) => ({
    onClick: g != null && g.onClick ? (d) => g.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var v;
      Q === "row" && Z(a.data, a.index), (v = g == null ? void 0 : g.onDoubleClick) == null || v.call(g, d, a.data, a);
    },
    onMouseEnter: g != null && g.onMouseEnter ? (d) => g.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: g != null && g.onMouseLeave ? (d) => g.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: g != null && g.onContextMenu ? (d) => g.onContextMenu(d, a.data, a) : void 0
  }), Gt = (a) => ({
    onClick: g != null && g.onClick ? (d) => g.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var v;
      Q === "row" && Z(a.data, a.index), (v = g == null ? void 0 : g.onDoubleClick) == null || v.call(g, d, a.data, a);
    },
    onMouseEnter: g != null && g.onMouseEnter ? (d) => g.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: g != null && g.onMouseLeave ? (d) => g.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: g != null && g.onContextMenu ? (d) => g.onContextMenu(d, a.data, a) : void 0
  }), qt = (a, d, v, F, I = 0) => {
    const H = F ? Os(F.level, I) : 0;
    return /* @__PURE__ */ o(
      C.Td,
      {
        className: k(
          d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
          d.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          H > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: H > 0 ? { paddingLeft: `${H}px` } : void 0,
        onDoubleClick: () => {
          Q === "cell" && d.source.editor && Z(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ o("span", { style: { display: "flex", justifyContent: or(d) }, children: Xt(a, !!d.source.actionsMenu) }) : (v == null ? void 0 : v.field) === d.field ? /* @__PURE__ */ b("span", { className: "dmc-data-table__group-cell", children: [
          P === "end" ? null : /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": v.open, onClick: () => ne(a.expandKey), children: v.open ? "▾" : "▸" }),
          /* @__PURE__ */ o("strong", { style: { fontWeight: v.open ? 700 : 400 }, children: a.label ?? It(a.data, d, a.index) }),
          P === "end" ? /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": v.open, onClick: () => ne(a.expandKey), children: v.open ? "▾" : "▸" }) : null
        ] }) : It(a.data, d, a.index)
      },
      d.field
    );
  }, fn = (a, d, v, F) => {
    const I = F ? 0 : Pn, H = F ? 0 : Ln;
    return /* @__PURE__ */ b(C.Tr, { className: "dmc-data-table__nest-row", children: [
      I > 0 ? /* @__PURE__ */ o(C.Td, { colSpan: I, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ o(C.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ b(C.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ o(C.Thead, { children: /* @__PURE__ */ o(C.Tr, { children: d.map((W) => /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__th", children: St(W.header, W.field) }, W.field)) }) }),
        /* @__PURE__ */ o(C.Tbody, { children: v })
      ] }) }),
      H > 0 ? /* @__PURE__ */ o(C.Td, { colSpan: H, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, ot = (a, d, v, F = !1, I) => {
    const H = a.data, W = d.filter(
      (K) => K.source.group && !K.source.grouped && be.includes(`${a.index}:${K.field}`)
    );
    return /* @__PURE__ */ b(Mo, { children: [
      /* @__PURE__ */ b(
        C.Tr,
        {
          className: k(
            V.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !F && (p || h) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": V.includes(a.index) ? "true" : void 0,
          ...In(a),
          children: [
            !F && B === "unified" && ze.length > 0 ? /* @__PURE__ */ o(C.Td, {}) : null,
            !F && u === "start" ? Lt(a.index) : null,
            !F && d === Te ? N.map((K) => qt(a, K, v, I, 0)) : null,
            !F && p ? mn(a, "start") : null,
            ir(a, H, d, v, I),
            !F && h ? mn(a, "end") : null,
            !F && d === Te ? S.map((K) => qt(a, K, v, I, 0)) : null,
            !F && u === "end" ? Lt(a.index) : null
          ]
        }
      ),
      W.map((K) => {
        const Y = H[K.field], We = Array.isArray(Y) ? Y : [];
        return fn(
          `${a.expandKey}-${K.field}-group`,
          d,
          We.map((gt, it) => {
            const _t = `${a.index}:${K.field}:${it}`;
            return gt && typeof gt == "object" ? ot({
              data: gt,
              index: _t,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: _t
            }, d, void 0, !0) : /* @__PURE__ */ o(C.Tr, { children: /* @__PURE__ */ o(C.Td, { colSpan: Math.max(d.length, 1), children: String(gt) }) }, _t);
          }),
          F
        );
      })
    ] }, a.expandKey);
  }, mn = (a, d) => {
    const v = Vt(a).length > 0 || En(a);
    return /* @__PURE__ */ o(C.Td, { className: "dmc-data-table__hover-slot", children: v ? /* @__PURE__ */ o("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: Xt(a, !1) }) : null }, `hover-${d}`);
  }, ir = (a, d, v, F, I) => {
    const H = (K) => {
      const Y = v.findIndex((We) => We.field === K.field);
      return qt(a, K, F, I, Math.max(0, Y));
    };
    return v !== Te ? v.map((K) => H(K)) : ((K) => K.flatMap(
      (Y) => Y.kind === "split" ? /* @__PURE__ */ o(
        C.Td,
        {
          colSpan: Vn(Y),
          className: k(Y.source.align ? `dmc-data-table__align-${Y.source.align}` : void 0, Y.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            Q === "cell" && Y.source.editor && Z(d, a.index, Y.leaves[0].field);
          },
          children: It(d, Y.leaves[0], a.index)
        },
        Y.id
      ) : Y.leaves.map((We) => H(We))
    ))(x);
  }, mt = (a, d, v = !1, F = 0) => a.flatMap((I) => {
    const H = Is(F);
    if (!I.isParent)
      return [ot(I, d, void 0, v, H)];
    const W = ce.includes(I.expandKey), K = ze[I.groupLevel], We = (K ? d.findIndex((_t) => _t.field === K) : -1) >= 0, gt = Ps(K, d, B), it = We ? ot(I, d, { field: K, open: W }, v, H) : /* @__PURE__ */ b(C.Tr, { className: "dmc-data-table__group", children: [
      !v && B === "unified" ? /* @__PURE__ */ o(C.Td, { children: /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": W, onClick: () => ne(I.expandKey), children: W ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ o(
        C.Td,
        {
          colSpan: Math.max(
            d.length + (v ? 0 : Pn + Ln) - (!v && B === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ b("span", { className: "dmc-data-table__group-cell", children: [
            P === "end" ? /* @__PURE__ */ b("span", { children: [
              I.label,
              " (",
              on(I.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": W, onClick: () => ne(I.expandKey), children: W ? "▾" : "▸" }),
            P === "start" ? /* @__PURE__ */ b("span", { children: [
              I.label,
              " (",
              on(I.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, I.expandKey);
    return W ? gt === "nested-table" ? [
      it,
      fn(`${I.expandKey}-nest`, d, mt(I.nodes, d, !0, 0), v)
    ] : [it, ...mt(I.nodes, d, v, F + 1)] : [it];
  }), Ke = x.some((a) => a.kind !== "leaf"), An = (a) => /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__th", style: { width: G[a.field] ?? a.source.width }, children: pt(a) }, a.field), pn = (a) => {
    const d = ke.find((v) => v.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, hn = (a) => ke.some((d) => d.key === a), On = (a) => {
    T(Rs(ke, a, pe)), z(1);
  }, Jt = (a, d) => /* @__PURE__ */ o(
    "span",
    {
      className: "dmc-data-table__drag-handle",
      role: "button",
      tabIndex: 0,
      draggable: !0,
      "aria-label": `Перетащить ${a}`,
      onDragStart: d,
      onDragEnd: () => {
        Se(null), Je(null);
      },
      children: "⠿"
    }
  ), pt = (a, d) => {
    const v = St(a.header, a.field), F = !!(d || a.source.sortable || a.source.filterable || a.source.toggleable);
    return /* @__PURE__ */ b(zt, { children: [
      /* @__PURE__ */ b("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ o("span", { className: "dmc-data-table__head-title", children: a.header ?? v }),
        F ? /* @__PURE__ */ b("span", { className: "dmc-data-table__head-actions", children: [
          d ? Jt(v, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: k("dmc-data-table__sort", hn(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${v}`,
              onClick: () => On(a.field),
              children: pn(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              ref: (I) => {
                ye.current[a.field] = I;
              },
              className: k("dmc-data-table__filter-btn", xe[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${v}`,
              onClick: () => de((I) => I === a.field ? null : a.field),
              children: "▾"
            }
          ) : null,
          a.source.toggleable ? /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${v}`, onClick: () => lt(a.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      xt(a.field, a.source.resizable) ? /* @__PURE__ */ o(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${v}`,
          onPointerDown: (I) => {
            const H = I.currentTarget;
            H.classList.add("dmc-data-table__resizer--active");
            const W = () => {
              H.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", W, { once: !0 }), window.addEventListener("pointercancel", W, { once: !0 }), Ue(a.field, I);
          }
        }
      ) : null,
      Ie === a.field ? /* @__PURE__ */ o(
        cc,
        {
          anchor: ye.current[a.field] ?? null,
          column: a,
          value: xe[a.field],
          onApply: (I) => {
            he({ ...xe, [a.field]: I }), de(null);
          },
          onClear: () => {
            he({ ...xe, [a.field]: void 0 }), de(null);
          },
          onClose: () => de(null)
        }
      ) : null
    ] });
  }, gn = x.map((a) => {
    var H, W, K;
    const d = Vn(a), v = (H = a.leaves[0]) == null ? void 0 : H.field, F = St(a.header, v ?? a.id), I = !!a.source.draggable;
    return /* @__PURE__ */ o(
      C.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && Ke ? 2 : void 0,
        onDragOver: (Y) => {
          var it;
          const We = !!(a.source.draggable || (it = a.leaves[0]) != null && it.source.draggable), gt = (M == null ? void 0 : M.kind) === "segment" && M.id === a.id;
          !We || (M == null ? void 0 : M.kind) !== "segment" || gt || (Y.preventDefault(), Je({ kind: "segment", id: a.id }));
        },
        onDragLeave: (Y) => {
          Y.currentTarget.contains(Y.relatedTarget) || Je(null);
        },
        onDrop: () => Re(a.id),
        className: k(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (ue == null ? void 0 : ue.kind) === "segment" && ue.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: G[((W = a.leaves[0]) == null ? void 0 : W.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ b("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ o("span", { className: "dmc-data-table__head-title", children: a.header }),
          I || a.source.sortable && v ? /* @__PURE__ */ b("span", { className: "dmc-data-table__head-actions", children: [
            I ? Jt(F, () => Se({ kind: "segment", id: a.id })) : null,
            a.source.sortable && v ? /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: k("dmc-data-table__sort", hn(v) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${F}`,
                onClick: () => On(v),
                children: pn(v)
              }
            ) : null
          ] }) : null
        ] }) : pt(
          a.leaves[0],
          a.source.draggable || (K = a.leaves[0]) != null && K.source.draggable ? {
            onDragStart: () => Se({ kind: "segment", id: a.id })
          } : void 0
        )
      },
      a.id
    );
  }), bn = x.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, v) => /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${v}`)) : a.leaves.map((d) => /* @__PURE__ */ o(
    C.Th,
    {
      onDragOver: (v) => {
        const F = (M == null ? void 0 : M.kind) === "field" && M.segmentId === a.id && M.field === d.field;
        !d.source.draggable || (M == null ? void 0 : M.kind) !== "field" || M.segmentId !== a.id || F || (v.preventDefault(), Je({ kind: "field", segmentId: a.id, field: d.field }));
      },
      onDragLeave: (v) => {
        v.currentTarget.contains(v.relatedTarget) || Je(null);
      },
      onDrop: (v) => {
        v.stopPropagation(), Ve(a.id, d.field);
      },
      className: k(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (ue == null ? void 0 : ue.kind) === "field" && ue.segmentId === a.id && ue.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: G[d.field] ?? d.source.width },
      children: pt(
        d,
        d.source.draggable ? {
          onDragStart: (v) => {
            v.stopPropagation(), Se({ kind: "field", segmentId: a.id, field: d.field });
          }
        } : void 0
      )
    },
    d.field
  ))), Zt = { items: ae.filter((a, d) => V.includes(d)), indexes: V }, yn = /* @__PURE__ */ o("div", { className: "dmc-data-table__cards", children: on(He).map((a) => /* @__PURE__ */ o(ca, { style: { cursor: g ? "pointer" : void 0 }, ...Gt(a), children: Te.map((d) => /* @__PURE__ */ b("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ o("span", { children: St(d.header, d.field) }),
    /* @__PURE__ */ o("strong", { children: It(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), Dn = /* @__PURE__ */ o(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: O ? { maxHeight: O } : void 0,
      onScroll: (a) => Xe(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ o(C, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...ut, children: /* @__PURE__ */ b(C.Table, { className: "dmc-data-table__table", children: [
        c ? /* @__PURE__ */ b(C.Thead, { children: [
          /* @__PURE__ */ b(C.Tr, { children: [
            B === "unified" && ze.length > 0 ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__select" }) : null,
            u === "start" ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__select", rowSpan: Ke ? 2 : void 0, children: /* @__PURE__ */ o("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Pt, onChange: Ut }) }) : null,
            N.map((a) => An(a)),
            p ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__hover-slot", rowSpan: Ke ? 2 : void 0, "aria-hidden": !0 }) : null,
            gn,
            h ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__hover-slot", rowSpan: Ke ? 2 : void 0, "aria-hidden": !0 }) : null,
            S.map((a) => An(a)),
            u === "end" ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__select", rowSpan: Ke ? 2 : void 0, children: /* @__PURE__ */ o("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Pt, onChange: Ut }) }) : null
          ] }),
          Ke ? /* @__PURE__ */ o(C.Tr, { children: bn }) : null
        ] }) : null,
        /* @__PURE__ */ o(C.Tbody, { children: _ ? /* @__PURE__ */ o(C.Tr, { children: /* @__PURE__ */ o(C.Td, { colSpan: X, className: "dmc-data-table__empty", children: "Загрузка" }) }) : r ? /* @__PURE__ */ o(C.Tr, { children: /* @__PURE__ */ o(C.Td, { colSpan: X, className: "dmc-data-table__empty", children: r }) }) : He.length === 0 ? /* @__PURE__ */ o(C.Tr, { children: /* @__PURE__ */ o(C.Td, { colSpan: X, className: "dmc-data-table__empty", children: n }) }) : /* @__PURE__ */ b(zt, { children: [
          Ne && Ne.padTop > 0 ? /* @__PURE__ */ o(C.Tr, { "aria-hidden": "true", style: { height: Ne.padTop } }) : null,
          ze.length > 0 ? mt(vt, Te) : vt.map((a) => ot(a, Te)),
          Ne && Ne.padBottom > 0 ? /* @__PURE__ */ o(C.Tr, { "aria-hidden": "true", style: { height: Ne.padBottom } }) : null
        ] }) }),
        ct.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ o(C.Tfoot, { children: /* @__PURE__ */ o(C.Tr, { children: ct.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ o(C.Td, { colSpan: Vn(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ o(C.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), ht = !!D && dt;
  return /* @__PURE__ */ b("div", { className: "dmc-data-table", style: t, children: [
    /* @__PURE__ */ b("div", { className: "dmc-data-table__toolbar", children: [
      s && te.some((a) => a.source.toggleable) ? /* @__PURE__ */ b("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ o(Ye, { type: "button", variant: "outline", onClick: () => Me((a) => !a), children: "Колонки" }),
        Ae ? /* @__PURE__ */ o("div", { className: "dmc-data-table__columns-menu", children: te.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ b("label", { children: [
          /* @__PURE__ */ o(
            "input",
            {
              type: "checkbox",
              checked: !Mt.includes(a.field),
              onChange: () => lt(a.field, !Mt.includes(a.field))
            }
          ),
          St(a.header, a.field)
        ] }, a.field)) }) : null
      ] }) : null,
      l ? /* @__PURE__ */ o(Ye, { type: "button", variant: "outline", onClick: Wt, children: "Скачать CSV" }) : null,
      A && V.length > 0 ? /* @__PURE__ */ o("div", { className: "dmc-data-table__bulk", children: A.filter((a) => !Hn(a.hidden, Zt)).map((a) => /* @__PURE__ */ o(
        Ye,
        {
          type: "button",
          variant: "text",
          disabled: Hn(a.disabled, Zt),
          onClick: () => a.onClick(Zt),
          children: a.label
        },
        a.id
      )) }) : null
    ] }),
    ht ? $ ? $({ nodes: He, columns: Te, onRow: g }) : He.length === 0 ? /* @__PURE__ */ o("div", { className: "dmc-data-table__empty", children: n }) : yn : Dn,
    i ? /* @__PURE__ */ b("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ o(Ye, { type: "button", variant: "outline", disabled: rt <= 1, onClick: () => z(rt - 1), children: "Назад" }),
      /* @__PURE__ */ b("span", { children: [
        rt,
        " / ",
        Yt && Ct == null ? "…" : dn
      ] }),
      /* @__PURE__ */ o(Ye, { type: "button", variant: "outline", disabled: Yt ? Ct != null && rt >= Ct : rt >= jt, onClick: () => z(rt + 1), children: "Дальше" }),
      /* @__PURE__ */ b("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ o(
          "select",
          {
            "aria-label": "Размер страницы",
            value: Et,
            onChange: (a) => {
              _e(Number(a.target.value)), z(1);
            },
            children: L.map((a) => /* @__PURE__ */ o("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
const dc = 40;
function uc(e) {
  const [t, n] = E(!1);
  return me(() => {
    if (!e || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const r = window.matchMedia(vs(e)), i = () => n(r.matches);
    return i(), r.addEventListener("change", i), () => r.removeEventListener("change", i);
  }, [e]), t;
}
function fc({
  data: e,
  children: t,
  style: n,
  noDataText: r = "Нет данных",
  loading: i = !1,
  error: c,
  limit: s = 15,
  limits: l = [15, 30, 50, 75, 100],
  page: u,
  onPageChange: f,
  withPagination: y = !0,
  withHeader: m = !0,
  withHeaderToggling: p = !0,
  withExcelExport: h = !1,
  excelFileName: N = "table",
  selectable: S,
  selectedRows: x,
  onSelectedRowsChange: A,
  storage: D,
  hiddenColumns: $,
  onToggleColumn: g,
  columnOrder: O,
  onColumnOrder: L,
  columnWidths: B,
  onColumnResize: P,
  columnFilters: Q,
  onColumnFiltersChange: pe,
  filterMode: V,
  sortKey: le,
  sortDesc: J = !1,
  sortRules: ee,
  onSortRulesChange: ie,
  multiSort: Z = !1,
  groupKeys: ge,
  groupLayout: be = "default",
  groupAt: Be = "start",
  editMode: U,
  onRowEditComplete: ve,
  rowActions: ne,
  rowActionsPanel: xe,
  rowActionsAt: he = "end",
  rowActionsOnHover: Ie,
  bulkActions: de,
  breakpoint: ye,
  layout: ke,
  onRow: T,
  markup: z,
  virtualizeThreshold: G,
  maxBodyHeight: Ue
}) {
  const M = tt(() => D ? zs(D) : void 0, [D]), Se = tt(() => Vo(t), [t]), ue = tt(() => xs(Se), [Se]), Je = uc(ye), Re = typeof e == "function", Ve = V ?? (Re ? "server" : "client"), [ct, Te] = E(() => en(M, "columns.hidden", [])), [ze, He] = E(() => en(M, "columns.sorted", [])), [vt, Ne] = E(() => en(M, "columns.segments", [])), [_, X] = E(
    () => en(M, "columns.sort", ee ?? (le ? [{ key: le, descending: J }] : []))
  ), [ae, te] = E(
    () => en(M, "columns.filters", {})
  ), [Ae, Me] = E({}), [lt, Mt] = E(() => en(M, "nodes.selected", [])), [Wt, rt] = E(s), [Yt, Ct] = E(1), [dn, jt] = E(null), [Et, _e] = E(!1), [Xe, dt] = E([]), [ce, ut] = E([]), [Ze, Pt] = E(null), [ft, xt] = E(null), [nr, Ut] = E(null), [Lt, It] = E(null), [Vt, un] = E(null), [Nn, Mn] = E([]), [Cn, rr] = E(), [En, Xt] = E(!1), [Pn, Ln] = E(0), or = oe({}), In = oe(!1), Gt = $ ?? ct, qt = O ?? ze, fn = ee ?? _, ot = Q ?? ae, mn = { ...Ae, ...B }, ir = x ?? lt, mt = u ?? Yt, Ke = Wt > 0 ? Wt : 15;
  me(() => {
    if (!M || In.current) return;
    In.current = !0;
    const w = {};
    for (const R of ue) {
      const re = M.getItem(`columns.${R.field}.width`);
      typeof re == "number" && (w[R.field] = re);
    }
    Object.keys(w).length > 0 && Me(w);
  }, [M, ue]);
  const An = JSON.stringify(ot);
  me(() => {
    if (typeof e != "function") return;
    let w = !1;
    return Xt(!0), e({ limit: Ke, page: mt, filters: ot }).then((R) => {
      w || (Mn(R.data), rr(R.pages ?? (R.total != null ? Math.max(1, Math.ceil(R.total / Ke)) : void 0)), Xt(!1));
    }).catch(() => {
      w || Xt(!1);
    }), () => {
      w = !0;
    };
  }, [e, mt, Ke, An, ot]);
  const pn = Re ? Nn : e, hn = pn.map((w, R) => ({ row: w, index: R })), On = Ve === "client" ? Es(hn, ue.map((w) => w.source), ot) : hn, Jt = Bs(On, fn), pt = ge ?? ue.filter((w) => w.source.grouped).map((w) => w.field), gn = pt.length > 0 ? _r(Jt, pt) : _r(Jt, []), bn = Math.max(1, Math.ceil(gn.length / Ke)), jr = Re ? Cn ?? mt : bn, Zt = Re ? mt : Math.min(mt, bn), yn = Re ? gn : Ds(gn, Zt, Ke), Dn = tt(() => Wo(Se), [Se]), ht = _s(fo(Dn, vt, qt), Gt), a = ht.flatMap((w) => w.leaves), d = a.some((w) => w.source.actions), F = (Ie ?? (!!(ne != null && ne.length) && !d)) && !d && !!(ne != null && ne.length), I = U === "row" && Lt !== null && !d && !F, H = F && he === "start" || I && he === "start", W = F && he === "end" || I && he === "end", { actionLeavesStart: K, actionLeavesEnd: Y } = Ss(a, he), We = tt(() => Yo(ht), [ht]), it = ws(ht) + (S ? 1 : 0) + K.length + Y.length + (H ? 1 : 0) + (W ? 1 : 0) + (be === "unified" && pt.length > 0 ? 1 : 0), _t = on(yn), ar = pt.length === 0 && G != null && Ue != null && _t.length >= G && Ue != null ? Fs(_t, Pn, Ue, dc) : null, hi = ar ? ar.items : yn, gi = i || En, Ur = (w) => {
    f == null || f(w), u === void 0 && Ct(w);
  }, bi = (w) => {
    A == null || A(w), x === void 0 && (Mt(w), M == null || M.setItem("nodes.selected", w));
  }, yi = (w) => {
    pe == null || pe(w), Q === void 0 && (te(w), M == null || M.setItem("columns.filters", w)), Ur(1);
  }, vi = (w, R) => {
    const re = R ? [.../* @__PURE__ */ new Set([...Gt, w])] : Gt.filter((Oe) => Oe !== w);
    g == null || g(w, R), $ === void 0 && (Te(re), M == null || M.setItem("columns.hidden", re));
  }, xi = (w) => {
    ie == null || ie(w), ee === void 0 && (X(w), M == null || M.setItem("columns.sort", w));
  }, _i = (w) => {
    dt((R) => R.includes(w) ? R.filter((re) => re !== w) : [...R, w]);
  }, ki = (w, R, re) => {
    It({ index: R, field: re }), un({ ...w });
  }, Si = () => {
    !Lt || !Vt || (ve == null || ve(Vt, Lt.index), It(null), un(null));
  }, wi = () => {
    const w = Ns(Jt.map((fe) => fe.row), a), R = new Blob([w], { type: "text/csv;charset=utf-8" }), re = URL.createObjectURL(R), Oe = document.createElement("a");
    Oe.href = re, Oe.download = `${N}.csv`, Oe.click(), URL.revokeObjectURL(re);
  }, Ti = (w, R) => {
    R.preventDefault(), R.stopPropagation();
    const re = a.filter((qe) => !qe.source.actions).map((qe) => qe.field), Oe = re.indexOf(w), fe = Oe >= 0 ? re[Oe + 1] : void 0;
    if (!fe) return;
    const Ge = R.clientX, At = (qe) => {
      var kt;
      return mn[qe] ?? ((kt = ue.find((Dt) => Dt.field === qe)) == null ? void 0 : kt.source.width) ?? 160;
    }, Ot = At(w), Qe = At(fe), Qt = (qe) => {
      const { width: kt, nextWidth: Dt } = Ts(Ot, Qe, qe, jo);
      return Me((Ni) => ({ ...Ni, [w]: kt, [fe]: Dt })), { width: kt, nextWidth: Dt };
    }, Fn = (qe) => {
      Qt(qe.clientX - Ge);
    }, bt = (qe) => {
      const { width: kt, nextWidth: Dt } = Qt(qe.clientX - Ge);
      P == null || P(w, kt), P == null || P(fe, Dt), M == null || M.setItem(`columns.${w}.width`, kt), M == null || M.setItem(`columns.${fe}.width`, Dt), window.removeEventListener("pointermove", Fn), window.removeEventListener("pointerup", bt);
    };
    window.addEventListener("pointermove", Fn), window.addEventListener("pointerup", bt);
  }, Vr = (w, R) => {
    L == null || L(R), O === void 0 && (He(R), M == null || M.setItem("columns.sorted", R)), Ne(w), M == null || M.setItem("columns.segments", w);
  };
  return /* @__PURE__ */ o(
    lc,
    {
      style: n,
      noDataText: r,
      error: c,
      withPagination: y,
      withHeader: m,
      withHeaderToggling: p,
      withExcelExport: h,
      selectable: S,
      rowActions: ne,
      rowActionsPanel: xe,
      rowActionsAt: he,
      hasActionsColumn: d,
      hoverSlotStart: H,
      hoverSlotEnd: W,
      actionLeavesStart: K,
      actionLeavesEnd: Y,
      dataSegments: We,
      bulkActions: de,
      breakpoint: ye,
      layout: ke,
      onRow: T,
      maxBodyHeight: Ue,
      limits: l,
      groupLayout: be,
      groupAt: Be,
      editMode: U,
      multiSort: Z,
      selected: ir,
      setSelected: bi,
      edit: Lt,
      draft: Vt,
      setDraft: un,
      startEdit: ki,
      saveEdit: Si,
      openArrays: ce,
      setOpenArrays: ut,
      menuKey: Ze,
      setMenuKey: Pt,
      toggleExpand: _i,
      filters: ot,
      setFilters: yi,
      openFilter: dn,
      setOpenFilter: jt,
      filterAnchors: or,
      rules: fn,
      commitRules: xi,
      setPage: Ur,
      widths: mn,
      startResize: Ti,
      drag: ft,
      setDrag: xt,
      dragOver: nr,
      setDragOver: Ut,
      dropSegment: (w) => {
        const R = ft;
        if (xt(null), Ut(null), !R || R.kind !== "segment" || R.id === w) return;
        const re = ht.map((Qe) => Qe.id), Oe = re.indexOf(R.id), fe = re.indexOf(w);
        if (Oe < 0 || fe < 0) return;
        const Ge = [...re], [At] = Ge.splice(Oe, 1);
        Ge.splice(fe, 0, At);
        const Ot = fo(Dn, Ge, qt);
        Vr(
          Ot.map((Qe) => Qe.id),
          Ot.flatMap((Qe) => Qe.leaves.map((Qt) => Qt.field))
        );
      },
      dropField: (w, R) => {
        const re = ft;
        if (xt(null), Ut(null), !re || re.kind !== "field" || re.segmentId !== w || re.field === R) return;
        const Oe = ht.map((fe) => {
          if (fe.id !== w) return fe;
          const Ge = fe.leaves.map((bt) => bt.field), At = Ge.indexOf(re.field), Ot = Ge.indexOf(R);
          if (At < 0 || Ot < 0) return fe;
          const Qe = [...Ge], [Qt] = Qe.splice(At, 1);
          Qe.splice(Ot, 0, Qt);
          const Fn = new Map(fe.leaves.map((bt) => [bt.field, bt]));
          return { ...fe, leaves: Qe.map((bt) => Fn.get(bt)) };
        });
        Vr(
          Oe.map((fe) => fe.id),
          Oe.flatMap((fe) => fe.leaves.map((Ge) => Ge.field))
        );
      },
      segments: ht,
      ordered: a,
      keys: pt,
      pageNodes: yn,
      bodyNodes: hi,
      windowed: ar,
      busy: gi,
      colSpan: it,
      source: pn,
      leaves: ue,
      columnsOpen: Et,
      setColumnsOpen: _e,
      hideField: vi,
      hidden: Gt,
      downloadCsv: wi,
      safePage: Zt,
      isFetcher: Re,
      remotePages: Cn,
      pageCount: jr,
      clientPageCount: bn,
      pageSize: Ke,
      setLimitState: rt,
      setScrollTop: Ln,
      compact: Je,
      expanded: Xe,
      markup: z
    }
  );
}
fc.Column = zr;
function mc(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function pc(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function pl({
  src: e,
  darkSrc: t,
  component: n,
  darkComponent: r,
  alt: i = "",
  style: c,
  width: s,
  height: l,
  size: u,
  ...f
}) {
  const { theme: y } = Rr(), m = at(u), p = mc(y, { component: n, darkComponent: r }), h = s != null || l != null, N = h ? { width: s, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (p)
    return /* @__PURE__ */ o(
      p,
      {
        className: k("dmc-icon", h ? void 0 : `size-${m}`),
        "data-dmc-size": h ? void 0 : m,
        style: q(N, c),
        "aria-hidden": i ? void 0 : !0,
        role: i ? "img" : void 0,
        "aria-label": i || void 0,
        ...f
      }
    );
  const S = pc(y, { src: e, darkSrc: t });
  return S ? /* @__PURE__ */ o(
    "img",
    {
      src: S,
      alt: i,
      width: s,
      height: l,
      className: k("dmc-icon", h ? void 0 : `size-${m}`),
      "data-dmc-size": h ? void 0 : m,
      style: q(N, c),
      ...f
    }
  ) : null;
}
const Jo = wn({ animate: !1 });
function hc() {
  return ln(Jo);
}
const Zo = wn(null);
function gc() {
  return ln(Zo);
}
const Hr = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, Qo = "transform 0.6s ease, opacity 0.6s ease", bc = {
  transform: "translateX(100%)",
  opacity: 0.92
}, yc = {
  transform: "translateX(0)",
  opacity: 1,
  transition: Qo
};
function Kr(e) {
  const [t, n] = E(!e);
  return me(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const i = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(i);
  }, [e]), e ? t ? yc : { ...bc, transition: Qo } : null;
}
function ei({ children: e, style: t, className: n, ...r }) {
  return /* @__PURE__ */ o(
    "header",
    {
      className: k("dmc-layout-header", n),
      style: t,
      ...r,
      children: e
    }
  );
}
ei.__DMC_LAYOUT_PART = "header";
function ti({ children: e, style: t, className: n, ...r }) {
  return /* @__PURE__ */ o(
    "footer",
    {
      className: k("dmc-layout-footer", n),
      style: t,
      ...r,
      children: e
    }
  );
}
ti.__DMC_LAYOUT_PART = "footer";
function ni({ children: e, style: t, className: n, animate: r, ...i }) {
  const { animate: c } = hc(), l = Kr(r ?? c);
  return /* @__PURE__ */ o(
    "main",
    {
      className: k("dmc-layout-content", "dmc-ui-layout", n),
      style: q(
        Hr,
        l,
        t
      ),
      ...i,
      children: e
    }
  );
}
ni.__DMC_LAYOUT_PART = "content";
const vc = {
  xs: 480,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600,
  xxxl: 1920
};
function xc(e) {
  return vc[e];
}
function Wr(e) {
  return e.type;
}
function _c(e) {
  return Tt(e) ? Wr(e).__DMC_LAYOUT_PART != null : !1;
}
function kc(e) {
  return Tt(e) ? Wr(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function Sc(e) {
  return Mr.toArray(e).some((t) => _c(t) || kc(t));
}
function wc(e) {
  return Mr.toArray(e).some((t) => Tt(t) ? Wr(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function yo(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function Tc({
  collapsed: e,
  reverseArrow: t,
  onClick: n
}) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: "dmc-layout-sider-trigger-btn",
      "aria-label": e ? "Развернуть боковую панель" : "Свернуть боковую панель",
      onClick: n,
      children: /* @__PURE__ */ o(
        "span",
        {
          className: k(
            "dmc-layout-sider-trigger-arrow",
            (t ? !e : e) ? "dmc-layout-sider-trigger-arrow--right" : void 0
          ),
          "aria-hidden": !0
        }
      )
    }
  );
}
function Nc(e, t) {
  const [n, r] = E(!1), i = oe(t);
  return i.current = t, me(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const s = `(max-width: ${xc(e) - 1}px)`, l = window.matchMedia(s), u = (y) => {
      var m;
      r(y), (m = i.current) == null || m.call(i, y);
    };
    u(l.matches);
    const f = (y) => {
      u(y.matches);
    };
    return l.addEventListener("change", f), () => l.removeEventListener("change", f);
  }, [e]), n;
}
function ri({
  children: e,
  width: t = 200,
  collapsedWidth: n = 80,
  collapsible: r = !1,
  collapsed: i,
  defaultCollapsed: c = !1,
  reverseArrow: s = !1,
  theme: l = "dark",
  trigger: u,
  breakpoint: f,
  zeroWidthTriggerStyle: y,
  style: m,
  className: p,
  onCollapse: h,
  onBreakpoint: N,
  ...S
}) {
  const x = Nc(f, N), A = i !== void 0, [D, $] = E(c), g = oe(x), O = gc(), L = Nt();
  me(() => {
    if (O)
      return O.addSider(L), () => O.removeSider(L);
  }, [O, L]);
  const B = A ? i : D, P = x || B;
  me(() => {
    const ie = g.current;
    x && !ie ? h == null || h(!0, "responsive") : !x && ie && !A && ($(c), h == null || h(c, "responsive")), g.current = x;
  }, [x, A, c, h]);
  const Q = se(
    (ie, Z) => {
      A || $(ie), h == null || h(ie, Z);
    },
    [A, h]
  ), pe = (ie) => {
    ie.stopPropagation(), !x && Q(!B, "clickTrigger");
  }, V = yo(t, 200), le = yo(n, 80), J = P && (n === 0 || le === "0px"), ee = u === null ? null : u ?? /* @__PURE__ */ o(
    Tc,
    {
      collapsed: P,
      reverseArrow: s,
      onClick: pe
    }
  );
  return /* @__PURE__ */ b(
    "aside",
    {
      className: k(
        "dmc-layout-sider",
        P ? "dmc-layout-sider--collapsed" : void 0,
        s ? "dmc-layout-sider--reverse" : void 0,
        J ? "dmc-layout-sider--zero-width" : void 0,
        p
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": P ? "true" : "false",
      style: q(
        {
          width: P ? le : V,
          flexBasis: P ? le : V
        },
        m
      ),
      ...S,
      children: [
        /* @__PURE__ */ o("div", { className: "dmc-layout-sider-children", children: e }),
        r && ee && !J ? /* @__PURE__ */ o("div", { className: "dmc-layout-sider-trigger", children: ee }) : null,
        r && ee && J ? /* @__PURE__ */ o("div", { className: "dmc-layout-sider-zero-trigger", style: y, children: ee }) : null
      ]
    }
  );
}
ri.__DMC_LAYOUT_PART = "sider";
const Mc = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function Cc({
  children: e,
  outlet: t,
  style: n,
  animate: r = !1,
  className: i,
  ...c
}) {
  const s = Kr(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ o(
    "div",
    {
      className: k("dmc-ui-layout", i),
      style: q(Hr, s, n),
      ...c,
      children: l
    }
  );
}
function Ec({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: i,
  animate: c = !1,
  className: s,
  ...l
}) {
  const u = Kr(c), f = n !== void 0 ? n : e;
  return /* @__PURE__ */ b("div", { className: k("dmc-ui-layout-shell", s), style: r, ...l, children: [
    /* @__PURE__ */ o("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ o(
      "main",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: q(Hr, u, i),
        children: f
      }
    )
  ] });
}
function Pc({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: i,
  ...c
}) {
  const [s, l] = E([]), u = tt(
    () => ({
      addSider: (y) => {
        l((m) => m.includes(y) ? m : [...m, y]);
      },
      removeSider: (y) => {
        l((m) => m.filter((p) => p !== y));
      }
    }),
    []
  ), f = r ?? (wc(e) || s.length > 0);
  return /* @__PURE__ */ o(Zo.Provider, { value: u, children: /* @__PURE__ */ o(Jo.Provider, { value: { animate: n }, children: /* @__PURE__ */ o(
    "div",
    {
      className: k("dmc-layout", f ? "dmc-layout--has-sider" : void 0, i),
      style: q(
        Mc,
        f ? { flexDirection: "row", alignItems: "stretch" } : null,
        t
      ),
      ...c,
      children: e
    }
  ) }) });
}
function oi({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: i,
  animate: c = !1,
  hasSider: s,
  className: l,
  ...u
}) {
  return t ? /* @__PURE__ */ o(
    Ec,
    {
      header: t,
      outlet: n,
      style: r,
      contentStyle: i,
      animate: c,
      className: l,
      ...u,
      children: e
    }
  ) : Sc(e) ? /* @__PURE__ */ o(
    Pc,
    {
      animate: c,
      hasSider: s,
      style: r,
      className: l,
      ...u,
      children: e
    }
  ) : /* @__PURE__ */ o(
    Cc,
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
oi.__DMC_LAYOUT_ROOT = !0;
const hl = Object.assign(oi, {
  Header: ei,
  Sider: ri,
  Content: ni,
  Footer: ti
}), Lc = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function gl({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ o("div", { style: q(Lc, t), ...n, children: e });
}
function ii(e) {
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
const Ic = 4.5, Ac = 3;
function ai(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function Oc(e) {
  const t = e.type ?? "info", { notification: n } = j.getConfigSnapshot();
  return {
    title: e.title,
    children: e.message,
    color: ii(t),
    closable: !0,
    icon: e.icon,
    action: e.actions,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null ? !0 : void 0,
    life: ai(
      e.duration ?? n.duration,
      Ic,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function Dc(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = j.getConfigSnapshot();
  return {
    children: e.content,
    color: ii(t),
    loading: n,
    sticky: n,
    icon: e.icon,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null && !n ? !0 : void 0,
    life: ai(
      e.duration ?? r.duration,
      Ac,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const Fc = { destroy: () => {
} };
function $c(e) {
  return { placement: e.placement, key: e.key };
}
function si() {
  const e = (n) => {
    const r = Dc(n), i = $c(n), c = j.getConfigSnapshot().message.maxCount ?? Dr;
    if (n.type === "loading") {
      const l = j.showMessage(r, i);
      return {
        destroy: () => {
          j.removeMessage(l);
        }
      };
    }
    if (c === 1 && !n.key) {
      j.replaceMessage(r, i);
      return;
    }
    const s = j.showMessage(r, i);
    return n.key ? {
      destroy: () => {
        j.destroyMessage(n.key);
      }
    } : {
      destroy: () => {
        j.removeMessage(s);
      }
    };
  }, t = (n) => (r, i) => {
    e({ ...i, content: r, type: n });
  };
  return {
    open: e,
    success: t("success"),
    error: t("error"),
    info: t("info"),
    warning: t("warning"),
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? Fc,
    config: (n) => {
      j.patchMessageConfig(n);
    },
    destroy: (n) => {
      j.destroyMessage(n);
    }
  };
}
const bl = si();
function yl() {
  return tt(() => si(), []);
}
function tn(e, t) {
  const n = t.okCancel ?? e === "confirm", r = j.showModal({
    ...t,
    type: e,
    okCancel: n
  });
  return {
    destroy: () => {
      j.removeModal(r);
    },
    update: (i) => {
      j.updateModal(r, i);
    }
  };
}
function ci() {
  return {
    open: (e) => tn("open", e),
    confirm: (e) => tn("confirm", { ...e, okCancel: e.okCancel ?? !0 }),
    info: (e) => tn("info", e),
    success: (e) => tn("success", e),
    error: (e) => tn("error", e),
    warning: (e) => tn("warning", e),
    destroy: (e) => {
      j.destroyModal(e);
    }
  };
}
const vl = ci();
function xl() {
  return tt(() => ci(), []);
}
const hr = /* @__PURE__ */ new Map(), vo = 3e3;
function Bc(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = hr.get(e);
  return n != null && t - n < vo ? !1 : (hr.set(e, t), setTimeout(() => {
    hr.delete(e);
  }, vo), !0);
}
function li(e) {
  !e.key && !Bc(e.message) || j.pushNotification(Oc(e), {
    placement: e.placement,
    key: e.key
  });
}
function nn(e, t, n, r) {
  li({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const Rc = {
  /** Как antd `notification.open`. */
  open: (e) => {
    li(e);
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
    j.patchNotificationConfig(e);
  },
  /** Как antd `notification.destroy`. Без `key` — закрыть все. */
  destroy: (e) => {
    j.destroyNotification(e);
  }
};
function _l() {
  return Rc;
}
function xo(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function zc({
  children: e,
  className: t,
  value: n,
  buffer: r,
  color: i,
  label: c = !1,
  stripe: s = !1,
  animation: l = !1,
  indeterminate: u = !1,
  thickness: f = 4,
  reverse: y = !1,
  border: m = !1,
  style: p
}) {
  const h = xo(n), N = xo(r);
  return /* @__PURE__ */ b(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": u ? void 0 : h,
      className: k(
        "dmc-progress-bar",
        i ? `dmc-progress-bar--${i}` : void 0,
        !u && s ? "dmc-progress-bar--stripe" : void 0,
        !u && l ? "dmc-progress-bar--animation" : void 0,
        u ? "dmc-progress-bar--indeterminate" : void 0,
        y ? "dmc-progress-bar--reverse" : void 0,
        m ? "dmc-progress-bar--border" : void 0,
        t
      ),
      style: { height: f, ...p },
      children: [
        /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-progress-bar__track",
            style: {
              width: r != null && !u ? `${N}%` : void 0
            }
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-progress-bar__value",
            style: {
              width: n != null && !u ? `${h}%` : void 0
            }
          }
        ),
        !u && e ? /* @__PURE__ */ o("div", { className: "dmc-progress-bar__label", children: e }) : null,
        !u && !e && c ? /* @__PURE__ */ b("div", { className: "dmc-progress-bar__label", children: [
          h,
          "%"
        ] }) : null
      ]
    }
  );
}
function _o(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function Hc({
  children: e,
  className: t,
  value: n,
  buffer: r,
  color: i,
  label: c = !1,
  indeterminate: s = !1,
  size: l = 128,
  thickness: u = 5,
  reverse: f = !1,
  border: y = !1,
  style: m
}) {
  const p = Nt().replace(/:/g, ""), h = l > 0 ? l : 128, N = u > 0 ? u : 5, S = h / 2 - N / 2, x = 2 * Math.PI * S, A = _o(n), D = _o(r), $ = (100 - A) / 100 * x, g = (100 - D) / 100 * x, O = S / (1 - N / h) * 2, L = N / h * O, B = f ? "-" : "";
  return /* @__PURE__ */ b(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": s ? void 0 : A,
      style: { width: O, height: O, ...m },
      className: k(
        "dmc-progress-circular",
        i ? `dmc-progress-circular--${i}` : void 0,
        s ? "dmc-progress-circular--indeterminate" : void 0,
        f ? "dmc-progress-circular--reverse" : void 0,
        y ? "dmc-progress-circular--border" : void 0,
        t
      ),
      children: [
        /* @__PURE__ */ b(
          "svg",
          {
            style: { transform: "rotate(-90deg)" },
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${O} ${O}`,
            children: [
              /* @__PURE__ */ o("defs", { children: /* @__PURE__ */ b("linearGradient", { id: p || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "var(--dmc-color-primary)" }),
                /* @__PURE__ */ o("stop", { offset: "25%", stopColor: "var(--dmc-color-secondary)" }),
                /* @__PURE__ */ o("stop", { offset: "50%", stopColor: "var(--dmc-color-success)" }),
                /* @__PURE__ */ o("stop", { offset: "75%", stopColor: "var(--dmc-color-warning)" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "var(--dmc-color-error)" })
              ] }) }),
              /* @__PURE__ */ o(
                "circle",
                {
                  className: "dmc-progress-circular__underlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: S,
                  strokeWidth: L,
                  strokeDasharray: x,
                  strokeDashoffset: B + (s ? 0 : g)
                }
              ),
              /* @__PURE__ */ o(
                "circle",
                {
                  className: "dmc-progress-circular__overlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: S,
                  strokeWidth: L,
                  strokeDasharray: x,
                  strokeDashoffset: B + $,
                  style: i === "gradient" ? { stroke: `url(#${p || "dmc-progress-gradient"})` } : void 0
                }
              )
            ]
          }
        ),
        e ? /* @__PURE__ */ o("div", { className: "dmc-progress-circular__label", children: e }) : null,
        !s && !e && c ? /* @__PURE__ */ b("div", { className: "dmc-progress-circular__label", children: [
          A,
          "%"
        ] }) : null
      ]
    }
  );
}
function kl({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ o(Hc, { ...t }) : /* @__PURE__ */ o(zc, { ...t });
}
function Kc({ name: e, active: t, action: n }) {
  const [r, i] = E(!1), [c, s] = E(!1), l = r || c, u = (f) => {
    f.preventDefault(), n == null || n();
  };
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: k("dmc-radio-btn__chip"),
      "data-active": t ? "true" : "false",
      "data-highlight": l ? "true" : "false",
      onClick: u,
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      onFocus: () => s(!0),
      onBlur: () => s(!1),
      children: e
    }
  );
}
function Sl({ items: e, style: t, size: n }) {
  const r = at(n);
  return /* @__PURE__ */ o(
    "div",
    {
      className: k("dmc-radio-btn", `size-${r}`),
      "data-dmc-size": r,
      style: q(t),
      children: e == null ? void 0 : e.map((i) => /* @__PURE__ */ o(Kc, { name: i.name, active: i.active, action: i.action }, i.name))
    }
  );
}
function ko(e) {
  return e != null && e !== "";
}
function Wc(e) {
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
function wl({
  options: e = [],
  value: t,
  defaultValue: n,
  onChange: r,
  label: i,
  placeholder: c = "Выберите значение",
  disabled: s = !1,
  error: l = !1,
  msg: u,
  emptyText: f = "Нет вариантов",
  size: y,
  id: m,
  name: p,
  "aria-label": h,
  style: N,
  ...S
}) {
  const x = at(y), A = Nt(), D = m ?? A, $ = `${D}-label`, g = `${D}-listbox`, O = `${D}-error`, L = oe(null), B = oe(null), P = Wc(e), Q = t !== void 0, [pe, V] = E(n), le = Q ? t : pe, J = le != null ? P.findIndex((T) => T.value === le) : -1, ee = J >= 0 ? P[J] : null, [ie, Z] = E(!1), [ge, be] = E(-1), Be = !!(l && u), U = ie && !s, ve = U && ge >= 0 && ge < P.length ? `${g}-option-${ge}` : void 0;
  me(() => {
    s && ie && Z(!1);
  }, [s, ie]), me(() => {
    if (!U) return;
    const T = (z) => {
      L.current && !L.current.contains(z.target) && Z(!1);
    };
    return document.addEventListener("mousedown", T), () => document.removeEventListener("mousedown", T);
  }, [U]);
  const ne = () => P.findIndex((T) => !T.disabled), xe = () => {
    for (let T = P.length - 1; T >= 0; T -= 1)
      if (!P[T].disabled) return T;
    return -1;
  }, he = (T, z) => {
    if (P.length === 0) return -1;
    if (T < 0 || T >= P.length)
      return z > 0 ? ne() : xe();
    let G = T + z;
    for (; G >= 0 && G < P.length; ) {
      if (!P[G].disabled) return G;
      G += z;
    }
    return T;
  }, Ie = (T = 1) => {
    if (s) return;
    let z = -1;
    J >= 0 && !P[J].disabled ? z = J : z = T < 0 ? xe() : ne(), be(z), Z(!0);
  }, de = (T) => {
    var z;
    !T || T.disabled || (Q || V(T.value), r == null || r(T.value, T), Z(!1), (z = B.current) == null || z.focus());
  }, ye = () => {
    s || (U ? Z(!1) : Ie(1));
  }, ke = (T) => {
    var z;
    if (!s)
      switch (T.key) {
        case "Enter":
        case " ": {
          T.preventDefault(), U ? ge >= 0 && ge < P.length ? de(P[ge]) : Z(!1) : Ie(1);
          break;
        }
        case "ArrowDown": {
          T.preventDefault(), U ? be((G) => he(G, 1)) : Ie(1);
          break;
        }
        case "ArrowUp": {
          T.preventDefault(), U ? be((G) => he(G, -1)) : Ie(-1);
          break;
        }
        case "Home": {
          U && (T.preventDefault(), be(ne()));
          break;
        }
        case "End": {
          U && (T.preventDefault(), be(xe()));
          break;
        }
        case "Escape": {
          U && (T.preventDefault(), Z(!1), (z = B.current) == null || z.focus());
          break;
        }
        case "Tab": {
          U && Z(!1);
          break;
        }
      }
  };
  return /* @__PURE__ */ b(
    "div",
    {
      ref: L,
      className: k("dmc-ui-select", `size-${x}`),
      "data-dmc-size": x,
      "data-open": U ? "true" : "false",
      "data-disabled": s ? "true" : "false",
      "data-error": l ? "true" : "false",
      style: N,
      ...S,
      children: [
        i ? /* @__PURE__ */ o(
          "label",
          {
            id: $,
            htmlFor: D,
            className: "dmc-ui-select-caption",
            children: i
          }
        ) : null,
        p ? /* @__PURE__ */ o("input", { type: "hidden", name: p, value: le ?? "" }) : null,
        /* @__PURE__ */ b("div", { className: "dmc-ui-select-control", children: [
          /* @__PURE__ */ b(
            "button",
            {
              ref: B,
              id: D,
              type: "button",
              className: "dmc-ui-select-trigger",
              role: "combobox",
              "aria-expanded": U,
              "aria-haspopup": "listbox",
              "aria-controls": g,
              "aria-activedescendant": ve,
              "aria-labelledby": i ? $ : void 0,
              "aria-label": i ? void 0 : h || c || "Выбор значения",
              "aria-invalid": l || void 0,
              "aria-describedby": Be ? O : void 0,
              disabled: s,
              onClick: ye,
              onKeyDown: ke,
              children: [
                /* @__PURE__ */ o("span", { className: "dmc-ui-select-value", children: ee ? /* @__PURE__ */ b(zt, { children: [
                  ee.color ? /* @__PURE__ */ o(
                    "span",
                    {
                      className: "dmc-ui-select-dot",
                      style: { backgroundColor: ee.color },
                      "aria-hidden": "true"
                    }
                  ) : null,
                  /* @__PURE__ */ o("span", { className: "dmc-ui-select-label", children: ee.label }),
                  ko(ee.badge) ? /* @__PURE__ */ o(
                    "span",
                    {
                      className: "dmc-ui-select-badge",
                      "data-colored": ee.color ? "true" : void 0,
                      style: ee.color ? { "--dmc-select-badge-color": ee.color } : void 0,
                      children: ee.badge
                    }
                  ) : null
                ] }) : /* @__PURE__ */ o("span", { className: "dmc-ui-select-placeholder", children: c }) }),
                /* @__PURE__ */ o("span", { className: "dmc-ui-select-arrow", "aria-hidden": "true", children: /* @__PURE__ */ o("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ o(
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
          U ? /* @__PURE__ */ o(
            "ul",
            {
              id: g,
              className: "dmc-ui-select-dropdown",
              role: "listbox",
              "aria-labelledby": i ? $ : void 0,
              children: P.length === 0 ? /* @__PURE__ */ o("li", { className: "dmc-ui-select-empty", role: "presentation", children: f }) : P.map((T, z) => {
                const G = J === z, Ue = z === ge;
                return /* @__PURE__ */ b(
                  "li",
                  {
                    id: `${g}-option-${z}`,
                    role: "option",
                    className: "dmc-ui-select-option",
                    "aria-selected": G,
                    "aria-disabled": T.disabled || void 0,
                    "data-selected": G ? "true" : "false",
                    "data-active": Ue ? "true" : "false",
                    "data-disabled": T.disabled ? "true" : "false",
                    onMouseEnter: () => {
                      T.disabled || be(z);
                    },
                    onMouseDown: (M) => {
                      M.preventDefault();
                    },
                    onClick: () => de(T),
                    children: [
                      T.color ? /* @__PURE__ */ o(
                        "span",
                        {
                          className: "dmc-ui-select-dot",
                          style: { backgroundColor: T.color },
                          "aria-hidden": "true"
                        }
                      ) : null,
                      /* @__PURE__ */ o("span", { className: "dmc-ui-select-option-label", children: T.label }),
                      ko(T.badge) ? /* @__PURE__ */ o(
                        "span",
                        {
                          className: "dmc-ui-select-badge",
                          "data-colored": T.color ? "true" : void 0,
                          style: T.color ? { "--dmc-select-badge-color": T.color } : void 0,
                          children: T.badge
                        }
                      ) : null,
                      G ? /* @__PURE__ */ o("span", { className: "dmc-ui-select-check", "aria-hidden": "true", children: "✓" }) : null
                    ]
                  },
                  String(T.value)
                );
              })
            }
          ) : null
        ] }),
        Be ? /* @__PURE__ */ o("span", { id: O, className: "dmc-ui-select-error", children: u }) : null
      ]
    }
  );
}
function Tl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ b(
    st,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ o(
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
        /* @__PURE__ */ o(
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
            children: /* @__PURE__ */ o(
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
        /* @__PURE__ */ o(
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
            children: /* @__PURE__ */ o(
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
function Nl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ b(
    st,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ o("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ o(
          "path",
          {
            d: "M78,19H22c-6.6,0-12,5.4-12,12v31c0,6.6,5.4,12,12,12h37.2c0.4,3,1.8,5.6,3.7,7.6c2.4,2.5,5.1,4.1,9.1,4 c-1.4-2.1-2-7.2-2-10.3c0-0.4,0-0.8,0-1.3h8c6.6,0,12-5.4,12-12V31C90,24.4,84.6,19,78,19z",
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ o("circle", { cx: "30", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ o(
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
        /* @__PURE__ */ o("circle", { cx: "50", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ o(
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
        /* @__PURE__ */ o("circle", { cx: "70", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ o(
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
function Kn({
  x: e,
  y: t,
  opacity: n,
  begin: r
}) {
  return /* @__PURE__ */ o("g", { transform: `translate(${e} ${t})`, children: /* @__PURE__ */ o("rect", { x: "-20", y: "-20", width: "40", height: "40", fill: "currentColor", opacity: n, children: /* @__PURE__ */ o(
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
function Ml({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ b(
    st,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ o("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ o(Kn, { x: 25, y: 25, opacity: "0.9", begin: "0s" }),
        /* @__PURE__ */ o(Kn, { x: 75, y: 25, opacity: "0.8", begin: "0.1s" }),
        /* @__PURE__ */ o(Kn, { x: 25, y: 75, opacity: "0.7", begin: "0.3s" }),
        /* @__PURE__ */ o(Kn, { x: 75, y: 75, opacity: "0.6", begin: "0.2s" })
      ]
    }
  );
}
const Yc = [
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
function Cl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    st,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: Yc.map(([r, i, c, s]) => /* @__PURE__ */ o("circle", { cx: r, cy: i, r: "12.5", fillOpacity: s, children: /* @__PURE__ */ o(
        "animate",
        {
          attributeName: "fill-opacity",
          begin: c,
          dur: "1s",
          values: "1;.2;1",
          calcMode: "linear",
          repeatCount: "indefinite"
        }
      ) }, `${r}-${i}`))
    }
  );
}
function El({ size: e = "1em", color: t, className: n }) {
  const r = Nt().replace(/:/g, ""), i = `${r}-hourglass-clip1`, c = `${r}-hourglass-clip2`;
  return /* @__PURE__ */ o(
    st,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: /* @__PURE__ */ b("g", { children: [
        /* @__PURE__ */ o(
          "path",
          {
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "5",
            strokeMiterlimit: 10,
            d: "M58.4,51.7c-0.9-0.9-1.4-2-1.4-2.3s0.5-0.4,1.4-1.4 C70.8,43.8,79.8,30.5,80,15.5H70H30H20c0.2,15,9.2,28.1,21.6,32.3c0.9,0.9,1.4,1.2,1.4,1.5s-0.5,1.6-1.4,2.5 C29.2,56.1,20.2,69.5,20,85.5h10h40h10C79.8,69.5,70.8,55.9,58.4,51.7z"
          }
        ),
        /* @__PURE__ */ o("clipPath", { id: i, children: /* @__PURE__ */ b("rect", { x: "15", y: "20", width: "70", height: "25", children: [
          /* @__PURE__ */ o(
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
          /* @__PURE__ */ o(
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
        /* @__PURE__ */ o("clipPath", { id: c, children: /* @__PURE__ */ b("rect", { x: "15", y: "55", width: "70", height: "25", children: [
          /* @__PURE__ */ o(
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
          /* @__PURE__ */ o(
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
        /* @__PURE__ */ o(
          "path",
          {
            d: "M29,23c3.1,11.4,11.3,19.5,21,19.5S67.9,34.4,71,23H29z",
            clipPath: `url(#${i})`,
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ o(
          "path",
          {
            d: "M71.6,78c-3-11.6-11.5-20-21.5-20s-18.5,8.4-21.5,20H71.6z",
            clipPath: `url(#${c})`,
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ o(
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
function Pl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    st,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 64 64",
      fill: "currentColor",
      stroke: "currentColor",
      children: /* @__PURE__ */ o("g", { strokeWidth: "4", strokeLinecap: "round", children: [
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
      ].map(([r, i]) => /* @__PURE__ */ o("line", { y1: "17", y2: "29", transform: `translate(32,32) rotate(${r})`, children: /* @__PURE__ */ o(
        "animate",
        {
          attributeName: "stroke-opacity",
          dur: "750ms",
          values: i,
          repeatCount: "indefinite"
        }
      ) }, r)) })
    }
  );
}
function Ll({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    st,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 38 38",
      stroke: "currentColor",
      children: /* @__PURE__ */ b("g", { transform: "translate(1 1)", strokeWidth: "2", fill: "none", fillRule: "evenodd", children: [
        /* @__PURE__ */ o("circle", { strokeOpacity: ".5", cx: "18", cy: "18", r: "18" }),
        /* @__PURE__ */ o("path", { d: "M36 18c0-9.94-8.06-18-18-18", children: /* @__PURE__ */ o(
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
function Il({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    st,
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
      ].map(([r, i]) => /* @__PURE__ */ o("path", { d: r, fill: "currentColor", opacity: "0.5", children: /* @__PURE__ */ o(
        "animateTransform",
        {
          attributeName: "transform",
          type: "rotate",
          from: "0 50 50",
          to: "360 50 50",
          dur: i,
          repeatCount: "indefinite"
        }
      ) }, i))
    }
  );
}
function Al({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    st,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      fill: "currentColor",
      children: /* @__PURE__ */ b("g", { transform: "scale(0.55)", children: [
        /* @__PURE__ */ o("circle", { cx: "30", cy: "150", r: "30", fill: "currentColor", children: /* @__PURE__ */ o(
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
        /* @__PURE__ */ o(
          "path",
          {
            d: "M90,150h30c0-49.7-40.3-90-90-90v30C63.1,90,90,116.9,90,150z",
            fill: "currentColor",
            children: /* @__PURE__ */ o(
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
        /* @__PURE__ */ o(
          "path",
          {
            d: "M150,150h30C180,67.2,112.8,0,30,0v30C96.3,30,150,83.7,150,150z",
            fill: "currentColor",
            children: /* @__PURE__ */ o(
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
const kn = {}, Xn = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Set();
let di = 0;
function So(e) {
  const t = Xn.get(e);
  if (t)
    for (const n of t)
      n();
}
function wo() {
  di += 1;
  for (const e of kr)
    e();
}
const yt = {
  subscribe(e, t) {
    let n = Xn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Xn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Xn.delete(e);
    };
  },
  subscribeVersion(e) {
    return kr.add(e), () => {
      kr.delete(e);
    };
  },
  getVersion() {
    return di;
  },
  getSlot(e) {
    var t;
    return (t = kn[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const i = kn[e];
    i && i.owner === r && i.key === n || (kn[e] = { node: t, key: n, owner: r }, So(e), wo());
  },
  unregister(e, t) {
    const n = kn[e];
    !n || n.owner !== t || (delete kn[e], So(e), wo());
  }
};
function ui(e) {
  const t = se(
    (r) => yt.subscribe(e, r),
    [e]
  ), n = se(() => yt.getSlot(e), [e]);
  return Ht(t, n, n);
}
function jc() {
  return Ht(
    yt.subscribeVersion,
    yt.getVersion,
    yt.getVersion
  );
}
const Uc = 3;
function Sr(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function wr(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function fi(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    wr(r) || (n += `${r}=${Sr(e[r])};`);
  return n;
}
function Vc(e, t) {
  const n = Object.keys(e).filter((i) => !wr(i)), r = Object.keys(t).filter((i) => !wr(i));
  if (n.length !== r.length) return !1;
  for (const i of r) {
    if (!Object.hasOwn(e, i)) return !1;
    const c = e[i], s = t[i];
    if (c !== s && Sr(c) !== Sr(s))
      return !1;
  }
  return !0;
}
function Tr(e, t = 0) {
  if (t > Uc) return "[deep]";
  if (e == null || typeof e == "boolean") return "";
  if (typeof e == "string" || typeof e == "number") return String(e);
  if (Array.isArray(e)) {
    let n = "";
    for (const r of e)
      n += `${Tr(r, t + 1)}|`;
    return n;
  }
  if (Tt(e)) {
    const n = e, r = n.type;
    let i = "Component";
    if (typeof r == "string") i = r;
    else if (typeof r == "function") {
      const c = r;
      i = c.displayName || c.name || "Component";
    }
    return `${i}:${fi(n.props)}>${Tr(n.props.children, t + 1)}`;
  }
  return "?";
}
function Yr(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ o(Kt, { slot: e, children: n });
  };
}
function Kt({ slot: e = "default", children: t, ...n }) {
  const r = Nt(), i = oe({ node: void 0, key: "" }), c = oe({
    snapshot: {},
    token: ""
  });
  let s;
  i.current.node === t ? s = i.current.key : (s = Tr(t), i.current = { node: t, key: s });
  let l = c.current.token;
  Vc(c.current.snapshot, n) || (l = fi(n), c.current = { snapshot: n, token: l });
  const u = `${l}#${s}`, f = oe(n);
  f.current = n;
  const y = oe(t);
  return y.current = t, nt(() => () => {
    yt.unregister(e, r);
  }, [e, r]), nt(() => {
    const m = y.current, p = Tt(m) ? Nr(m, { key: r, ...f.current }) : m;
    yt.register(e, p, u, r);
  }, [e, u, r]), null;
}
Kt.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const i = ui(e) ?? t;
  return typeof i == "function" ? i(n) : Tt(i) ? Object.keys(n).length === 0 ? i : Nr(i, { ...n, key: i.key }) : /* @__PURE__ */ o(zt, { children: i });
};
Kt.use = () => (jc(), {
  get: (e) => yt.getSlot(e),
  has: (e) => yt.getSlot(e) != null
});
Kt.Has = ({ name: e, children: t }) => ui(e) ? t : null;
Kt.Title = Yr("title");
Kt.Header = Yr("header");
Kt.Footer = Yr("footer");
const mi = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function Xc(e) {
  return Object.hasOwn(mi, e) ? e : "span";
}
function Ol({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: i,
  fz: c,
  style: s,
  ...l
}) {
  const u = Xc(t), { tag: f } = mi[u];
  return /* @__PURE__ */ o(
    Pe,
    {
      as: f,
      ...l,
      className: k("dmc-text"),
      "data-dmc-variant": u,
      c: r ?? n,
      fz: c ?? i,
      style: s,
      children: e
    }
  );
}
function Dl({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = _a,
  disabled: i = !1,
  style: c,
  id: s
}) {
  const { theme: l, setTheme: u } = Rr(), f = e ?? l, y = e !== void 0 && t !== void 0, m = s ?? Nt();
  return /* @__PURE__ */ b("label", { htmlFor: m, className: "dmc-theme-select", children: [
    n ? /* @__PURE__ */ o("span", { className: "dmc-theme-select-label", children: n }) : null,
    /* @__PURE__ */ o(
      "select",
      {
        id: m,
        value: f,
        onChange: (h) => {
          const N = h.target.value;
          if (y) {
            t(N);
            return;
          }
          u(N);
        },
        disabled: i,
        "aria-label": n || "Выбор темы",
        className: "dmc-theme-select-control",
        style: q(c),
        children: r.map(({ value: h, label: N }) => /* @__PURE__ */ o("option", { value: h, children: N }, h))
      }
    )
  ] });
}
function Fl({
  active: e,
  label: t,
  variant: n = "switch",
  onClick: r,
  onChange: i,
  style: c,
  size: s,
  disabled: l = !1,
  ariaLabel: u,
  trackStartIcon: f,
  trackEndIcon: y
}) {
  const m = at(s);
  if (n === "text")
    return t ? /* @__PURE__ */ o("span", { className: k("dmc-toggle", "dmc-toggle--text", `size-${m}`), "data-dmc-size": m, style: c, children: /* @__PURE__ */ o("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const p = (h) => {
    h.preventDefault(), !l && (r == null || r(h), i == null || i(!e));
  };
  return /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: k("dmc-toggle", `size-${m}`),
      "data-dmc-size": m,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: q(c),
      onClick: p,
      "aria-pressed": !!e,
      "aria-label": u || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ b("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          f || y ? /* @__PURE__ */ b("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ o("span", { className: "dmc-toggle__track-icon", children: f }),
            /* @__PURE__ */ o("span", { className: "dmc-toggle__track-icon", children: y })
          ] }) : null,
          /* @__PURE__ */ o("span", { className: "dmc-toggle__knob" })
        ] }),
        t ? /* @__PURE__ */ o("span", { className: "dmc-toggle__label", children: t }) : null
      ]
    }
  );
}
export {
  fr as ALL_RESIZE_EDGES,
  el as Alert,
  ca as Box,
  Ye as Button,
  tl as Container,
  fl as ContainerBorderTitle,
  uo as DATA_TABLE_BREAKPOINTS,
  fc as DataTable,
  zr as DataTableColumn,
  Ko as FONT_SCALE,
  Ls as GROUPED_INDENT_STEP,
  qo as INPUT_NATIVE_TYPE,
  pl as Icon,
  bo as Input,
  cl as LEGACY_M_TOKENS,
  rl as LIGHT_GREY,
  hl as Layout,
  nl as MAST_BLUE,
  jo as MIN_COLUMN_WIDTH,
  vr as MODAL_MIN_HEIGHT,
  ao as MODAL_MIN_WIDTH,
  gl as Main,
  C as MarkupTable,
  Wa as Message,
  as as Modal,
  us as Notification,
  kl as Progress,
  zc as ProgressBar,
  Hc as ProgressCircle,
  Sl as RadioBtn,
  er as SIZE_KEYS,
  wl as Select,
  ol as SideDrawer,
  ja as SideDrawerCloseButton,
  Ya as SiteModalHeader,
  Ir as Spinner,
  st as SpinnerBase,
  Tl as SpinnerClock,
  Nl as SpinnerComment,
  Ml as SpinnerCube,
  Cl as SpinnerGrid,
  El as SpinnerHourglass,
  Pl as SpinnerIos,
  Ll as SpinnerOval,
  Il as SpinnerPie,
  Al as SpinnerRadio,
  _a as THEME_OPTIONS,
  Kt as Template,
  Ol as Text,
  il as ThemeProvider,
  Dl as ThemeSelect,
  Fl as Toggle,
  Ts as applyColumnResizePair,
  vs as breakpointQuery,
  cn as cellText,
  xs as collectLeaves,
  Wo as collectSegments,
  zn as compareDraft,
  sl as controlSizes,
  zs as createTableStorage,
  ws as dataColumnsSpan,
  Yo as dataSegmentsWithoutActions,
  Es as filterRows,
  ll as getFontScale,
  ka as getThemeColors,
  _r as groupNodes,
  Os as groupedIndentPx,
  As as groupedIndentSteps,
  Is as groupedInlineLayout,
  St as headerText,
  on as leafNodes,
  q as mergeStyle,
  bl as message,
  vl as modal,
  ml as nestedExpandLayout,
  Rs as nextSortRules,
  ns as normalizeResizeEdges,
  Rc as notification,
  ks as orderLeaves,
  fo as orderSegments,
  Ds as paginateRows,
  Ss as partitionActionLeaves,
  _s as presentSegments,
  Vo as readColumns,
  en as readStored,
  Ps as resolveGroupedPresentation,
  mc as resolveIconComponent,
  pc as resolveIconSrc,
  at as resolveSize,
  al as rootMetrics,
  dl as scalePx,
  Vn as segmentSpan,
  Bs as sortRows,
  an as themes,
  Ns as toCsv,
  ul as tokens,
  yl as useMessage,
  xl as useModal,
  _l as useNotification,
  Rr as useTheme,
  Fs as windowRows
};
