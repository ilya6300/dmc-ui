import { jsx as o, jsxs as m, Fragment as zt } from "react/jsx-runtime";
import { useState as E, useRef as me, useCallback as ae, useEffect as pe, createContext as Mr, Fragment as Eo, isValidElement as Tt, cloneElement as Cr, createElement as Ni, useContext as Er, forwardRef as Ie, useSyncExternalStore as Ht, useId as Kt, useLayoutEffect as rt, useMemo as gt, Children as Pr } from "react";
import { createPortal as Lr } from "react-dom";
function Ir({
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
function Ar({
  color: e,
  size: t = 20
}) {
  switch (e) {
    case "success":
      return /* @__PURE__ */ m("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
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
      return /* @__PURE__ */ m("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ o("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ o("path", { d: "M7 7l6 6M13 7l-6 6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
    case "warning":
      return /* @__PURE__ */ m("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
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
      return /* @__PURE__ */ m("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ o("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ o("path", { d: "M10 9v5M10 6.5h.01", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
  }
}
function Or({
  life: e,
  sticky: t = !1,
  pauseOnHover: n = !1,
  showProgress: r = !1,
  onDismiss: i
}) {
  const [c, s] = E(!0), [l, u] = E(1), f = me(0), x = me(null), p = me(null), h = me(0), g = me(!1), M = ae(() => {
    s(!1), i();
  }, [i]), T = ae(() => {
    x.current != null && (window.clearTimeout(x.current), x.current = null), p.current = null;
  }, []), S = ae(
    (L) => {
      if (T(), L <= 0) {
        M();
        return;
      }
      f.current = L, h.current = e ?? L, p.current = Date.now() + L, x.current = window.setTimeout(() => {
        M();
      }, L);
    },
    [T, M, e]
  );
  pe(() => {
    if (!(t || e == null || e <= 0))
      return f.current = e, h.current = e, S(e), () => {
        T();
      };
  }, [T, e, S, t]), pe(() => {
    if (!r || t || e == null || e <= 0 || g.current)
      return;
    let L = 0;
    const F = () => {
      const C = p.current, y = h.current;
      if (C == null || y <= 0)
        return;
      const D = Math.max(0, C - Date.now());
      u(D / y), D > 0 && (L = window.requestAnimationFrame(F));
    };
    return L = window.requestAnimationFrame(F), () => {
      window.cancelAnimationFrame(L);
    };
  }, [e, r, t]);
  const O = ae(() => {
    !n || t || e == null || e <= 0 || (g.current = !0, p.current != null && (f.current = Math.max(0, p.current - Date.now())), T());
  }, [T, e, n, t]), A = ae(() => {
    !n || t || e == null || e <= 0 || (g.current = !1, S(f.current));
  }, [e, n, S, t]), B = r && e != null && e > 0 && !t;
  return {
    visible: c,
    dismiss: M,
    progressRatio: l,
    handlePause: O,
    handleResume: A,
    showProgressBar: B
  };
}
const Ti = {}.hasOwnProperty;
function Mi(e) {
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
    Ti.call(e, n) && e[n] && (t = Po(t, n));
  return t;
}
function Po(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function k(...e) {
  return e.reduce(
    (t, n) => Po(t, Mi(n)),
    ""
  );
}
function Z(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
function it({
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
function Dr({ size: e = "1em", thickness: t = 5, color: n, className: r }) {
  return /* @__PURE__ */ o(
    it,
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
function Ci({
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
function Jc({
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
  onClick: x,
  life: p,
  sticky: h = !1,
  loading: g = !1,
  pauseOnHover: M = !1,
  showProgress: T = !1,
  style: S
}) {
  const O = ae(() => {
    f == null || f();
  }, [f]), { visible: A, dismiss: B, progressRatio: L, handlePause: F, handleResume: C, showProgressBar: y } = Or({
    life: p,
    sticky: h,
    pauseOnHover: M,
    showProgress: T,
    onDismiss: O
  });
  if (!A)
    return null;
  const D = c ?? !!l, de = t ?? null, Q = g ? /* @__PURE__ */ o(Dr, { size: 18, thickness: 4 }) : i || (D ? /* @__PURE__ */ o(Ar, { color: n }) : null);
  return /* @__PURE__ */ m(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: k(
        "dmc-alert",
        l ? "dmc-alert--banner" : void 0,
        y ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": n,
      "data-variant": r,
      style: Z(S, x ? { cursor: "pointer" } : void 0),
      onClick: x,
      onMouseEnter: F,
      onMouseLeave: C,
      children: [
        Q ? /* @__PURE__ */ o("div", { className: "dmc-alert__icon", children: Q }) : null,
        /* @__PURE__ */ m("div", { className: "dmc-alert__body", children: [
          e ? /* @__PURE__ */ o("div", { className: "dmc-alert__title", children: e }) : null,
          de ? /* @__PURE__ */ o("div", { className: "dmc-alert__description", children: de }) : null,
          s ? /* @__PURE__ */ o(
            "div",
            {
              className: "dmc-alert__action",
              onClick: (ne) => {
                ne.stopPropagation();
              },
              children: s
            }
          ) : null
        ] }),
        u ? /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-alert__close",
            onClick: (ne) => {
              ne.stopPropagation();
            },
            children: /* @__PURE__ */ o(Ci, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        y ? /* @__PURE__ */ o(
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
function Lo({ as: e, to: t }) {
  return t ? "a" : e;
}
const Ei = {
  render: Lo
}, Pi = Mr(Ei);
function Li(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Ii(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function Qn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function qr(e) {
  if (typeof e == "string" || typeof e == "number" || Qn(e))
    return e;
}
function Jr(e) {
  return Qn(e) ? e : void 0;
}
function Ai() {
  return Er(Pi);
}
function Oi(e) {
  const t = e, n = Ie(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function Di(e, t, n, r) {
  return typeof e != "function" ? e : Ii(t) ? (i) => e({ ...i, ...Qn(n) ? n : {} }, r) : e(Qn(n) ? n : {}, r);
}
function Io(e, t, n) {
  const r = Ai(), i = r.render ?? Lo, c = {
    ...Li(r),
    ...t,
    as: i(t)
  }, s = c.as, l = c.children, u = c.if, f = { ...c };
  if (delete f.as, delete f.children, delete f.if, delete f.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const x = s === void 0 ? e : s;
  if (!x)
    return null;
  const p = { ...f };
  for (const g of ["className", "style"])
    g in f && f[g] && typeof f[g] == "function" && (p[g] = Di(f[g], x, n, f));
  p["aria-labelledby"] && p["aria-labelledby"] === p.id && delete p["aria-labelledby"];
  const h = typeof l == "function" ? l(n) : l;
  if (x === Eo) {
    if (!Tt(h))
      return h;
    const g = h.props ?? {}, M = qr(
      typeof g.className == "function" ? g.className(n, p.className) : g.className
    ), T = Jr(
      typeof g.style == "function" ? g.style(n, p.style) : g.style
    ), S = Jr(p.style), O = k(M, qr(p.className)), A = { ...T, ...S }, { className: B, style: L, ...F } = p, C = { ...F };
    return O && (C.className = O), Object.keys(A).length > 0 && (C.style = A), Cr(h, C);
  }
  return Ni(x, p, h);
}
Io.displayName = "internal/render";
const Fi = "_side_1icj5_1", $i = {
  side: Fi
}, rr = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], Bi = /* @__PURE__ */ new Set([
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
}, Zr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Qr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, tr = {
  primary: "color-primary",
  secondary: "color-secondary",
  success: "color-success",
  warning: "color-warning",
  error: "color-error",
  surface: "color-surface"
}, Ao = {
  base: "base",
  xs: "xs",
  s: "s",
  m: "m",
  l: "l",
  xl: "xl"
}, Oo = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Do = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), Ri = /* @__PURE__ */ new Set([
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
  for (const t of rr)
    window.matchMedia(t.query).matches && e.add(t.key);
  return e;
}
function zi() {
  const [e, t] = E(eo);
  return pe(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const n = rr.map((i) => window.matchMedia(i.query)), r = () => {
      const i = eo();
      t((c) => c.size === i.size && [...i].every((s) => c.has(s)) ? c : i);
    };
    return n.forEach((i) => i.addEventListener("change", r)), r(), () => {
      n.forEach((i) => i.removeEventListener("change", r));
    };
  }, []), e;
}
function Fo(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => Bi.has(t));
}
function Hi(e, t) {
  if (!Fo(e))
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
function Ki(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in Zr)
    return Zr[t];
  if (e === "justify" && t in Qr)
    return Qr[t];
  if ((e === "bg" || e === "c") && t in tr)
    return Hn(tr[t], n);
  if (t in Ao) {
    if (Oo.has(e))
      return Hn("padding", n);
    if (Do.has(e))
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
const Yi = {
  primary: "bg-dmc-primary",
  secondary: "bg-dmc-secondary",
  success: "bg-dmc-success",
  warning: "bg-dmc-warning",
  error: "bg-dmc-error",
  surface: "bg-dmc-surface"
}, ji = {
  primary: "text-dmc-primary",
  secondary: "text-dmc-secondary",
  success: "text-dmc-success",
  warning: "text-dmc-warning",
  error: "text-dmc-error",
  surface: "text-dmc-surface"
}, Ui = {
  primary: "bg-[var(--dmc-button-color-primary)]",
  secondary: "bg-[var(--dmc-button-color-secondary)]",
  success: "bg-[var(--dmc-button-color-success)]",
  warning: "bg-[var(--dmc-button-color-warning)]",
  error: "bg-[var(--dmc-button-color-error)]",
  surface: "bg-[var(--dmc-button-color-surface)]"
}, Vi = {
  primary: "text-[var(--dmc-button-color-primary)]",
  secondary: "text-[var(--dmc-button-color-secondary)]",
  success: "text-[var(--dmc-button-color-success)]",
  warning: "text-[var(--dmc-button-color-warning)]",
  error: "text-[var(--dmc-button-color-error)]",
  surface: "text-[var(--dmc-button-color-surface)]"
}, Xi = {
  p: "p-[var(--dmc-padding)]",
  px: "px-[var(--dmc-padding)]",
  py: "py-[var(--dmc-padding)]",
  pt: "pt-[var(--dmc-padding)]",
  pr: "pr-[var(--dmc-padding)]",
  pb: "pb-[var(--dmc-padding)]",
  pl: "pl-[var(--dmc-padding)]"
}, Gi = {
  p: "p-[var(--dmc-button-padding)]",
  px: "px-[var(--dmc-button-padding)]",
  py: "py-[var(--dmc-button-padding)]",
  pt: "pt-[var(--dmc-button-padding)]",
  pr: "pr-[var(--dmc-button-padding)]",
  pb: "pb-[var(--dmc-button-padding)]",
  pl: "pl-[var(--dmc-button-padding)]"
}, qi = {
  m: "m-[var(--dmc-margin)]",
  mx: "mx-[var(--dmc-margin)]",
  my: "my-[var(--dmc-margin)]",
  mt: "mt-[var(--dmc-margin)]",
  mr: "mr-[var(--dmc-margin)]",
  mb: "mb-[var(--dmc-margin)]",
  ml: "ml-[var(--dmc-margin)]"
}, Ji = {
  m: "m-[var(--dmc-button-margin)]",
  mx: "mx-[var(--dmc-button-margin)]",
  my: "my-[var(--dmc-button-margin)]",
  mt: "mt-[var(--dmc-button-margin)]",
  mr: "mr-[var(--dmc-button-margin)]",
  mb: "mb-[var(--dmc-button-margin)]",
  ml: "ml-[var(--dmc-button-margin)]"
};
function Zi(e, t, n) {
  if (typeof t == "string") {
    if (e === "c" && t === "var(--dmc-color-text-primary)")
      return "text-dmc-text-primary";
    if (e === "bd" && t === "1px solid var(--dmc-color-border)")
      return "border border-solid border-dmc-border";
    if (e === "bg" && t in tr) {
      if (!n) return Yi[t];
      if (n === "button") return Ui[t];
    }
    if (e === "c" && t in tr) {
      if (!n) return ji[t];
      if (n === "button") return Vi[t];
    }
    if (t in Ao) {
      if (Oo.has(e)) {
        if (!n) return Xi[e];
        if (n === "button") return Gi[e];
      }
      if (Do.has(e)) {
        if (!n) return qi[e];
        if (n === "button") return Ji[e];
      }
      if (e === "bd") {
        if (!n) return "[border:var(--dmc-border-radius)]";
        if (n === "button") return "[border:var(--dmc-button-border-radius)]";
      }
    }
  }
}
function Qi(e, t, n) {
  const r = {}, i = [];
  for (const c of Object.keys(er)) {
    if (!(c in e))
      continue;
    const s = Hi(e[c], t), l = Zi(c, s, n);
    if (l) {
      i.push(l);
      continue;
    }
    const u = Wi(c, s, n);
    u != null && (r[er[c]] = u);
  }
  return { style: r, classNames: i };
}
const ea = /* @__PURE__ */ new Set();
function ta(e) {
  const t = e;
  for (const n of Object.keys(er))
    if (n in t && Fo(t[n]))
      return !0;
  return !1;
}
function $o(e, t, n, r, i, c, s) {
  const l = {};
  for (const p of Object.keys(t))
    p in er || (l[p] = t[p]);
  const { style: u, classNames: f } = Qi(t, c, s), x = k(
    typeof l.className == "string" ? l.className : void 0,
    ...f
  );
  return Io(e ?? "div", {
    ...l,
    className: x || void 0,
    style: { ...u, ...n },
    children: r,
    ref: i
  });
}
const na = Ie(function({ as: t, style: n, children: r, prefix: i, ...c }, s) {
  return $o(t, c, n, r, s, ea, i);
}), ra = Ie(function({ as: t, style: n, children: r, prefix: i, ...c }, s) {
  const l = zi();
  return $o(t, c, n, r, s, l, i);
}), Le = Ie(function(t, n) {
  return ta(t) ? /* @__PURE__ */ o(ra, { ...t, ref: n }) : /* @__PURE__ */ o(na, { ...t, ref: n });
});
Le.displayName = "internal/Unstyled";
const oa = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function ia({
  dense: e,
  size: t,
  noPadding: n
}) {
  let r = "8px 12px", i = 12, c, s;
  if (e && (r = "4px 8px", i = 8), t) {
    const l = oa[t];
    r = l.p, i = l.gap, c = l.fz, s = l.lh;
  }
  return n && (r = 0, i = 0), { p: r, gap: i, fz: c, lh: s };
}
function to(e) {
  return e ? /* @__PURE__ */ o(
    Le,
    {
      as: "span",
      className: $i.side,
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
const Fr = Oi(function({
  className: t,
  bodyClass: n,
  noPadding: r,
  col: i,
  row: c,
  noWrap: s,
  dense: l,
  square: u,
  size: f,
  align: x,
  justify: p,
  children: h,
  leftSection: g,
  rightSection: M,
  style: T,
  ...S
}, O) {
  const A = ia({ dense: l, size: f, noPadding: r }), B = k(typeof t == "function" ? t({}) : t), L = h ? /* @__PURE__ */ o(
    Le,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: c ? "row" : "column",
      align: x ?? "start",
      justify: p ?? "center",
      flex: "1 1 auto",
      children: h
    }
  ) : null;
  return /* @__PURE__ */ m(
    Le,
    {
      ...S,
      ref: O,
      d: "flex",
      wrap: s ? "nowrap" : "wrap",
      dir: i ? "column" : void 0,
      pos: "relative",
      p: A.p,
      gap: A.gap,
      fz: A.fz,
      lh: A.lh,
      className: B || void 0,
      style: { borderRadius: u ? 0 : 4, ...T },
      children: [
        to(g),
        L,
        to(M)
      ]
    }
  );
});
Fr.displayName = "internal/Sections";
function aa({
  children: e,
  style: t,
  title: n,
  w: r,
  shadow: i = 12,
  as: c = "div",
  ...s
}) {
  return /* @__PURE__ */ m(
    Le,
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
      style: Z(
        {
          boxSizing: "border-box",
          borderRadius: 12,
          boxShadow: i === 0 ? "none" : `0 4px ${i}px var(--dmc-card-shadow-color)`
        },
        t
      ),
      children: [
        n ? /* @__PURE__ */ o(Le, { as: "span", fz: 16, c: "secondary", style: { fontWeight: 600 }, children: n }) : null,
        e
      ]
    }
  );
}
const sa = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" }
};
function ca(e, t) {
  if (e == null)
    return { variant: "filled", color: t };
  const n = sa[e];
  return n ? { variant: n.variant, color: n.color } : e === "outline" ? { variant: "outline", color: t } : { variant: e, color: t };
}
function He({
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
  leftSection: x,
  rightSection: p,
  type: h = "button",
  style: g,
  onClick: M,
  className: T,
  ...S
}) {
  const { variant: O, color: A } = ca(t, n), B = u || l, L = !e && !!x != !!p, F = L || i === "round", C = (y) => {
    if (B) {
      y.preventDefault();
      return;
    }
    M == null || M(y);
  };
  return /* @__PURE__ */ o(
    Le,
    {
      as: "button",
      type: h,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: F ? 0 : r,
      ...S,
      "data-dmc-size": r,
      "data-color": A,
      className: k(
        "dmc-button",
        `size-${r}`,
        `dmc-button--${O}`,
        i !== "default" ? `dmc-button--${i}` : void 0,
        c ? "dmc-button--block" : void 0,
        s ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        f ? "dmc-button--active" : void 0,
        L ? "dmc-button--icon" : void 0,
        T
      ),
      style: g,
      disabled: B,
      "aria-busy": l || void 0,
      "aria-pressed": f || void 0,
      onClick: C,
      children: /* @__PURE__ */ o(
        Fr,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: x,
          rightSection: p,
          style: { padding: 0, borderRadius: 0 },
          children: e
        }
      )
    }
  );
}
const la = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]), da = /* @__PURE__ */ new Set(["start", "end", "center", "stretch"]), ua = {
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function fa(e) {
  return la.has(e) ? e : "start";
}
function ma(e) {
  return e === "between" || e === "around" || e === "evenly" ? { alignItems: ua[e] } : da.has(e) ? { align: e } : { align: "stretch" };
}
function Zc({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: i = "start",
  align: c = "stretch",
  gap: s = 10,
  ...l
}) {
  const u = ma(c);
  return /* @__PURE__ */ o(
    Le,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: fa(i),
      align: u.align,
      gap: s,
      w: n ?? "100%",
      c: "primary",
      style: Z(
        { boxSizing: "border-box" },
        u.alignItems ? { alignItems: u.alignItems } : void 0,
        t
      ),
      children: e
    }
  );
}
const kn = {
  blueLg: "#2196f3",
  blue: "#236192",
  yellow: "#f0b323",
  error: "#df2727",
  green: "#3cab42"
}, lr = {
  primary: kn.blueLg,
  secondary: kn.blue,
  success: kn.green,
  warning: kn.yellow,
  error: kn.error,
  knob: "#ffffff",
  textSuccess: "#ffffff",
  textWarning: "#ffffff",
  textError: "#ffffff"
}, $r = {
  light: {
    ...lr,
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
    ...lr,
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
    ...lr,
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
}, pa = 4;
function ha(e, t = 12) {
  if (t === 0) return "none";
  const n = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${pa}px ${t}px ${n}`;
}
function ga(e) {
  const t = $r[e];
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
function ba(e) {
  return {
    ...e,
    cardShadow: ha(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: `1px solid ${e.border}`,
    lightGrey: $r.light.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function ya() {
  const e = {};
  for (const t of Object.keys($r))
    e[t] = ba(ga(t));
  return e;
}
const cn = ya();
var Mo;
const Qc = ((Mo = cn.light) == null ? void 0 : Mo.primary) ?? "#2196f3";
var Co;
const el = ((Co = cn.light) == null ? void 0 : Co.border) ?? "#e2e8f0", va = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function xa(e) {
  return e && Object.hasOwn(cn, e) ? cn[e] : cn.light;
}
function _a(e, t) {
  return {
    theme: e.theme,
    setTheme: t,
    colors: xa(e.theme)
  };
}
const Bo = () => ({
  theme: "light"
});
let Nt = Bo(), an = { controlled: !1 }, Tn = null;
const yr = /* @__PURE__ */ new Set();
let Vn = !1, Sn = 0;
function Xn() {
  Tn = null;
  for (const e of yr)
    e();
}
function ka(e) {
  var n;
  const t = typeof e == "function" ? e(Nt.theme) : e;
  !an.controlled && Nt.theme !== t && (Nt = { theme: t }, Xn()), (n = an.onThemeChange) == null || n.call(an, t);
}
const Sa = (e) => {
  ka(e);
};
function no() {
  Nt = Bo(), an = { controlled: !1 }, Vn = !1, Tn = null;
}
function ro() {
  return Tn || (Tn = _a(Nt, Sa)), Tn;
}
const ln = {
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
    an = {
      controlled: t,
      onThemeChange: e.onThemeChange
    };
    let n = !1;
    t ? (Nt.theme !== e.theme && (Nt = { theme: e.theme }, n = !0), Vn = !0) : Vn || (Nt = { theme: e.defaultTheme ?? "light" }, Vn = !0, n = !0), n && Xn();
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
}, oo = 24, Br = 1, Ro = "topRight", zo = "top", wa = [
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
function Rr() {
  return {
    notification: { placement: Ro },
    message: { placement: zo, maxCount: Br }
  };
}
function Ta(e, t) {
  return e ?? t.placement ?? Ro;
}
function Ma(e, t) {
  return e ?? t.placement ?? zo;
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
function io(e, t) {
  return Pa(e) ? {} : Ca(e) ? { top: t.top ?? oo, bottom: void 0 } : Ea(e) ? { bottom: t.bottom ?? oo, top: void 0 } : {};
}
const La = [], Ia = [], Aa = [];
let Ke = [], we = [], Re = [], vr = 0, Gn = !1;
const Ft = /* @__PURE__ */ new Map();
let Pe = Rr();
const $t = /* @__PURE__ */ new Map(), Qe = /* @__PURE__ */ new Map(), qn = /* @__PURE__ */ new Map(), xr = /* @__PURE__ */ new Set();
function Ee(e) {
  const t = qn.get(e);
  if (t)
    for (const n of t)
      n();
}
function dr() {
  for (const e of xr)
    e();
}
function zr() {
  return vr += 1, vr;
}
function Rt(e) {
  var t;
  (t = e == null ? void 0 : e.onClose) == null || t.call(e);
}
function Mn(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function ur(e) {
  const t = Ke.find((n) => n._messageId === e);
  t && (Mn(t, $t), Rt(t), Ke = Ke.filter((n) => n._messageId !== e), Ee("notification"));
}
function Kn(e) {
  const t = we.find((n) => n._messageId === e);
  t && (Mn(t, Qe), Rt(t), we = we.filter((n) => n._messageId !== e), Ee("message"));
}
function Oa(e) {
  if (!(e != null && e._key))
    return;
  Ft.get(e._key) === e._modalId && Ft.delete(e._key);
}
function fr(e) {
  const t = Re.find((n) => n._modalId === e);
  t && (Oa(t), Re = Re.filter((n) => n._modalId !== e), Ee("modal"));
}
function Da() {
  const e = Pe.notification.maxCount;
  if (e == null || e <= 0)
    return;
  const t = new Set(Ke.map((r) => r._placement));
  let n = Ke;
  for (const r of t) {
    const i = n.filter((l) => l._placement === r);
    if (i.length <= e)
      continue;
    const c = i.slice(0, i.length - e), s = new Set(c.map((l) => l._messageId));
    for (const l of c)
      Mn(l, $t), Rt(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  Ke = n;
}
function ao() {
  const e = Pe.message.maxCount ?? Br;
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
      Mn(l, Qe), Rt(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  we = n;
}
function Fa(e, t) {
  const n = Ta(
    t == null ? void 0 : t.placement,
    Pe.notification
  );
  return {
    ...e,
    _messageId: zr(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function mr(e, t) {
  const n = Ma(t == null ? void 0 : t.placement, Pe.message);
  return {
    ...e,
    _messageId: zr(),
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
const Y = {
  subscribe(e, t) {
    let n = qn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), qn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && qn.delete(e);
    };
  },
  subscribeConfig(e) {
    return xr.add(e), () => {
      xr.delete(e);
    };
  },
  getConfigSnapshot() {
    return Pe;
  },
  patchNotificationConfig(e) {
    Pe = {
      ...Pe,
      notification: {
        ...Pe.notification,
        ...e,
        placement: e.placement ?? Pe.notification.placement
      }
    }, dr();
  },
  patchMessageConfig(e) {
    Pe = {
      ...Pe,
      message: {
        ...Pe.message,
        ...e,
        placement: e.placement ?? Pe.message.placement,
        maxCount: e.maxCount ?? Pe.message.maxCount
      }
    }, dr();
  },
  getNotificationSnapshot() {
    return Ke;
  },
  getMessageSnapshot() {
    return we;
  },
  getModalSnapshot() {
    return Re;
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
      const r = Ft.get(t);
      r != null && fr(r);
    }
    const n = {
      ...e,
      _modalId: zr(),
      _key: t,
      _type: e.type ?? "open",
      _confirmLoading: !1
    };
    return t && Ft.set(t, n._modalId), Re = [...Re, n], Ee("modal"), n._modalId;
  },
  updateModal(e, t) {
    const n = Re.findIndex((c) => c._modalId === e);
    if (n < 0)
      return;
    const r = Re[n], i = { ...r, ...t, _modalId: r._modalId, _key: r._key, _type: r._type };
    Re = [...Re.slice(0, n), i, ...Re.slice(n + 1)], Ee("modal");
  },
  removeModal(e) {
    Re.every((t) => t._modalId !== e) || fr(e);
  },
  destroyModal(e) {
    if (e == null) {
      Re = [], Ft.clear(), Ee("modal");
      return;
    }
    const t = Ft.get(e);
    t != null && fr(t);
  },
  pushNotification(e, t) {
    if (Wn("notification"), t != null && t.key) {
      const r = $t.get(t.key);
      r != null && ur(r);
    }
    const n = Fa(e, t);
    return t != null && t.key && $t.set(t.key, n._messageId), Ke = [...Ke, n], Da(), Ee("notification"), n._messageId;
  },
  removeNotification(e) {
    Ke.every((t) => t._messageId !== e) || ur(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of Ke)
        Rt(n);
      Ke = [], $t.clear(), Ee("notification");
      return;
    }
    const t = $t.get(e);
    t != null && ur(t);
  },
  clearNotifications() {
    Y.destroyNotification();
  },
  replaceMessage(e, t) {
    if (Wn("message"), t != null && t.key) {
      const r = Qe.get(t.key);
      r != null && Kn(r);
      const i = mr(e, t);
      return Qe.set(t.key, i._messageId), we = [...we, i], ao(), Ee("message"), i._messageId;
    }
    for (const r of we)
      Mn(r, Qe), Rt(r);
    Qe.clear();
    const n = mr(e, t);
    return we = [n], Ee("message"), n._messageId;
  },
  showMessage(e, t) {
    if (Wn("message"), t != null && t.key) {
      const r = Qe.get(t.key);
      r != null && Kn(r);
    }
    const n = mr(e, t);
    return t != null && t.key && Qe.set(t.key, n._messageId), we = [...we, n], ao(), Ee("message"), n._messageId;
  },
  removeMessage(e) {
    we.every((t) => t._messageId !== e) || Kn(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of we)
        Rt(n);
      we = [], Qe.clear(), Ee("message");
      return;
    }
    const t = Qe.get(e);
    t != null && Kn(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    Ke = [], we = [], Re = [], vr = 0, Gn = !1, $t.clear(), Qe.clear(), Ft.clear(), Pe = Rr(), Ee("notification"), Ee("message"), Ee("modal"), dr();
  }
};
function $a() {
  const e = ae(
    (r) => Y.subscribe("notification", r),
    []
  ), t = ae(() => Y.getNotificationSnapshot(), []), n = ae(() => La, []);
  return Ht(e, t, n);
}
function Ba() {
  const e = ae(
    (r) => Y.subscribe("message", r),
    []
  ), t = ae(() => Y.getMessageSnapshot(), []), n = ae(() => Ia, []);
  return Ht(e, t, n);
}
function Ra() {
  const e = ae(
    (r) => Y.subscribe("modal", r),
    []
  ), t = ae(() => Y.getModalSnapshot(), []), n = ae(() => Aa, []);
  return Ht(e, t, n);
}
const za = Rr();
function Ha() {
  const e = ae(
    (r) => Y.subscribeConfig(r),
    []
  ), t = ae(() => Y.getConfigSnapshot(), []), n = ae(() => za, []);
  return Ht(e, t, n);
}
const Ho = Mr(null);
function Ko() {
  return Er(Ho);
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
  showProgress: x = !1,
  style: p,
  _messageId: h
}) {
  const g = Ko(), M = ae(() => {
    h != null && (g == null || g.remove(h)), l == null || l();
  }, [h, l, g]), { visible: T, progressRatio: S, handlePause: O, handleResume: A, showProgressBar: B } = Or({
    life: c,
    sticky: s,
    pauseOnHover: f,
    showProgress: x,
    onDismiss: M
  });
  if (!T)
    return null;
  const L = r ?? (n == null && !i), F = i ? /* @__PURE__ */ o(Dr, { size: 18, thickness: 4 }) : n || (L ? /* @__PURE__ */ o(Ar, { color: t }) : null);
  return /* @__PURE__ */ m(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: k("dmc-message", B ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: Z(p, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: O,
      onMouseLeave: A,
      children: [
        F ? /* @__PURE__ */ o("div", { className: "dmc-message__icon", children: F }) : null,
        /* @__PURE__ */ o("div", { className: "dmc-message__content", children: e }),
        B ? /* @__PURE__ */ o(
          Ir,
          {
            ratio: S,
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
  return /* @__PURE__ */ m("header", { className: "dmc-ui-modal-header", style: Z(void 0, i), children: [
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
      style: Z(void 0, n),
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
function tl({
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
  style: x,
  layoutStyle: p,
  rootStyle: h,
  usePortal: g = !0,
  closeOnBackdrop: M = !0
}) {
  const { theme: T } = Cn(), [S, O] = E(!1);
  if (pe(() => {
    if (!e) {
      O(!1);
      return;
    }
    const C = requestAnimationFrame(() => O(!0));
    return () => cancelAnimationFrame(C);
  }, [e]), pe(() => {
    if (!e)
      return;
    const C = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = C;
    };
  }, [e]), pe(() => {
    if (!e || !t)
      return;
    const C = (y) => {
      y.key === "Escape" && t();
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [e, t]), !e)
    return null;
  const A = (C) => {
    M && t && C.target === C.currentTarget && t();
  }, B = c ?? s, L = Number.isInteger(Number(n)) && Number(n) >= 0 && Number(n) <= 5 ? Number(n) : 2, F = /* @__PURE__ */ o(
    "div",
    {
      className: "dmc-ui-modal-background",
      "data-animation-background": L,
      onClick: A,
      children: /* @__PURE__ */ o(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": i,
          className: "dmc-ui-drawer",
          "data-dmc-theme": T,
          "data-entered": S ? "true" : "false",
          style: Z(f != null ? { width: f } : void 0, h),
          children: /* @__PURE__ */ m("div", { className: "dmc-ui-drawer-layout", style: p, children: [
            /* @__PURE__ */ m("section", { className: "dmc-ui-drawer-body", style: x, "aria-labelledby": i, children: [
              r ? /* @__PURE__ */ o(Wa, { title: r, titleId: i, toolbar: B }) : null,
              l
            ] }),
            u ? /* @__PURE__ */ o("div", { className: "dmc-ui-drawer-footer", children: u }) : null
          ] })
        }
      )
    }
  );
  return g ? Lr(F, document.body) : F;
}
let Bt = null, so = !1;
function ja(e) {
  return typeof window > "u" ? !1 : e.x >= 0 && e.y >= 0 && e.x <= window.innerWidth && e.y <= window.innerHeight;
}
function Ua() {
  return typeof window > "u" ? { x: 0, y: 0 } : { x: window.innerWidth / 2, y: 0 };
}
function Va(e) {
  Bt = { x: e.clientX, y: e.clientY };
}
function Xa(e) {
  Bt = { x: e.clientX, y: e.clientY };
}
function Ga(e) {
  e.relatedTarget == null && (Bt = null);
}
function Hr() {
  so || typeof window > "u" || (so = !0, window.addEventListener("pointerdown", Va, !0), window.addEventListener("pointermove", Xa, !0), document.addEventListener("pointerout", Ga, !0));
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
  Hr();
  const t = Ja(e);
  return t || (Bt && ja(Bt) ? { x: Bt.x, y: Bt.y } : Ua());
}
function Qa(e, t) {
  return {
    x: t.x - (e.left + e.width / 2),
    y: t.y - (e.top + e.height / 2)
  };
}
const es = 400;
Hr();
const pr = [
  "n",
  "s",
  "e",
  "w",
  "ne",
  "nw",
  "se",
  "sw"
], co = 280, _r = 160;
function ts(e) {
  return e ? e === !0 ? [...pr] : typeof e == "string" ? pr.includes(e) ? [e] : [] : e.filter((t) => pr.includes(t)) : [];
}
function lo(e, t) {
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
function nr(e, t, n) {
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
  return /* @__PURE__ */ m("div", { className: "dmc-modal-footer", children: [
    f ? /* @__PURE__ */ o(He, { variant: "outline", onClick: () => {
      var p;
      (p = r ?? i) == null || p();
    }, disabled: u, children: l }) : null,
    n ? /* @__PURE__ */ o(He, { variant: "outline", color: "primary", onClick: n, loading: u, children: s }) : null,
    t ? /* @__PURE__ */ o(He, { onClick: t, loading: u, children: c }) : null
  ] });
}
function os(e, t, n, r) {
  let { left: i, top: c, width: s, height: l } = e;
  return t.includes("e") && (s = Math.max(co, e.width + n)), t.includes("s") && (l = Math.max(_r, e.height + r)), t.includes("w") && (s = Math.max(co, e.width - n), i = e.left + (e.width - s)), t.includes("n") && (l = Math.max(_r, e.height - r), c = e.top + (e.height - l)), i = nr(i, 0, Math.max(0, window.innerWidth - s)), c = nr(c, 0, Math.max(0, window.innerHeight - l)), { left: i, top: c, width: s, height: l };
}
function uo(e, t) {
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
  applyText: x,
  cancelText: p,
  confirmLoading: h = !1,
  width: g = 520,
  height: M,
  centered: T = !0,
  mask: S = !0,
  maskClosable: O = !0,
  keyboard: A = !0,
  destroyOnClose: B = !1,
  zIndex: L = 1e3,
  resize: F = !1,
  draggable: C = !1,
  anchor: y,
  style: D,
  bodyStyle: de,
  maskStyle: Q,
  wrapStyle: ne,
  closable: te = !0
}) {
  const se = Kt(), j = r ?? se, ye = me(null), G = me({ x: 0, y: 0 }), ve = me(e), [xe, ke] = E(!1), [z, he] = E(!1), [ce, Me] = E(!1), [ge, Se] = E({}), [ue, be] = E(null), Ce = me(null), _ = ts(F), U = e || z || ce || !e && xe;
  if (pe(() => {
    Hr();
  }, []), rt(() => {
    e ? (G.current = Za(y), Me(!1), he(!1), ke(!1), be(null)) : ve.current && Me(!0), ve.current = e;
  }, [e, y]), rt(() => {
    if (!e || z || ce)
      return;
    const v = ye.current;
    if (!v)
      return;
    v.style.transition = "none", v.style.transform = "none", v.style.opacity = "0", v.offsetWidth;
    const X = uo(v, G.current), J = String(X["--dmc-modal-dx"] ?? "0px"), oe = String(X["--dmc-modal-dy"] ?? "0px");
    v.style.setProperty("--dmc-modal-dx", J), v.style.setProperty("--dmc-modal-dy", oe), Se(X), v.style.transform = `translate(${J}, ${oe}) scale(0.05)`, v.style.opacity = "0", v.offsetWidth, v.style.transition = "";
    let Te = 0;
    const De = requestAnimationFrame(() => {
      Te = requestAnimationFrame(() => {
        v.style.transform = "", v.style.opacity = "", ke(!0);
      });
    });
    return () => {
      cancelAnimationFrame(De), cancelAnimationFrame(Te);
    };
  }, [e, z, ce, g, M, T]), rt(() => {
    if (!ce)
      return;
    if (!xe) {
      Me(!1), he(!1), ke(!1), be(null);
      return;
    }
    const v = ye.current;
    if (v && ue != null) {
      const X = v.style.transform, J = v.style.transition;
      v.style.transition = "none", v.style.transform = "none", v.offsetWidth;
      const oe = uo(v, G.current);
      v.style.transform = X, v.style.transition = J;
      const Te = String(oe["--dmc-modal-dx"] ?? "0px"), De = String(oe["--dmc-modal-dy"] ?? "0px");
      v.style.setProperty("--dmc-modal-dx", Te), v.style.setProperty("--dmc-modal-dy", De), Se(oe), v.offsetWidth;
    } else v && v.offsetWidth;
    ke(!1), he(!0), Me(!1);
  }, [ce, xe, ue]), pe(() => {
    if (!z)
      return;
    const v = window.setTimeout(() => {
      he(!1), be(null);
    }, es + 50);
    return () => window.clearTimeout(v);
  }, [z]), pe(() => {
    if (!U)
      return;
    const v = document.body.style.overflow, X = document.body.style.paddingRight, J = window.innerWidth - document.documentElement.clientWidth;
    return document.body.style.overflow = "hidden", J > 0 && (document.body.style.paddingRight = `${J}px`), () => {
      document.body.style.overflow = v, document.body.style.paddingRight = X;
    };
  }, [U]), pe(() => {
    if (!e || !A || !t)
      return;
    const v = (X) => {
      X.key === "Escape" && t();
    };
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, [e, A, t]), pe(() => {
    const v = (J) => {
      const oe = Ce.current;
      if (!oe)
        return;
      const Te = J.clientX - oe.startX, De = J.clientY - oe.startY;
      if (oe.kind === "drag") {
        const tt = {
          ...oe.origin,
          left: nr(oe.origin.left + Te, 0, Math.max(0, window.innerWidth - oe.origin.width)),
          top: nr(oe.origin.top + De, 0, Math.max(0, window.innerHeight - oe.origin.height))
        };
        be(tt);
        return;
      }
      be(os(oe.origin, oe.edge, Te, De));
    }, X = () => {
      Ce.current = null;
    };
    return window.addEventListener("pointermove", v), window.addEventListener("pointerup", X), () => {
      window.removeEventListener("pointermove", v), window.removeEventListener("pointerup", X);
    };
  }, []), !U && B || typeof document > "u")
    return null;
  const q = !U, We = () => {
    z && (he(!1), be(null));
  }, Ae = (v) => {
    v.target === v.currentTarget && (v.propertyName !== "transform" && v.propertyName !== "opacity" || !e && z && We());
  }, I = () => {
    const v = ye.current;
    if (!v)
      return null;
    const X = v.getBoundingClientRect();
    return {
      left: X.left,
      top: X.top,
      width: X.width,
      height: X.height
    };
  }, Xe = (v) => {
    if (!C || v.button !== 0 || !e || z || v.target.closest("button"))
      return;
    const J = ue ?? I();
    J && (v.preventDefault(), Ce.current = {
      kind: "drag",
      startX: v.clientX,
      startY: v.clientY,
      origin: J
    }, be(J));
  }, ee = (v) => (X) => {
    if (X.button !== 0 || !e || z)
      return;
    const J = ue ?? I();
    J && (X.preventDefault(), X.stopPropagation(), Ce.current = {
      kind: "resize",
      edge: v,
      startX: X.clientX,
      startY: X.clientY,
      origin: J
    }, be(J));
  }, Ge = () => {
    O && t && e && !z && t();
  }, re = (v) => {
    v.stopPropagation();
  }, Ye = c === void 0 ? rs({
    onSave: s,
    onApply: l,
    onCancel: u,
    onClose: t,
    okText: f,
    applyText: x,
    cancelText: p,
    confirmLoading: h
  }) : null, Mt = c === void 0 ? Ye : c, at = ue != null, et = xe && !z, Ne = Z(
    at ? {
      position: "fixed",
      left: ue.left,
      top: ue.top,
      width: ue.width,
      height: ue.height,
      margin: 0
    } : {
      width: lo(g, 520),
      height: M != null ? lo(M, ns(M, _r)) : void 0
    },
    ge,
    D
  ), Oe = /* @__PURE__ */ m(
    "div",
    {
      className: "dmc-modal-root",
      style: Z({ zIndex: L }, q && { display: "none" }),
      "aria-hidden": q || void 0,
      children: [
        S ? /* @__PURE__ */ o(
          "div",
          {
            className: k("dmc-modal-mask", et ? "dmc-modal-mask--visible" : void 0),
            style: Q,
            onClick: Ge
          }
        ) : null,
        /* @__PURE__ */ o(
          "div",
          {
            className: k(
              "dmc-modal-wrap",
              T && !at ? "dmc-modal-wrap--centered" : void 0
            ),
            style: ne,
            onClick: S ? Ge : void 0,
            children: /* @__PURE__ */ m(
              "div",
              {
                ref: ye,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": n != null ? j : void 0,
                className: k("dmc-modal-panel", et ? "dmc-modal-panel--visible" : void 0),
                onClick: re,
                onTransitionEnd: Ae,
                style: Ne,
                children: [
                  n != null || te ? /* @__PURE__ */ m(
                    "div",
                    {
                      className: k("dmc-modal-header", C ? "dmc-modal-header--draggable" : void 0),
                      onPointerDown: Xe,
                      children: [
                        n != null ? /* @__PURE__ */ o("h2", { id: j, className: "dmc-modal-title", children: n }) : /* @__PURE__ */ o("span", {}),
                        te && t ? /* @__PURE__ */ o(Ya, { onClick: t }) : null
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ o("div", { className: "dmc-modal-body", style: de, children: i }),
                  Mt,
                  _.map((v) => /* @__PURE__ */ o(
                    "div",
                    {
                      className: k("dmc-modal-resize", `dmc-modal-resize--${v}`),
                      onPointerDown: ee(v)
                    },
                    v
                  ))
                ]
              }
            )
          }
        )
      ]
    }
  );
  return Lr(Oe, document.body);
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
  const [t, n] = E(!!e._confirmLoading), r = e.okCancel === !0, i = as[e._type], c = e.title ?? (i || void 0), s = e.okText ?? "OK", l = e.cancelText ?? "Отменить", u = () => {
    Y.removeModal(e._modalId);
  }, f = async () => {
    if (!e.onOk) {
      u();
      return;
    }
    try {
      const h = e.onOk();
      h && typeof h.then == "function" && (n(!0), Y.updateModal(e._modalId, { _confirmLoading: !0 }), await h), u();
    } catch {
      n(!1), Y.updateModal(e._modalId, { _confirmLoading: !1 });
    }
  }, x = () => {
    var h;
    (h = e.onCancel) == null || h.call(e), u();
  }, p = /* @__PURE__ */ o("div", { className: "dmc-modal-footer", children: /* @__PURE__ */ o(He, { onClick: f, loading: t, children: s }) });
  return /* @__PURE__ */ o(
    is,
    {
      open: !0,
      title: c,
      onClose: x,
      width: e.width,
      maskClosable: e.maskClosable ?? !0,
      keyboard: e.keyboard ?? !0,
      zIndex: e.zIndex ?? 1e3,
      destroyOnClose: !0,
      closable: !0,
      resize: !1,
      draggable: !1,
      confirmLoading: t,
      footer: r ? void 0 : p,
      onSave: r ? f : void 0,
      onCancel: r ? x : void 0,
      okText: s,
      cancelText: l,
      children: e.content
    }
  );
}
function cs() {
  const e = Ra();
  return /* @__PURE__ */ o(zt, { children: e.map((t) => /* @__PURE__ */ o(ss, { item: t }, t._modalId)) });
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
  onClose: x,
  onClick: p,
  pauseOnHover: h = !1,
  showProgress: g = !1,
  style: M,
  _messageId: T
}) {
  const S = Ko(), O = ae(() => {
    T != null && (S == null || S.remove(T)), x == null || x();
  }, [T, x, S]), { visible: A, dismiss: B, progressRatio: L, handlePause: F, handleResume: C, showProgressBar: y } = Or({
    life: u,
    sticky: f,
    pauseOnHover: h,
    showProgress: g,
    onDismiss: O
  });
  if (!A)
    return null;
  const D = c ?? (i == null && !l), de = s || T != null && S != null, Q = l ? /* @__PURE__ */ o(Dr, { size: 18, thickness: 4 }) : i || (D ? /* @__PURE__ */ o(Ar, { color: r }) : null);
  return /* @__PURE__ */ m(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: k(
        "dmc-notification",
        y ? "dmc-notification--with-progress" : void 0
      ),
      "data-color": r,
      style: Z(M, p ? { cursor: "pointer" } : void 0),
      onClick: p,
      onMouseEnter: F,
      onMouseLeave: C,
      children: [
        Q ? /* @__PURE__ */ o("div", { className: "dmc-notification__icon", children: Q }) : null,
        /* @__PURE__ */ m("div", { className: "dmc-notification__body", children: [
          e ? /* @__PURE__ */ o("div", { className: "dmc-notification__title", children: e }) : null,
          t ? /* @__PURE__ */ o("div", { className: "dmc-notification__description", children: t }) : null,
          n ? /* @__PURE__ */ o(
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
        de ? /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-notification__close",
            onClick: (ne) => {
              ne.stopPropagation();
            },
            children: /* @__PURE__ */ o(ls, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        y ? /* @__PURE__ */ o(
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
function us(e) {
  const { _messageId: t, _placement: n, _key: r, ...i } = e;
  return { ...i, _messageId: t };
}
function fs(e) {
  const { _messageId: t, _placement: n, _key: r, ...i } = e;
  return { ...i, _messageId: t };
}
function fo({
  channel: e,
  placement: t,
  items: n,
  remove: r,
  offsetStyle: i
}) {
  const c = gt(() => ({ remove: r }), [r]);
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
      children: /* @__PURE__ */ o(Ho.Provider, { value: c, children: e === "message" ? n.map((u) => /* @__PURE__ */ o(Ka, { ...us(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ o(ds, { ...fs(u) }, u._messageId)) })
    }
  );
}
function ms() {
  const e = $a(), t = Ba(), n = Ha();
  return rt(() => (Y.setHostReady(!0), () => {
    Y.setHostReady(!1);
  }), []), /* @__PURE__ */ m(zt, { children: [
    wa.map((r) => /* @__PURE__ */ o(
      fo,
      {
        channel: "notification",
        placement: r,
        items: e.filter((i) => i._placement === r),
        remove: (i) => Y.removeNotification(i),
        offsetStyle: io(r, n.notification)
      },
      `notification-${r}`
    )),
    Na.map((r) => /* @__PURE__ */ o(
      fo,
      {
        channel: "message",
        placement: r,
        items: t.filter((i) => i._placement === r),
        remove: (i) => Y.removeMessage(i),
        offsetStyle: io(r, n.message)
      },
      `message-${r}`
    )),
    /* @__PURE__ */ o(cs, {})
  ] });
}
function Cn() {
  return Ht(
    ln.subscribe,
    ln.getSnapshot,
    ln.getServerSnapshot
  );
}
const ps = ["light", "dark", "gray"];
function nl({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light"
}) {
  ln.syncController({
    theme: t,
    defaultTheme: r,
    onThemeChange: n
  });
  const { theme: i } = Cn();
  return rt(() => {
    if (typeof document > "u")
      return;
    const { classList: c } = document.documentElement;
    for (const s of ps)
      s !== i && c.remove(s);
    c.add(i);
  }, [i]), rt(() => (ln.incProvider(), () => {
    ln.decProvider();
  }), []), /* @__PURE__ */ m("div", { className: "dmc-ui-root", "data-dmc-theme": i, children: [
    e,
    /* @__PURE__ */ o(ms, {})
  ] });
}
const or = ["xs", "s", "m", "l", "xl"], ir = {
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
function hs() {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}
function wn(e) {
  const t = hs();
  for (const n of or)
    t[n] = e(ir[n]);
  return t.base = t.m, t;
}
function gs(e) {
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
const rl = {
  spacing: wn((e) => e.spacing),
  padding: wn((e) => e.padding),
  margin: wn((e) => e.margin),
  radius: wn((e) => e.borderRadius),
  fontSize: wn((e) => e.fontSize)
}, ol = or.reduce(
  (e, t) => (e[t] = gs(ir[t]), e),
  {}
);
function $e(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const Be = ir.m, il = {
  controlMinHeight: $e(Be.controlMinHeight),
  controlPaddingY: $e(Be.controlPaddingY),
  controlPaddingX: $e(Be.controlPaddingX),
  controlFontSize: $e(Be.controlFontSize),
  captionFontSize: $e(Be.captionFontSize),
  chipPaddingY: $e(Be.chipPaddingY),
  chipPaddingX: $e(Be.chipPaddingX),
  chipMinHeight: $e(Be.chipMinHeight),
  groupGap: $e(Be.gap),
  toggleTrackW: $e(Be.toggleTrackW),
  toggleTrackH: $e(Be.toggleTrackH),
  toggleKnob: $e(Be.toggleKnob),
  toggleKnobTranslate: $e(Be.toggleKnobTranslate),
  iconSize: $e(Be.iconSize)
}, Wo = or.reduce(
  (e, t) => (e[t] = Number.parseFloat(ir[t].fontScale) || 1, e),
  {}
);
function ot(e) {
  return or.includes(e ?? "") ? e : "m";
}
function al(e) {
  return Wo[ot(e)];
}
function sl(e, t) {
  return Math.round(e * Wo[ot(t)]);
}
const cl = cn.light;
function ll({
  title: e,
  children: t,
  size: n,
  style: r,
  ...i
}) {
  const c = ot(n);
  return /* @__PURE__ */ m(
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
const mo = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function bs(e) {
  return `(max-width: ${e in mo ? mo[e] : e})`;
}
function wt(e, t) {
  return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
function dn(e, t) {
  const n = e[t];
  return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
}
function hr(e) {
  return !!e && !e.startsWith(".");
}
function gr(e, t) {
  return {
    field: e.field,
    header: e.header ?? e.field,
    source: e,
    segmentId: t
  };
}
function ys(e) {
  return Yo(e).flatMap((t) => t.leaves);
}
function Yo(e) {
  const t = [];
  return e.forEach((n, r) => {
    const i = n.nested.filter((s) => hr(s.field)), c = n.nested.filter((s) => !hr(s.field));
    if (i.length > 0) {
      const s = n.field ?? `group:${r}:${wt(n.header, String(r))}`;
      t.push({
        id: s,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: i.map((l) => gr(l, s)),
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
        leaves: [gr(n, n.field)],
        subheaders: c.map((s) => s.header ?? s.field ?? "")
      });
      return;
    }
    hr(n.field) && t.push({
      id: n.field,
      kind: "leaf",
      header: n.header ?? n.field,
      source: n,
      leaves: [gr(n, n.field)],
      subheaders: []
    });
  }), t;
}
function Jn(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function po(e, t, n) {
  const r = new Map(e.map((s) => [s.id, s])), i = t.filter((s) => r.has(s)), c = e.map((s) => s.id).filter((s) => !i.includes(s));
  return [...i, ...c].map((s) => {
    const l = r.get(s);
    return l.kind !== "group" ? l : { ...l, leaves: xs(l.leaves, n) };
  });
}
function vs(e, t) {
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
function xs(e, t) {
  const n = new Map(e.map((c) => [c.field, c])), r = t.filter((c) => n.has(c)), i = e.map((c) => c.field).filter((c) => !r.includes(c));
  return [...r, ...i].map((c) => n.get(c));
}
function _s(e, t) {
  const n = e.filter((s) => s.source.actions), r = n.filter((s) => (s.source.actionsAt ?? t) === "start"), i = n.filter((s) => (s.source.actionsAt ?? t) === "end");
  return { dataLeaves: e.filter((s) => !s.source.actions), actionLeavesStart: r, actionLeavesEnd: i };
}
function jo(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function ks(e) {
  return jo(e).reduce((t, n) => t + Jn(n), 0);
}
const Uo = 80;
function Ss(e, t, n, r = Uo) {
  const i = e - r, c = t - r, s = Math.max(-i, Math.min(n, c));
  return {
    width: e + s,
    nextWidth: t - s
  };
}
const Vo = "dmc-data-table-column";
function Kr(e) {
  return null;
}
Kr.displayName = Vo;
function Xo(e) {
  const t = [];
  return Pr.forEach(e, (n) => {
    if (!Tt(n) || n.type.displayName !== Vo && n.type !== Kr) return;
    const i = n.props;
    t.push({ ...i, nested: Xo(i.children) });
  }), t;
}
function ho(e) {
  return /[",\n;]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
}
function ws(e, t) {
  const n = t.map((i) => ho(wt(i.header, i.field))).join(","), r = e.map((i) => t.map((c) => ho(dn(i, c.field))).join(","));
  return [n, ...r].join(`
`);
}
function Yn(e) {
  return e && Go(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function Go(e) {
  return !e || Array.isArray(e) || typeof e != "object" || !("op" in e) ? !1 : e.op === "gt" || e.op === "lt" || e.op === "gte" || e.op === "lte" || e.op === "eq";
}
function Ns(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : "op" in e && "value" in e ? String(e.value).trim() === "" : Object.keys(e).length === 0;
}
function Ts(e, t, n, r) {
  var c, s;
  if (n.onFilter) return n.onFilter(r, t);
  const i = ((c = n.filter) == null ? void 0 : c.type) ?? "search";
  if (i === "search" || typeof r == "string") {
    const l = typeof r == "string" ? r.trim() : "";
    return (((s = n.filter) == null ? void 0 : s.type) === "search" ? n.filter.operator ?? "contains" : "contains") === "equals" ? e === l : e.toLowerCase().includes(l.toLowerCase());
  }
  if (i === "compare" && Go(r)) {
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
function Ms(e, t, n) {
  const r = t.filter((i) => {
    if (!i.field) return !1;
    const c = n[i.field];
    return c != null && !Ns(c);
  });
  return r.length === 0 ? e : e.filter(
    (i) => r.every(
      (c) => Ts(dn(i.row, c.field), i.row, c, n[c.field])
    )
  );
}
function kr(e, t, n = 0) {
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
    const l = dn(s.row, r), u = c.get(l);
    u ? u.push(s) : c.set(l, [s]);
  }
  return [...c.entries()].map(([s, l]) => ({
    data: l[0].row,
    index: `g:${r}:${s}`,
    isParent: !0,
    isChildren: n > 0,
    nodes: kr(l, i, n + 1),
    groupLevel: n,
    expandKey: `${r}:${s}`,
    label: s
  }));
}
function sn(e) {
  return e.flatMap((t) => t.isParent ? sn(t.nodes) : [t]);
}
function Cs(e, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!e) return "inline";
  const r = t.find((i) => i.field === e);
  return r != null && r.source.group && r.source.grouped ? "nested-table" : "inline";
}
const Es = 16;
function Ps(e) {
  return { level: Math.max(0, e) };
}
function Ls(e, t) {
  return e <= 0 || t < 0 ? 0 : Math.max(0, e - t);
}
function Is(e, t) {
  const n = Ls(e, t);
  return n > 0 ? 8 + n * Es : 0;
}
function dl(e, t, n = "start", r = "grouped") {
  if (t < 0 || e <= 0)
    return { padStart: 0, padEnd: 0, nestedColspan: Math.max(e, 0), leafOffset: 0 };
  const i = r === "group" ? t + 1 : t, c = Math.min(Math.max(i, 0), e), s = e - c;
  return n === "end" ? { padStart: 0, padEnd: c, nestedColspan: s, leafOffset: c } : { padStart: c, padEnd: 0, nestedColspan: s, leafOffset: c };
}
function As(e, t, n) {
  const r = n > 0 ? n : e.length || 1, i = Math.max(0, t - 1) * r;
  return e.slice(i, i + r);
}
function Os(e, t, n, r) {
  const i = Math.max(0, Math.floor(t / r) - 2), c = Math.ceil(n / r) + 4, s = e.slice(i, i + c);
  return {
    items: s,
    padTop: i * r,
    padBottom: Math.max(0, (e.length - i - s.length) * r)
  };
}
function Ds(e, t) {
  const n = Number(e), r = Number(t);
  return e !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(r) ? n - r : e.localeCompare(t, "ru");
}
function Fs(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, i) => {
    for (const c of t) {
      const s = Ds(dn(r.row, c.key), dn(i.row, c.key));
      if (s !== 0) return c.descending ? -s : s;
    }
    return 0;
  }), n;
}
function $s(e, t, n) {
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
function nn(e, t, n) {
  if (!e) return n;
  const r = e.getItem(t);
  return r ?? n;
}
function qo(e) {
  if (e === "center") return "dmc-markup-table__align-center";
  if (e === "end") return "dmc-markup-table__align-end";
}
const Rs = Ie(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ o("div", { ref: r, ...n, children: t });
}), zs = Ie(
  function({ className: t, children: n, ...r }, i) {
    return /* @__PURE__ */ o("caption", { ref: i, className: k("dmc-markup-table__caption", t), ...r, children: n });
  }
), Hs = Ie(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("span", { ref: i, className: k("dmc-markup-table__cell-title", t), ...r, children: n });
}), Ks = Ie(function({ className: t, children: n, bg: r, c: i, style: c, ...s }, l) {
  return /* @__PURE__ */ o(
    Le,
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
}), Ws = Ie(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ o("col", { ref: r, className: k("dmc-markup-table__col", t), ...n });
}), Ys = Ie(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("thead", { ref: i, className: k("dmc-markup-table__thead", t), ...r, children: n });
}), js = Ie(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("tbody", { ref: i, className: k("dmc-markup-table__tbody", t), ...r, children: n });
}), Us = Ie(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("tfoot", { ref: i, className: k("dmc-markup-table__tfoot", t), ...r, children: n });
}), Vs = Ie(function({ className: t, children: n, bg: r, c: i, style: c, ...s }, l) {
  return /* @__PURE__ */ o(
    Le,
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
}), Xs = Ie(
  function({ className: t, align: n, children: r, bg: i, c, style: s, ...l }, u) {
    return /* @__PURE__ */ o(
      Le,
      {
        ...l,
        as: "th",
        ref: u,
        className: k("dmc-markup-table__th", qo(n), t),
        bg: i,
        c,
        style: Z(s),
        children: r
      }
    );
  }
), Gs = Ie(
  function({ className: t, align: n, children: r, bg: i, c, style: s, ...l }, u) {
    return /* @__PURE__ */ o(
      Le,
      {
        ...l,
        as: "td",
        ref: u,
        className: k("dmc-markup-table__td", qo(n), t),
        bg: i,
        c,
        style: Z(s),
        children: r
      }
    );
  }
);
function qs(e, t, n, r) {
  const i = e ?? "rows";
  return {
    row: t ?? (i === "rows" || i === "all"),
    col: n ?? (i === "columns" || i === "all"),
    outer: r ?? i === "all"
  };
}
function N({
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
  layout: x = "fixed",
  stickyHeader: p = !1,
  style: h,
  className: g,
  ...M
}) {
  const T = typeof p == "object" ? p.top : 0, S = qs(c, s, l, u);
  return /* @__PURE__ */ o(
    "div",
    {
      ...M,
      className: k(
        "dmc-markup-table",
        n ? "dmc-markup-table--striped" : void 0,
        r ? "dmc-markup-table--hover" : void 0,
        i ? "dmc-markup-table--dense" : void 0,
        S.row ? "dmc-markup-table--row-border" : void 0,
        S.col ? "dmc-markup-table--col-border" : void 0,
        S.outer ? "dmc-markup-table--border" : void 0,
        f ? "dmc-markup-table--show-title" : void 0,
        `size-${ot(t)}`,
        g
      ),
      "data-dmc-size": ot(t),
      "data-layout": x,
      "data-sticky": p ? "true" : void 0,
      style: Z(
        p ? { "--dmc-markup-sticky-top": `${T}px` } : void 0,
        h
      ),
      children: e
    }
  );
}
N.Container = Rs;
N.Table = Ks;
N.Caption = zs;
N.CellTitle = Hs;
N.Col = Ws;
N.Thead = Ys;
N.Tbody = js;
N.Tfoot = Us;
N.Tr = Vs;
N.Th = Xs;
N.Td = Gs;
const Jo = {
  text: "text",
  number: "number",
  key: "number"
}, Js = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function Zs(e) {
  return Object.hasOwn(Jo, e) ? e : "text";
}
function go(e) {
  return {
    target: { value: e },
    currentTarget: { value: e }
  };
}
function bo(e, t = 0) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function Qs(e, t, n) {
  let r = e;
  return t != null && Number.isFinite(t) && (r = Math.max(t, r)), n != null && Number.isFinite(n) && (r = Math.min(n, r)), r;
}
function ec(e, t) {
  var r;
  if (!Number.isFinite(t) || t <= 0)
    return String(e);
  const n = String(t).includes(".") ? ((r = String(t).split(".")[1]) == null ? void 0 : r.length) ?? 0 : 0;
  return n > 0 ? e.toFixed(n) : String(Math.round(e));
}
function yo({ digit: e, disabled: t, onPress: n, wide: r }) {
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
const tc = 4, nc = 180;
function rc({ disabled: e, onDigit: t, placement: n = "bottom" }) {
  return /* @__PURE__ */ m(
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
        Js.flatMap(
          (r, i) => r.map((c) => /* @__PURE__ */ o(
            yo,
            {
              digit: c,
              disabled: e,
              onPress: t
            },
            `${i}-${c}`
          ))
        ),
        /* @__PURE__ */ o(yo, { digit: "0", disabled: e, onPress: t, wide: !0 })
      ]
    }
  );
}
function oc(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : nc;
  return window.innerHeight - t.bottom >= r + tc ? "bottom" : "top";
}
function vo({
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
  id: x,
  style: p,
  inputStyle: h,
  className: g,
  size: M,
  min: T = 0,
  max: S,
  step: O = 1,
  wheel: A = !1,
  error: B = !1,
  msg: L,
  hint: F,
  hideHint: C = !1,
  hideMessage: y = !1,
  leftSection: D,
  rightSection: de,
  before: Q,
  after: ne,
  color: te,
  outline: se = !1,
  filled: j = !1,
  underlined: ye = !1,
  square: G = !1,
  stackLabel: ve = !1,
  dense: xe = !1,
  "aria-label": ke
}) {
  const z = Kt(), he = x ?? z, ce = me(null), Me = me(null), [ge, Se] = E(!1), [ue, be] = E("bottom"), Ce = ot(M), _ = Zs(e), U = Jo[_], q = n !== void 0, [We, Ae] = E(r ?? ""), I = q ? n ?? "" : We, Xe = String(I), ee = Xe.length > 0, Ge = !!t && (ve || ge || ee), re = !!(B && L), Ye = !!F && !C && !re, Mt = !y && (re || !!(F && !C)), at = `${he}-error`, et = `${he}-hint`, Ne = [Ye ? et : null, re ? at : null].filter(Boolean).join(" ") || void 0, Oe = s || l, v = (_e) => {
    q || Ae(_e.target.value), i == null || i(_e);
  }, X = (_e) => {
    q || Ae(_e), i == null || i(go(_e));
  }, J = (_e) => {
    Oe || X(`${Xe}${_e}`);
  }, oe = T == null || T === "" ? void 0 : Number(T), Te = S == null || S === "" ? void 0 : Number(S), De = Number.isFinite(O) && O > 0 ? O : 1, tt = A && !Oe && (_ === "number" || _ === "key"), Yt = me({
    enabled: tt,
    focused: ge,
    currentValue: I,
    stepValue: De,
    minBound: oe,
    maxBound: Te,
    isControlled: q,
    onChange: i
  });
  Yt.current = {
    enabled: tt,
    focused: ge,
    currentValue: I,
    stepValue: De,
    minBound: oe,
    maxBound: Te,
    isControlled: q,
    onChange: i
  }, pe(() => {
    const _e = ce.current;
    if (!_e || !A)
      return;
    const je = (ct) => {
      var qe;
      const le = Yt.current;
      if (!le.enabled || !le.focused)
        return;
      ct.preventDefault();
      const lt = ct.deltaY < 0 ? 1 : ct.deltaY > 0 ? -1 : 0;
      if (lt === 0)
        return;
      const yt = bo(le.currentValue, bo(le.minBound ?? 0)), mn = Qs(yt + lt * le.stepValue, le.minBound, le.maxBound), Ut = ec(mn, le.stepValue);
      le.isControlled || Ae(Ut), (qe = le.onChange) == null || qe.call(le, go(Ut));
    };
    return _e.addEventListener("wheel", je, { passive: !1 }), () => {
      _e.removeEventListener("wheel", je);
    };
  }, [A]);
  const un = U === "number" ? {
    min: T,
    step: De,
    ...S != null ? { max: S } : {}
  } : {}, Ct = k(
    "dmc-input",
    te ? `dmc-input--${te}` : void 0,
    se ? "dmc-input--outline" : void 0,
    j ? "dmc-input--filled" : void 0,
    ye ? "dmc-input--underlined" : void 0,
    G ? "dmc-input--square" : void 0,
    ve ? "dmc-input--stack-label" : void 0,
    xe ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    B ? "dmc-input--error" : void 0,
    _ === "key" ? "dmc-input--key" : void 0,
    g
  ), jt = /* @__PURE__ */ m(
    Fr,
    {
      className: k(
        "dmc-input__field",
        D ? "dmc-input__field--with-left" : void 0,
        de ? "dmc-input__field--with-right" : void 0
      ),
      noWrap: !0,
      noPadding: !0,
      square: G,
      align: "center",
      justify: "start",
      bodyClass: "dmc-input__control",
      leftSection: D ? /* @__PURE__ */ o("span", { className: "dmc-input__section", children: D }) : void 0,
      rightSection: de ? /* @__PURE__ */ o("span", { className: "dmc-input__section", children: de }) : void 0,
      style: {
        padding: 0,
        gap: 0,
        borderRadius: G ? 0 : "var(--dmc-input-radius)"
      },
      children: [
        /* @__PURE__ */ o(
          Le,
          {
            as: "input",
            ref: ce,
            id: he,
            className: "dmc-input__native",
            type: U,
            name: f,
            ...un,
            value: I,
            disabled: s,
            readOnly: l,
            required: u || void 0,
            placeholder: c || " ",
            "aria-label": t ? void 0 : ke || void 0,
            "aria-invalid": B || void 0,
            "aria-describedby": Ne,
            style: Z(
              h
            ),
            onChange: v,
            onFocus: () => Se(!0),
            onBlur: () => Se(!1)
          }
        ),
        t ? /* @__PURE__ */ m(
          "label",
          {
            htmlFor: he,
            className: k("dmc-input__label", Ge ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ o("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), fn = Mt ? /* @__PURE__ */ m(
    "div",
    {
      className: k(
        "dmc-input__messages",
        re ? "dmc-input__messages--error" : void 0,
        Ye ? "dmc-input__messages--hint" : void 0
      ),
      role: re ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        F && !C ? /* @__PURE__ */ o("span", { id: et, className: "dmc-input__hint", children: F }) : null,
        re ? /* @__PURE__ */ o("span", { id: at, className: "dmc-input__error", children: L }) : null
      ]
    }
  ) : null, nt = /* @__PURE__ */ m(zt, { children: [
    Q ? /* @__PURE__ */ o("div", { className: "dmc-input__before", children: Q }) : null,
    jt,
    ne ? /* @__PURE__ */ o("div", { className: "dmc-input__after", children: ne }) : null,
    fn
  ] }), Et = /* @__PURE__ */ o(
    Le,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: k(Ct, `size-${Ce}`),
      "data-dmc-size": Ce,
      style: Z(_ === "key" ? void 0 : p),
      children: nt
    }
  ), st = _ === "key" && ge && !Oe;
  return rt(() => {
    if (!st) {
      be("bottom");
      return;
    }
    const _e = Me.current;
    if (!_e) return;
    let je = 0;
    const ct = () => {
      je = 0;
      const lt = oc(_e);
      be((yt) => yt === lt ? yt : lt);
    }, le = () => {
      je || (je = window.requestAnimationFrame(ct));
    };
    return le(), window.addEventListener("resize", le), window.addEventListener("scroll", le, !0), () => {
      je && window.cancelAnimationFrame(je), window.removeEventListener("resize", le), window.removeEventListener("scroll", le, !0);
    };
  }, [st]), _ === "key" ? /* @__PURE__ */ m(
    "div",
    {
      ref: Me,
      className: k("dmc-input--key-shell", G ? "dmc-input--square" : void 0, `size-${Ce}`),
      "data-dmc-size": Ce,
      style: Z(p),
      children: [
        Et,
        st ? /* @__PURE__ */ o(
          rc,
          {
            disabled: Oe,
            onDigit: J,
            placement: ue
          }
        ) : null
      ]
    }
  ) : Et;
}
const ic = ["gt", "gte", "eq", "lte", "lt"];
function ac({
  anchor: e,
  column: t,
  value: n,
  onApply: r,
  onClear: i,
  onClose: c
}) {
  const s = t.source.filter ?? { type: "search" }, [l, u] = E(
    n ?? (s.type === "select" ? [] : s.type === "compare" ? { op: "eq", value: "" } : "")
  ), [f, x] = E({ top: 0, left: 0 });
  rt(() => {
    if (!e) return;
    const h = e.getBoundingClientRect();
    x({ top: h.bottom + 4, left: h.left });
  }, [e]);
  const p = {
    selectedKeys: l == null ? [] : [l],
    setSelectedKeys: (h) => u(h[0] ?? null),
    confirm: () => r(l),
    clearFilters: i,
    close: c
  };
  return Lr(
    /* @__PURE__ */ m(
      "div",
      {
        className: "dmc-data-table__filter",
        role: "dialog",
        "aria-label": `Фильтр ${wt(t.header, t.field)}`,
        style: {
          top: f.top,
          left: f.left
        },
        children: [
          s.type === "search" ? /* @__PURE__ */ o(
            vo,
            {
              placeholder: s.placeholder ?? "Поиск",
              value: typeof l == "string" ? l : "",
              onChange: (h) => u(h.target.value)
            }
          ) : null,
          s.type === "compare" ? /* @__PURE__ */ m("div", { className: "dmc-data-table__compare", children: [
            /* @__PURE__ */ o(
              "select",
              {
                "aria-label": "Оператор",
                value: Yn(l).op,
                onChange: (h) => u({
                  op: h.target.value,
                  value: Yn(l).value
                }),
                children: (s.operators ?? ic).map((h) => /* @__PURE__ */ o("option", { value: h, children: h }, h))
              }
            ),
            /* @__PURE__ */ o(
              vo,
              {
                type: s.valueType === "date" ? "text" : "number",
                value: Yn(l).value,
                onChange: (h) => u({
                  op: Yn(l).op,
                  value: h.target.value
                })
              }
            )
          ] }) : null,
          s.type === "select" ? /* @__PURE__ */ o("div", { className: "dmc-data-table__select-list", children: s.filters.map((h) => {
            const g = Array.isArray(l) ? l : [], M = g.includes(h.value);
            return /* @__PURE__ */ m("label", { children: [
              /* @__PURE__ */ o(
                "input",
                {
                  type: s.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: M,
                  onChange: () => {
                    if (s.multiple) {
                      u(M ? g.filter((T) => T !== h.value) : [...g, h.value]);
                      return;
                    }
                    u([h.value]);
                  }
                }
              ),
              h.text
            ] }, String(h.value));
          }) }) : null,
          s.type === "custom" ? s.filterDropdown(p) : null,
          s.type === "custom" ? null : /* @__PURE__ */ m("div", { className: "dmc-data-table__filter-actions", children: [
            /* @__PURE__ */ o(He, { type: "button", onClick: () => r(l), children: "Ок" }),
            /* @__PURE__ */ o(He, { type: "button", variant: "text", onClick: i, children: "Сброс" })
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
function sc(e) {
  const {
    colors: t,
    style: n,
    noDataText: r,
    error: i,
    withPagination: c,
    withHeader: s,
    withHeaderToggling: l,
    withExcelExport: u,
    selectable: f,
    rowActions: x,
    rowActionsPanel: p,
    rowActionsAt: h,
    rowActionsOnHover: g,
    showHoverSlot: M,
    hoverSlotStart: T,
    hoverSlotEnd: S,
    actionLeavesStart: O,
    actionLeavesEnd: A,
    dataSegments: B,
    bulkActions: L,
    breakpoint: F,
    layout: C,
    onRow: y,
    maxBodyHeight: D,
    limits: de,
    groupLayout: Q,
    groupAt: ne,
    editMode: te,
    multiSort: se,
    selected: j,
    setSelected: ye,
    edit: G,
    draft: ve,
    setDraft: xe,
    startEdit: ke,
    saveEdit: z,
    openArrays: he,
    setOpenArrays: ce,
    menuKey: Me,
    setMenuKey: ge,
    toggleExpand: Se,
    filters: ue,
    setFilters: be,
    openFilter: Ce,
    setOpenFilter: _,
    filterAnchors: U,
    rules: q,
    commitRules: We,
    setPage: Ae,
    widths: I,
    startResize: Xe,
    drag: ee,
    setDrag: Ge,
    dragOver: re,
    setDragOver: Ye,
    dropSegment: Mt,
    dropField: at,
    segments: et,
    ordered: Ne,
    keys: Oe,
    pageNodes: v,
    bodyNodes: X,
    windowed: J,
    busy: oe,
    colSpan: Te,
    source: De,
    leaves: tt,
    columnsOpen: Yt,
    setColumnsOpen: un,
    hideField: Ct,
    hidden: jt,
    downloadCsv: fn,
    safePage: nt,
    isFetcher: Et,
    remotePages: st,
    pageCount: _e,
    clientPageCount: je,
    pageSize: ct,
    setLimitState: le,
    setScrollTop: lt,
    compact: yt,
    expanded: mn,
    markup: Ut
  } = e, qe = sn(v).map((a) => a.index), Pt = qe.length > 0 && qe.every((a) => j.includes(a)), En = gt(
    () => Ne.filter((a) => !a.source.actions).map((a) => a.field),
    [Ne]
  ), pn = (a, d) => {
    if (!d) return !1;
    const b = En.indexOf(a);
    return b >= 0 && b < En.length - 1;
  }, Vt = (a) => {
    ye(j.includes(a) ? j.filter((d) => d !== a) : [...j, a]);
  }, hn = () => {
    if (Pt) {
      ye(j.filter((a) => !qe.includes(a)));
      return;
    }
    ye([.../* @__PURE__ */ new Set([...j, ...qe])]);
  }, Xt = (a) => /* @__PURE__ */ o(N.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ o(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${a}`,
      checked: j.includes(a),
      onChange: () => Vt(a)
    }
  ) }), vt = (a, d, b) => {
    if ((G == null ? void 0 : G.index) === b && (te === "row" || G.field === d.field) && ve && d.source.editor)
      return d.source.editor(
        ve,
        d.source,
        (H) => xe((K) => K && { ...K, [d.field]: H }),
        z
      );
    if (d.source.body) return d.source.body(a, d.source);
    const P = a[d.field];
    if (d.source.group && Array.isArray(P)) {
      const H = `${b}:${d.field}`;
      return /* @__PURE__ */ m("button", { type: "button", className: "dmc-data-table__expand", onClick: () => ce((K) => K.includes(H) ? K.filter((W) => W !== H) : [...K, H]), children: [
        he.includes(H) ? "▾" : "▸",
        " ",
        P.length
      ] });
    }
    return dn(a, d.field);
  }, Pn = (a) => (x ?? []).filter((d) => !jn(d.hidden, a)), ar = Ne.some((a) => a.source.editor), gn = (a) => te === "row" && ar && !a.isParent, Ln = (a) => {
    gn(a) && (G == null ? void 0 : G.index) !== a.index && ke(a.data, a.index);
  }, sr = (a, d) => jn(a.disabled, d) || !!(a.edit && !gn(d)), bn = (a, d, b) => {
    var $;
    if (b == null || b.stopPropagation(), a.edit) {
      Ln(d);
      return;
    }
    ($ = a.onClick) == null || $.call(a, d.data, d);
  }, In = (a) => (G == null ? void 0 : G.index) === a.index && te === "row", An = (a, d) => {
    const b = Pn(a), $ = In(a), P = b.some((V) => V.edit);
    if (p)
      return p({
        node: a,
        actions: b,
        beginEdit: Ln,
        editingRow: $,
        saveEdit: $ ? z : void 0
      });
    const H = /* @__PURE__ */ o(
      He,
      {
        type: "button",
        variant: "text",
        onClick: (V) => {
          V.stopPropagation(), z();
        },
        children: "Сохранить"
      },
      "__save__"
    ), K = $ && b.length === 0 ? [H] : b.map((V) => $ && V.edit ? H : /* @__PURE__ */ o(
      He,
      {
        type: "button",
        variant: "text",
        disabled: sr(V, a),
        onClick: (ze) => bn(V, a, ze),
        children: V.label
      },
      V.id
    ));
    if ($ && !P && b.length > 0 && K.push(H), !d) return K;
    const W = Me === a.expandKey;
    return /* @__PURE__ */ m("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": W, onClick: () => ge(W ? null : a.expandKey), children: "⋯" }),
      W ? /* @__PURE__ */ o("div", { className: "dmc-data-table__menu-list", children: K }) : null
    ] });
  }, On = (Q === "unified" && Oe.length > 0 ? 1 : 0) + (f === "start" ? 1 : 0) + O.length + (T ? 1 : 0), yn = (S ? 1 : 0) + A.length + (f === "end" ? 1 : 0), Gt = (a) => (a.source.actionsAt ?? h) === "start" ? "flex-start" : "flex-end", Dn = (a) => ({
    onClick: y != null && y.onClick ? (d) => y.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var b;
      te === "row" && ke(a.data, a.index), (b = y == null ? void 0 : y.onDoubleClick) == null || b.call(y, d, a.data, a);
    },
    onMouseEnter: y != null && y.onMouseEnter ? (d) => y.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: y != null && y.onMouseLeave ? (d) => y.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: y != null && y.onContextMenu ? (d) => y.onContextMenu(d, a.data, a) : void 0
  }), Fn = (a) => ({
    onClick: y != null && y.onClick ? (d) => y.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var b;
      te === "row" && ke(a.data, a.index), (b = y == null ? void 0 : y.onDoubleClick) == null || b.call(y, d, a.data, a);
    },
    onMouseEnter: y != null && y.onMouseEnter ? (d) => y.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: y != null && y.onMouseLeave ? (d) => y.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: y != null && y.onContextMenu ? (d) => y.onContextMenu(d, a.data, a) : void 0
  }), dt = (a, d, b, $, P = 0) => {
    const H = $ ? Is($.level, P) : 0;
    return /* @__PURE__ */ o(
      N.Td,
      {
        className: k(
          d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
          d.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          H > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: H > 0 ? { paddingLeft: `${H}px` } : void 0,
        onDoubleClick: () => {
          te === "cell" && d.source.editor && ke(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ o("span", { style: { display: "flex", justifyContent: Gt(d) }, children: An(a, !!d.source.actionsMenu) }) : (b == null ? void 0 : b.field) === d.field ? /* @__PURE__ */ m("span", { className: "dmc-data-table__group-cell", children: [
          ne === "end" ? null : /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": b.open, onClick: () => Se(a.expandKey), children: b.open ? "▾" : "▸" }),
          /* @__PURE__ */ o("strong", { style: { fontWeight: b.open ? 700 : 400 }, children: a.label ?? vt(a.data, d, a.index) }),
          ne === "end" ? /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": b.open, onClick: () => Se(a.expandKey), children: b.open ? "▾" : "▸" }) : null
        ] }) : vt(a.data, d, a.index)
      },
      d.field
    );
  }, vn = (a, d, b, $) => {
    const P = $ ? 0 : On, H = $ ? 0 : yn;
    return /* @__PURE__ */ m(N.Tr, { className: "dmc-data-table__nest-row", children: [
      P > 0 ? /* @__PURE__ */ o(N.Td, { colSpan: P, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ o(N.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ m(N.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ o(N.Thead, { children: /* @__PURE__ */ o(N.Tr, { children: d.map((K) => /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__th", children: wt(K.header, K.field) }, K.field)) }) }),
        /* @__PURE__ */ o(N.Tbody, { children: b })
      ] }) }),
      H > 0 ? /* @__PURE__ */ o(N.Td, { colSpan: H, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, qt = (a, d, b, $ = !1, P) => {
    const H = a.data, K = d.filter(
      (W) => W.source.group && !W.source.grouped && he.includes(`${a.index}:${W.field}`)
    );
    return /* @__PURE__ */ m(Eo, { children: [
      /* @__PURE__ */ m(
        N.Tr,
        {
          className: k(
            j.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !$ && (T || S) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": j.includes(a.index) ? "true" : void 0,
          ...Dn(a),
          children: [
            !$ && Q === "unified" && Oe.length > 0 ? /* @__PURE__ */ o(N.Td, {}) : null,
            !$ && f === "start" ? Xt(a.index) : null,
            !$ && d === Ne ? O.map((W) => dt(a, W, b, P, 0)) : null,
            !$ && T ? xt(a, "start") : null,
            _t(a, H, d, b, P),
            !$ && S ? xt(a, "end") : null,
            !$ && d === Ne ? A.map((W) => dt(a, W, b, P, 0)) : null,
            !$ && f === "end" ? Xt(a.index) : null
          ]
        }
      ),
      K.map((W) => {
        const V = H[W.field], ze = Array.isArray(V) ? V : [];
        return vn(
          `${a.expandKey}-${W.field}-group`,
          d,
          ze.map((Je, mt) => {
            const pt = `${a.index}:${W.field}:${mt}`;
            return Je && typeof Je == "object" ? qt({
              data: Je,
              index: pt,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: pt
            }, d, void 0, !0) : /* @__PURE__ */ o(N.Tr, { children: /* @__PURE__ */ o(N.Td, { colSpan: Math.max(d.length, 1), children: String(Je) }) }, pt);
          }),
          $
        );
      })
    ] }, a.expandKey);
  }, xt = (a, d) => {
    const b = Pn(a).length > 0 || In(a);
    return /* @__PURE__ */ o(N.Td, { className: "dmc-data-table__hover-slot", children: b ? /* @__PURE__ */ o("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: An(a, !1) }) : null }, `hover-${d}`);
  }, _t = (a, d, b, $, P) => {
    const H = (W) => {
      const V = b.findIndex((ze) => ze.field === W.field);
      return dt(a, W, $, P, Math.max(0, V));
    };
    return b !== Ne ? b.map((W) => H(W)) : ((W) => W.flatMap(
      (V) => V.kind === "split" ? /* @__PURE__ */ o(
        N.Td,
        {
          colSpan: Jn(V),
          className: k(V.source.align ? `dmc-data-table__align-${V.source.align}` : void 0, V.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            te === "cell" && V.source.editor && ke(d, a.index, V.leaves[0].field);
          },
          children: vt(d, V.leaves[0], a.index)
        },
        V.id
      ) : V.leaves.map((ze) => H(ze))
    ))(B);
  }, xn = (a, d, b = !1, $ = 0) => a.flatMap((P) => {
    const H = Ps($);
    if (!P.isParent)
      return [qt(P, d, void 0, b, H)];
    const K = mn.includes(P.expandKey), W = Oe[P.groupLevel], ze = (W ? d.findIndex((pt) => pt.field === W) : -1) >= 0, Je = Cs(W, d, Q), mt = ze ? qt(P, d, { field: W, open: K }, b, H) : /* @__PURE__ */ m(N.Tr, { className: "dmc-data-table__group", children: [
      !b && Q === "unified" ? /* @__PURE__ */ o(N.Td, { children: /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": K, onClick: () => Se(P.expandKey), children: K ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ o(
        N.Td,
        {
          colSpan: Math.max(
            d.length + (b ? 0 : On + yn) - (!b && Q === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ m("span", { className: "dmc-data-table__group-cell", children: [
            ne === "end" ? /* @__PURE__ */ m("span", { children: [
              P.label,
              " (",
              sn(P.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": K, onClick: () => Se(P.expandKey), children: K ? "▾" : "▸" }),
            ne === "start" ? /* @__PURE__ */ m("span", { children: [
              P.label,
              " (",
              sn(P.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, P.expandKey);
    return K ? Je === "nested-table" ? [
      mt,
      vn(`${P.expandKey}-nest`, d, xn(P.nodes, d, !0, 0), b)
    ] : [mt, ...xn(P.nodes, d, b, $ + 1)] : [mt];
  }), ut = B.some((a) => a.kind !== "leaf"), _n = (a) => /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__th", style: { width: I[a.field] ?? a.source.width }, children: Lt(a) }, a.field), $n = (a) => {
    const d = q.find((b) => b.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, Jt = (a) => q.some((d) => d.key === a), kt = (a) => {
    We($s(q, a, se)), Ae(1);
  }, Zt = (a, d) => /* @__PURE__ */ o(
    "span",
    {
      className: "dmc-data-table__drag-handle",
      role: "button",
      tabIndex: 0,
      draggable: !0,
      "aria-label": `Перетащить ${a}`,
      onDragStart: d,
      onDragEnd: () => {
        Ge(null), Ye(null);
      },
      children: "⠿"
    }
  ), Lt = (a, d) => {
    const b = wt(a.header, a.field), $ = !!(d || a.source.sortable || a.source.filterable || a.source.toggleable);
    return /* @__PURE__ */ m(zt, { children: [
      /* @__PURE__ */ m("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ o("span", { className: "dmc-data-table__head-title", children: a.header ?? b }),
        $ ? /* @__PURE__ */ m("span", { className: "dmc-data-table__head-actions", children: [
          d ? Zt(b, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: k("dmc-data-table__sort", Jt(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${b}`,
              onClick: () => kt(a.field),
              children: $n(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              ref: (P) => {
                U.current[a.field] = P;
              },
              className: k("dmc-data-table__filter-btn", ue[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${b}`,
              onClick: () => _((P) => P === a.field ? null : a.field),
              children: "▾"
            }
          ) : null,
          a.source.toggleable ? /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${b}`, onClick: () => Ct(a.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      pn(a.field, a.source.resizable) ? /* @__PURE__ */ o(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${b}`,
          onPointerDown: (P) => {
            const H = P.currentTarget;
            H.classList.add("dmc-data-table__resizer--active");
            const K = () => {
              H.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", K, { once: !0 }), window.addEventListener("pointercancel", K, { once: !0 }), Xe(a.field, P);
          }
        }
      ) : null,
      Ce === a.field ? /* @__PURE__ */ o(
        ac,
        {
          anchor: U.current[a.field] ?? null,
          column: a,
          value: ue[a.field],
          onApply: (P) => {
            be({ ...ue, [a.field]: P }), _(null);
          },
          onClear: () => {
            be({ ...ue, [a.field]: void 0 }), _(null);
          },
          onClose: () => _(null)
        }
      ) : null
    ] });
  }, cr = B.map((a) => {
    var H, K, W;
    const d = Jn(a), b = (H = a.leaves[0]) == null ? void 0 : H.field, $ = wt(a.header, b ?? a.id), P = !!a.source.draggable;
    return /* @__PURE__ */ o(
      N.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && ut ? 2 : void 0,
        onDragOver: (V) => {
          var mt;
          const ze = !!(a.source.draggable || (mt = a.leaves[0]) != null && mt.source.draggable), Je = (ee == null ? void 0 : ee.kind) === "segment" && ee.id === a.id;
          !ze || (ee == null ? void 0 : ee.kind) !== "segment" || Je || (V.preventDefault(), Ye({ kind: "segment", id: a.id }));
        },
        onDragLeave: (V) => {
          V.currentTarget.contains(V.relatedTarget) || Ye(null);
        },
        onDrop: () => Mt(a.id),
        className: k(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (re == null ? void 0 : re.kind) === "segment" && re.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: I[((K = a.leaves[0]) == null ? void 0 : K.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ m("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ o("span", { className: "dmc-data-table__head-title", children: a.header }),
          P || a.source.sortable && b ? /* @__PURE__ */ m("span", { className: "dmc-data-table__head-actions", children: [
            P ? Zt($, () => Ge({ kind: "segment", id: a.id })) : null,
            a.source.sortable && b ? /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: k("dmc-data-table__sort", Jt(b) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${$}`,
                onClick: () => kt(b),
                children: $n(b)
              }
            ) : null
          ] }) : null
        ] }) : Lt(
          a.leaves[0],
          a.source.draggable || (W = a.leaves[0]) != null && W.source.draggable ? {
            onDragStart: () => Ge({ kind: "segment", id: a.id })
          } : void 0
        )
      },
      a.id
    );
  }), Bn = B.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, b) => /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${b}`)) : a.leaves.map((d) => /* @__PURE__ */ o(
    N.Th,
    {
      onDragOver: (b) => {
        const $ = (ee == null ? void 0 : ee.kind) === "field" && ee.segmentId === a.id && ee.field === d.field;
        !d.source.draggable || (ee == null ? void 0 : ee.kind) !== "field" || ee.segmentId !== a.id || $ || (b.preventDefault(), Ye({ kind: "field", segmentId: a.id, field: d.field }));
      },
      onDragLeave: (b) => {
        b.currentTarget.contains(b.relatedTarget) || Ye(null);
      },
      onDrop: (b) => {
        b.stopPropagation(), at(a.id, d.field);
      },
      className: k(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (re == null ? void 0 : re.kind) === "field" && re.segmentId === a.id && re.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: I[d.field] ?? d.source.width },
      children: Lt(
        d,
        d.source.draggable ? {
          onDragStart: (b) => {
            b.stopPropagation(), Ge({ kind: "field", segmentId: a.id, field: d.field });
          }
        } : void 0
      )
    },
    d.field
  ))), Qt = { items: De.filter((a, d) => j.includes(d)), indexes: j }, ft = /* @__PURE__ */ o("div", { className: "dmc-data-table__cards", children: sn(v).map((a) => /* @__PURE__ */ o(aa, { style: { cursor: y ? "pointer" : void 0 }, ...Fn(a), children: Ne.map((d) => /* @__PURE__ */ m("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ o("span", { children: wt(d.header, d.field) }),
    /* @__PURE__ */ o("strong", { children: vt(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), It = /* @__PURE__ */ o(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: D ? { maxHeight: D } : void 0,
      onScroll: (a) => lt(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ o(N, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...Ut, children: /* @__PURE__ */ m(N.Table, { className: "dmc-data-table__table", children: [
        s ? /* @__PURE__ */ m(N.Thead, { children: [
          /* @__PURE__ */ m(N.Tr, { children: [
            Q === "unified" && Oe.length > 0 ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__select" }) : null,
            f === "start" ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__select", rowSpan: ut ? 2 : void 0, children: /* @__PURE__ */ o("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Pt, onChange: hn }) }) : null,
            O.map((a) => _n(a)),
            T ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__hover-slot", rowSpan: ut ? 2 : void 0, "aria-hidden": !0 }) : null,
            cr,
            S ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__hover-slot", rowSpan: ut ? 2 : void 0, "aria-hidden": !0 }) : null,
            A.map((a) => _n(a)),
            f === "end" ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__select", rowSpan: ut ? 2 : void 0, children: /* @__PURE__ */ o("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Pt, onChange: hn }) }) : null
          ] }),
          ut ? /* @__PURE__ */ o(N.Tr, { children: Bn }) : null
        ] }) : null,
        /* @__PURE__ */ o(N.Tbody, { children: oe ? /* @__PURE__ */ o(N.Tr, { children: /* @__PURE__ */ o(N.Td, { colSpan: Te, className: "dmc-data-table__empty", children: "Загрузка" }) }) : i ? /* @__PURE__ */ o(N.Tr, { children: /* @__PURE__ */ o(N.Td, { colSpan: Te, className: "dmc-data-table__empty", children: i }) }) : v.length === 0 ? /* @__PURE__ */ o(N.Tr, { children: /* @__PURE__ */ o(N.Td, { colSpan: Te, className: "dmc-data-table__empty", children: r }) }) : /* @__PURE__ */ m(zt, { children: [
          J && J.padTop > 0 ? /* @__PURE__ */ o(N.Tr, { "aria-hidden": "true", style: { height: J.padTop } }) : null,
          Oe.length > 0 ? xn(X, Ne) : X.map((a) => qt(a, Ne)),
          J && J.padBottom > 0 ? /* @__PURE__ */ o(N.Tr, { "aria-hidden": "true", style: { height: J.padBottom } }) : null
        ] }) }),
        et.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ o(N.Tfoot, { children: /* @__PURE__ */ o(N.Tr, { children: et.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ o(N.Td, { colSpan: Jn(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ o(N.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), en = !!F && yt;
  return /* @__PURE__ */ m("div", { className: "dmc-data-table", style: n, children: [
    /* @__PURE__ */ m("div", { className: "dmc-data-table__toolbar", children: [
      l && tt.some((a) => a.source.toggleable) ? /* @__PURE__ */ m("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ o(He, { type: "button", variant: "outline", onClick: () => un((a) => !a), children: "Колонки" }),
        Yt ? /* @__PURE__ */ o("div", { className: "dmc-data-table__columns-menu", children: tt.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ m("label", { children: [
          /* @__PURE__ */ o(
            "input",
            {
              type: "checkbox",
              checked: !jt.includes(a.field),
              onChange: () => Ct(a.field, !jt.includes(a.field))
            }
          ),
          wt(a.header, a.field)
        ] }, a.field)) }) : null
      ] }) : null,
      u ? /* @__PURE__ */ o(He, { type: "button", variant: "outline", onClick: fn, children: "Скачать CSV" }) : null,
      L && j.length > 0 ? /* @__PURE__ */ o("div", { className: "dmc-data-table__bulk", children: L.filter((a) => !jn(a.hidden, Qt)).map((a) => /* @__PURE__ */ o(
        He,
        {
          type: "button",
          variant: "text",
          disabled: jn(a.disabled, Qt),
          onClick: () => a.onClick(Qt),
          children: a.label
        },
        a.id
      )) }) : null
    ] }),
    en ? C ? C({ nodes: v, columns: Ne, onRow: y }) : v.length === 0 ? /* @__PURE__ */ o("div", { className: "dmc-data-table__empty", children: r }) : ft : It,
    c ? /* @__PURE__ */ m("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ o(He, { type: "button", variant: "outline", disabled: nt <= 1, onClick: () => Ae(nt - 1), children: "Назад" }),
      /* @__PURE__ */ m("span", { children: [
        nt,
        " / ",
        Et && st == null ? "…" : _e
      ] }),
      /* @__PURE__ */ o(He, { type: "button", variant: "outline", disabled: Et ? st != null && nt >= st : nt >= je, onClick: () => Ae(nt + 1), children: "Дальше" }),
      /* @__PURE__ */ m("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ o(
          "select",
          {
            "aria-label": "Размер страницы",
            value: ct,
            onChange: (a) => {
              le(Number(a.target.value)), Ae(1);
            },
            children: de.map((a) => /* @__PURE__ */ o("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
const cc = 40;
function lc(e) {
  const [t, n] = E(!1);
  return pe(() => {
    if (!e || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const r = window.matchMedia(bs(e)), i = () => n(r.matches);
    return i(), r.addEventListener("change", i), () => r.removeEventListener("change", i);
  }, [e]), t;
}
function dc({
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
  withPagination: x = !0,
  withHeader: p = !0,
  withHeaderToggling: h = !0,
  withExcelExport: g = !1,
  excelFileName: M = "table",
  selectable: T,
  selectedRows: S,
  onSelectedRowsChange: O,
  storage: A,
  hiddenColumns: B,
  onToggleColumn: L,
  columnOrder: F,
  onColumnOrder: C,
  columnWidths: y,
  onColumnResize: D,
  columnFilters: de,
  onColumnFiltersChange: Q,
  filterMode: ne,
  sortKey: te,
  sortDesc: se = !1,
  sortRules: j,
  onSortRulesChange: ye,
  multiSort: G = !1,
  groupKeys: ve,
  groupLayout: xe = "default",
  groupAt: ke = "start",
  editMode: z,
  onRowEditComplete: he,
  rowActions: ce,
  rowActionsPanel: Me,
  rowActionsAt: ge = "end",
  rowActionsOnHover: Se,
  bulkActions: ue,
  breakpoint: be,
  layout: Ce,
  onRow: _,
  markup: U,
  virtualizeThreshold: q,
  maxBodyHeight: We
}) {
  const { colors: Ae } = Cn(), I = gt(() => A ? Bs(A) : void 0, [A]), Xe = gt(() => Xo(t), [t]), ee = gt(() => ys(Xe), [Xe]), Ge = lc(be), re = typeof e == "function", Ye = ne ?? (re ? "server" : "client"), [Mt, at] = E(() => nn(I, "columns.hidden", [])), [et, Ne] = E(() => nn(I, "columns.sorted", [])), [Oe, v] = E(() => nn(I, "columns.segments", [])), [X, J] = E(
    () => nn(I, "columns.sort", j ?? (te ? [{ key: te, descending: se }] : []))
  ), [oe, Te] = E(
    () => nn(I, "columns.filters", {})
  ), [De, tt] = E({}), [Yt, un] = E(() => nn(I, "nodes.selected", [])), [Ct, jt] = E(s), [fn, nt] = E(1), [Et, st] = E(null), [_e, je] = E(!1), [ct, le] = E([]), [lt, yt] = E([]), [mn, Ut] = E(null), [qe, Pt] = E(null), [En, pn] = E(null), [Vt, hn] = E(null), [Xt, vt] = E(null), [Pn, ar] = E([]), [gn, Ln] = E(), [sr, bn] = E(!1), [In, An] = E(0), On = me({}), yn = me(!1), Gt = B ?? Mt, Dn = F ?? et, Fn = j ?? X, dt = de ?? oe, vn = { ...De, ...y }, qt = S ?? Yt, xt = u ?? fn, _t = Ct > 0 ? Ct : 15;
  pe(() => {
    if (!I || yn.current) return;
    yn.current = !0;
    const w = {};
    for (const R of ee) {
      const ie = I.getItem(`columns.${R.field}.width`);
      typeof ie == "number" && (w[R.field] = ie);
    }
    Object.keys(w).length > 0 && tt(w);
  }, [I, ee]);
  const xn = JSON.stringify(dt);
  pe(() => {
    if (typeof e != "function") return;
    let w = !1;
    return bn(!0), e({ limit: _t, page: xt, filters: dt }).then((R) => {
      w || (ar(R.data), Ln(R.pages ?? (R.total != null ? Math.max(1, Math.ceil(R.total / _t)) : void 0)), bn(!1));
    }).catch(() => {
      w || bn(!1);
    }), () => {
      w = !0;
    };
  }, [e, xt, _t, xn, dt]);
  const ut = re ? Pn : e, _n = ut.map((w, R) => ({ row: w, index: R })), $n = Ye === "client" ? Ms(_n, ee.map((w) => w.source), dt) : _n, Jt = Fs($n, Fn), kt = ve ?? ee.filter((w) => w.source.grouped).map((w) => w.field), Zt = kt.length > 0 ? kr(Jt, kt) : kr(Jt, []), Lt = Math.max(1, Math.ceil(Zt.length / _t)), cr = re ? gn ?? xt : Lt, Bn = re ? xt : Math.min(xt, Lt), Rn = re ? Zt : As(Zt, Bn, _t), Qt = gt(() => Yo(Xe), [Xe]), ft = vs(po(Qt, Oe, Dn), Gt), It = ft.flatMap((w) => w.leaves), en = It.some((w) => w.source.actions), a = Se ?? (!!(ce != null && ce.length) && !en), d = a && !en && !!(ce != null && ce.length), b = z === "row" && Vt !== null && !en && !d, $ = d && ge === "start" || b && ge === "start", P = d && ge === "end" || b && ge === "end", { actionLeavesStart: H, actionLeavesEnd: K } = _s(It, ge), W = gt(() => jo(ft), [ft]), ze = ks(ft) + (T ? 1 : 0) + H.length + K.length + ($ ? 1 : 0) + (P ? 1 : 0) + (xe === "unified" && kt.length > 0 ? 1 : 0), Je = sn(Rn), pt = kt.length === 0 && q != null && We != null && Je.length >= q && We != null ? Os(Je, In, We, cc) : null, Vr = pt ? pt.items : Rn, pi = i || sr, Xr = (w) => {
    f == null || f(w), u === void 0 && nt(w);
  }, hi = (w) => {
    O == null || O(w), S === void 0 && (un(w), I == null || I.setItem("nodes.selected", w));
  }, gi = (w) => {
    Q == null || Q(w), de === void 0 && (Te(w), I == null || I.setItem("columns.filters", w)), Xr(1);
  }, bi = (w, R) => {
    const ie = R ? [.../* @__PURE__ */ new Set([...Gt, w])] : Gt.filter((Fe) => Fe !== w);
    L == null || L(w, R), B === void 0 && (at(ie), I == null || I.setItem("columns.hidden", ie));
  }, yi = (w) => {
    ye == null || ye(w), j === void 0 && (J(w), I == null || I.setItem("columns.sort", w));
  }, vi = (w) => {
    le((R) => R.includes(w) ? R.filter((ie) => ie !== w) : [...R, w]);
  }, xi = (w, R, ie) => {
    hn({ index: R, field: ie }), vt({ ...w });
  }, _i = () => {
    !Vt || !Xt || (he == null || he(Xt, Vt.index), hn(null), vt(null));
  }, ki = () => {
    const w = ws(Jt.map((fe) => fe.row), It), R = new Blob([w], { type: "text/csv;charset=utf-8" }), ie = URL.createObjectURL(R), Fe = document.createElement("a");
    Fe.href = ie, Fe.download = `${M}.csv`, Fe.click(), URL.revokeObjectURL(ie);
  }, Si = (w, R) => {
    R.preventDefault(), R.stopPropagation();
    const ie = It.filter((Ve) => !Ve.source.actions).map((Ve) => Ve.field), Fe = ie.indexOf(w), fe = Fe >= 0 ? ie[Fe + 1] : void 0;
    if (!fe) return;
    const Ue = R.clientX, At = (Ve) => {
      var St;
      return vn[Ve] ?? ((St = ee.find((Dt) => Dt.field === Ve)) == null ? void 0 : St.source.width) ?? 160;
    }, Ot = At(w), Ze = At(fe), tn = (Ve) => {
      const { width: St, nextWidth: Dt } = Ss(Ot, Ze, Ve, Uo);
      return tt((wi) => ({ ...wi, [w]: St, [fe]: Dt })), { width: St, nextWidth: Dt };
    }, zn = (Ve) => {
      tn(Ve.clientX - Ue);
    }, ht = (Ve) => {
      const { width: St, nextWidth: Dt } = tn(Ve.clientX - Ue);
      D == null || D(w, St), D == null || D(fe, Dt), I == null || I.setItem(`columns.${w}.width`, St), I == null || I.setItem(`columns.${fe}.width`, Dt), window.removeEventListener("pointermove", zn), window.removeEventListener("pointerup", ht);
    };
    window.addEventListener("pointermove", zn), window.addEventListener("pointerup", ht);
  }, Gr = (w, R) => {
    C == null || C(R), F === void 0 && (Ne(R), I == null || I.setItem("columns.sorted", R)), v(w), I == null || I.setItem("columns.segments", w);
  };
  return /* @__PURE__ */ o(
    sc,
    {
      colors: Ae,
      style: n,
      noDataText: r,
      error: c,
      withPagination: x,
      withHeader: p,
      withHeaderToggling: h,
      withExcelExport: g,
      selectable: T,
      rowActions: ce,
      rowActionsPanel: Me,
      rowActionsAt: ge,
      rowActionsOnHover: a,
      hasActionsColumn: en,
      showHoverSlot: d,
      hoverSlotStart: $,
      hoverSlotEnd: P,
      actionLeavesStart: H,
      actionLeavesEnd: K,
      dataSegments: W,
      bulkActions: ue,
      breakpoint: be,
      layout: Ce,
      onRow: _,
      maxBodyHeight: We,
      limits: l,
      groupLayout: xe,
      groupAt: ke,
      editMode: z,
      multiSort: G,
      selected: qt,
      setSelected: hi,
      edit: Vt,
      draft: Xt,
      setDraft: vt,
      startEdit: xi,
      saveEdit: _i,
      openArrays: lt,
      setOpenArrays: yt,
      menuKey: mn,
      setMenuKey: Ut,
      toggleExpand: vi,
      filters: dt,
      setFilters: gi,
      openFilter: Et,
      setOpenFilter: st,
      filterAnchors: On,
      rules: Fn,
      commitRules: yi,
      setPage: Xr,
      widths: vn,
      startResize: Si,
      drag: qe,
      setDrag: Pt,
      dragOver: En,
      setDragOver: pn,
      dropSegment: (w) => {
        const R = qe;
        if (Pt(null), pn(null), !R || R.kind !== "segment" || R.id === w) return;
        const ie = ft.map((Ze) => Ze.id), Fe = ie.indexOf(R.id), fe = ie.indexOf(w);
        if (Fe < 0 || fe < 0) return;
        const Ue = [...ie], [At] = Ue.splice(Fe, 1);
        Ue.splice(fe, 0, At);
        const Ot = po(Qt, Ue, Dn);
        Gr(
          Ot.map((Ze) => Ze.id),
          Ot.flatMap((Ze) => Ze.leaves.map((tn) => tn.field))
        );
      },
      dropField: (w, R) => {
        const ie = qe;
        if (Pt(null), pn(null), !ie || ie.kind !== "field" || ie.segmentId !== w || ie.field === R) return;
        const Fe = ft.map((fe) => {
          if (fe.id !== w) return fe;
          const Ue = fe.leaves.map((ht) => ht.field), At = Ue.indexOf(ie.field), Ot = Ue.indexOf(R);
          if (At < 0 || Ot < 0) return fe;
          const Ze = [...Ue], [tn] = Ze.splice(At, 1);
          Ze.splice(Ot, 0, tn);
          const zn = new Map(fe.leaves.map((ht) => [ht.field, ht]));
          return { ...fe, leaves: Ze.map((ht) => zn.get(ht)) };
        });
        Gr(
          Fe.map((fe) => fe.id),
          Fe.flatMap((fe) => fe.leaves.map((Ue) => Ue.field))
        );
      },
      segments: ft,
      ordered: It,
      keys: kt,
      pageNodes: Rn,
      bodyNodes: Vr,
      windowed: pt,
      busy: pi,
      colSpan: ze,
      source: ut,
      leaves: ee,
      columnsOpen: _e,
      setColumnsOpen: je,
      hideField: bi,
      hidden: Gt,
      downloadCsv: ki,
      safePage: Bn,
      isFetcher: re,
      remotePages: gn,
      pageCount: cr,
      clientPageCount: Lt,
      pageSize: _t,
      setLimitState: jt,
      setScrollTop: An,
      compact: Ge,
      expanded: ct,
      markup: U
    }
  );
}
dc.Column = Kr;
function uc(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function fc(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function ul({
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
  const { theme: x } = Cn(), p = ot(u), h = uc(x, { component: n, darkComponent: r }), g = s != null || l != null, M = g ? { width: s, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (h)
    return /* @__PURE__ */ o(
      h,
      {
        className: k("dmc-icon", g ? void 0 : `size-${p}`),
        "data-dmc-size": g ? void 0 : p,
        style: Z(M, c),
        "aria-hidden": i ? void 0 : !0,
        role: i ? "img" : void 0,
        "aria-label": i || void 0,
        ...f
      }
    );
  const T = fc(x, { src: e, darkSrc: t });
  return T ? /* @__PURE__ */ o(
    "img",
    {
      src: T,
      alt: i,
      width: s,
      height: l,
      className: k("dmc-icon", g ? void 0 : `size-${p}`),
      "data-dmc-size": g ? void 0 : p,
      style: Z(M, c),
      ...f
    }
  ) : null;
}
const Zo = Mr({ animate: !1 });
function mc() {
  return Er(Zo);
}
const Wr = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, Qo = "transform 0.6s ease, opacity 0.6s ease", pc = {
  transform: "translateX(100%)",
  opacity: 0.92
}, hc = {
  transform: "translateX(0)",
  opacity: 1,
  transition: Qo
};
function Yr(e) {
  const [t, n] = E(!e);
  return pe(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const i = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(i);
  }, [e]), e ? t ? hc : { ...pc, transition: Qo } : null;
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
  const { animate: c } = mc(), l = Yr(r ?? c);
  return /* @__PURE__ */ o(
    "main",
    {
      className: k("dmc-layout-content", "dmc-ui-layout", n),
      style: Z(
        Wr,
        l,
        t
      ),
      ...i,
      children: e
    }
  );
}
ni.__DMC_LAYOUT_PART = "content";
const gc = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function bc(e) {
  return gc[e];
}
function jr(e) {
  return e.type;
}
function yc(e) {
  return Tt(e) ? jr(e).__DMC_LAYOUT_PART != null : !1;
}
function vc(e) {
  return Tt(e) ? jr(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function xc(e) {
  return Pr.toArray(e).some((t) => yc(t) || vc(t));
}
function _c(e) {
  return Pr.toArray(e).some((t) => Tt(t) ? jr(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function xo(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function kc({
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
function Sc(e, t) {
  const [n, r] = E(!1);
  return pe(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const c = `(max-width: ${bc(e) - 1}px)`, s = window.matchMedia(c), l = (f) => {
      r(f), t == null || t(f);
    };
    l(s.matches);
    const u = (f) => {
      l(f.matches);
    };
    return s.addEventListener("change", u), () => s.removeEventListener("change", u);
  }, [e, t]), n;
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
  zeroWidthTriggerStyle: x,
  style: p,
  className: h,
  onCollapse: g,
  onBreakpoint: M,
  ...T
}) {
  const S = Sc(f, M), O = i !== void 0, [A, B] = E(c), L = me(S), F = O ? i : A, C = S || F;
  pe(() => {
    const se = L.current;
    S && !se ? g == null || g(!0, "responsive") : !S && se && !O && (B(c), g == null || g(c, "responsive")), L.current = S;
  }, [S, O, c, g]);
  const y = ae(
    (se, j) => {
      O || B(se), g == null || g(se, j);
    },
    [O, g]
  ), D = (se) => {
    se.stopPropagation(), !S && y(!F, "clickTrigger");
  }, de = xo(t, 200), Q = xo(n, 80), ne = C && (n === 0 || Q === "0px"), te = u === null ? null : u ?? /* @__PURE__ */ o(
    kc,
    {
      collapsed: C,
      reverseArrow: s,
      onClick: D
    }
  );
  return /* @__PURE__ */ m(
    "aside",
    {
      className: k(
        "dmc-layout-sider",
        C ? "dmc-layout-sider--collapsed" : void 0,
        s ? "dmc-layout-sider--reverse" : void 0,
        ne ? "dmc-layout-sider--zero-width" : void 0,
        h
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": C ? "true" : "false",
      style: Z(
        {
          width: C ? Q : de,
          flexBasis: C ? Q : de
        },
        p
      ),
      ...T,
      children: [
        /* @__PURE__ */ o("div", { className: "dmc-layout-sider-children", children: e }),
        r && te && !ne ? /* @__PURE__ */ o("div", { className: "dmc-layout-sider-trigger", children: te }) : null,
        r && te && ne ? /* @__PURE__ */ o("div", { className: "dmc-layout-sider-zero-trigger", style: x, children: te }) : null
      ]
    }
  );
}
ri.__DMC_LAYOUT_PART = "sider";
const wc = {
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
  const s = Yr(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ o(
    "div",
    {
      className: k("dmc-ui-layout", i),
      style: Z(Wr, s, n),
      ...c,
      children: l
    }
  );
}
function Tc({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: i,
  animate: c = !1,
  className: s,
  ...l
}) {
  const u = Yr(c), f = n !== void 0 ? n : e;
  return /* @__PURE__ */ m("div", { className: k("dmc-ui-layout-shell", s), style: r, ...l, children: [
    /* @__PURE__ */ o("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ o(
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: Z(Wr, u, i),
        children: f
      }
    )
  ] });
}
function Mc({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: i,
  ...c
}) {
  const s = r ?? _c(e);
  return /* @__PURE__ */ o(Zo.Provider, { value: { animate: n }, children: /* @__PURE__ */ o(
    "div",
    {
      className: k("dmc-layout", s ? "dmc-layout--has-sider" : void 0, i),
      style: Z(wc, t),
      ...c,
      children: e
    }
  ) });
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
    Tc,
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
  ) : xc(e) ? /* @__PURE__ */ o(
    Mc,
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
oi.__DMC_LAYOUT_ROOT = !0;
const fl = Object.assign(oi, {
  Header: ei,
  Sider: ri,
  Content: ni,
  Footer: ti
}), Cc = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function ml({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ o("div", { style: Z(Cc, t), ...n, children: e });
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
const Ec = 4.5, Pc = 3;
function ai(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function Lc(e) {
  const t = e.type ?? "info", { notification: n } = Y.getConfigSnapshot();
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
      Ec,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function Ic(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = Y.getConfigSnapshot();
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
      Pc,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const Ac = { destroy: () => {
} };
function Oc(e) {
  return { placement: e.placement, key: e.key };
}
function si() {
  const e = (n) => {
    const r = Ic(n), i = Oc(n), c = Y.getConfigSnapshot().message.maxCount ?? Br;
    if (n.type === "loading") {
      const l = Y.showMessage(r, i);
      return {
        destroy: () => {
          Y.removeMessage(l);
        }
      };
    }
    if (c === 1 && !n.key) {
      Y.replaceMessage(r, i);
      return;
    }
    const s = Y.showMessage(r, i);
    return n.key ? {
      destroy: () => {
        Y.destroyMessage(n.key);
      }
    } : {
      destroy: () => {
        Y.removeMessage(s);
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
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? Ac,
    config: (n) => {
      Y.patchMessageConfig(n);
    },
    destroy: (n) => {
      Y.destroyMessage(n);
    }
  };
}
const pl = si();
function hl() {
  return gt(() => si(), []);
}
function rn(e, t) {
  const n = t.okCancel ?? e === "confirm", r = Y.showModal({
    ...t,
    type: e,
    okCancel: n
  });
  return {
    destroy: () => {
      Y.removeModal(r);
    },
    update: (i) => {
      Y.updateModal(r, i);
    }
  };
}
function ci() {
  return {
    open: (e) => rn("open", e),
    confirm: (e) => rn("confirm", { ...e, okCancel: e.okCancel ?? !0 }),
    info: (e) => rn("info", e),
    success: (e) => rn("success", e),
    error: (e) => rn("error", e),
    warning: (e) => rn("warning", e),
    destroy: (e) => {
      Y.destroyModal(e);
    }
  };
}
const gl = ci();
function bl() {
  return gt(() => ci(), []);
}
const br = /* @__PURE__ */ new Map(), _o = 3e3;
function Dc(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = br.get(e);
  return n != null && t - n < _o ? !1 : (br.set(e, t), setTimeout(() => {
    br.delete(e);
  }, _o), !0);
}
function li(e) {
  !e.key && !Dc(e.message) || Y.pushNotification(Lc(e), {
    placement: e.placement,
    key: e.key
  });
}
function on(e, t, n, r) {
  li({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const Fc = {
  /** Как antd `notification.open`. */
  open: (e) => {
    li(e);
  },
  error: (e, t, n) => {
    on("error", e, t, n);
  },
  success: (e, t, n) => {
    on("success", e, t, n);
  },
  info: (e, t, n) => {
    on("info", e, t, n);
  },
  warning: (e, t, n) => {
    on("warning", e, t, n);
  },
  /** Алиас lk-client. */
  danger: (e, t, n) => {
    on("warning", e, t, n);
  },
  /** Алиас lk-client (= `info`). */
  alert: (e, t, n) => {
    on("info", e, t, n);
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
function yl() {
  return Fc;
}
function ko(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function $c({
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
  reverse: x = !1,
  border: p = !1,
  style: h
}) {
  const g = ko(n), M = ko(r);
  return /* @__PURE__ */ m(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": u ? void 0 : g,
      className: k(
        "dmc-progress-bar",
        i ? `dmc-progress-bar--${i}` : void 0,
        !u && s ? "dmc-progress-bar--stripe" : void 0,
        !u && l ? "dmc-progress-bar--animation" : void 0,
        u ? "dmc-progress-bar--indeterminate" : void 0,
        x ? "dmc-progress-bar--reverse" : void 0,
        p ? "dmc-progress-bar--border" : void 0,
        t
      ),
      style: { height: f, ...h },
      children: [
        /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-progress-bar__track",
            style: {
              width: r != null && !u ? `${M}%` : void 0
            }
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-progress-bar__value",
            style: {
              width: n != null && !u ? `${g}%` : void 0
            }
          }
        ),
        !u && e ? /* @__PURE__ */ o("div", { className: "dmc-progress-bar__label", children: e }) : null,
        !u && !e && c ? /* @__PURE__ */ m("div", { className: "dmc-progress-bar__label", children: [
          g,
          "%"
        ] }) : null
      ]
    }
  );
}
function So(e) {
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
  border: x = !1,
  style: p
}) {
  const h = Kt().replace(/:/g, ""), g = l > 0 ? l : 128, M = u > 0 ? u : 5, T = g / 2 - M / 2, S = 2 * Math.PI * T, O = So(n), A = So(r), B = (100 - O) / 100 * S, L = (100 - A) / 100 * S, F = T / (1 - M / g) * 2, C = M / g * F, y = f ? "-" : "";
  return /* @__PURE__ */ m(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": s ? void 0 : O,
      style: { width: F, height: F, ...p },
      className: k(
        "dmc-progress-circular",
        i ? `dmc-progress-circular--${i}` : void 0,
        s ? "dmc-progress-circular--indeterminate" : void 0,
        f ? "dmc-progress-circular--reverse" : void 0,
        x ? "dmc-progress-circular--border" : void 0,
        t
      ),
      children: [
        /* @__PURE__ */ m(
          "svg",
          {
            style: { transform: "rotate(-90deg)" },
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${F} ${F}`,
            children: [
              /* @__PURE__ */ o("defs", { children: /* @__PURE__ */ m("linearGradient", { id: h || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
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
                  r: T,
                  strokeWidth: C,
                  strokeDasharray: S,
                  strokeDashoffset: y + (s ? 0 : L)
                }
              ),
              /* @__PURE__ */ o(
                "circle",
                {
                  className: "dmc-progress-circular__overlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: T,
                  strokeWidth: C,
                  strokeDasharray: S,
                  strokeDashoffset: y + B,
                  style: i === "gradient" ? { stroke: `url(#${h || "dmc-progress-gradient"})` } : void 0
                }
              )
            ]
          }
        ),
        e ? /* @__PURE__ */ o("div", { className: "dmc-progress-circular__label", children: e }) : null,
        !s && !e && c ? /* @__PURE__ */ m("div", { className: "dmc-progress-circular__label", children: [
          O,
          "%"
        ] }) : null
      ]
    }
  );
}
function vl({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ o(Bc, { ...t }) : /* @__PURE__ */ o($c, { ...t });
}
function Rc({ name: e, active: t, action: n }) {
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
function xl({ items: e, style: t, size: n }) {
  const r = ot(n);
  return /* @__PURE__ */ o(
    "div",
    {
      className: k("dmc-radio-btn", `size-${r}`),
      "data-dmc-size": r,
      style: Z(t),
      children: e == null ? void 0 : e.map((i) => /* @__PURE__ */ o(Rc, { name: i.name, active: i.active, action: i.action }, i.name))
    }
  );
}
function wo(e) {
  return e != null && e !== "";
}
function zc(e) {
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
function _l({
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
  size: x,
  id: p,
  name: h,
  "aria-label": g,
  style: M,
  ...T
}) {
  const S = ot(x), O = Kt(), A = p ?? O, B = `${A}-label`, L = `${A}-listbox`, F = `${A}-error`, C = me(null), y = me(null), D = zc(e), de = t !== void 0, [Q, ne] = E(n), te = de ? t : Q, se = te != null ? D.findIndex((_) => _.value === te) : -1, j = se >= 0 ? D[se] : null, [ye, G] = E(!1), [ve, xe] = E(-1), ke = !!(l && u), z = ye && !s, he = z && ve >= 0 && ve < D.length ? `${L}-option-${ve}` : void 0;
  pe(() => {
    s && ye && G(!1);
  }, [s, ye]), pe(() => {
    if (!z) return;
    const _ = (U) => {
      C.current && !C.current.contains(U.target) && G(!1);
    };
    return document.addEventListener("mousedown", _), () => document.removeEventListener("mousedown", _);
  }, [z]);
  const ce = () => D.findIndex((_) => !_.disabled), Me = () => {
    for (let _ = D.length - 1; _ >= 0; _ -= 1)
      if (!D[_].disabled) return _;
    return -1;
  }, ge = (_, U) => {
    if (D.length === 0) return -1;
    if (_ < 0 || _ >= D.length)
      return U > 0 ? ce() : Me();
    let q = _ + U;
    for (; q >= 0 && q < D.length; ) {
      if (!D[q].disabled) return q;
      q += U;
    }
    return _;
  }, Se = (_ = 1) => {
    if (s) return;
    let U = -1;
    se >= 0 && !D[se].disabled ? U = se : U = _ < 0 ? Me() : ce(), xe(U), G(!0);
  }, ue = (_) => {
    var U;
    !_ || _.disabled || (de || ne(_.value), r == null || r(_.value, _), G(!1), (U = y.current) == null || U.focus());
  }, be = () => {
    s || (z ? G(!1) : Se(1));
  }, Ce = (_) => {
    var U;
    if (!s)
      switch (_.key) {
        case "Enter":
        case " ": {
          _.preventDefault(), z ? ve >= 0 && ve < D.length ? ue(D[ve]) : G(!1) : Se(1);
          break;
        }
        case "ArrowDown": {
          _.preventDefault(), z ? xe((q) => ge(q, 1)) : Se(1);
          break;
        }
        case "ArrowUp": {
          _.preventDefault(), z ? xe((q) => ge(q, -1)) : Se(-1);
          break;
        }
        case "Home": {
          z && (_.preventDefault(), xe(ce()));
          break;
        }
        case "End": {
          z && (_.preventDefault(), xe(Me()));
          break;
        }
        case "Escape": {
          z && (_.preventDefault(), G(!1), (U = y.current) == null || U.focus());
          break;
        }
        case "Tab": {
          z && G(!1);
          break;
        }
      }
  };
  return /* @__PURE__ */ m(
    "div",
    {
      ref: C,
      className: k("dmc-ui-select", `size-${S}`),
      "data-dmc-size": S,
      "data-open": z ? "true" : "false",
      "data-disabled": s ? "true" : "false",
      "data-error": l ? "true" : "false",
      style: M,
      ...T,
      children: [
        i ? /* @__PURE__ */ o(
          "label",
          {
            id: B,
            htmlFor: A,
            className: "dmc-ui-select-caption",
            children: i
          }
        ) : null,
        h ? /* @__PURE__ */ o("input", { type: "hidden", name: h, value: te ?? "" }) : null,
        /* @__PURE__ */ m("div", { className: "dmc-ui-select-control", children: [
          /* @__PURE__ */ m(
            "button",
            {
              ref: y,
              id: A,
              type: "button",
              className: "dmc-ui-select-trigger",
              role: "combobox",
              "aria-expanded": z,
              "aria-haspopup": "listbox",
              "aria-controls": L,
              "aria-activedescendant": he,
              "aria-labelledby": i ? B : void 0,
              "aria-label": i ? void 0 : g || c || "Выбор значения",
              "aria-invalid": l || void 0,
              "aria-describedby": ke ? F : void 0,
              disabled: s,
              onClick: be,
              onKeyDown: Ce,
              children: [
                /* @__PURE__ */ o("span", { className: "dmc-ui-select-value", children: j ? /* @__PURE__ */ m(zt, { children: [
                  j.color ? /* @__PURE__ */ o(
                    "span",
                    {
                      className: "dmc-ui-select-dot",
                      style: { backgroundColor: j.color },
                      "aria-hidden": "true"
                    }
                  ) : null,
                  /* @__PURE__ */ o("span", { className: "dmc-ui-select-label", children: j.label }),
                  wo(j.badge) ? /* @__PURE__ */ o(
                    "span",
                    {
                      className: "dmc-ui-select-badge",
                      "data-colored": j.color ? "true" : void 0,
                      style: j.color ? { "--dmc-select-badge-color": j.color } : void 0,
                      children: j.badge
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
          z ? /* @__PURE__ */ o(
            "ul",
            {
              id: L,
              className: "dmc-ui-select-dropdown",
              role: "listbox",
              "aria-labelledby": i ? B : void 0,
              children: D.length === 0 ? /* @__PURE__ */ o("li", { className: "dmc-ui-select-empty", role: "presentation", children: f }) : D.map((_, U) => {
                const q = se === U, We = U === ve;
                return /* @__PURE__ */ m(
                  "li",
                  {
                    id: `${L}-option-${U}`,
                    role: "option",
                    className: "dmc-ui-select-option",
                    "aria-selected": q,
                    "aria-disabled": _.disabled || void 0,
                    "data-selected": q ? "true" : "false",
                    "data-active": We ? "true" : "false",
                    "data-disabled": _.disabled ? "true" : "false",
                    onMouseEnter: () => {
                      _.disabled || xe(U);
                    },
                    onMouseDown: (Ae) => {
                      Ae.preventDefault();
                    },
                    onClick: () => ue(_),
                    children: [
                      _.color ? /* @__PURE__ */ o(
                        "span",
                        {
                          className: "dmc-ui-select-dot",
                          style: { backgroundColor: _.color },
                          "aria-hidden": "true"
                        }
                      ) : null,
                      /* @__PURE__ */ o("span", { className: "dmc-ui-select-option-label", children: _.label }),
                      wo(_.badge) ? /* @__PURE__ */ o(
                        "span",
                        {
                          className: "dmc-ui-select-badge",
                          "data-colored": _.color ? "true" : void 0,
                          style: _.color ? { "--dmc-select-badge-color": _.color } : void 0,
                          children: _.badge
                        }
                      ) : null,
                      q ? /* @__PURE__ */ o("span", { className: "dmc-ui-select-check", "aria-hidden": "true", children: "✓" }) : null
                    ]
                  },
                  String(_.value)
                );
              })
            }
          ) : null
        ] }),
        ke ? /* @__PURE__ */ o("span", { id: F, className: "dmc-ui-select-error", children: u }) : null
      ]
    }
  );
}
function kl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ m(
    it,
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
function Sl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ m(
    it,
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
function Un({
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
function wl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ m(
    it,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ o("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ o(Un, { x: 25, y: 25, opacity: "0.9", begin: "0s" }),
        /* @__PURE__ */ o(Un, { x: 75, y: 25, opacity: "0.8", begin: "0.1s" }),
        /* @__PURE__ */ o(Un, { x: 25, y: 75, opacity: "0.7", begin: "0.3s" }),
        /* @__PURE__ */ o(Un, { x: 75, y: 75, opacity: "0.6", begin: "0.2s" })
      ]
    }
  );
}
const Hc = [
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
    it,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: Hc.map(([r, i, c, s]) => /* @__PURE__ */ o("circle", { cx: r, cy: i, r: "12.5", fillOpacity: s, children: /* @__PURE__ */ o(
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
function Tl({ size: e = "1em", color: t, className: n }) {
  const r = Kt().replace(/:/g, ""), i = `${r}-hourglass-clip1`, c = `${r}-hourglass-clip2`;
  return /* @__PURE__ */ o(
    it,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: /* @__PURE__ */ m("g", { children: [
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
        /* @__PURE__ */ o("clipPath", { id: i, children: /* @__PURE__ */ m("rect", { x: "15", y: "20", width: "70", height: "25", children: [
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
        /* @__PURE__ */ o("clipPath", { id: c, children: /* @__PURE__ */ m("rect", { x: "15", y: "55", width: "70", height: "25", children: [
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
function Ml({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    it,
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
function Cl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    it,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 38 38",
      stroke: "currentColor",
      children: /* @__PURE__ */ m("g", { transform: "translate(1 1)", strokeWidth: "2", fill: "none", fillRule: "evenodd", children: [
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
function El({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    it,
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
function Pl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    it,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      fill: "currentColor",
      children: /* @__PURE__ */ m("g", { transform: "scale(0.55)", children: [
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
const Nn = {}, Zn = /* @__PURE__ */ new Map(), Sr = /* @__PURE__ */ new Set();
let di = 0;
function No(e) {
  const t = Zn.get(e);
  if (t)
    for (const n of t)
      n();
}
function To() {
  di += 1;
  for (const e of Sr)
    e();
}
const bt = {
  subscribe(e, t) {
    let n = Zn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Zn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Zn.delete(e);
    };
  },
  subscribeVersion(e) {
    return Sr.add(e), () => {
      Sr.delete(e);
    };
  },
  getVersion() {
    return di;
  },
  getSlot(e) {
    var t;
    return (t = Nn[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const i = Nn[e];
    i && i.owner === r && i.key === n || (Nn[e] = { node: t, key: n, owner: r }, No(e), To());
  },
  unregister(e, t) {
    const n = Nn[e];
    !n || n.owner !== t || (delete Nn[e], No(e), To());
  }
};
function ui(e) {
  const t = ae(
    (r) => bt.subscribe(e, r),
    [e]
  ), n = ae(() => bt.getSlot(e), [e]);
  return Ht(t, n, n);
}
function Kc() {
  return Ht(
    bt.subscribeVersion,
    bt.getVersion,
    bt.getVersion
  );
}
const Wc = 3;
function wr(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function Nr(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function fi(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    Nr(r) || (n += `${r}=${wr(e[r])};`);
  return n;
}
function Yc(e, t) {
  const n = Object.keys(e).filter((i) => !Nr(i)), r = Object.keys(t).filter((i) => !Nr(i));
  if (n.length !== r.length) return !1;
  for (const i of r) {
    if (!Object.hasOwn(e, i)) return !1;
    const c = e[i], s = t[i];
    if (c !== s && wr(c) !== wr(s))
      return !1;
  }
  return !0;
}
function Tr(e, t = 0) {
  if (t > Wc) return "[deep]";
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
function Ur(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ o(Wt, { slot: e, children: n });
  };
}
function Wt({ slot: e = "default", children: t, ...n }) {
  const r = Kt(), i = me({ node: void 0, key: "" }), c = me({
    snapshot: {},
    token: ""
  });
  let s;
  i.current.node === t ? s = i.current.key : (s = Tr(t), i.current = { node: t, key: s });
  let l = c.current.token;
  Yc(c.current.snapshot, n) || (l = fi(n), c.current = { snapshot: n, token: l });
  const u = `${l}#${s}`, f = me(n);
  f.current = n;
  const x = me(t);
  return x.current = t, rt(() => () => {
    bt.unregister(e, r);
  }, [e, r]), rt(() => {
    const p = x.current, h = Tt(p) ? Cr(p, { key: r, ...f.current }) : p;
    bt.register(e, h, u, r);
  }, [e, u, r]), null;
}
Wt.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const i = ui(e) ?? t;
  return typeof i == "function" ? i(n) : Tt(i) ? Object.keys(n).length === 0 ? i : Cr(i, { ...n, key: i.key }) : /* @__PURE__ */ o(zt, { children: i });
};
Wt.use = () => (Kc(), {
  get: (e) => bt.getSlot(e),
  has: (e) => bt.getSlot(e) != null
});
Wt.Has = ({ name: e, children: t }) => ui(e) ? t : null;
Wt.Title = Ur("title");
Wt.Header = Ur("header");
Wt.Footer = Ur("footer");
const mi = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function jc(e) {
  return Object.hasOwn(mi, e) ? e : "span";
}
function Ll({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: i,
  fz: c,
  style: s,
  ...l
}) {
  const u = jc(t), { tag: f } = mi[u];
  return /* @__PURE__ */ o(
    Le,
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
function Il({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = va,
  disabled: i = !1,
  style: c,
  id: s
}) {
  const { theme: l, setTheme: u } = Cn(), f = e ?? l, x = e !== void 0 && t !== void 0, p = s ?? Kt();
  return /* @__PURE__ */ m("label", { htmlFor: p, className: "dmc-theme-select", children: [
    n ? /* @__PURE__ */ o("span", { className: "dmc-theme-select-label", children: n }) : null,
    /* @__PURE__ */ o(
      "select",
      {
        id: p,
        value: f,
        onChange: (g) => {
          const M = g.target.value;
          if (x) {
            t(M);
            return;
          }
          u(M);
        },
        disabled: i,
        "aria-label": n || "Выбор темы",
        className: "dmc-theme-select-control",
        style: Z(c),
        children: r.map(({ value: g, label: M }) => /* @__PURE__ */ o("option", { value: g, children: M }, g))
      }
    )
  ] });
}
function Al({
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
  trackEndIcon: x
}) {
  const p = ot(s);
  if (n === "text")
    return t ? /* @__PURE__ */ o("span", { className: k("dmc-toggle", "dmc-toggle--text", `size-${p}`), "data-dmc-size": p, style: c, children: /* @__PURE__ */ o("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const h = (g) => {
    g.preventDefault(), !l && (r == null || r(g), i == null || i(!e));
  };
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      className: k("dmc-toggle", `size-${p}`),
      "data-dmc-size": p,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: Z(c),
      onClick: h,
      "aria-pressed": !!e,
      "aria-label": u || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ m("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          f || x ? /* @__PURE__ */ m("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ o("span", { className: "dmc-toggle__track-icon", children: f }),
            /* @__PURE__ */ o("span", { className: "dmc-toggle__track-icon", children: x })
          ] }) : null,
          /* @__PURE__ */ o("span", { className: "dmc-toggle__knob" })
        ] }),
        t ? /* @__PURE__ */ o("span", { className: "dmc-toggle__label", children: t }) : null
      ]
    }
  );
}
export {
  pr as ALL_RESIZE_EDGES,
  Jc as Alert,
  aa as Box,
  He as Button,
  Zc as Container,
  ll as ContainerBorderTitle,
  mo as DATA_TABLE_BREAKPOINTS,
  dc as DataTable,
  Kr as DataTableColumn,
  Wo as FONT_SCALE,
  Es as GROUPED_INDENT_STEP,
  Jo as INPUT_NATIVE_TYPE,
  ul as Icon,
  vo as Input,
  il as LEGACY_M_TOKENS,
  el as LIGHT_GREY,
  fl as Layout,
  Qc as MAST_BLUE,
  Uo as MIN_COLUMN_WIDTH,
  _r as MODAL_MIN_HEIGHT,
  co as MODAL_MIN_WIDTH,
  ml as Main,
  N as MarkupTable,
  Ka as Message,
  is as Modal,
  ds as Notification,
  vl as Progress,
  $c as ProgressBar,
  Bc as ProgressCircle,
  xl as RadioBtn,
  or as SIZE_KEYS,
  _l as Select,
  tl as SideDrawer,
  Ya as SideDrawerCloseButton,
  Wa as SiteModalHeader,
  Dr as Spinner,
  it as SpinnerBase,
  kl as SpinnerClock,
  Sl as SpinnerComment,
  wl as SpinnerCube,
  Nl as SpinnerGrid,
  Tl as SpinnerHourglass,
  Ml as SpinnerIos,
  Cl as SpinnerOval,
  El as SpinnerPie,
  Pl as SpinnerRadio,
  va as THEME_OPTIONS,
  Wt as Template,
  Ll as Text,
  nl as ThemeProvider,
  Il as ThemeSelect,
  Al as Toggle,
  Ss as applyColumnResizePair,
  bs as breakpointQuery,
  dn as cellText,
  ys as collectLeaves,
  Yo as collectSegments,
  Yn as compareDraft,
  ol as controlSizes,
  Bs as createTableStorage,
  ks as dataColumnsSpan,
  jo as dataSegmentsWithoutActions,
  Ms as filterRows,
  al as getFontScale,
  xa as getThemeColors,
  kr as groupNodes,
  Is as groupedIndentPx,
  Ls as groupedIndentSteps,
  Ps as groupedInlineLayout,
  wt as headerText,
  sn as leafNodes,
  Z as mergeStyle,
  pl as message,
  gl as modal,
  dl as nestedExpandLayout,
  $s as nextSortRules,
  ts as normalizeResizeEdges,
  Fc as notification,
  xs as orderLeaves,
  po as orderSegments,
  As as paginateRows,
  _s as partitionActionLeaves,
  vs as presentSegments,
  Xo as readColumns,
  nn as readStored,
  Cs as resolveGroupedPresentation,
  uc as resolveIconComponent,
  fc as resolveIconSrc,
  ot as resolveSize,
  rl as rootMetrics,
  sl as scalePx,
  Jn as segmentSpan,
  Fs as sortRows,
  cn as themes,
  ws as toCsv,
  cl as tokens,
  hl as useMessage,
  bl as useModal,
  yl as useNotification,
  Cn as useTheme,
  Os as windowRows
};
