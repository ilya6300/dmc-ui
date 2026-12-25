import { jsx as o, jsxs as b, Fragment as Bt } from "react/jsx-runtime";
import { useState as P, useRef as oe, useCallback as ie, useEffect as pe, createContext as Zn, Fragment as Mo, isValidElement as Tt, cloneElement as Nr, createElement as Ni, useContext as Sn, forwardRef as Le, useSyncExternalStore as zt, useId as Ht, useLayoutEffect as tt, useMemo as it, Children as Mr } from "react";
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
  const [c, s] = P(!0), [l, u] = P(1), f = oe(0), v = oe(null), g = oe(null), p = oe(0), m = oe(!1), N = ie(() => {
    s(!1), i();
  }, [i]), S = ie(() => {
    v.current != null && (window.clearTimeout(v.current), v.current = null), g.current = null;
  }, []), x = ie(
    (h) => {
      if (S(), h <= 0) {
        N();
        return;
      }
      f.current = h, p.current = e ?? h, g.current = Date.now() + h, v.current = window.setTimeout(() => {
        N();
      }, h);
    },
    [S, N, e]
  );
  pe(() => {
    if (!(t || e == null || e <= 0))
      return f.current = e, p.current = e, x(e), () => {
        S();
      };
  }, [S, e, x, t]), pe(() => {
    if (!r || t || e == null || e <= 0 || m.current)
      return;
    let h = 0;
    const D = () => {
      const E = g.current, R = p.current;
      if (E == null || R <= 0)
        return;
      const A = Math.max(0, E - Date.now());
      u(A / R), A > 0 && (h = window.requestAnimationFrame(D));
    };
    return h = window.requestAnimationFrame(D), () => {
      window.cancelAnimationFrame(h);
    };
  }, [e, r, t]);
  const I = ie(() => {
    !n || t || e == null || e <= 0 || (m.current = !0, g.current != null && (f.current = Math.max(0, g.current - Date.now())), S());
  }, [S, e, n, t]), O = ie(() => {
    !n || t || e == null || e <= 0 || (m.current = !1, x(f.current));
  }, [e, n, x, t]), $ = r && e != null && e > 0 && !t;
  return {
    visible: c,
    dismiss: N,
    progressRatio: l,
    handlePause: I,
    handleResume: O,
    showProgressBar: $
  };
}
const Mi = {}.hasOwnProperty;
function Ci(e) {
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
    Mi.call(e, n) && e[n] && (t = Co(t, n));
  return t;
}
function Co(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function k(...e) {
  return e.reduce(
    (t, n) => Co(t, Ci(n)),
    ""
  );
}
function J(...e) {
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
function Ei({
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
function Zc({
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
  onClick: v,
  life: g,
  sticky: p = !1,
  loading: m = !1,
  pauseOnHover: N = !1,
  showProgress: S = !1,
  style: x
}) {
  const I = ie(() => {
    f == null || f();
  }, [f]), { visible: O, dismiss: $, progressRatio: h, handlePause: D, handleResume: E, showProgressBar: R } = Lr({
    life: g,
    sticky: p,
    pauseOnHover: N,
    showProgress: S,
    onDismiss: I
  });
  if (!O)
    return null;
  const A = c ?? !!l, Z = t ?? null, se = m ? /* @__PURE__ */ o(Ir, { size: 18, thickness: 4 }) : i || (A ? /* @__PURE__ */ o(Pr, { color: n }) : null);
  return /* @__PURE__ */ b(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: k(
        "dmc-alert",
        l ? "dmc-alert--banner" : void 0,
        R ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": n,
      "data-variant": r,
      style: J(x, v ? { cursor: "pointer" } : void 0),
      onClick: v,
      onMouseEnter: D,
      onMouseLeave: E,
      children: [
        se ? /* @__PURE__ */ o("div", { className: "dmc-alert__icon", children: se }) : null,
        /* @__PURE__ */ b("div", { className: "dmc-alert__body", children: [
          e ? /* @__PURE__ */ o("div", { className: "dmc-alert__title", children: e }) : null,
          Z ? /* @__PURE__ */ o("div", { className: "dmc-alert__description", children: Z }) : null,
          s ? /* @__PURE__ */ o(
            "div",
            {
              className: "dmc-alert__action",
              onClick: (U) => {
                U.stopPropagation();
              },
              children: s
            }
          ) : null
        ] }),
        u ? /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-alert__close",
            onClick: (U) => {
              U.stopPropagation();
            },
            children: /* @__PURE__ */ o(Ei, { label: "Закрыть", onClick: () => $() })
          }
        ) : null,
        R ? /* @__PURE__ */ o(
          Er,
          {
            ratio: h,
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
const Pi = {
  render: Eo
}, Li = Zn(Pi);
function Ii(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Ai(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function Xn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Xr(e) {
  if (typeof e == "string" || typeof e == "number" || Xn(e))
    return e;
}
function Gr(e) {
  return Xn(e) ? e : void 0;
}
function Oi() {
  return Sn(Li);
}
function Di(e) {
  const t = e, n = Le(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function Fi(e, t, n, r) {
  return typeof e != "function" ? e : Ai(t) ? (i) => e({ ...i, ...Xn(n) ? n : {} }, r) : e(Xn(n) ? n : {}, r);
}
function Po(e, t, n) {
  const r = Oi(), i = r.render ?? Eo, c = {
    ...Ii(r),
    ...t,
    as: i(t)
  }, s = c.as, l = c.children, u = c.if, f = { ...c };
  if (delete f.as, delete f.children, delete f.if, delete f.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const v = s === void 0 ? e : s;
  if (!v)
    return null;
  const g = { ...f };
  for (const m of ["className", "style"])
    m in f && f[m] && typeof f[m] == "function" && (g[m] = Fi(f[m], v, n, f));
  g["aria-labelledby"] && g["aria-labelledby"] === g.id && delete g["aria-labelledby"];
  const p = typeof l == "function" ? l(n) : l;
  if (v === Mo) {
    if (!Tt(p))
      return p;
    const m = p.props ?? {}, N = Xr(
      typeof m.className == "function" ? m.className(n, g.className) : m.className
    ), S = Gr(
      typeof m.style == "function" ? m.style(n, g.style) : m.style
    ), x = Gr(g.style), I = k(N, Xr(g.className)), O = { ...S, ...x }, { className: $, style: h, ...D } = g, E = { ...D };
    return I && (E.className = I), Object.keys(O).length > 0 && (E.style = O), Nr(p, E);
  }
  return Ni(v, g, p);
}
Po.displayName = "internal/render";
const $i = "_side_1icj5_1", Ri = {
  side: $i
}, Qn = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], Bi = /* @__PURE__ */ new Set([
  "base",
  ...Qn.map((e) => e.key)
]), Gn = {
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
}, qn = {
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
}, Io = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Ao = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), zi = /* @__PURE__ */ new Set([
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
function Hi() {
  const [e, t] = P(Zr);
  return pe(() => {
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
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => Bi.has(t));
}
function Ki(e, t) {
  if (!Oo(e))
    return e;
  for (const n of Qn) {
    const r = e[n.key];
    if (t.has(n.key) && r != null)
      return r;
  }
  return e.base;
}
function Fn(e, t) {
  return `var(--dmc-${t ? `${t}-` : ""}${e})`;
}
function Wi(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in qr)
    return qr[t];
  if (e === "justify" && t in Jr)
    return Jr[t];
  if ((e === "bg" || e === "c") && t in qn)
    return Fn(qn[t], n);
  if (t in Lo) {
    if (Io.has(e))
      return Fn("padding", n);
    if (Ao.has(e))
      return Fn("margin", n);
    if (e === "bd")
      return Fn("border-radius", n);
  }
  return t;
}
function Yi(e, t, n) {
  const r = Wi(e, t, n);
  if (!(r == null || r === !1))
    return typeof r == "number" && zi.has(e) ? `${r}px` : String(r);
}
const ji = {
  primary: "bg-dmc-primary",
  secondary: "bg-dmc-secondary",
  success: "bg-dmc-success",
  warning: "bg-dmc-warning",
  error: "bg-dmc-error",
  surface: "bg-dmc-surface"
}, Ui = {
  primary: "text-dmc-primary",
  secondary: "text-dmc-secondary",
  success: "text-dmc-success",
  warning: "text-dmc-warning",
  error: "text-dmc-error",
  surface: "text-dmc-surface"
}, Vi = {
  primary: "bg-[var(--dmc-button-color-primary)]",
  secondary: "bg-[var(--dmc-button-color-secondary)]",
  success: "bg-[var(--dmc-button-color-success)]",
  warning: "bg-[var(--dmc-button-color-warning)]",
  error: "bg-[var(--dmc-button-color-error)]",
  surface: "bg-[var(--dmc-button-color-surface)]"
}, Xi = {
  primary: "text-[var(--dmc-button-color-primary)]",
  secondary: "text-[var(--dmc-button-color-secondary)]",
  success: "text-[var(--dmc-button-color-success)]",
  warning: "text-[var(--dmc-button-color-warning)]",
  error: "text-[var(--dmc-button-color-error)]",
  surface: "text-[var(--dmc-button-color-surface)]"
}, Gi = {
  p: "p-[var(--dmc-padding)]",
  px: "px-[var(--dmc-padding)]",
  py: "py-[var(--dmc-padding)]",
  pt: "pt-[var(--dmc-padding)]",
  pr: "pr-[var(--dmc-padding)]",
  pb: "pb-[var(--dmc-padding)]",
  pl: "pl-[var(--dmc-padding)]"
}, qi = {
  p: "p-[var(--dmc-button-padding)]",
  px: "px-[var(--dmc-button-padding)]",
  py: "py-[var(--dmc-button-padding)]",
  pt: "pt-[var(--dmc-button-padding)]",
  pr: "pr-[var(--dmc-button-padding)]",
  pb: "pb-[var(--dmc-button-padding)]",
  pl: "pl-[var(--dmc-button-padding)]"
}, Ji = {
  m: "m-[var(--dmc-margin)]",
  mx: "mx-[var(--dmc-margin)]",
  my: "my-[var(--dmc-margin)]",
  mt: "mt-[var(--dmc-margin)]",
  mr: "mr-[var(--dmc-margin)]",
  mb: "mb-[var(--dmc-margin)]",
  ml: "ml-[var(--dmc-margin)]"
}, Zi = {
  m: "m-[var(--dmc-button-margin)]",
  mx: "mx-[var(--dmc-button-margin)]",
  my: "my-[var(--dmc-button-margin)]",
  mt: "mt-[var(--dmc-button-margin)]",
  mr: "mr-[var(--dmc-button-margin)]",
  mb: "mb-[var(--dmc-button-margin)]",
  ml: "ml-[var(--dmc-button-margin)]"
};
function Qi(e, t, n) {
  if (typeof t == "string") {
    if (e === "c" && t === "var(--dmc-color-text-primary)")
      return "text-dmc-text-primary";
    if (e === "bd" && t === "1px solid var(--dmc-color-border)")
      return "border border-solid border-dmc-border";
    if (e === "bg" && t in qn) {
      if (!n) return ji[t];
      if (n === "button") return Vi[t];
    }
    if (e === "c" && t in qn) {
      if (!n) return Ui[t];
      if (n === "button") return Xi[t];
    }
    if (t in Lo) {
      if (Io.has(e)) {
        if (!n) return Gi[e];
        if (n === "button") return qi[e];
      }
      if (Ao.has(e)) {
        if (!n) return Ji[e];
        if (n === "button") return Zi[e];
      }
      if (e === "bd") {
        if (!n) return "[border:var(--dmc-border-radius)]";
        if (n === "button") return "[border:var(--dmc-button-border-radius)]";
      }
    }
  }
}
function ea(e, t, n) {
  const r = {}, i = [];
  for (const c of Object.keys(Gn)) {
    if (!(c in e))
      continue;
    const s = Ki(e[c], t), l = Qi(c, s, n);
    if (l) {
      i.push(l);
      continue;
    }
    const u = Yi(c, s, n);
    u != null && (r[Gn[c]] = u);
  }
  return { style: r, classNames: i };
}
const ta = /* @__PURE__ */ new Set();
function na(e) {
  const t = e;
  for (const n of Object.keys(Gn))
    if (n in t && Oo(t[n]))
      return !0;
  return !1;
}
function Do(e, t, n, r, i, c, s) {
  const l = {};
  for (const g of Object.keys(t))
    g in Gn || (l[g] = t[g]);
  const { style: u, classNames: f } = ea(t, c, s), v = k(
    typeof l.className == "string" ? l.className : void 0,
    ...f
  );
  return Po(e ?? "div", {
    ...l,
    className: v || void 0,
    style: { ...u, ...n },
    children: r,
    ref: i
  });
}
const ra = Le(function({ as: t, style: n, children: r, prefix: i, ...c }, s) {
  return Do(t, c, n, r, s, ta, i);
}), oa = Le(function({ as: t, style: n, children: r, prefix: i, ...c }, s) {
  const l = Hi();
  return Do(t, c, n, r, s, l, i);
}), Pe = Le(function(t, n) {
  return na(t) ? /* @__PURE__ */ o(oa, { ...t, ref: n }) : /* @__PURE__ */ o(ra, { ...t, ref: n });
});
Pe.displayName = "internal/Unstyled";
const ia = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function aa({
  dense: e,
  size: t,
  noPadding: n
}) {
  let r = "8px 12px", i = 12, c, s;
  if (e && (r = "4px 8px", i = 8), t) {
    const l = ia[t];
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
const Ar = Di(function({
  className: t,
  bodyClass: n,
  noPadding: r,
  col: i,
  row: c,
  noWrap: s,
  dense: l,
  square: u,
  size: f,
  align: v,
  justify: g,
  children: p,
  leftSection: m,
  rightSection: N,
  style: S,
  ...x
}, I) {
  const O = aa({ dense: l, size: f, noPadding: r }), $ = k(typeof t == "function" ? t({}) : t), h = p ? /* @__PURE__ */ o(
    Pe,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: c ? "row" : "column",
      align: v ?? "start",
      justify: g ?? "center",
      flex: "1 1 auto",
      children: p
    }
  ) : null;
  return /* @__PURE__ */ b(
    Pe,
    {
      ...x,
      ref: I,
      d: "flex",
      wrap: s ? "nowrap" : "wrap",
      dir: i ? "column" : void 0,
      pos: "relative",
      p: O.p,
      gap: O.gap,
      fz: O.fz,
      lh: O.lh,
      className: $ || void 0,
      style: { borderRadius: u ? 0 : 4, ...S },
      children: [
        Qr(m),
        h,
        Qr(N)
      ]
    }
  );
});
Ar.displayName = "internal/Sections";
function sa({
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
      style: J(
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
const ca = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" }
};
function la(e, t) {
  if (e == null)
    return { variant: "filled", color: t };
  const n = ca[e];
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
  leftSection: v,
  rightSection: g,
  type: p = "button",
  style: m,
  onClick: N,
  className: S,
  ...x
}) {
  const { variant: I, color: O } = la(t, n), $ = u || l, h = !e && !!v != !!g, D = h || i === "round", E = (R) => {
    if ($) {
      R.preventDefault();
      return;
    }
    N == null || N(R);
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
      p: D ? 0 : r,
      ...x,
      "data-dmc-size": r,
      "data-color": O,
      className: k(
        "dmc-button",
        `size-${r}`,
        `dmc-button--${I}`,
        i !== "default" ? `dmc-button--${i}` : void 0,
        c ? "dmc-button--block" : void 0,
        s ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        f ? "dmc-button--active" : void 0,
        h ? "dmc-button--icon" : void 0,
        S
      ),
      style: m,
      disabled: $,
      "aria-busy": l || void 0,
      "aria-pressed": f || void 0,
      onClick: E,
      children: /* @__PURE__ */ o(
        Ar,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: v,
          rightSection: g,
          style: { padding: 0, borderRadius: 0 },
          children: e
        }
      )
    }
  );
}
const da = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]), ua = /* @__PURE__ */ new Set(["start", "end", "center", "stretch"]), fa = {
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function ma(e) {
  return da.has(e) ? e : "start";
}
function pa(e) {
  return e === "between" || e === "around" || e === "evenly" ? { alignItems: fa[e] } : ua.has(e) ? { align: e } : { align: "stretch" };
}
function Qc({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: i = "start",
  align: c = "stretch",
  gap: s = 10,
  ...l
}) {
  const u = pa(c);
  return /* @__PURE__ */ o(
    Pe,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: ma(i),
      align: u.align,
      gap: s,
      w: n ?? "100%",
      c: "primary",
      style: J(
        { boxSizing: "border-box" },
        u.alignItems ? { alignItems: u.alignItems } : void 0,
        t
      ),
      children: e
    }
  );
}
const yn = {
  blueLg: "#2196f3",
  blue: "#236192",
  yellow: "#f0b323",
  error: "#df2727",
  green: "#3cab42"
}, sr = {
  primary: yn.blueLg,
  secondary: yn.blue,
  success: yn.green,
  warning: yn.yellow,
  error: yn.error,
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
}, ha = 4;
function ga(e, t = 12) {
  if (t === 0) return "none";
  const n = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${ha}px ${t}px ${n}`;
}
function ba(e) {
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
function ya(e) {
  return {
    ...e,
    cardShadow: ga(e, 12),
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
function va() {
  const e = {};
  for (const t of Object.keys(Or))
    e[t] = ya(ba(t));
  return e;
}
const an = va();
var To;
const el = ((To = an.light) == null ? void 0 : To.primary) ?? "#2196f3";
var No;
const tl = ((No = an.light) == null ? void 0 : No.border) ?? "#e2e8f0", xa = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function _a(e) {
  return e && Object.hasOwn(an, e) ? an[e] : an.light;
}
function Fo(e, t) {
  return {
    theme: e.theme,
    setTheme: t,
    colors: _a(e.theme)
  };
}
const $o = () => ({
  theme: "light"
});
let wt = $o(), rn = { controlled: !1 }, kn = null;
const gr = /* @__PURE__ */ new Set();
let Kn = !1, vn = 0;
function Wn() {
  kn = null;
  for (const e of gr)
    e();
}
function ka(e) {
  var n;
  const t = typeof e == "function" ? e(wt.theme) : e;
  !rn.controlled && wt.theme !== t && (wt = { theme: t }, Wn()), (n = rn.onThemeChange) == null || n.call(rn, t);
}
const Sa = (e) => {
  ka(e);
};
function eo() {
  wt = $o(), rn = { controlled: !1 }, Kn = !1, kn = null;
}
function to() {
  return kn || (kn = Fo(wt, Sa)), kn;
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
    t ? (wt.theme !== e.theme && (wt = { theme: e.theme }, n = !0), Kn = !0) : Kn || (wt = { theme: e.defaultTheme ?? "light" }, Kn = !0, n = !0), n && Wn();
  },
  incProvider() {
    vn += 1;
  },
  decProvider() {
    vn <= 0 || (vn -= 1, vn === 0 && (eo(), Wn()));
  },
  /** Только для unit-тестов. */
  resetForTests() {
    vn = 0, eo(), Wn();
  }
}, no = 24, Dr = 1, Ro = "topRight", Bo = "top", wa = [
  "top",
  "topLeft",
  "topRight",
  "bottom",
  "bottomLeft",
  "bottomRight",
  "center",
  "centerLeft",
  "centerRight"
], Ta = [
  "top",
  "bottom",
  "center",
  "centerLeft",
  "centerRight"
];
function Fr() {
  return {
    notification: { placement: Ro },
    message: { placement: Bo, maxCount: Dr }
  };
}
function Na(e, t) {
  return e ?? t.placement ?? Ro;
}
function Ma(e, t) {
  return e ?? t.placement ?? Bo;
}
function Ca(e) {
  return e === "top" || e.startsWith("top");
}
function Ea(e) {
  return e === "bottom" || e.startsWith("bottom");
}
function Pa(e) {
  return e === "center" || e.startsWith("center");
}
function ro(e, t) {
  return Pa(e) ? {} : Ca(e) ? { top: t.top ?? no, bottom: void 0 } : Ea(e) ? { bottom: t.bottom ?? no, top: void 0 } : {};
}
const La = [], Ia = [], Aa = [];
let je = [], Se = [], $e = [], br = 0, Yn = !1;
const Dt = /* @__PURE__ */ new Map();
let Ee = Fr();
const Ft = /* @__PURE__ */ new Map(), et = /* @__PURE__ */ new Map(), jn = /* @__PURE__ */ new Map(), yr = /* @__PURE__ */ new Set();
function Ce(e) {
  const t = jn.get(e);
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
function wn(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function lr(e) {
  const t = je.find((n) => n._messageId === e);
  t && (wn(t, Ft), Rt(t), je = je.filter((n) => n._messageId !== e), Ce("notification"));
}
function $n(e) {
  const t = Se.find((n) => n._messageId === e);
  t && (wn(t, et), Rt(t), Se = Se.filter((n) => n._messageId !== e), Ce("message"));
}
function Oa(e) {
  if (!(e != null && e._key))
    return;
  Dt.get(e._key) === e._modalId && Dt.delete(e._key);
}
function dr(e) {
  const t = $e.find((n) => n._modalId === e);
  t && (Oa(t), $e = $e.filter((n) => n._modalId !== e), Ce("modal"));
}
function Da() {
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
      wn(l, Ft), Rt(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  je = n;
}
function oo() {
  const e = Ee.message.maxCount ?? Dr;
  if (e <= 0)
    return;
  const t = new Set(Se.map((r) => r._placement));
  let n = Se;
  for (const r of t) {
    const i = n.filter((l) => l._placement === r);
    if (i.length <= e)
      continue;
    const c = i.slice(0, i.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      wn(l, et), Rt(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  Se = n;
}
function Fa(e, t) {
  const n = Na(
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
  const n = Ma(t == null ? void 0 : t.placement, Ee.message);
  return {
    ...e,
    _messageId: $r(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function Rn(e) {
  var t;
  Yn || typeof process < "u" && ((t = process.env) == null ? void 0 : t.NODE_ENV) !== "production" && console.warn(
    `[dmc-ui] ${e} вызван до mount FeedbackHost (ThemeProvider); событие буферизуется в store.`
  );
}
const j = {
  subscribe(e, t) {
    let n = jn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), jn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && jn.delete(e);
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
    return Se;
  },
  getModalSnapshot() {
    return $e;
  },
  setHostReady(e) {
    Yn = e;
  },
  isHostReady() {
    return Yn;
  },
  showModal(e) {
    Rn("modal");
    const t = e.key;
    if (t) {
      const r = Dt.get(t);
      r != null && dr(r);
    }
    const n = {
      ...e,
      _modalId: $r(),
      _key: t,
      _type: e.type ?? "open",
      _confirmLoading: !1
    };
    return t && Dt.set(t, n._modalId), $e = [...$e, n], Ce("modal"), n._modalId;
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
      $e = [], Dt.clear(), Ce("modal");
      return;
    }
    const t = Dt.get(e);
    t != null && dr(t);
  },
  pushNotification(e, t) {
    if (Rn("notification"), t != null && t.key) {
      const r = Ft.get(t.key);
      r != null && lr(r);
    }
    const n = Fa(e, t);
    return t != null && t.key && Ft.set(t.key, n._messageId), je = [...je, n], Da(), Ce("notification"), n._messageId;
  },
  removeNotification(e) {
    je.every((t) => t._messageId !== e) || lr(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of je)
        Rt(n);
      je = [], Ft.clear(), Ce("notification");
      return;
    }
    const t = Ft.get(e);
    t != null && lr(t);
  },
  clearNotifications() {
    j.destroyNotification();
  },
  replaceMessage(e, t) {
    if (Rn("message"), t != null && t.key) {
      const r = et.get(t.key);
      r != null && $n(r);
      const i = ur(e, t);
      return et.set(t.key, i._messageId), Se = [...Se, i], oo(), Ce("message"), i._messageId;
    }
    for (const r of Se)
      wn(r, et), Rt(r);
    et.clear();
    const n = ur(e, t);
    return Se = [n], Ce("message"), n._messageId;
  },
  showMessage(e, t) {
    if (Rn("message"), t != null && t.key) {
      const r = et.get(t.key);
      r != null && $n(r);
    }
    const n = ur(e, t);
    return t != null && t.key && et.set(t.key, n._messageId), Se = [...Se, n], oo(), Ce("message"), n._messageId;
  },
  removeMessage(e) {
    Se.every((t) => t._messageId !== e) || $n(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of Se)
        Rt(n);
      Se = [], et.clear(), Ce("message");
      return;
    }
    const t = et.get(e);
    t != null && $n(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    je = [], Se = [], $e = [], br = 0, Yn = !1, Ft.clear(), et.clear(), Dt.clear(), Ee = Fr(), Ce("notification"), Ce("message"), Ce("modal"), cr();
  }
};
function $a() {
  const e = ie(
    (r) => j.subscribe("notification", r),
    []
  ), t = ie(() => j.getNotificationSnapshot(), []), n = ie(() => La, []);
  return zt(e, t, n);
}
function Ra() {
  const e = ie(
    (r) => j.subscribe("message", r),
    []
  ), t = ie(() => j.getMessageSnapshot(), []), n = ie(() => Ia, []);
  return zt(e, t, n);
}
function Ba() {
  const e = ie(
    (r) => j.subscribe("modal", r),
    []
  ), t = ie(() => j.getModalSnapshot(), []), n = ie(() => Aa, []);
  return zt(e, t, n);
}
const za = Fr();
function Ha() {
  const e = ie(
    (r) => j.subscribeConfig(r),
    []
  ), t = ie(() => j.getConfigSnapshot(), []), n = ie(() => za, []);
  return zt(e, t, n);
}
const zo = Zn(null);
function Ho() {
  return Sn(zo);
}
function Ka({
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
  showProgress: v = !1,
  style: g,
  _messageId: p
}) {
  const m = Ho(), N = ie(() => {
    p != null && (m == null || m.remove(p)), l == null || l();
  }, [p, l, m]), { visible: S, progressRatio: x, handlePause: I, handleResume: O, showProgressBar: $ } = Lr({
    life: c,
    sticky: s,
    pauseOnHover: f,
    showProgress: v,
    onDismiss: N
  });
  if (!S)
    return null;
  const h = r ?? (n == null && !i), D = i ? /* @__PURE__ */ o(Ir, { size: 18, thickness: 4 }) : n || (h ? /* @__PURE__ */ o(Pr, { color: t }) : null);
  return /* @__PURE__ */ b(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: k("dmc-message", $ ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: J(g, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: I,
      onMouseLeave: O,
      children: [
        D ? /* @__PURE__ */ o("div", { className: "dmc-message__icon", children: D }) : null,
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
function Wa({
  title: e,
  titleId: t,
  toolbar: n,
  toolbarWrap: r = !0,
  style: i
}) {
  return /* @__PURE__ */ b("header", { className: "dmc-ui-modal-header", style: J(void 0, i), children: [
    /* @__PURE__ */ o("h2", { id: t, className: "dmc-ui-modal-header-title", children: e }),
    n ? r ? /* @__PURE__ */ o("div", { className: "dmc-ui-modal-header-toolbar", children: n }) : n : null
  ] });
}
function Ya({ onClick: e, title: t = "Закрыть", style: n }) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: "dmc-ui-drawer-close",
      title: t,
      "aria-label": t,
      onClick: e,
      style: J(void 0, n),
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
function nl({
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
  style: v,
  layoutStyle: g,
  rootStyle: p,
  usePortal: m = !0,
  closeOnBackdrop: N = !0
}) {
  const { theme: S } = Br(), [x, I] = P(!1);
  if (pe(() => {
    if (!e) {
      I(!1);
      return;
    }
    const E = requestAnimationFrame(() => I(!0));
    return () => cancelAnimationFrame(E);
  }, [e]), pe(() => {
    if (!e)
      return;
    const E = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = E;
    };
  }, [e]), pe(() => {
    if (!e || !t)
      return;
    const E = (R) => {
      R.key === "Escape" && t();
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [e, t]), !e)
    return null;
  const O = (E) => {
    N && t && E.target === E.currentTarget && t();
  }, $ = c ?? s, h = Number.isInteger(Number(n)) && Number(n) >= 0 && Number(n) <= 5 ? Number(n) : 2, D = /* @__PURE__ */ o(
    "div",
    {
      className: "dmc-ui-modal-background",
      "data-animation-background": h,
      onClick: O,
      children: /* @__PURE__ */ o(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": i,
          className: "dmc-ui-drawer",
          "data-dmc-theme": S,
          "data-entered": x ? "true" : "false",
          style: J(f != null ? { width: f } : void 0, p),
          children: /* @__PURE__ */ b("div", { className: "dmc-ui-drawer-layout", style: g, children: [
            /* @__PURE__ */ b("section", { className: "dmc-ui-drawer-body", style: v, "aria-labelledby": i, children: [
              r ? /* @__PURE__ */ o(Wa, { title: r, titleId: i, toolbar: $ }) : null,
              l
            ] }),
            u ? /* @__PURE__ */ o("div", { className: "dmc-ui-drawer-footer", children: u }) : null
          ] })
        }
      )
    }
  );
  return m ? Cr(D, document.body) : D;
}
let $t = null, io = !1;
function ja(e) {
  return typeof window > "u" ? !1 : e.x >= 0 && e.y >= 0 && e.x <= window.innerWidth && e.y <= window.innerHeight;
}
function Ua() {
  return typeof window > "u" ? { x: 0, y: 0 } : { x: window.innerWidth / 2, y: 0 };
}
function Va(e) {
  $t = { x: e.clientX, y: e.clientY };
}
function Xa(e) {
  $t = { x: e.clientX, y: e.clientY };
}
function Ga(e) {
  e.relatedTarget == null && ($t = null);
}
function Rr() {
  io || typeof window > "u" || (io = !0, window.addEventListener("pointerdown", Va, !0), window.addEventListener("pointermove", Xa, !0), document.addEventListener("pointerout", Ga, !0));
}
function qa(e) {
  return e == null ? null : typeof e == "object" && "current" in e ? e.current : e;
}
function Ja(e) {
  const t = qa(e);
  if (!t || typeof t.getBoundingClientRect != "function")
    return null;
  const n = t.getBoundingClientRect();
  return {
    x: n.left + n.width / 2,
    y: n.top + n.height / 2
  };
}
function Za(e) {
  Rr();
  const t = Ja(e);
  return t || ($t && ja($t) ? { x: $t.x, y: $t.y } : Ua());
}
function Qa(e, t) {
  return {
    x: t.x - (e.left + e.width / 2),
    y: t.y - (e.top + e.height / 2)
  };
}
const es = 400;
Rr();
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
function ts(e) {
  return e ? e === !0 ? [...fr] : typeof e == "string" ? fr.includes(e) ? [e] : [] : e.filter((t) => fr.includes(t)) : [];
}
function so(e, t) {
  return e == null ? `${t}px` : typeof e == "number" ? `${e}px` : e;
}
function ns(e, t) {
  if (typeof e == "number" && Number.isFinite(e))
    return e;
  if (typeof e == "string") {
    const n = Number.parseFloat(e);
    if (Number.isFinite(n))
      return n;
  }
  return t;
}
function Jn(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function rs(e) {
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
      var g;
      (g = r ?? i) == null || g();
    }, disabled: u, children: l }) : null,
    n ? /* @__PURE__ */ o(Ye, { variant: "outline", color: "primary", onClick: n, loading: u, children: s }) : null,
    t ? /* @__PURE__ */ o(Ye, { onClick: t, loading: u, children: c }) : null
  ] });
}
function os(e, t, n, r) {
  let { left: i, top: c, width: s, height: l } = e;
  return t.includes("e") && (s = Math.max(ao, e.width + n)), t.includes("s") && (l = Math.max(vr, e.height + r)), t.includes("w") && (s = Math.max(ao, e.width - n), i = e.left + (e.width - s)), t.includes("n") && (l = Math.max(vr, e.height - r), c = e.top + (e.height - l)), i = Jn(i, 0, Math.max(0, window.innerWidth - s)), c = Jn(c, 0, Math.max(0, window.innerHeight - l)), { left: i, top: c, width: s, height: l };
}
function co(e, t) {
  const n = e.getBoundingClientRect(), r = Qa(n, t);
  return {
    "--dmc-modal-dx": `${r.x}px`,
    "--dmc-modal-dy": `${r.y}px`
  };
}
function is({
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
  applyText: v,
  cancelText: g,
  confirmLoading: p = !1,
  width: m = 520,
  height: N,
  centered: S = !0,
  mask: x = !0,
  maskClosable: I = !0,
  keyboard: O = !0,
  destroyOnClose: $ = !1,
  zIndex: h = 1e3,
  resize: D = !1,
  draggable: E = !1,
  anchor: R,
  style: A,
  bodyStyle: Z,
  maskStyle: se,
  wrapStyle: U,
  closable: ce = !0
}) {
  const G = Ht(), ae = r ?? G, we = oe(null), ee = oe({ x: 0, y: 0 }), he = oe(e), [ge, Re] = P(!1), [V, ye] = P(!1), [te, ve] = P(!1), [me, Ie] = P({}), [de, be] = P(null), _e = oe(null), T = ts(D), z = e || V || te || !e && ge;
  if (pe(() => {
    Rr();
  }, []), tt(() => {
    e ? (ee.current = Za(R), ve(!1), ye(!1), Re(!1), be(null)) : he.current && ve(!0), he.current = e;
  }, [e, R]), tt(() => {
    if (!e || V || te)
      return;
    const _ = we.current;
    if (!_)
      return;
    _.style.transition = "none", _.style.transform = "none", _.style.opacity = "0", _.offsetWidth;
    const X = co(_, ee.current), re = String(X["--dmc-modal-dx"] ?? "0px"), Q = String(X["--dmc-modal-dy"] ?? "0px");
    _.style.setProperty("--dmc-modal-dx", re), _.style.setProperty("--dmc-modal-dy", Q), Ie(X), _.style.transform = `translate(${re}, ${Q}) scale(0.05)`, _.style.opacity = "0", _.offsetWidth, _.style.transition = "";
    let Ae = 0;
    const Me = requestAnimationFrame(() => {
      Ae = requestAnimationFrame(() => {
        _.style.transform = "", _.style.opacity = "", Re(!0);
      });
    });
    return () => {
      cancelAnimationFrame(Me), cancelAnimationFrame(Ae);
    };
  }, [e, V, te, m, N, S]), tt(() => {
    if (!te)
      return;
    if (!ge) {
      ve(!1), ye(!1), Re(!1), be(null);
      return;
    }
    const _ = we.current;
    if (_ && de != null) {
      const X = _.style.transform, re = _.style.transition;
      _.style.transition = "none", _.style.transform = "none", _.offsetWidth;
      const Q = co(_, ee.current);
      _.style.transform = X, _.style.transition = re;
      const Ae = String(Q["--dmc-modal-dx"] ?? "0px"), Me = String(Q["--dmc-modal-dy"] ?? "0px");
      _.style.setProperty("--dmc-modal-dx", Ae), _.style.setProperty("--dmc-modal-dy", Me), Ie(Q), _.offsetWidth;
    } else _ && _.offsetWidth;
    Re(!1), ye(!0), ve(!1);
  }, [te, ge, de]), pe(() => {
    if (!V)
      return;
    const _ = window.setTimeout(() => {
      ye(!1), be(null);
    }, es + 50);
    return () => window.clearTimeout(_);
  }, [V]), pe(() => {
    if (!z)
      return;
    const _ = document.body.style.overflow, X = document.body.style.paddingRight, re = window.innerWidth - document.documentElement.clientWidth;
    return document.body.style.overflow = "hidden", re > 0 && (document.body.style.paddingRight = `${re}px`), () => {
      document.body.style.overflow = _, document.body.style.paddingRight = X;
    };
  }, [z]), pe(() => {
    if (!e || !O || !t)
      return;
    const _ = (X) => {
      X.key === "Escape" && t();
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [e, O, t]), pe(() => {
    const _ = (re) => {
      const Q = _e.current;
      if (!Q)
        return;
      const Ae = re.clientX - Q.startX, Me = re.clientY - Q.startY;
      if (Q.kind === "drag") {
        const lt = {
          ...Q.origin,
          left: Jn(Q.origin.left + Ae, 0, Math.max(0, window.innerWidth - Q.origin.width)),
          top: Jn(Q.origin.top + Me, 0, Math.max(0, window.innerHeight - Q.origin.height))
        };
        be(lt);
        return;
      }
      be(os(Q.origin, Q.edge, Ae, Me));
    }, X = () => {
      _e.current = null;
    };
    return window.addEventListener("pointermove", _), window.addEventListener("pointerup", X), () => {
      window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", X);
    };
  }, []), !z && $ || typeof document > "u")
    return null;
  const q = !z, Ue = () => {
    V && (ye(!1), be(null));
  }, M = (_) => {
    _.target === _.currentTarget && (_.propertyName !== "transform" && _.propertyName !== "opacity" || !e && V && Ue());
  }, ke = () => {
    const _ = we.current;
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
    if (!E || _.button !== 0 || !e || V || _.target.closest("button"))
      return;
    const re = de ?? ke();
    re && (_.preventDefault(), _e.current = {
      kind: "drag",
      startX: _.clientX,
      startY: _.clientY,
      origin: re
    }, be(re));
  }, Je = (_) => (X) => {
    if (X.button !== 0 || !e || V)
      return;
    const re = de ?? ke();
    re && (X.preventDefault(), X.stopPropagation(), _e.current = {
      kind: "resize",
      edge: _,
      startX: X.clientX,
      startY: X.clientY,
      origin: re
    }, be(re));
  }, Be = () => {
    I && t && e && !V && t();
  }, Ve = (_) => {
    _.stopPropagation();
  }, ct = c === void 0 ? rs({
    onSave: s,
    onApply: l,
    onCancel: u,
    onClose: t,
    okText: f,
    applyText: v,
    cancelText: g,
    confirmLoading: p
  }) : null, Te = c === void 0 ? ct : c, ze = de != null, He = ge && !V, vt = J(
    ze ? {
      position: "fixed",
      left: de.left,
      top: de.top,
      width: de.width,
      height: de.height,
      margin: 0
    } : {
      width: so(m, 520),
      height: N != null ? so(N, ns(N, vr)) : void 0
    },
    me,
    A
  ), Ne = /* @__PURE__ */ b(
    "div",
    {
      className: "dmc-modal-root",
      style: J({ zIndex: h }, q && { display: "none" }),
      "aria-hidden": q || void 0,
      children: [
        x ? /* @__PURE__ */ o(
          "div",
          {
            className: k("dmc-modal-mask", He ? "dmc-modal-mask--visible" : void 0),
            style: se,
            onClick: Be
          }
        ) : null,
        /* @__PURE__ */ o(
          "div",
          {
            className: k(
              "dmc-modal-wrap",
              S && !ze ? "dmc-modal-wrap--centered" : void 0
            ),
            style: U,
            onClick: x ? Be : void 0,
            children: /* @__PURE__ */ b(
              "div",
              {
                ref: we,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": n != null ? ae : void 0,
                className: k("dmc-modal-panel", He ? "dmc-modal-panel--visible" : void 0),
                onClick: Ve,
                onTransitionEnd: M,
                style: vt,
                children: [
                  n != null || ce ? /* @__PURE__ */ b(
                    "div",
                    {
                      className: k("dmc-modal-header", E ? "dmc-modal-header--draggable" : void 0),
                      onPointerDown: ue,
                      children: [
                        n != null ? /* @__PURE__ */ o("h2", { id: ae, className: "dmc-modal-title", children: n }) : /* @__PURE__ */ o("span", {}),
                        ce && t ? /* @__PURE__ */ o(Ya, { onClick: t }) : null
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ o("div", { className: "dmc-modal-body", style: Z, children: i }),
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
const as = {
  open: "",
  confirm: "Подтверждение",
  info: "Информация",
  success: "Успех",
  error: "Ошибка",
  warning: "Предупреждение"
};
function ss({ item: e }) {
  const [t, n] = P(!!e._confirmLoading), r = e.okCancel === !0, i = as[e._type], c = e.title ?? (i || void 0), s = e.okText ?? "OK", l = e.cancelText ?? "Отменить", u = () => {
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
  }, v = () => {
    var p;
    (p = e.onCancel) == null || p.call(e), u();
  }, g = /* @__PURE__ */ o("div", { className: "dmc-modal-footer", children: /* @__PURE__ */ o(Ye, { onClick: f, loading: t, children: s }) });
  return /* @__PURE__ */ o(
    is,
    {
      open: !0,
      title: c,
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
      footer: r ? void 0 : g,
      onSave: r ? f : void 0,
      onCancel: r ? v : void 0,
      okText: s,
      cancelText: l,
      children: e.content
    }
  );
}
function cs() {
  const e = Ba();
  return /* @__PURE__ */ o(Bt, { children: e.map((t) => /* @__PURE__ */ o(ss, { item: t }, t._modalId)) });
}
function ls({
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
function ds({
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
  onClose: v,
  onClick: g,
  pauseOnHover: p = !1,
  showProgress: m = !1,
  style: N,
  _messageId: S
}) {
  const x = Ho(), I = ie(() => {
    S != null && (x == null || x.remove(S)), v == null || v();
  }, [S, v, x]), { visible: O, dismiss: $, progressRatio: h, handlePause: D, handleResume: E, showProgressBar: R } = Lr({
    life: u,
    sticky: f,
    pauseOnHover: p,
    showProgress: m,
    onDismiss: I
  });
  if (!O)
    return null;
  const A = c ?? (i == null && !l), Z = s || S != null && x != null, se = l ? /* @__PURE__ */ o(Ir, { size: 18, thickness: 4 }) : i || (A ? /* @__PURE__ */ o(Pr, { color: r }) : null);
  return /* @__PURE__ */ b(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: k(
        "dmc-notification",
        R ? "dmc-notification--with-progress" : void 0
      ),
      "data-color": r,
      style: J(N, g ? { cursor: "pointer" } : void 0),
      onClick: g,
      onMouseEnter: D,
      onMouseLeave: E,
      children: [
        se ? /* @__PURE__ */ o("div", { className: "dmc-notification__icon", children: se }) : null,
        /* @__PURE__ */ b("div", { className: "dmc-notification__body", children: [
          e ? /* @__PURE__ */ o("div", { className: "dmc-notification__title", children: e }) : null,
          t ? /* @__PURE__ */ o("div", { className: "dmc-notification__description", children: t }) : null,
          n ? /* @__PURE__ */ o(
            "div",
            {
              className: "dmc-notification__action",
              onClick: (U) => {
                U.stopPropagation();
              },
              children: n
            }
          ) : null
        ] }),
        Z ? /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-notification__close",
            onClick: (U) => {
              U.stopPropagation();
            },
            children: /* @__PURE__ */ o(ls, { label: "Закрыть", onClick: () => $() })
          }
        ) : null,
        R ? /* @__PURE__ */ o(
          Er,
          {
            ratio: h,
            color: r,
            trackClassName: "dmc-notification__progress-track",
            barClassName: "dmc-notification__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function us(e) {
  const { _messageId: t, _placement: n, _key: r, ...i } = e;
  return { ...i, _messageId: t };
}
function fs(e) {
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
  const c = it(() => ({ remove: r }), [r]);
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
      children: /* @__PURE__ */ o(zo.Provider, { value: c, children: e === "message" ? n.map((u) => /* @__PURE__ */ o(Ka, { ...us(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ o(ds, { ...fs(u) }, u._messageId)) })
    }
  );
}
function ms() {
  const e = $a(), t = Ra(), n = Ha();
  return tt(() => (j.setHostReady(!0), () => {
    j.setHostReady(!1);
  }), []), /* @__PURE__ */ b(Bt, { children: [
    wa.map((r) => /* @__PURE__ */ o(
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
    Ta.map((r) => /* @__PURE__ */ o(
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
    /* @__PURE__ */ o(cs, {})
  ] });
}
const xr = Zn(null), ps = () => () => {
};
function Br() {
  const e = Sn(xr), t = zt(
    e === null ? sn.subscribe : ps,
    sn.getSnapshot,
    sn.getServerSnapshot
  );
  return e ?? t;
}
const hs = ["light", "dark", "gray"];
function rl({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light"
}) {
  const c = Sn(xr) === null, s = t !== void 0, [l, u] = P(r), f = s ? t : l, v = oe(f);
  v.current = f;
  const g = oe(s);
  g.current = s;
  const p = oe(n);
  p.current = n;
  const m = ie((S) => {
    var I;
    const x = typeof S == "function" ? S(v.current) : S;
    g.current || (v.current = x, u(x)), (I = p.current) == null || I.call(p, x);
  }, []), N = it(
    () => Fo({ theme: f }, m),
    [f, m]
  );
  return tt(() => {
    if (!c || typeof document > "u")
      return;
    const { classList: S } = document.documentElement;
    for (const x of hs)
      x !== f && S.remove(x);
    S.add(f);
  }, [c, f]), tt(() => {
    c && sn.syncController({
      theme: f,
      onThemeChange: m
    });
  }, [c, f, m]), tt(() => {
    if (c)
      return sn.incProvider(), () => {
        sn.decProvider();
      };
  }, [c]), /* @__PURE__ */ o(xr.Provider, { value: N, children: /* @__PURE__ */ b("div", { className: "dmc-ui-root", "data-dmc-theme": f, children: [
    e,
    /* @__PURE__ */ o(ms, {})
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
function gs() {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}
function xn(e) {
  const t = gs();
  for (const n of er)
    t[n] = e(tr[n]);
  return t.base = t.m, t;
}
function bs(e) {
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
const ol = {
  spacing: xn((e) => e.spacing),
  padding: xn((e) => e.padding),
  margin: xn((e) => e.margin),
  radius: xn((e) => e.borderRadius),
  fontSize: xn((e) => e.fontSize)
}, il = er.reduce(
  (e, t) => (e[t] = bs(tr[t]), e),
  {}
);
function De(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const Fe = tr.m, al = {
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
function sl(e) {
  return Ko[at(e)];
}
function cl(e, t) {
  return Math.round(e * Ko[at(t)]);
}
const ll = an.light;
function dl({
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
function ys(e) {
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
function vs(e) {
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
function Un(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function fo(e, t, n) {
  const r = new Map(e.map((s) => [s.id, s])), i = t.filter((s) => r.has(s)), c = e.map((s) => s.id).filter((s) => !i.includes(s));
  return [...i, ...c].map((s) => {
    const l = r.get(s);
    return l.kind !== "group" ? l : { ...l, leaves: _s(l.leaves, n) };
  });
}
function xs(e, t) {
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
function _s(e, t) {
  const n = new Map(e.map((c) => [c.field, c])), r = t.filter((c) => n.has(c)), i = e.map((c) => c.field).filter((c) => !r.includes(c));
  return [...r, ...i].map((c) => n.get(c));
}
function ks(e, t) {
  const n = e.filter((s) => s.source.actions), r = n.filter((s) => (s.source.actionsAt ?? t) === "start"), i = n.filter((s) => (s.source.actionsAt ?? t) === "end");
  return { dataLeaves: e.filter((s) => !s.source.actions), actionLeavesStart: r, actionLeavesEnd: i };
}
function Yo(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function Ss(e) {
  return Yo(e).reduce((t, n) => t + Un(n), 0);
}
const jo = 80;
function ws(e, t, n, r = jo) {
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
function Ts(e, t) {
  const n = t.map((i) => mo(St(i.header, i.field))).join(","), r = e.map((i) => t.map((c) => mo(cn(i, c.field))).join(","));
  return [n, ...r].join(`
`);
}
function Bn(e) {
  return e && Xo(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function Xo(e) {
  return !e || Array.isArray(e) || typeof e != "object" || !("op" in e) ? !1 : e.op === "gt" || e.op === "lt" || e.op === "gte" || e.op === "lte" || e.op === "eq";
}
function Ns(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : "op" in e && "value" in e ? String(e.value).trim() === "" : Object.keys(e).length === 0;
}
function Ms(e, t, n, r) {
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
function Cs(e, t, n) {
  const r = t.filter((i) => {
    if (!i.field) return !1;
    const c = n[i.field];
    return c != null && !Ns(c);
  });
  return r.length === 0 ? e : e.filter(
    (i) => r.every(
      (c) => Ms(cn(i.row, c.field), i.row, c, n[c.field])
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
function Es(e, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!e) return "inline";
  const r = t.find((i) => i.field === e);
  return r != null && r.source.group && r.source.grouped ? "nested-table" : "inline";
}
const Ps = 16;
function Ls(e) {
  return { level: Math.max(0, e) };
}
function Is(e, t) {
  return e <= 0 || t < 0 ? 0 : Math.max(0, e - t);
}
function As(e, t) {
  const n = Is(e, t);
  return n > 0 ? 8 + n * Ps : 0;
}
function ul(e, t, n = "start", r = "grouped") {
  if (t < 0 || e <= 0)
    return { padStart: 0, padEnd: 0, nestedColspan: Math.max(e, 0), leafOffset: 0 };
  const i = r === "group" ? t + 1 : t, c = Math.min(Math.max(i, 0), e), s = e - c;
  return n === "end" ? { padStart: 0, padEnd: c, nestedColspan: s, leafOffset: c } : { padStart: c, padEnd: 0, nestedColspan: s, leafOffset: c };
}
function Os(e, t, n) {
  const r = n > 0 ? n : e.length || 1, i = Math.max(0, t - 1) * r;
  return e.slice(i, i + r);
}
function Ds(e, t, n, r) {
  const i = Math.max(0, Math.floor(t / r) - 2), c = Math.ceil(n / r) + 4, s = e.slice(i, i + c);
  return {
    items: s,
    padTop: i * r,
    padBottom: Math.max(0, (e.length - i - s.length) * r)
  };
}
function Fs(e, t) {
  const n = Number(e), r = Number(t);
  return e !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(r) ? n - r : e.localeCompare(t, "ru");
}
function $s(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, i) => {
    for (const c of t) {
      const s = Fs(cn(r.row, c.key), cn(i.row, c.key));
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
function Bs(e) {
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
const zs = Le(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ o("div", { ref: r, ...n, children: t });
}), Hs = Le(
  function({ className: t, children: n, ...r }, i) {
    return /* @__PURE__ */ o("caption", { ref: i, className: k("dmc-markup-table__caption", t), ...r, children: n });
  }
), Ks = Le(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("span", { ref: i, className: k("dmc-markup-table__cell-title", t), ...r, children: n });
}), Ws = Le(function({ className: t, children: n, bg: r, c: i, style: c, ...s }, l) {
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
}), Ys = Le(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ o("col", { ref: r, className: k("dmc-markup-table__col", t), ...n });
}), js = Le(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("thead", { ref: i, className: k("dmc-markup-table__thead", t), ...r, children: n });
}), Us = Le(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("tbody", { ref: i, className: k("dmc-markup-table__tbody", t), ...r, children: n });
}), Vs = Le(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("tfoot", { ref: i, className: k("dmc-markup-table__tfoot", t), ...r, children: n });
}), Xs = Le(function({ className: t, children: n, bg: r, c: i, style: c, ...s }, l) {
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
}), Gs = Le(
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
        style: J(s),
        children: r
      }
    );
  }
), qs = Le(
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
        style: J(s),
        children: r
      }
    );
  }
);
function Js(e, t, n, r) {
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
  layout: v = "fixed",
  stickyHeader: g = !1,
  style: p,
  className: m,
  ...N
}) {
  const S = typeof g == "object" ? g.top : 0, x = Js(c, s, l, u);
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
        m
      ),
      "data-dmc-size": at(t),
      "data-layout": v,
      "data-sticky": g ? "true" : void 0,
      style: J(
        g ? { "--dmc-markup-sticky-top": `${S}px` } : void 0,
        p
      ),
      children: e
    }
  );
}
C.Container = zs;
C.Table = Ws;
C.Caption = Hs;
C.CellTitle = Ks;
C.Col = Ys;
C.Thead = js;
C.Tbody = Us;
C.Tfoot = Vs;
C.Tr = Xs;
C.Th = Gs;
C.Td = qs;
const qo = {
  text: "text",
  number: "number",
  key: "number"
}, Zs = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function Qs(e) {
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
function ec(e, t, n) {
  let r = e;
  return t != null && Number.isFinite(t) && (r = Math.max(t, r)), n != null && Number.isFinite(n) && (r = Math.min(n, r)), r;
}
function tc(e, t) {
  var r;
  if (!Number.isFinite(t) || t <= 0)
    return String(e);
  const n = String(t).includes(".") ? ((r = String(t).split(".")[1]) == null ? void 0 : r.length) ?? 0 : 0;
  return n > 0 ? e.toFixed(n) : String(Math.round(e));
}
function go({ digit: e, disabled: t, onPress: n, wide: r }) {
  const [i, c] = P(!1), s = () => c(!1);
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
const nc = 4, rc = 180;
function oc({ disabled: e, onDigit: t, placement: n = "bottom" }) {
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
        Zs.flatMap(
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
function ic(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : rc;
  return window.innerHeight - t.bottom >= r + nc ? "bottom" : "top";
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
  id: v,
  style: g,
  inputStyle: p,
  className: m,
  size: N,
  min: S = 0,
  max: x,
  step: I = 1,
  wheel: O = !1,
  error: $ = !1,
  msg: h,
  hint: D,
  hideHint: E = !1,
  hideMessage: R = !1,
  leftSection: A,
  rightSection: Z,
  before: se,
  after: U,
  color: ce,
  outline: G = !1,
  filled: ae = !1,
  underlined: we = !1,
  square: ee = !1,
  stackLabel: he = !1,
  dense: ge = !1,
  "aria-label": Re
}) {
  const V = Ht(), ye = v ?? V, te = oe(null), ve = oe(null), [me, Ie] = P(!1), [de, be] = P("bottom"), _e = at(N), T = Qs(e), z = qo[T], q = n !== void 0, [Ue, M] = P(r ?? ""), ke = q ? n ?? "" : Ue, ue = String(ke), Je = ue.length > 0, Be = !!t && (he || me || Je), Ve = !!($ && h), ct = !!D && !E && !Ve, Te = !R && (Ve || !!(D && !E)), ze = `${ye}-error`, He = `${ye}-hint`, vt = [ct ? He : null, Ve ? ze : null].filter(Boolean).join(" ") || void 0, Ne = s || l, _ = (xe) => {
    q || M(xe.target.value), i == null || i(xe);
  }, X = (xe) => {
    q || M(xe), i == null || i(po(xe));
  }, re = (xe) => {
    Ne || X(`${ue}${xe}`);
  }, Q = S == null || S === "" ? void 0 : Number(S), Ae = x == null || x === "" ? void 0 : Number(x), Me = Number.isFinite(I) && I > 0 ? I : 1, lt = O && !Ne && (T === "number" || T === "key"), Nt = oe({
    enabled: lt,
    focused: me,
    currentValue: ke,
    stepValue: Me,
    minBound: Q,
    maxBound: Ae,
    isControlled: q,
    onChange: i
  });
  Nt.current = {
    enabled: lt,
    focused: me,
    currentValue: ke,
    stepValue: Me,
    minBound: Q,
    maxBound: Ae,
    isControlled: q,
    onChange: i
  }, pe(() => {
    const xe = te.current;
    if (!xe || !O)
      return;
    const Xe = (dt) => {
      var xt;
      const le = Nt.current;
      if (!le.enabled || !le.focused)
        return;
      dt.preventDefault();
      const ut = dt.deltaY < 0 ? 1 : dt.deltaY > 0 ? -1 : 0;
      if (ut === 0)
        return;
      const Ze = ho(le.currentValue, ho(le.minBound ?? 0)), Et = ec(Ze + ut * le.stepValue, le.minBound, le.maxBound), ft = tc(Et, le.stepValue);
      le.isControlled || M(ft), (xt = le.onChange) == null || xt.call(le, po(ft));
    };
    return xe.addEventListener("wheel", Xe, { passive: !1 }), () => {
      xe.removeEventListener("wheel", Xe);
    };
  }, [O]);
  const Wt = z === "number" ? {
    min: S,
    step: Me,
    ...x != null ? { max: x } : {}
  } : {}, nt = k(
    "dmc-input",
    ce ? `dmc-input--${ce}` : void 0,
    G ? "dmc-input--outline" : void 0,
    ae ? "dmc-input--filled" : void 0,
    we ? "dmc-input--underlined" : void 0,
    ee ? "dmc-input--square" : void 0,
    he ? "dmc-input--stack-label" : void 0,
    ge ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    $ ? "dmc-input--error" : void 0,
    T === "key" ? "dmc-input--key" : void 0,
    m
  ), Yt = /* @__PURE__ */ b(
    Ar,
    {
      className: k(
        "dmc-input__field",
        A ? "dmc-input__field--with-left" : void 0,
        Z ? "dmc-input__field--with-right" : void 0
      ),
      noWrap: !0,
      noPadding: !0,
      square: ee,
      align: "center",
      justify: "start",
      bodyClass: "dmc-input__control",
      leftSection: A ? /* @__PURE__ */ o("span", { className: "dmc-input__section", children: A }) : void 0,
      rightSection: Z ? /* @__PURE__ */ o("span", { className: "dmc-input__section", children: Z }) : void 0,
      style: {
        padding: 0,
        gap: 0,
        borderRadius: ee ? 0 : "var(--dmc-input-radius)"
      },
      children: [
        /* @__PURE__ */ o(
          Pe,
          {
            as: "input",
            ref: te,
            id: ye,
            className: "dmc-input__native",
            type: z,
            name: f,
            ...Wt,
            value: ke,
            disabled: s,
            readOnly: l,
            required: u || void 0,
            placeholder: c || " ",
            "aria-label": t ? void 0 : Re || void 0,
            "aria-invalid": $ || void 0,
            "aria-describedby": vt,
            style: J(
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
            htmlFor: ye,
            className: k("dmc-input__label", Be ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ o("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), Mt = Te ? /* @__PURE__ */ b(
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
        D && !E ? /* @__PURE__ */ o("span", { id: He, className: "dmc-input__hint", children: D }) : null,
        Ve ? /* @__PURE__ */ o("span", { id: ze, className: "dmc-input__error", children: h }) : null
      ]
    }
  ) : null, ln = /* @__PURE__ */ b(Bt, { children: [
    se ? /* @__PURE__ */ o("div", { className: "dmc-input__before", children: se }) : null,
    Yt,
    U ? /* @__PURE__ */ o("div", { className: "dmc-input__after", children: U }) : null,
    Mt
  ] }), jt = /* @__PURE__ */ o(
    Pe,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: k(nt, `size-${_e}`),
      "data-dmc-size": _e,
      style: J(T === "key" ? void 0 : g),
      children: ln
    }
  ), Ct = T === "key" && me && !Ne;
  return tt(() => {
    if (!Ct) {
      be("bottom");
      return;
    }
    const xe = ve.current;
    if (!xe) return;
    let Xe = 0;
    const dt = () => {
      Xe = 0;
      const ut = ic(xe);
      be((Ze) => Ze === ut ? Ze : ut);
    }, le = () => {
      Xe || (Xe = window.requestAnimationFrame(dt));
    };
    return le(), window.addEventListener("resize", le), window.addEventListener("scroll", le, !0), () => {
      Xe && window.cancelAnimationFrame(Xe), window.removeEventListener("resize", le), window.removeEventListener("scroll", le, !0);
    };
  }, [Ct]), T === "key" ? /* @__PURE__ */ b(
    "div",
    {
      ref: ve,
      className: k("dmc-input--key-shell", ee ? "dmc-input--square" : void 0, `size-${_e}`),
      "data-dmc-size": _e,
      style: J(g),
      children: [
        jt,
        Ct ? /* @__PURE__ */ o(
          oc,
          {
            disabled: Ne,
            onDigit: re,
            placement: de
          }
        ) : null
      ]
    }
  ) : jt;
}
const ac = ["gt", "gte", "eq", "lte", "lt"];
function sc({
  anchor: e,
  column: t,
  value: n,
  onApply: r,
  onClear: i,
  onClose: c
}) {
  const s = t.source.filter ?? { type: "search" }, [l, u] = P(
    n ?? (s.type === "select" ? [] : s.type === "compare" ? { op: "eq", value: "" } : "")
  ), [f, v] = P({ top: 0, left: 0 });
  tt(() => {
    if (!e) return;
    const p = e.getBoundingClientRect();
    v({ top: p.bottom + 4, left: p.left });
  }, [e]);
  const g = {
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
                value: Bn(l).op,
                onChange: (p) => u({
                  op: p.target.value,
                  value: Bn(l).value
                }),
                children: (s.operators ?? ac).map((p) => /* @__PURE__ */ o("option", { value: p, children: p }, p))
              }
            ),
            /* @__PURE__ */ o(
              bo,
              {
                type: s.valueType === "date" ? "text" : "number",
                value: Bn(l).value,
                onChange: (p) => u({
                  op: Bn(l).op,
                  value: p.target.value
                })
              }
            )
          ] }) : null,
          s.type === "select" ? /* @__PURE__ */ o("div", { className: "dmc-data-table__select-list", children: s.filters.map((p) => {
            const m = Array.isArray(l) ? l : [], N = m.includes(p.value);
            return /* @__PURE__ */ b("label", { children: [
              /* @__PURE__ */ o(
                "input",
                {
                  type: s.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: N,
                  onChange: () => {
                    if (s.multiple) {
                      u(N ? m.filter((S) => S !== p.value) : [...m, p.value]);
                      return;
                    }
                    u([p.value]);
                  }
                }
              ),
              p.text
            ] }, String(p.value));
          }) }) : null,
          s.type === "custom" ? s.filterDropdown(g) : null,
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
function zn(e, t) {
  return typeof e == "function" ? e(t) : !!e;
}
function cc(e) {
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
    rowActionsPanel: v,
    rowActionsAt: g,
    hoverSlotStart: p,
    hoverSlotEnd: m,
    actionLeavesStart: N,
    actionLeavesEnd: S,
    dataSegments: x,
    bulkActions: I,
    breakpoint: O,
    layout: $,
    onRow: h,
    maxBodyHeight: D,
    limits: E,
    groupLayout: R,
    groupAt: A,
    editMode: Z,
    multiSort: se,
    selected: U,
    setSelected: ce,
    edit: G,
    draft: ae,
    setDraft: we,
    startEdit: ee,
    saveEdit: he,
    openArrays: ge,
    setOpenArrays: Re,
    menuKey: V,
    setMenuKey: ye,
    toggleExpand: te,
    filters: ve,
    setFilters: me,
    openFilter: Ie,
    setOpenFilter: de,
    filterAnchors: be,
    rules: _e,
    commitRules: T,
    setPage: z,
    widths: q,
    startResize: Ue,
    drag: M,
    setDrag: ke,
    dragOver: ue,
    setDragOver: Je,
    dropSegment: Be,
    dropField: Ve,
    segments: ct,
    ordered: Te,
    keys: ze,
    pageNodes: He,
    bodyNodes: vt,
    windowed: Ne,
    busy: _,
    colSpan: X,
    source: re,
    leaves: Q,
    columnsOpen: Ae,
    setColumnsOpen: Me,
    hideField: lt,
    hidden: Nt,
    downloadCsv: Wt,
    safePage: nt,
    isFetcher: Yt,
    remotePages: Mt,
    pageCount: ln,
    clientPageCount: jt,
    pageSize: Ct,
    setLimitState: xe,
    setScrollTop: Xe,
    compact: dt,
    expanded: le,
    markup: ut
  } = e, Ze = on(He).map((a) => a.index), Et = Ze.length > 0 && Ze.every((a) => U.includes(a)), ft = it(
    () => Te.filter((a) => !a.source.actions).map((a) => a.field),
    [Te]
  ), xt = (a, d) => {
    if (!d) return !1;
    const y = ft.indexOf(a);
    return y >= 0 && y < ft.length - 1;
  }, nr = (a) => {
    ce(U.includes(a) ? U.filter((d) => d !== a) : [...U, a]);
  }, Ut = () => {
    if (Et) {
      ce(U.filter((a) => !Ze.includes(a)));
      return;
    }
    ce([.../* @__PURE__ */ new Set([...U, ...Ze])]);
  }, Pt = (a) => /* @__PURE__ */ o(C.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ o(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${a}`,
      checked: U.includes(a),
      onChange: () => nr(a)
    }
  ) }), Lt = (a, d, y) => {
    if ((G == null ? void 0 : G.index) === y && (Z === "row" || G.field === d.field) && ae && d.source.editor)
      return d.source.editor(
        ae,
        d.source,
        (H) => we((W) => W && { ...W, [d.field]: H }),
        he
      );
    if (d.source.body) return d.source.body(a, d.source);
    const L = a[d.field];
    if (d.source.group && Array.isArray(L)) {
      const H = `${y}:${d.field}`;
      return /* @__PURE__ */ b("button", { type: "button", className: "dmc-data-table__expand", onClick: () => Re((W) => W.includes(H) ? W.filter((K) => K !== H) : [...W, H]), children: [
        ge.includes(H) ? "▾" : "▸",
        " ",
        L.length
      ] });
    }
    return cn(a, d.field);
  }, Vt = (a) => (f ?? []).filter((d) => !zn(d.hidden, a)), dn = Te.some((a) => a.source.editor), Tn = (a) => Z === "row" && dn && !a.isParent, Nn = (a) => {
    Tn(a) && (G == null ? void 0 : G.index) !== a.index && ee(a.data, a.index);
  }, Mn = (a, d) => zn(a.disabled, d) || !!(a.edit && !Tn(d)), rr = (a, d, y) => {
    var F;
    if (y == null || y.stopPropagation(), a.edit) {
      Nn(d);
      return;
    }
    (F = a.onClick) == null || F.call(a, d.data, d);
  }, Cn = (a) => (G == null ? void 0 : G.index) === a.index && Z === "row", Xt = (a, d) => {
    const y = Vt(a), F = Cn(a), L = y.some((Y) => Y.edit);
    if (v)
      return v({
        node: a,
        actions: y,
        beginEdit: Nn,
        editingRow: F,
        saveEdit: F ? he : void 0
      });
    const H = /* @__PURE__ */ o(
      Ye,
      {
        type: "button",
        variant: "text",
        onClick: (Y) => {
          Y.stopPropagation(), he();
        },
        children: "Сохранить"
      },
      "__save__"
    ), W = F && y.length === 0 ? [H] : y.map((Y) => F && Y.edit ? H : /* @__PURE__ */ o(
      Ye,
      {
        type: "button",
        variant: "text",
        disabled: Mn(Y, a),
        onClick: (We) => rr(Y, a, We),
        children: Y.label
      },
      Y.id
    ));
    if (F && !L && y.length > 0 && W.push(H), !d) return W;
    const K = V === a.expandKey;
    return /* @__PURE__ */ b("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": K, onClick: () => ye(K ? null : a.expandKey), children: "⋯" }),
      K ? /* @__PURE__ */ o("div", { className: "dmc-data-table__menu-list", children: W }) : null
    ] });
  }, En = (R === "unified" && ze.length > 0 ? 1 : 0) + (u === "start" ? 1 : 0) + N.length + (p ? 1 : 0), Pn = (m ? 1 : 0) + S.length + (u === "end" ? 1 : 0), or = (a) => (a.source.actionsAt ?? g) === "start" ? "flex-start" : "flex-end", Ln = (a) => ({
    onClick: h != null && h.onClick ? (d) => h.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var y;
      Z === "row" && ee(a.data, a.index), (y = h == null ? void 0 : h.onDoubleClick) == null || y.call(h, d, a.data, a);
    },
    onMouseEnter: h != null && h.onMouseEnter ? (d) => h.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: h != null && h.onMouseLeave ? (d) => h.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: h != null && h.onContextMenu ? (d) => h.onContextMenu(d, a.data, a) : void 0
  }), Gt = (a) => ({
    onClick: h != null && h.onClick ? (d) => h.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var y;
      Z === "row" && ee(a.data, a.index), (y = h == null ? void 0 : h.onDoubleClick) == null || y.call(h, d, a.data, a);
    },
    onMouseEnter: h != null && h.onMouseEnter ? (d) => h.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: h != null && h.onMouseLeave ? (d) => h.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: h != null && h.onContextMenu ? (d) => h.onContextMenu(d, a.data, a) : void 0
  }), qt = (a, d, y, F, L = 0) => {
    const H = F ? As(F.level, L) : 0;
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
          Z === "cell" && d.source.editor && ee(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ o("span", { style: { display: "flex", justifyContent: or(d) }, children: Xt(a, !!d.source.actionsMenu) }) : (y == null ? void 0 : y.field) === d.field ? /* @__PURE__ */ b("span", { className: "dmc-data-table__group-cell", children: [
          A === "end" ? null : /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": y.open, onClick: () => te(a.expandKey), children: y.open ? "▾" : "▸" }),
          /* @__PURE__ */ o("strong", { style: { fontWeight: y.open ? 700 : 400 }, children: a.label ?? Lt(a.data, d, a.index) }),
          A === "end" ? /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": y.open, onClick: () => te(a.expandKey), children: y.open ? "▾" : "▸" }) : null
        ] }) : Lt(a.data, d, a.index)
      },
      d.field
    );
  }, un = (a, d, y, F) => {
    const L = F ? 0 : En, H = F ? 0 : Pn;
    return /* @__PURE__ */ b(C.Tr, { className: "dmc-data-table__nest-row", children: [
      L > 0 ? /* @__PURE__ */ o(C.Td, { colSpan: L, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ o(C.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ b(C.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ o(C.Thead, { children: /* @__PURE__ */ o(C.Tr, { children: d.map((W) => /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__th", children: St(W.header, W.field) }, W.field)) }) }),
        /* @__PURE__ */ o(C.Tbody, { children: y })
      ] }) }),
      H > 0 ? /* @__PURE__ */ o(C.Td, { colSpan: H, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, rt = (a, d, y, F = !1, L) => {
    const H = a.data, W = d.filter(
      (K) => K.source.group && !K.source.grouped && ge.includes(`${a.index}:${K.field}`)
    );
    return /* @__PURE__ */ b(Mo, { children: [
      /* @__PURE__ */ b(
        C.Tr,
        {
          className: k(
            U.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !F && (p || m) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": U.includes(a.index) ? "true" : void 0,
          ...Ln(a),
          children: [
            !F && R === "unified" && ze.length > 0 ? /* @__PURE__ */ o(C.Td, {}) : null,
            !F && u === "start" ? Pt(a.index) : null,
            !F && d === Te ? N.map((K) => qt(a, K, y, L, 0)) : null,
            !F && p ? fn(a, "start") : null,
            ir(a, H, d, y, L),
            !F && m ? fn(a, "end") : null,
            !F && d === Te ? S.map((K) => qt(a, K, y, L, 0)) : null,
            !F && u === "end" ? Pt(a.index) : null
          ]
        }
      ),
      W.map((K) => {
        const Y = H[K.field], We = Array.isArray(Y) ? Y : [];
        return un(
          `${a.expandKey}-${K.field}-group`,
          d,
          We.map((gt, ot) => {
            const _t = `${a.index}:${K.field}:${ot}`;
            return gt && typeof gt == "object" ? rt({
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
  }, fn = (a, d) => {
    const y = Vt(a).length > 0 || Cn(a);
    return /* @__PURE__ */ o(C.Td, { className: "dmc-data-table__hover-slot", children: y ? /* @__PURE__ */ o("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: Xt(a, !1) }) : null }, `hover-${d}`);
  }, ir = (a, d, y, F, L) => {
    const H = (K) => {
      const Y = y.findIndex((We) => We.field === K.field);
      return qt(a, K, F, L, Math.max(0, Y));
    };
    return y !== Te ? y.map((K) => H(K)) : ((K) => K.flatMap(
      (Y) => Y.kind === "split" ? /* @__PURE__ */ o(
        C.Td,
        {
          colSpan: Un(Y),
          className: k(Y.source.align ? `dmc-data-table__align-${Y.source.align}` : void 0, Y.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            Z === "cell" && Y.source.editor && ee(d, a.index, Y.leaves[0].field);
          },
          children: Lt(d, Y.leaves[0], a.index)
        },
        Y.id
      ) : Y.leaves.map((We) => H(We))
    ))(x);
  }, mt = (a, d, y = !1, F = 0) => a.flatMap((L) => {
    const H = Ls(F);
    if (!L.isParent)
      return [rt(L, d, void 0, y, H)];
    const W = le.includes(L.expandKey), K = ze[L.groupLevel], We = (K ? d.findIndex((_t) => _t.field === K) : -1) >= 0, gt = Es(K, d, R), ot = We ? rt(L, d, { field: K, open: W }, y, H) : /* @__PURE__ */ b(C.Tr, { className: "dmc-data-table__group", children: [
      !y && R === "unified" ? /* @__PURE__ */ o(C.Td, { children: /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": W, onClick: () => te(L.expandKey), children: W ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ o(
        C.Td,
        {
          colSpan: Math.max(
            d.length + (y ? 0 : En + Pn) - (!y && R === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ b("span", { className: "dmc-data-table__group-cell", children: [
            A === "end" ? /* @__PURE__ */ b("span", { children: [
              L.label,
              " (",
              on(L.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": W, onClick: () => te(L.expandKey), children: W ? "▾" : "▸" }),
            A === "start" ? /* @__PURE__ */ b("span", { children: [
              L.label,
              " (",
              on(L.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, L.expandKey);
    return W ? gt === "nested-table" ? [
      ot,
      un(`${L.expandKey}-nest`, d, mt(L.nodes, d, !0, 0), y)
    ] : [ot, ...mt(L.nodes, d, y, F + 1)] : [ot];
  }), Ke = x.some((a) => a.kind !== "leaf"), In = (a) => /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__th", style: { width: q[a.field] ?? a.source.width }, children: pt(a) }, a.field), mn = (a) => {
    const d = _e.find((y) => y.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, pn = (a) => _e.some((d) => d.key === a), An = (a) => {
    T(Rs(_e, a, se)), z(1);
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
        ke(null), Je(null);
      },
      children: "⠿"
    }
  ), pt = (a, d) => {
    const y = St(a.header, a.field), F = !!(d || a.source.sortable || a.source.filterable || a.source.toggleable);
    return /* @__PURE__ */ b(Bt, { children: [
      /* @__PURE__ */ b("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ o("span", { className: "dmc-data-table__head-title", children: a.header ?? y }),
        F ? /* @__PURE__ */ b("span", { className: "dmc-data-table__head-actions", children: [
          d ? Jt(y, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: k("dmc-data-table__sort", pn(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${y}`,
              onClick: () => An(a.field),
              children: mn(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              ref: (L) => {
                be.current[a.field] = L;
              },
              className: k("dmc-data-table__filter-btn", ve[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${y}`,
              onClick: () => de((L) => L === a.field ? null : a.field),
              children: "▾"
            }
          ) : null,
          a.source.toggleable ? /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${y}`, onClick: () => lt(a.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      xt(a.field, a.source.resizable) ? /* @__PURE__ */ o(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${y}`,
          onPointerDown: (L) => {
            const H = L.currentTarget;
            H.classList.add("dmc-data-table__resizer--active");
            const W = () => {
              H.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", W, { once: !0 }), window.addEventListener("pointercancel", W, { once: !0 }), Ue(a.field, L);
          }
        }
      ) : null,
      Ie === a.field ? /* @__PURE__ */ o(
        sc,
        {
          anchor: be.current[a.field] ?? null,
          column: a,
          value: ve[a.field],
          onApply: (L) => {
            me({ ...ve, [a.field]: L }), de(null);
          },
          onClear: () => {
            me({ ...ve, [a.field]: void 0 }), de(null);
          },
          onClose: () => de(null)
        }
      ) : null
    ] });
  }, hn = x.map((a) => {
    var H, W, K;
    const d = Un(a), y = (H = a.leaves[0]) == null ? void 0 : H.field, F = St(a.header, y ?? a.id), L = !!a.source.draggable;
    return /* @__PURE__ */ o(
      C.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && Ke ? 2 : void 0,
        onDragOver: (Y) => {
          var ot;
          const We = !!(a.source.draggable || (ot = a.leaves[0]) != null && ot.source.draggable), gt = (M == null ? void 0 : M.kind) === "segment" && M.id === a.id;
          !We || (M == null ? void 0 : M.kind) !== "segment" || gt || (Y.preventDefault(), Je({ kind: "segment", id: a.id }));
        },
        onDragLeave: (Y) => {
          Y.currentTarget.contains(Y.relatedTarget) || Je(null);
        },
        onDrop: () => Be(a.id),
        className: k(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (ue == null ? void 0 : ue.kind) === "segment" && ue.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: q[((W = a.leaves[0]) == null ? void 0 : W.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ b("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ o("span", { className: "dmc-data-table__head-title", children: a.header }),
          L || a.source.sortable && y ? /* @__PURE__ */ b("span", { className: "dmc-data-table__head-actions", children: [
            L ? Jt(F, () => ke({ kind: "segment", id: a.id })) : null,
            a.source.sortable && y ? /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: k("dmc-data-table__sort", pn(y) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${F}`,
                onClick: () => An(y),
                children: mn(y)
              }
            ) : null
          ] }) : null
        ] }) : pt(
          a.leaves[0],
          a.source.draggable || (K = a.leaves[0]) != null && K.source.draggable ? {
            onDragStart: () => ke({ kind: "segment", id: a.id })
          } : void 0
        )
      },
      a.id
    );
  }), gn = x.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, y) => /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${y}`)) : a.leaves.map((d) => /* @__PURE__ */ o(
    C.Th,
    {
      onDragOver: (y) => {
        const F = (M == null ? void 0 : M.kind) === "field" && M.segmentId === a.id && M.field === d.field;
        !d.source.draggable || (M == null ? void 0 : M.kind) !== "field" || M.segmentId !== a.id || F || (y.preventDefault(), Je({ kind: "field", segmentId: a.id, field: d.field }));
      },
      onDragLeave: (y) => {
        y.currentTarget.contains(y.relatedTarget) || Je(null);
      },
      onDrop: (y) => {
        y.stopPropagation(), Ve(a.id, d.field);
      },
      className: k(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (ue == null ? void 0 : ue.kind) === "field" && ue.segmentId === a.id && ue.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: q[d.field] ?? d.source.width },
      children: pt(
        d,
        d.source.draggable ? {
          onDragStart: (y) => {
            y.stopPropagation(), ke({ kind: "field", segmentId: a.id, field: d.field });
          }
        } : void 0
      )
    },
    d.field
  ))), Zt = { items: re.filter((a, d) => U.includes(d)), indexes: U }, bn = /* @__PURE__ */ o("div", { className: "dmc-data-table__cards", children: on(He).map((a) => /* @__PURE__ */ o(sa, { style: { cursor: h ? "pointer" : void 0 }, ...Gt(a), children: Te.map((d) => /* @__PURE__ */ b("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ o("span", { children: St(d.header, d.field) }),
    /* @__PURE__ */ o("strong", { children: Lt(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), On = /* @__PURE__ */ o(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: D ? { maxHeight: D } : void 0,
      onScroll: (a) => Xe(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ o(C, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...ut, children: /* @__PURE__ */ b(C.Table, { className: "dmc-data-table__table", children: [
        c ? /* @__PURE__ */ b(C.Thead, { children: [
          /* @__PURE__ */ b(C.Tr, { children: [
            R === "unified" && ze.length > 0 ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__select" }) : null,
            u === "start" ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__select", rowSpan: Ke ? 2 : void 0, children: /* @__PURE__ */ o("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Et, onChange: Ut }) }) : null,
            N.map((a) => In(a)),
            p ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__hover-slot", rowSpan: Ke ? 2 : void 0, "aria-hidden": !0 }) : null,
            hn,
            m ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__hover-slot", rowSpan: Ke ? 2 : void 0, "aria-hidden": !0 }) : null,
            S.map((a) => In(a)),
            u === "end" ? /* @__PURE__ */ o(C.Th, { className: "dmc-data-table__select", rowSpan: Ke ? 2 : void 0, children: /* @__PURE__ */ o("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Et, onChange: Ut }) }) : null
          ] }),
          Ke ? /* @__PURE__ */ o(C.Tr, { children: gn }) : null
        ] }) : null,
        /* @__PURE__ */ o(C.Tbody, { children: _ ? /* @__PURE__ */ o(C.Tr, { children: /* @__PURE__ */ o(C.Td, { colSpan: X, className: "dmc-data-table__empty", children: "Загрузка" }) }) : r ? /* @__PURE__ */ o(C.Tr, { children: /* @__PURE__ */ o(C.Td, { colSpan: X, className: "dmc-data-table__empty", children: r }) }) : He.length === 0 ? /* @__PURE__ */ o(C.Tr, { children: /* @__PURE__ */ o(C.Td, { colSpan: X, className: "dmc-data-table__empty", children: n }) }) : /* @__PURE__ */ b(Bt, { children: [
          Ne && Ne.padTop > 0 ? /* @__PURE__ */ o(C.Tr, { "aria-hidden": "true", style: { height: Ne.padTop } }) : null,
          ze.length > 0 ? mt(vt, Te) : vt.map((a) => rt(a, Te)),
          Ne && Ne.padBottom > 0 ? /* @__PURE__ */ o(C.Tr, { "aria-hidden": "true", style: { height: Ne.padBottom } }) : null
        ] }) }),
        ct.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ o(C.Tfoot, { children: /* @__PURE__ */ o(C.Tr, { children: ct.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ o(C.Td, { colSpan: Un(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ o(C.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), ht = !!O && dt;
  return /* @__PURE__ */ b("div", { className: "dmc-data-table", style: t, children: [
    /* @__PURE__ */ b("div", { className: "dmc-data-table__toolbar", children: [
      s && Q.some((a) => a.source.toggleable) ? /* @__PURE__ */ b("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ o(Ye, { type: "button", variant: "outline", onClick: () => Me((a) => !a), children: "Колонки" }),
        Ae ? /* @__PURE__ */ o("div", { className: "dmc-data-table__columns-menu", children: Q.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ b("label", { children: [
          /* @__PURE__ */ o(
            "input",
            {
              type: "checkbox",
              checked: !Nt.includes(a.field),
              onChange: () => lt(a.field, !Nt.includes(a.field))
            }
          ),
          St(a.header, a.field)
        ] }, a.field)) }) : null
      ] }) : null,
      l ? /* @__PURE__ */ o(Ye, { type: "button", variant: "outline", onClick: Wt, children: "Скачать CSV" }) : null,
      I && U.length > 0 ? /* @__PURE__ */ o("div", { className: "dmc-data-table__bulk", children: I.filter((a) => !zn(a.hidden, Zt)).map((a) => /* @__PURE__ */ o(
        Ye,
        {
          type: "button",
          variant: "text",
          disabled: zn(a.disabled, Zt),
          onClick: () => a.onClick(Zt),
          children: a.label
        },
        a.id
      )) }) : null
    ] }),
    ht ? $ ? $({ nodes: He, columns: Te, onRow: h }) : He.length === 0 ? /* @__PURE__ */ o("div", { className: "dmc-data-table__empty", children: n }) : bn : On,
    i ? /* @__PURE__ */ b("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ o(Ye, { type: "button", variant: "outline", disabled: nt <= 1, onClick: () => z(nt - 1), children: "Назад" }),
      /* @__PURE__ */ b("span", { children: [
        nt,
        " / ",
        Yt && Mt == null ? "…" : ln
      ] }),
      /* @__PURE__ */ o(Ye, { type: "button", variant: "outline", disabled: Yt ? Mt != null && nt >= Mt : nt >= jt, onClick: () => z(nt + 1), children: "Дальше" }),
      /* @__PURE__ */ b("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ o(
          "select",
          {
            "aria-label": "Размер страницы",
            value: Ct,
            onChange: (a) => {
              xe(Number(a.target.value)), z(1);
            },
            children: E.map((a) => /* @__PURE__ */ o("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
const lc = 40;
function dc(e) {
  const [t, n] = P(!1);
  return pe(() => {
    if (!e || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const r = window.matchMedia(ys(e)), i = () => n(r.matches);
    return i(), r.addEventListener("change", i), () => r.removeEventListener("change", i);
  }, [e]), t;
}
function uc({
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
  withPagination: v = !0,
  withHeader: g = !0,
  withHeaderToggling: p = !0,
  withExcelExport: m = !1,
  excelFileName: N = "table",
  selectable: S,
  selectedRows: x,
  onSelectedRowsChange: I,
  storage: O,
  hiddenColumns: $,
  onToggleColumn: h,
  columnOrder: D,
  onColumnOrder: E,
  columnWidths: R,
  onColumnResize: A,
  columnFilters: Z,
  onColumnFiltersChange: se,
  filterMode: U,
  sortKey: ce,
  sortDesc: G = !1,
  sortRules: ae,
  onSortRulesChange: we,
  multiSort: ee = !1,
  groupKeys: he,
  groupLayout: ge = "default",
  groupAt: Re = "start",
  editMode: V,
  onRowEditComplete: ye,
  rowActions: te,
  rowActionsPanel: ve,
  rowActionsAt: me = "end",
  rowActionsOnHover: Ie,
  bulkActions: de,
  breakpoint: be,
  layout: _e,
  onRow: T,
  markup: z,
  virtualizeThreshold: q,
  maxBodyHeight: Ue
}) {
  const M = it(() => O ? Bs(O) : void 0, [O]), ke = it(() => Vo(t), [t]), ue = it(() => vs(ke), [ke]), Je = dc(be), Be = typeof e == "function", Ve = U ?? (Be ? "server" : "client"), [ct, Te] = P(() => en(M, "columns.hidden", [])), [ze, He] = P(() => en(M, "columns.sorted", [])), [vt, Ne] = P(() => en(M, "columns.segments", [])), [_, X] = P(
    () => en(M, "columns.sort", ae ?? (ce ? [{ key: ce, descending: G }] : []))
  ), [re, Q] = P(
    () => en(M, "columns.filters", {})
  ), [Ae, Me] = P({}), [lt, Nt] = P(() => en(M, "nodes.selected", [])), [Wt, nt] = P(s), [Yt, Mt] = P(1), [ln, jt] = P(null), [Ct, xe] = P(!1), [Xe, dt] = P([]), [le, ut] = P([]), [Ze, Et] = P(null), [ft, xt] = P(null), [nr, Ut] = P(null), [Pt, Lt] = P(null), [Vt, dn] = P(null), [Tn, Nn] = P([]), [Mn, rr] = P(), [Cn, Xt] = P(!1), [En, Pn] = P(0), or = oe({}), Ln = oe(!1), Gt = $ ?? ct, qt = D ?? ze, un = ae ?? _, rt = Z ?? re, fn = { ...Ae, ...R }, ir = x ?? lt, mt = u ?? Yt, Ke = Wt > 0 ? Wt : 15;
  pe(() => {
    if (!M || Ln.current) return;
    Ln.current = !0;
    const w = {};
    for (const B of ue) {
      const ne = M.getItem(`columns.${B.field}.width`);
      typeof ne == "number" && (w[B.field] = ne);
    }
    Object.keys(w).length > 0 && Me(w);
  }, [M, ue]);
  const In = JSON.stringify(rt);
  pe(() => {
    if (typeof e != "function") return;
    let w = !1;
    return Xt(!0), e({ limit: Ke, page: mt, filters: rt }).then((B) => {
      w || (Nn(B.data), rr(B.pages ?? (B.total != null ? Math.max(1, Math.ceil(B.total / Ke)) : void 0)), Xt(!1));
    }).catch(() => {
      w || Xt(!1);
    }), () => {
      w = !0;
    };
  }, [e, mt, Ke, In, rt]);
  const mn = Be ? Tn : e, pn = mn.map((w, B) => ({ row: w, index: B })), An = Ve === "client" ? Cs(pn, ue.map((w) => w.source), rt) : pn, Jt = $s(An, un), pt = he ?? ue.filter((w) => w.source.grouped).map((w) => w.field), hn = pt.length > 0 ? _r(Jt, pt) : _r(Jt, []), gn = Math.max(1, Math.ceil(hn.length / Ke)), jr = Be ? Mn ?? mt : gn, Zt = Be ? mt : Math.min(mt, gn), bn = Be ? hn : Os(hn, Zt, Ke), On = it(() => Wo(ke), [ke]), ht = xs(fo(On, vt, qt), Gt), a = ht.flatMap((w) => w.leaves), d = a.some((w) => w.source.actions), F = (Ie ?? (!!(te != null && te.length) && !d)) && !d && !!(te != null && te.length), L = V === "row" && Pt !== null && !d && !F, H = F && me === "start" || L && me === "start", W = F && me === "end" || L && me === "end", { actionLeavesStart: K, actionLeavesEnd: Y } = ks(a, me), We = it(() => Yo(ht), [ht]), ot = Ss(ht) + (S ? 1 : 0) + K.length + Y.length + (H ? 1 : 0) + (W ? 1 : 0) + (ge === "unified" && pt.length > 0 ? 1 : 0), _t = on(bn), ar = pt.length === 0 && q != null && Ue != null && _t.length >= q && Ue != null ? Ds(_t, En, Ue, lc) : null, pi = ar ? ar.items : bn, hi = i || Cn, Ur = (w) => {
    f == null || f(w), u === void 0 && Mt(w);
  }, gi = (w) => {
    I == null || I(w), x === void 0 && (Nt(w), M == null || M.setItem("nodes.selected", w));
  }, bi = (w) => {
    se == null || se(w), Z === void 0 && (Q(w), M == null || M.setItem("columns.filters", w)), Ur(1);
  }, yi = (w, B) => {
    const ne = B ? [.../* @__PURE__ */ new Set([...Gt, w])] : Gt.filter((Oe) => Oe !== w);
    h == null || h(w, B), $ === void 0 && (Te(ne), M == null || M.setItem("columns.hidden", ne));
  }, vi = (w) => {
    we == null || we(w), ae === void 0 && (X(w), M == null || M.setItem("columns.sort", w));
  }, xi = (w) => {
    dt((B) => B.includes(w) ? B.filter((ne) => ne !== w) : [...B, w]);
  }, _i = (w, B, ne) => {
    Lt({ index: B, field: ne }), dn({ ...w });
  }, ki = () => {
    !Pt || !Vt || (ye == null || ye(Vt, Pt.index), Lt(null), dn(null));
  }, Si = () => {
    const w = Ts(Jt.map((fe) => fe.row), a), B = new Blob([w], { type: "text/csv;charset=utf-8" }), ne = URL.createObjectURL(B), Oe = document.createElement("a");
    Oe.href = ne, Oe.download = `${N}.csv`, Oe.click(), URL.revokeObjectURL(ne);
  }, wi = (w, B) => {
    B.preventDefault(), B.stopPropagation();
    const ne = a.filter((qe) => !qe.source.actions).map((qe) => qe.field), Oe = ne.indexOf(w), fe = Oe >= 0 ? ne[Oe + 1] : void 0;
    if (!fe) return;
    const Ge = B.clientX, It = (qe) => {
      var kt;
      return fn[qe] ?? ((kt = ue.find((Ot) => Ot.field === qe)) == null ? void 0 : kt.source.width) ?? 160;
    }, At = It(w), Qe = It(fe), Qt = (qe) => {
      const { width: kt, nextWidth: Ot } = ws(At, Qe, qe, jo);
      return Me((Ti) => ({ ...Ti, [w]: kt, [fe]: Ot })), { width: kt, nextWidth: Ot };
    }, Dn = (qe) => {
      Qt(qe.clientX - Ge);
    }, bt = (qe) => {
      const { width: kt, nextWidth: Ot } = Qt(qe.clientX - Ge);
      A == null || A(w, kt), A == null || A(fe, Ot), M == null || M.setItem(`columns.${w}.width`, kt), M == null || M.setItem(`columns.${fe}.width`, Ot), window.removeEventListener("pointermove", Dn), window.removeEventListener("pointerup", bt);
    };
    window.addEventListener("pointermove", Dn), window.addEventListener("pointerup", bt);
  }, Vr = (w, B) => {
    E == null || E(B), D === void 0 && (He(B), M == null || M.setItem("columns.sorted", B)), Ne(w), M == null || M.setItem("columns.segments", w);
  };
  return /* @__PURE__ */ o(
    cc,
    {
      style: n,
      noDataText: r,
      error: c,
      withPagination: v,
      withHeader: g,
      withHeaderToggling: p,
      withExcelExport: m,
      selectable: S,
      rowActions: te,
      rowActionsPanel: ve,
      rowActionsAt: me,
      hasActionsColumn: d,
      hoverSlotStart: H,
      hoverSlotEnd: W,
      actionLeavesStart: K,
      actionLeavesEnd: Y,
      dataSegments: We,
      bulkActions: de,
      breakpoint: be,
      layout: _e,
      onRow: T,
      maxBodyHeight: Ue,
      limits: l,
      groupLayout: ge,
      groupAt: Re,
      editMode: V,
      multiSort: ee,
      selected: ir,
      setSelected: gi,
      edit: Pt,
      draft: Vt,
      setDraft: dn,
      startEdit: _i,
      saveEdit: ki,
      openArrays: le,
      setOpenArrays: ut,
      menuKey: Ze,
      setMenuKey: Et,
      toggleExpand: xi,
      filters: rt,
      setFilters: bi,
      openFilter: ln,
      setOpenFilter: jt,
      filterAnchors: or,
      rules: un,
      commitRules: vi,
      setPage: Ur,
      widths: fn,
      startResize: wi,
      drag: ft,
      setDrag: xt,
      dragOver: nr,
      setDragOver: Ut,
      dropSegment: (w) => {
        const B = ft;
        if (xt(null), Ut(null), !B || B.kind !== "segment" || B.id === w) return;
        const ne = ht.map((Qe) => Qe.id), Oe = ne.indexOf(B.id), fe = ne.indexOf(w);
        if (Oe < 0 || fe < 0) return;
        const Ge = [...ne], [It] = Ge.splice(Oe, 1);
        Ge.splice(fe, 0, It);
        const At = fo(On, Ge, qt);
        Vr(
          At.map((Qe) => Qe.id),
          At.flatMap((Qe) => Qe.leaves.map((Qt) => Qt.field))
        );
      },
      dropField: (w, B) => {
        const ne = ft;
        if (xt(null), Ut(null), !ne || ne.kind !== "field" || ne.segmentId !== w || ne.field === B) return;
        const Oe = ht.map((fe) => {
          if (fe.id !== w) return fe;
          const Ge = fe.leaves.map((bt) => bt.field), It = Ge.indexOf(ne.field), At = Ge.indexOf(B);
          if (It < 0 || At < 0) return fe;
          const Qe = [...Ge], [Qt] = Qe.splice(It, 1);
          Qe.splice(At, 0, Qt);
          const Dn = new Map(fe.leaves.map((bt) => [bt.field, bt]));
          return { ...fe, leaves: Qe.map((bt) => Dn.get(bt)) };
        });
        Vr(
          Oe.map((fe) => fe.id),
          Oe.flatMap((fe) => fe.leaves.map((Ge) => Ge.field))
        );
      },
      segments: ht,
      ordered: a,
      keys: pt,
      pageNodes: bn,
      bodyNodes: pi,
      windowed: ar,
      busy: hi,
      colSpan: ot,
      source: mn,
      leaves: ue,
      columnsOpen: Ct,
      setColumnsOpen: xe,
      hideField: yi,
      hidden: Gt,
      downloadCsv: Si,
      safePage: Zt,
      isFetcher: Be,
      remotePages: Mn,
      pageCount: jr,
      clientPageCount: gn,
      pageSize: Ke,
      setLimitState: nt,
      setScrollTop: Pn,
      compact: Je,
      expanded: Xe,
      markup: z
    }
  );
}
uc.Column = zr;
function fc(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function mc(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function fl({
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
  const { theme: v } = Br(), g = at(u), p = fc(v, { component: n, darkComponent: r }), m = s != null || l != null, N = m ? { width: s, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (p)
    return /* @__PURE__ */ o(
      p,
      {
        className: k("dmc-icon", m ? void 0 : `size-${g}`),
        "data-dmc-size": m ? void 0 : g,
        style: J(N, c),
        "aria-hidden": i ? void 0 : !0,
        role: i ? "img" : void 0,
        "aria-label": i || void 0,
        ...f
      }
    );
  const S = mc(v, { src: e, darkSrc: t });
  return S ? /* @__PURE__ */ o(
    "img",
    {
      src: S,
      alt: i,
      width: s,
      height: l,
      className: k("dmc-icon", m ? void 0 : `size-${g}`),
      "data-dmc-size": m ? void 0 : g,
      style: J(N, c),
      ...f
    }
  ) : null;
}
const Jo = Zn({ animate: !1 });
function pc() {
  return Sn(Jo);
}
const Hr = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, Zo = "transform 0.6s ease, opacity 0.6s ease", hc = {
  transform: "translateX(100%)",
  opacity: 0.92
}, gc = {
  transform: "translateX(0)",
  opacity: 1,
  transition: Zo
};
function Kr(e) {
  const [t, n] = P(!e);
  return pe(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const i = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(i);
  }, [e]), e ? t ? gc : { ...hc, transition: Zo } : null;
}
function Qo({ children: e, style: t, className: n, ...r }) {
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
Qo.__DMC_LAYOUT_PART = "header";
function ei({ children: e, style: t, className: n, ...r }) {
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
ei.__DMC_LAYOUT_PART = "footer";
function ti({ children: e, style: t, className: n, animate: r, ...i }) {
  const { animate: c } = pc(), l = Kr(r ?? c);
  return /* @__PURE__ */ o(
    "main",
    {
      className: k("dmc-layout-content", "dmc-ui-layout", n),
      style: J(
        Hr,
        l,
        t
      ),
      ...i,
      children: e
    }
  );
}
ti.__DMC_LAYOUT_PART = "content";
const bc = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function yc(e) {
  return bc[e];
}
function Wr(e) {
  return e.type;
}
function vc(e) {
  return Tt(e) ? Wr(e).__DMC_LAYOUT_PART != null : !1;
}
function xc(e) {
  return Tt(e) ? Wr(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function _c(e) {
  return Mr.toArray(e).some((t) => vc(t) || xc(t));
}
function kc(e) {
  return Mr.toArray(e).some((t) => Tt(t) ? Wr(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function yo(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function Sc({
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
function wc(e, t) {
  const [n, r] = P(!1);
  return pe(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const c = `(max-width: ${yc(e) - 1}px)`, s = window.matchMedia(c), l = (f) => {
      r(f), t == null || t(f);
    };
    l(s.matches);
    const u = (f) => {
      l(f.matches);
    };
    return s.addEventListener("change", u), () => s.removeEventListener("change", u);
  }, [e, t]), n;
}
function ni({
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
  zeroWidthTriggerStyle: v,
  style: g,
  className: p,
  onCollapse: m,
  onBreakpoint: N,
  ...S
}) {
  const x = wc(f, N), I = i !== void 0, [O, $] = P(c), h = oe(x), D = I ? i : O, E = x || D;
  pe(() => {
    const G = h.current;
    x && !G ? m == null || m(!0, "responsive") : !x && G && !I && ($(c), m == null || m(c, "responsive")), h.current = x;
  }, [x, I, c, m]);
  const R = ie(
    (G, ae) => {
      I || $(G), m == null || m(G, ae);
    },
    [I, m]
  ), A = (G) => {
    G.stopPropagation(), !x && R(!D, "clickTrigger");
  }, Z = yo(t, 200), se = yo(n, 80), U = E && (n === 0 || se === "0px"), ce = u === null ? null : u ?? /* @__PURE__ */ o(
    Sc,
    {
      collapsed: E,
      reverseArrow: s,
      onClick: A
    }
  );
  return /* @__PURE__ */ b(
    "aside",
    {
      className: k(
        "dmc-layout-sider",
        E ? "dmc-layout-sider--collapsed" : void 0,
        s ? "dmc-layout-sider--reverse" : void 0,
        U ? "dmc-layout-sider--zero-width" : void 0,
        p
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": E ? "true" : "false",
      style: J(
        {
          width: E ? se : Z,
          flexBasis: E ? se : Z
        },
        g
      ),
      ...S,
      children: [
        /* @__PURE__ */ o("div", { className: "dmc-layout-sider-children", children: e }),
        r && ce && !U ? /* @__PURE__ */ o("div", { className: "dmc-layout-sider-trigger", children: ce }) : null,
        r && ce && U ? /* @__PURE__ */ o("div", { className: "dmc-layout-sider-zero-trigger", style: v, children: ce }) : null
      ]
    }
  );
}
ni.__DMC_LAYOUT_PART = "sider";
const Tc = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function Nc({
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
      style: J(Hr, s, n),
      ...c,
      children: l
    }
  );
}
function Mc({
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
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: J(Hr, u, i),
        children: f
      }
    )
  ] });
}
function Cc({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: i,
  ...c
}) {
  const s = r ?? kc(e);
  return /* @__PURE__ */ o(Jo.Provider, { value: { animate: n }, children: /* @__PURE__ */ o(
    "div",
    {
      className: k("dmc-layout", s ? "dmc-layout--has-sider" : void 0, i),
      style: J(Tc, t),
      ...c,
      children: e
    }
  ) });
}
function ri({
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
    Mc,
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
  ) : _c(e) ? /* @__PURE__ */ o(
    Cc,
    {
      animate: c,
      hasSider: s,
      style: r,
      className: l,
      ...u,
      children: e
    }
  ) : /* @__PURE__ */ o(
    Nc,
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
ri.__DMC_LAYOUT_ROOT = !0;
const ml = Object.assign(ri, {
  Header: Qo,
  Sider: ni,
  Content: ti,
  Footer: ei
}), Ec = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function pl({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ o("div", { style: J(Ec, t), ...n, children: e });
}
function oi(e) {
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
const Pc = 4.5, Lc = 3;
function ii(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function Ic(e) {
  const t = e.type ?? "info", { notification: n } = j.getConfigSnapshot();
  return {
    title: e.title,
    children: e.message,
    color: oi(t),
    closable: !0,
    icon: e.icon,
    action: e.actions,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null ? !0 : void 0,
    life: ii(
      e.duration ?? n.duration,
      Pc,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function Ac(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = j.getConfigSnapshot();
  return {
    children: e.content,
    color: oi(t),
    loading: n,
    sticky: n,
    icon: e.icon,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null && !n ? !0 : void 0,
    life: ii(
      e.duration ?? r.duration,
      Lc,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const Oc = { destroy: () => {
} };
function Dc(e) {
  return { placement: e.placement, key: e.key };
}
function ai() {
  const e = (n) => {
    const r = Ac(n), i = Dc(n), c = j.getConfigSnapshot().message.maxCount ?? Dr;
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
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? Oc,
    config: (n) => {
      j.patchMessageConfig(n);
    },
    destroy: (n) => {
      j.destroyMessage(n);
    }
  };
}
const hl = ai();
function gl() {
  return it(() => ai(), []);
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
function si() {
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
const bl = si();
function yl() {
  return it(() => si(), []);
}
const hr = /* @__PURE__ */ new Map(), vo = 3e3;
function Fc(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = hr.get(e);
  return n != null && t - n < vo ? !1 : (hr.set(e, t), setTimeout(() => {
    hr.delete(e);
  }, vo), !0);
}
function ci(e) {
  !e.key && !Fc(e.message) || j.pushNotification(Ic(e), {
    placement: e.placement,
    key: e.key
  });
}
function nn(e, t, n, r) {
  ci({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const $c = {
  /** Как antd `notification.open`. */
  open: (e) => {
    ci(e);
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
function vl() {
  return $c;
}
function xo(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function Rc({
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
  reverse: v = !1,
  border: g = !1,
  style: p
}) {
  const m = xo(n), N = xo(r);
  return /* @__PURE__ */ b(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": u ? void 0 : m,
      className: k(
        "dmc-progress-bar",
        i ? `dmc-progress-bar--${i}` : void 0,
        !u && s ? "dmc-progress-bar--stripe" : void 0,
        !u && l ? "dmc-progress-bar--animation" : void 0,
        u ? "dmc-progress-bar--indeterminate" : void 0,
        v ? "dmc-progress-bar--reverse" : void 0,
        g ? "dmc-progress-bar--border" : void 0,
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
              width: n != null && !u ? `${m}%` : void 0
            }
          }
        ),
        !u && e ? /* @__PURE__ */ o("div", { className: "dmc-progress-bar__label", children: e }) : null,
        !u && !e && c ? /* @__PURE__ */ b("div", { className: "dmc-progress-bar__label", children: [
          m,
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
function Bc({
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
  border: v = !1,
  style: g
}) {
  const p = Ht().replace(/:/g, ""), m = l > 0 ? l : 128, N = u > 0 ? u : 5, S = m / 2 - N / 2, x = 2 * Math.PI * S, I = _o(n), O = _o(r), $ = (100 - I) / 100 * x, h = (100 - O) / 100 * x, D = S / (1 - N / m) * 2, E = N / m * D, R = f ? "-" : "";
  return /* @__PURE__ */ b(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": s ? void 0 : I,
      style: { width: D, height: D, ...g },
      className: k(
        "dmc-progress-circular",
        i ? `dmc-progress-circular--${i}` : void 0,
        s ? "dmc-progress-circular--indeterminate" : void 0,
        f ? "dmc-progress-circular--reverse" : void 0,
        v ? "dmc-progress-circular--border" : void 0,
        t
      ),
      children: [
        /* @__PURE__ */ b(
          "svg",
          {
            style: { transform: "rotate(-90deg)" },
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${D} ${D}`,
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
                  strokeWidth: E,
                  strokeDasharray: x,
                  strokeDashoffset: R + (s ? 0 : h)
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
                  strokeWidth: E,
                  strokeDasharray: x,
                  strokeDashoffset: R + $,
                  style: i === "gradient" ? { stroke: `url(#${p || "dmc-progress-gradient"})` } : void 0
                }
              )
            ]
          }
        ),
        e ? /* @__PURE__ */ o("div", { className: "dmc-progress-circular__label", children: e }) : null,
        !s && !e && c ? /* @__PURE__ */ b("div", { className: "dmc-progress-circular__label", children: [
          I,
          "%"
        ] }) : null
      ]
    }
  );
}
function xl({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ o(Bc, { ...t }) : /* @__PURE__ */ o(Rc, { ...t });
}
function zc({ name: e, active: t, action: n }) {
  const [r, i] = P(!1), [c, s] = P(!1), l = r || c, u = (f) => {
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
function _l({ items: e, style: t, size: n }) {
  const r = at(n);
  return /* @__PURE__ */ o(
    "div",
    {
      className: k("dmc-radio-btn", `size-${r}`),
      "data-dmc-size": r,
      style: J(t),
      children: e == null ? void 0 : e.map((i) => /* @__PURE__ */ o(zc, { name: i.name, active: i.active, action: i.action }, i.name))
    }
  );
}
function ko(e) {
  return e != null && e !== "";
}
function Hc(e) {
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
function kl({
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
  size: v,
  id: g,
  name: p,
  "aria-label": m,
  style: N,
  ...S
}) {
  const x = at(v), I = Ht(), O = g ?? I, $ = `${O}-label`, h = `${O}-listbox`, D = `${O}-error`, E = oe(null), R = oe(null), A = Hc(e), Z = t !== void 0, [se, U] = P(n), ce = Z ? t : se, G = ce != null ? A.findIndex((T) => T.value === ce) : -1, ae = G >= 0 ? A[G] : null, [we, ee] = P(!1), [he, ge] = P(-1), Re = !!(l && u), V = we && !s, ye = V && he >= 0 && he < A.length ? `${h}-option-${he}` : void 0;
  pe(() => {
    s && we && ee(!1);
  }, [s, we]), pe(() => {
    if (!V) return;
    const T = (z) => {
      E.current && !E.current.contains(z.target) && ee(!1);
    };
    return document.addEventListener("mousedown", T), () => document.removeEventListener("mousedown", T);
  }, [V]);
  const te = () => A.findIndex((T) => !T.disabled), ve = () => {
    for (let T = A.length - 1; T >= 0; T -= 1)
      if (!A[T].disabled) return T;
    return -1;
  }, me = (T, z) => {
    if (A.length === 0) return -1;
    if (T < 0 || T >= A.length)
      return z > 0 ? te() : ve();
    let q = T + z;
    for (; q >= 0 && q < A.length; ) {
      if (!A[q].disabled) return q;
      q += z;
    }
    return T;
  }, Ie = (T = 1) => {
    if (s) return;
    let z = -1;
    G >= 0 && !A[G].disabled ? z = G : z = T < 0 ? ve() : te(), ge(z), ee(!0);
  }, de = (T) => {
    var z;
    !T || T.disabled || (Z || U(T.value), r == null || r(T.value, T), ee(!1), (z = R.current) == null || z.focus());
  }, be = () => {
    s || (V ? ee(!1) : Ie(1));
  }, _e = (T) => {
    var z;
    if (!s)
      switch (T.key) {
        case "Enter":
        case " ": {
          T.preventDefault(), V ? he >= 0 && he < A.length ? de(A[he]) : ee(!1) : Ie(1);
          break;
        }
        case "ArrowDown": {
          T.preventDefault(), V ? ge((q) => me(q, 1)) : Ie(1);
          break;
        }
        case "ArrowUp": {
          T.preventDefault(), V ? ge((q) => me(q, -1)) : Ie(-1);
          break;
        }
        case "Home": {
          V && (T.preventDefault(), ge(te()));
          break;
        }
        case "End": {
          V && (T.preventDefault(), ge(ve()));
          break;
        }
        case "Escape": {
          V && (T.preventDefault(), ee(!1), (z = R.current) == null || z.focus());
          break;
        }
        case "Tab": {
          V && ee(!1);
          break;
        }
      }
  };
  return /* @__PURE__ */ b(
    "div",
    {
      ref: E,
      className: k("dmc-ui-select", `size-${x}`),
      "data-dmc-size": x,
      "data-open": V ? "true" : "false",
      "data-disabled": s ? "true" : "false",
      "data-error": l ? "true" : "false",
      style: N,
      ...S,
      children: [
        i ? /* @__PURE__ */ o(
          "label",
          {
            id: $,
            htmlFor: O,
            className: "dmc-ui-select-caption",
            children: i
          }
        ) : null,
        p ? /* @__PURE__ */ o("input", { type: "hidden", name: p, value: ce ?? "" }) : null,
        /* @__PURE__ */ b("div", { className: "dmc-ui-select-control", children: [
          /* @__PURE__ */ b(
            "button",
            {
              ref: R,
              id: O,
              type: "button",
              className: "dmc-ui-select-trigger",
              role: "combobox",
              "aria-expanded": V,
              "aria-haspopup": "listbox",
              "aria-controls": h,
              "aria-activedescendant": ye,
              "aria-labelledby": i ? $ : void 0,
              "aria-label": i ? void 0 : m || c || "Выбор значения",
              "aria-invalid": l || void 0,
              "aria-describedby": Re ? D : void 0,
              disabled: s,
              onClick: be,
              onKeyDown: _e,
              children: [
                /* @__PURE__ */ o("span", { className: "dmc-ui-select-value", children: ae ? /* @__PURE__ */ b(Bt, { children: [
                  ae.color ? /* @__PURE__ */ o(
                    "span",
                    {
                      className: "dmc-ui-select-dot",
                      style: { backgroundColor: ae.color },
                      "aria-hidden": "true"
                    }
                  ) : null,
                  /* @__PURE__ */ o("span", { className: "dmc-ui-select-label", children: ae.label }),
                  ko(ae.badge) ? /* @__PURE__ */ o(
                    "span",
                    {
                      className: "dmc-ui-select-badge",
                      "data-colored": ae.color ? "true" : void 0,
                      style: ae.color ? { "--dmc-select-badge-color": ae.color } : void 0,
                      children: ae.badge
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
          V ? /* @__PURE__ */ o(
            "ul",
            {
              id: h,
              className: "dmc-ui-select-dropdown",
              role: "listbox",
              "aria-labelledby": i ? $ : void 0,
              children: A.length === 0 ? /* @__PURE__ */ o("li", { className: "dmc-ui-select-empty", role: "presentation", children: f }) : A.map((T, z) => {
                const q = G === z, Ue = z === he;
                return /* @__PURE__ */ b(
                  "li",
                  {
                    id: `${h}-option-${z}`,
                    role: "option",
                    className: "dmc-ui-select-option",
                    "aria-selected": q,
                    "aria-disabled": T.disabled || void 0,
                    "data-selected": q ? "true" : "false",
                    "data-active": Ue ? "true" : "false",
                    "data-disabled": T.disabled ? "true" : "false",
                    onMouseEnter: () => {
                      T.disabled || ge(z);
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
                      q ? /* @__PURE__ */ o("span", { className: "dmc-ui-select-check", "aria-hidden": "true", children: "✓" }) : null
                    ]
                  },
                  String(T.value)
                );
              })
            }
          ) : null
        ] }),
        Re ? /* @__PURE__ */ o("span", { id: D, className: "dmc-ui-select-error", children: u }) : null
      ]
    }
  );
}
function Sl({ size: e = "1em", color: t, className: n }) {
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
function wl({ size: e = "1em", color: t, className: n }) {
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
function Hn({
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
function Tl({ size: e = "1em", color: t, className: n }) {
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
        /* @__PURE__ */ o(Hn, { x: 25, y: 25, opacity: "0.9", begin: "0s" }),
        /* @__PURE__ */ o(Hn, { x: 75, y: 25, opacity: "0.8", begin: "0.1s" }),
        /* @__PURE__ */ o(Hn, { x: 25, y: 75, opacity: "0.7", begin: "0.3s" }),
        /* @__PURE__ */ o(Hn, { x: 75, y: 75, opacity: "0.6", begin: "0.2s" })
      ]
    }
  );
}
const Kc = [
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
function Nl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    st,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: Kc.map(([r, i, c, s]) => /* @__PURE__ */ o("circle", { cx: r, cy: i, r: "12.5", fillOpacity: s, children: /* @__PURE__ */ o(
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
function Ml({ size: e = "1em", color: t, className: n }) {
  const r = Ht().replace(/:/g, ""), i = `${r}-hourglass-clip1`, c = `${r}-hourglass-clip2`;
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
function Cl({ size: e = "1em", color: t, className: n }) {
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
function El({ size: e = "1em", color: t, className: n }) {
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
function Pl({ size: e = "1em", color: t, className: n }) {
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
function Ll({ size: e = "1em", color: t, className: n }) {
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
const _n = {}, Vn = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Set();
let li = 0;
function So(e) {
  const t = Vn.get(e);
  if (t)
    for (const n of t)
      n();
}
function wo() {
  li += 1;
  for (const e of kr)
    e();
}
const yt = {
  subscribe(e, t) {
    let n = Vn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Vn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Vn.delete(e);
    };
  },
  subscribeVersion(e) {
    return kr.add(e), () => {
      kr.delete(e);
    };
  },
  getVersion() {
    return li;
  },
  getSlot(e) {
    var t;
    return (t = _n[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const i = _n[e];
    i && i.owner === r && i.key === n || (_n[e] = { node: t, key: n, owner: r }, So(e), wo());
  },
  unregister(e, t) {
    const n = _n[e];
    !n || n.owner !== t || (delete _n[e], So(e), wo());
  }
};
function di(e) {
  const t = ie(
    (r) => yt.subscribe(e, r),
    [e]
  ), n = ie(() => yt.getSlot(e), [e]);
  return zt(t, n, n);
}
function Wc() {
  return zt(
    yt.subscribeVersion,
    yt.getVersion,
    yt.getVersion
  );
}
const Yc = 3;
function Sr(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function wr(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function ui(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    wr(r) || (n += `${r}=${Sr(e[r])};`);
  return n;
}
function jc(e, t) {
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
  if (t > Yc) return "[deep]";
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
    return `${i}:${ui(n.props)}>${Tr(n.props.children, t + 1)}`;
  }
  return "?";
}
function Yr(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ o(Kt, { slot: e, children: n });
  };
}
function Kt({ slot: e = "default", children: t, ...n }) {
  const r = Ht(), i = oe({ node: void 0, key: "" }), c = oe({
    snapshot: {},
    token: ""
  });
  let s;
  i.current.node === t ? s = i.current.key : (s = Tr(t), i.current = { node: t, key: s });
  let l = c.current.token;
  jc(c.current.snapshot, n) || (l = ui(n), c.current = { snapshot: n, token: l });
  const u = `${l}#${s}`, f = oe(n);
  f.current = n;
  const v = oe(t);
  return v.current = t, tt(() => () => {
    yt.unregister(e, r);
  }, [e, r]), tt(() => {
    const g = v.current, p = Tt(g) ? Nr(g, { key: r, ...f.current }) : g;
    yt.register(e, p, u, r);
  }, [e, u, r]), null;
}
Kt.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const i = di(e) ?? t;
  return typeof i == "function" ? i(n) : Tt(i) ? Object.keys(n).length === 0 ? i : Nr(i, { ...n, key: i.key }) : /* @__PURE__ */ o(Bt, { children: i });
};
Kt.use = () => (Wc(), {
  get: (e) => yt.getSlot(e),
  has: (e) => yt.getSlot(e) != null
});
Kt.Has = ({ name: e, children: t }) => di(e) ? t : null;
Kt.Title = Yr("title");
Kt.Header = Yr("header");
Kt.Footer = Yr("footer");
const fi = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function Uc(e) {
  return Object.hasOwn(fi, e) ? e : "span";
}
function Il({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: i,
  fz: c,
  style: s,
  ...l
}) {
  const u = Uc(t), { tag: f } = fi[u];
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
function Al({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = xa,
  disabled: i = !1,
  style: c,
  id: s
}) {
  const { theme: l, setTheme: u } = Br(), f = e ?? l, v = e !== void 0 && t !== void 0, g = s ?? Ht();
  return /* @__PURE__ */ b("label", { htmlFor: g, className: "dmc-theme-select", children: [
    n ? /* @__PURE__ */ o("span", { className: "dmc-theme-select-label", children: n }) : null,
    /* @__PURE__ */ o(
      "select",
      {
        id: g,
        value: f,
        onChange: (m) => {
          const N = m.target.value;
          if (v) {
            t(N);
            return;
          }
          u(N);
        },
        disabled: i,
        "aria-label": n || "Выбор темы",
        className: "dmc-theme-select-control",
        style: J(c),
        children: r.map(({ value: m, label: N }) => /* @__PURE__ */ o("option", { value: m, children: N }, m))
      }
    )
  ] });
}
function Ol({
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
  trackEndIcon: v
}) {
  const g = at(s);
  if (n === "text")
    return t ? /* @__PURE__ */ o("span", { className: k("dmc-toggle", "dmc-toggle--text", `size-${g}`), "data-dmc-size": g, style: c, children: /* @__PURE__ */ o("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const p = (m) => {
    m.preventDefault(), !l && (r == null || r(m), i == null || i(!e));
  };
  return /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: k("dmc-toggle", `size-${g}`),
      "data-dmc-size": g,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: J(c),
      onClick: p,
      "aria-pressed": !!e,
      "aria-label": u || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ b("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          f || v ? /* @__PURE__ */ b("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ o("span", { className: "dmc-toggle__track-icon", children: f }),
            /* @__PURE__ */ o("span", { className: "dmc-toggle__track-icon", children: v })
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
  Zc as Alert,
  sa as Box,
  Ye as Button,
  Qc as Container,
  dl as ContainerBorderTitle,
  uo as DATA_TABLE_BREAKPOINTS,
  uc as DataTable,
  zr as DataTableColumn,
  Ko as FONT_SCALE,
  Ps as GROUPED_INDENT_STEP,
  qo as INPUT_NATIVE_TYPE,
  fl as Icon,
  bo as Input,
  al as LEGACY_M_TOKENS,
  tl as LIGHT_GREY,
  ml as Layout,
  el as MAST_BLUE,
  jo as MIN_COLUMN_WIDTH,
  vr as MODAL_MIN_HEIGHT,
  ao as MODAL_MIN_WIDTH,
  pl as Main,
  C as MarkupTable,
  Ka as Message,
  is as Modal,
  ds as Notification,
  xl as Progress,
  Rc as ProgressBar,
  Bc as ProgressCircle,
  _l as RadioBtn,
  er as SIZE_KEYS,
  kl as Select,
  nl as SideDrawer,
  Ya as SideDrawerCloseButton,
  Wa as SiteModalHeader,
  Ir as Spinner,
  st as SpinnerBase,
  Sl as SpinnerClock,
  wl as SpinnerComment,
  Tl as SpinnerCube,
  Nl as SpinnerGrid,
  Ml as SpinnerHourglass,
  Cl as SpinnerIos,
  El as SpinnerOval,
  Pl as SpinnerPie,
  Ll as SpinnerRadio,
  xa as THEME_OPTIONS,
  Kt as Template,
  Il as Text,
  rl as ThemeProvider,
  Al as ThemeSelect,
  Ol as Toggle,
  ws as applyColumnResizePair,
  ys as breakpointQuery,
  cn as cellText,
  vs as collectLeaves,
  Wo as collectSegments,
  Bn as compareDraft,
  il as controlSizes,
  Bs as createTableStorage,
  Ss as dataColumnsSpan,
  Yo as dataSegmentsWithoutActions,
  Cs as filterRows,
  sl as getFontScale,
  _a as getThemeColors,
  _r as groupNodes,
  As as groupedIndentPx,
  Is as groupedIndentSteps,
  Ls as groupedInlineLayout,
  St as headerText,
  on as leafNodes,
  J as mergeStyle,
  hl as message,
  bl as modal,
  ul as nestedExpandLayout,
  Rs as nextSortRules,
  ts as normalizeResizeEdges,
  $c as notification,
  _s as orderLeaves,
  fo as orderSegments,
  Os as paginateRows,
  ks as partitionActionLeaves,
  xs as presentSegments,
  Vo as readColumns,
  en as readStored,
  Es as resolveGroupedPresentation,
  fc as resolveIconComponent,
  mc as resolveIconSrc,
  at as resolveSize,
  ol as rootMetrics,
  cl as scalePx,
  Un as segmentSpan,
  $s as sortRows,
  an as themes,
  Ts as toCsv,
  ll as tokens,
  gl as useMessage,
  yl as useModal,
  vl as useNotification,
  Br as useTheme,
  Ds as windowRows
};
