import { jsx as o, jsxs as g, Fragment as zt } from "react/jsx-runtime";
import { useState as E, useRef as ae, useCallback as se, useEffect as pe, createContext as rr, Fragment as Po, isValidElement as Nt, cloneElement as Pr, createElement as Mi, useContext as Mn, forwardRef as Ie, useSyncExternalStore as Ht, useId as Kt, useLayoutEffect as et, useMemo as ot, Children as Lr } from "react";
import { createPortal as Ir } from "react-dom";
function Ar({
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
function Or({
  color: e,
  size: t = 20
}) {
  switch (e) {
    case "success":
      return /* @__PURE__ */ g("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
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
      return /* @__PURE__ */ g("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ o("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ o("path", { d: "M7 7l6 6M13 7l-6 6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
    case "warning":
      return /* @__PURE__ */ g("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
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
      return /* @__PURE__ */ g("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ o("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ o("path", { d: "M10 9v5M10 6.5h.01", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
  }
}
function Dr({
  life: e,
  sticky: t = !1,
  pauseOnHover: n = !1,
  showProgress: r = !1,
  onDismiss: i
}) {
  const [c, s] = E(!0), [l, u] = E(1), f = ae(0), _ = ae(null), h = ae(null), m = ae(0), p = ae(!1), M = se(() => {
    s(!1), i();
  }, [i]), k = se(() => {
    _.current != null && (window.clearTimeout(_.current), _.current = null), h.current = null;
  }, []), x = se(
    (I) => {
      if (k(), I <= 0) {
        M();
        return;
      }
      f.current = I, m.current = e ?? I, h.current = Date.now() + I, _.current = window.setTimeout(() => {
        M();
      }, I);
    },
    [k, M, e]
  );
  pe(() => {
    if (!(t || e == null || e <= 0))
      return f.current = e, m.current = e, x(e), () => {
        k();
      };
  }, [k, e, x, t]), pe(() => {
    if (!r || t || e == null || e <= 0 || p.current)
      return;
    let I = 0;
    const F = () => {
      const C = h.current, y = m.current;
      if (C == null || y <= 0)
        return;
      const D = Math.max(0, C - Date.now());
      u(D / y), D > 0 && (I = window.requestAnimationFrame(F));
    };
    return I = window.requestAnimationFrame(F), () => {
      window.cancelAnimationFrame(I);
    };
  }, [e, r, t]);
  const P = se(() => {
    !n || t || e == null || e <= 0 || (p.current = !0, h.current != null && (f.current = Math.max(0, h.current - Date.now())), k());
  }, [k, e, n, t]), O = se(() => {
    !n || t || e == null || e <= 0 || (p.current = !1, x(f.current));
  }, [e, n, x, t]), R = r && e != null && e > 0 && !t;
  return {
    visible: c,
    dismiss: M,
    progressRatio: l,
    handlePause: P,
    handleResume: O,
    showProgressBar: R
  };
}
const Ci = {}.hasOwnProperty;
function Ei(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
  if (typeof e != "object")
    return "";
  if (Array.isArray(e))
    return w(...e);
  if (e.toString !== Object.prototype.toString && !e.toString.toString().includes("[native code]"))
    return e.toString();
  let t = "";
  for (const n in e)
    Ci.call(e, n) && e[n] && (t = Lo(t, n));
  return t;
}
function Lo(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function w(...e) {
  return e.reduce(
    (t, n) => Lo(t, Ei(n)),
    ""
  );
}
function Z(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
function at({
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
      className: w("dmc-spinner", r ? `dmc-spinner--${r}` : void 0, t),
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
function Fr({ size: e = "1em", thickness: t = 5, color: n, className: r }) {
  return /* @__PURE__ */ o(
    at,
    {
      className: w("dmc-spinner--mat", r),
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
function Qc({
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
  onClick: _,
  life: h,
  sticky: m = !1,
  loading: p = !1,
  pauseOnHover: M = !1,
  showProgress: k = !1,
  style: x
}) {
  const P = se(() => {
    f == null || f();
  }, [f]), { visible: O, dismiss: R, progressRatio: I, handlePause: F, handleResume: C, showProgressBar: y } = Dr({
    life: h,
    sticky: m,
    pauseOnHover: M,
    showProgress: k,
    onDismiss: P
  });
  if (!O)
    return null;
  const D = c ?? !!l, ue = t ?? null, Q = p ? /* @__PURE__ */ o(Fr, { size: 18, thickness: 4 }) : i || (D ? /* @__PURE__ */ o(Or, { color: n }) : null);
  return /* @__PURE__ */ g(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: w(
        "dmc-alert",
        l ? "dmc-alert--banner" : void 0,
        y ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": n,
      "data-variant": r,
      style: Z(x, _ ? { cursor: "pointer" } : void 0),
      onClick: _,
      onMouseEnter: F,
      onMouseLeave: C,
      children: [
        Q ? /* @__PURE__ */ o("div", { className: "dmc-alert__icon", children: Q }) : null,
        /* @__PURE__ */ g("div", { className: "dmc-alert__body", children: [
          e ? /* @__PURE__ */ o("div", { className: "dmc-alert__title", children: e }) : null,
          ue ? /* @__PURE__ */ o("div", { className: "dmc-alert__description", children: ue }) : null,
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
            children: /* @__PURE__ */ o(Pi, { label: "Закрыть", onClick: () => R() })
          }
        ) : null,
        y ? /* @__PURE__ */ o(
          Ar,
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
function Io({ as: e, to: t }) {
  return t ? "a" : e;
}
const Li = {
  render: Io
}, Ii = rr(Li);
function Ai(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Oi(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function Qn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Jr(e) {
  if (typeof e == "string" || typeof e == "number" || Qn(e))
    return e;
}
function Zr(e) {
  return Qn(e) ? e : void 0;
}
function Di() {
  return Mn(Ii);
}
function Fi(e) {
  const t = e, n = Ie(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function $i(e, t, n, r) {
  return typeof e != "function" ? e : Oi(t) ? (i) => e({ ...i, ...Qn(n) ? n : {} }, r) : e(Qn(n) ? n : {}, r);
}
function Ao(e, t, n) {
  const r = Di(), i = r.render ?? Io, c = {
    ...Ai(r),
    ...t,
    as: i(t)
  }, s = c.as, l = c.children, u = c.if, f = { ...c };
  if (delete f.as, delete f.children, delete f.if, delete f.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const _ = s === void 0 ? e : s;
  if (!_)
    return null;
  const h = { ...f };
  for (const p of ["className", "style"])
    p in f && f[p] && typeof f[p] == "function" && (h[p] = $i(f[p], _, n, f));
  h["aria-labelledby"] && h["aria-labelledby"] === h.id && delete h["aria-labelledby"];
  const m = typeof l == "function" ? l(n) : l;
  if (_ === Po) {
    if (!Nt(m))
      return m;
    const p = m.props ?? {}, M = Jr(
      typeof p.className == "function" ? p.className(n, h.className) : p.className
    ), k = Zr(
      typeof p.style == "function" ? p.style(n, h.style) : p.style
    ), x = Zr(h.style), P = w(M, Jr(h.className)), O = { ...k, ...x }, { className: R, style: I, ...F } = h, C = { ...F };
    return P && (C.className = P), Object.keys(O).length > 0 && (C.style = O), Pr(m, C);
  }
  return Mi(_, h, m);
}
Ao.displayName = "internal/render";
const Ri = "_side_1icj5_1", Bi = {
  side: Ri
}, or = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], zi = /* @__PURE__ */ new Set([
  "base",
  ...or.map((e) => e.key)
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
}, Qr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, eo = {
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
}, Oo = {
  base: "base",
  xs: "xs",
  s: "s",
  m: "m",
  l: "l",
  xl: "xl"
}, Do = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Fo = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), Hi = /* @__PURE__ */ new Set([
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
function to() {
  const e = /* @__PURE__ */ new Set();
  if (typeof window > "u" || typeof window.matchMedia != "function")
    return e;
  for (const t of or)
    window.matchMedia(t.query).matches && e.add(t.key);
  return e;
}
function Ki() {
  const [e, t] = E(to);
  return pe(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const n = or.map((i) => window.matchMedia(i.query)), r = () => {
      const i = to();
      t((c) => c.size === i.size && [...i].every((s) => c.has(s)) ? c : i);
    };
    return n.forEach((i) => i.addEventListener("change", r)), r(), () => {
      n.forEach((i) => i.removeEventListener("change", r));
    };
  }, []), e;
}
function $o(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => zi.has(t));
}
function Wi(e, t) {
  if (!$o(e))
    return e;
  for (const n of or) {
    const r = e[n.key];
    if (t.has(n.key) && r != null)
      return r;
  }
  return e.base;
}
function Hn(e, t) {
  return `var(--dmc-${t ? `${t}-` : ""}${e})`;
}
function Yi(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in Qr)
    return Qr[t];
  if (e === "justify" && t in eo)
    return eo[t];
  if ((e === "bg" || e === "c") && t in tr)
    return Hn(tr[t], n);
  if (t in Oo) {
    if (Do.has(e))
      return Hn("padding", n);
    if (Fo.has(e))
      return Hn("margin", n);
    if (e === "bd")
      return Hn("border-radius", n);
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
    if (e === "bg" && t in tr) {
      if (!n) return Ui[t];
      if (n === "button") return Xi[t];
    }
    if (e === "c" && t in tr) {
      if (!n) return Vi[t];
      if (n === "button") return Gi[t];
    }
    if (t in Oo) {
      if (Do.has(e)) {
        if (!n) return qi[e];
        if (n === "button") return Ji[e];
      }
      if (Fo.has(e)) {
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
  for (const c of Object.keys(er)) {
    if (!(c in e))
      continue;
    const s = Wi(e[c], t), l = ea(c, s, n);
    if (l) {
      i.push(l);
      continue;
    }
    const u = ji(c, s, n);
    u != null && (r[er[c]] = u);
  }
  return { style: r, classNames: i };
}
const na = /* @__PURE__ */ new Set();
function ra(e) {
  const t = e;
  for (const n of Object.keys(er))
    if (n in t && $o(t[n]))
      return !0;
  return !1;
}
function Ro(e, t, n, r, i, c, s) {
  const l = {};
  for (const h of Object.keys(t))
    h in er || (l[h] = t[h]);
  const { style: u, classNames: f } = ta(t, c, s), _ = w(
    typeof l.className == "string" ? l.className : void 0,
    ...f
  );
  return Ao(e ?? "div", {
    ...l,
    className: _ || void 0,
    style: { ...u, ...n },
    children: r,
    ref: i
  });
}
const oa = Ie(function({ as: t, style: n, children: r, prefix: i, ...c }, s) {
  return Ro(t, c, n, r, s, na, i);
}), ia = Ie(function({ as: t, style: n, children: r, prefix: i, ...c }, s) {
  const l = Ki();
  return Ro(t, c, n, r, s, l, i);
}), Le = Ie(function(t, n) {
  return ra(t) ? /* @__PURE__ */ o(ia, { ...t, ref: n }) : /* @__PURE__ */ o(oa, { ...t, ref: n });
});
Le.displayName = "internal/Unstyled";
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
function no(e) {
  return e ? /* @__PURE__ */ o(
    Le,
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
const $r = Fi(function({
  className: t,
  bodyClass: n,
  noPadding: r,
  col: i,
  row: c,
  noWrap: s,
  dense: l,
  square: u,
  size: f,
  align: _,
  justify: h,
  children: m,
  leftSection: p,
  rightSection: M,
  style: k,
  ...x
}, P) {
  const O = sa({ dense: l, size: f, noPadding: r }), R = w(typeof t == "function" ? t({}) : t), I = m ? /* @__PURE__ */ o(
    Le,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: c ? "row" : "column",
      align: _ ?? "start",
      justify: h ?? "center",
      flex: "1 1 auto",
      children: m
    }
  ) : null;
  return /* @__PURE__ */ g(
    Le,
    {
      ...x,
      ref: P,
      d: "flex",
      wrap: s ? "nowrap" : "wrap",
      dir: i ? "column" : void 0,
      pos: "relative",
      p: O.p,
      gap: O.gap,
      fz: O.fz,
      lh: O.lh,
      className: R || void 0,
      style: { borderRadius: u ? 0 : 4, ...k },
      children: [
        no(p),
        I,
        no(M)
      ]
    }
  );
});
$r.displayName = "internal/Sections";
function ca({
  children: e,
  style: t,
  title: n,
  w: r,
  shadow: i = 12,
  as: c = "div",
  ...s
}) {
  return /* @__PURE__ */ g(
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
  leftSection: _,
  rightSection: h,
  type: m = "button",
  style: p,
  onClick: M,
  className: k,
  ...x
}) {
  const { variant: P, color: O } = da(t, n), R = u || l, I = !e && !!_ != !!h, F = I || i === "round", C = (y) => {
    if (R) {
      y.preventDefault();
      return;
    }
    M == null || M(y);
  };
  return /* @__PURE__ */ o(
    Le,
    {
      as: "button",
      type: m,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: F ? 0 : r,
      ...x,
      "data-dmc-size": r,
      "data-color": O,
      className: w(
        "dmc-button",
        `size-${r}`,
        `dmc-button--${P}`,
        i !== "default" ? `dmc-button--${i}` : void 0,
        c ? "dmc-button--block" : void 0,
        s ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        f ? "dmc-button--active" : void 0,
        I ? "dmc-button--icon" : void 0,
        k
      ),
      style: p,
      disabled: R,
      "aria-busy": l || void 0,
      "aria-pressed": f || void 0,
      onClick: C,
      children: /* @__PURE__ */ o(
        $r,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: _,
          rightSection: h,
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
function el({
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
    Le,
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
}, ur = {
  primary: kn.blueLg,
  secondary: kn.blue,
  success: kn.green,
  warning: kn.yellow,
  error: kn.error,
  knob: "#ffffff",
  textSuccess: "#ffffff",
  textWarning: "#ffffff",
  textError: "#ffffff"
}, Rr = {
  light: {
    ...ur,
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
    ...ur,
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
    ...ur,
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
  const t = Rr[e];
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
    lightGrey: Rr.light.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function xa() {
  const e = {};
  for (const t of Object.keys(Rr))
    e[t] = va(ya(t));
  return e;
}
const cn = xa();
var Co;
const tl = ((Co = cn.light) == null ? void 0 : Co.primary) ?? "#2196f3";
var Eo;
const nl = ((Eo = cn.light) == null ? void 0 : Eo.border) ?? "#e2e8f0", _a = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function ka(e) {
  return e && Object.hasOwn(cn, e) ? cn[e] : cn.light;
}
function Bo(e, t) {
  return {
    theme: e.theme,
    setTheme: t,
    colors: ka(e.theme)
  };
}
const zo = () => ({
  theme: "light"
});
let Tt = zo(), an = { controlled: !1 }, Nn = null;
const xr = /* @__PURE__ */ new Set();
let Vn = !1, Sn = 0;
function Xn() {
  Nn = null;
  for (const e of xr)
    e();
}
function Sa(e) {
  var n;
  const t = typeof e == "function" ? e(Tt.theme) : e;
  !an.controlled && Tt.theme !== t && (Tt = { theme: t }, Xn()), (n = an.onThemeChange) == null || n.call(an, t);
}
const wa = (e) => {
  Sa(e);
};
function ro() {
  Tt = zo(), an = { controlled: !1 }, Vn = !1, Nn = null;
}
function oo() {
  return Nn || (Nn = Bo(Tt, wa)), Nn;
}
const ln = {
  subscribe(e) {
    return xr.add(e), () => {
      xr.delete(e);
    };
  },
  getSnapshot() {
    return oo();
  },
  getServerSnapshot() {
    return oo();
  },
  syncController(e) {
    const t = e.theme !== void 0;
    an = {
      controlled: t,
      onThemeChange: e.onThemeChange
    };
    let n = !1;
    t ? (Tt.theme !== e.theme && (Tt = { theme: e.theme }, n = !0), Vn = !0) : Vn || (Tt = { theme: e.defaultTheme ?? "light" }, Vn = !0, n = !0), n && Xn();
  },
  incProvider() {
    Sn += 1;
  },
  decProvider() {
    Sn <= 0 || (Sn -= 1, Sn === 0 && (ro(), Xn()));
  },
  /** Только для unit-тестов. */
  resetForTests() {
    Sn = 0, ro(), Xn();
  }
}, io = 24, Br = 1, Ho = "topRight", Ko = "top", Ta = [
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
function zr() {
  return {
    notification: { placement: Ho },
    message: { placement: Ko, maxCount: Br }
  };
}
function Ma(e, t) {
  return e ?? t.placement ?? Ho;
}
function Ca(e, t) {
  return e ?? t.placement ?? Ko;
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
function ao(e, t) {
  return La(e) ? {} : Ea(e) ? { top: t.top ?? io, bottom: void 0 } : Pa(e) ? { bottom: t.bottom ?? io, top: void 0 } : {};
}
const Ia = [], Aa = [], Oa = [];
let Ke = [], we = [], Be = [], _r = 0, Gn = !1;
const Ft = /* @__PURE__ */ new Map();
let Pe = zr();
const $t = /* @__PURE__ */ new Map(), Qe = /* @__PURE__ */ new Map(), qn = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Set();
function Ee(e) {
  const t = qn.get(e);
  if (t)
    for (const n of t)
      n();
}
function fr() {
  for (const e of kr)
    e();
}
function Hr() {
  return _r += 1, _r;
}
function Bt(e) {
  var t;
  (t = e == null ? void 0 : e.onClose) == null || t.call(e);
}
function Cn(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function mr(e) {
  const t = Ke.find((n) => n._messageId === e);
  t && (Cn(t, $t), Bt(t), Ke = Ke.filter((n) => n._messageId !== e), Ee("notification"));
}
function Kn(e) {
  const t = we.find((n) => n._messageId === e);
  t && (Cn(t, Qe), Bt(t), we = we.filter((n) => n._messageId !== e), Ee("message"));
}
function Da(e) {
  if (!(e != null && e._key))
    return;
  Ft.get(e._key) === e._modalId && Ft.delete(e._key);
}
function pr(e) {
  const t = Be.find((n) => n._modalId === e);
  t && (Da(t), Be = Be.filter((n) => n._modalId !== e), Ee("modal"));
}
function Fa() {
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
      Cn(l, $t), Bt(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  Ke = n;
}
function so() {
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
      Cn(l, Qe), Bt(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  we = n;
}
function $a(e, t) {
  const n = Ma(
    t == null ? void 0 : t.placement,
    Pe.notification
  );
  return {
    ...e,
    _messageId: Hr(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function hr(e, t) {
  const n = Ca(t == null ? void 0 : t.placement, Pe.message);
  return {
    ...e,
    _messageId: Hr(),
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
    return kr.add(e), () => {
      kr.delete(e);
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
    }, fr();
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
    }, fr();
  },
  getNotificationSnapshot() {
    return Ke;
  },
  getMessageSnapshot() {
    return we;
  },
  getModalSnapshot() {
    return Be;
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
      r != null && pr(r);
    }
    const n = {
      ...e,
      _modalId: Hr(),
      _key: t,
      _type: e.type ?? "open",
      _confirmLoading: !1
    };
    return t && Ft.set(t, n._modalId), Be = [...Be, n], Ee("modal"), n._modalId;
  },
  updateModal(e, t) {
    const n = Be.findIndex((c) => c._modalId === e);
    if (n < 0)
      return;
    const r = Be[n], i = { ...r, ...t, _modalId: r._modalId, _key: r._key, _type: r._type };
    Be = [...Be.slice(0, n), i, ...Be.slice(n + 1)], Ee("modal");
  },
  removeModal(e) {
    Be.every((t) => t._modalId !== e) || pr(e);
  },
  destroyModal(e) {
    if (e == null) {
      Be = [], Ft.clear(), Ee("modal");
      return;
    }
    const t = Ft.get(e);
    t != null && pr(t);
  },
  pushNotification(e, t) {
    if (Wn("notification"), t != null && t.key) {
      const r = $t.get(t.key);
      r != null && mr(r);
    }
    const n = $a(e, t);
    return t != null && t.key && $t.set(t.key, n._messageId), Ke = [...Ke, n], Fa(), Ee("notification"), n._messageId;
  },
  removeNotification(e) {
    Ke.every((t) => t._messageId !== e) || mr(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of Ke)
        Bt(n);
      Ke = [], $t.clear(), Ee("notification");
      return;
    }
    const t = $t.get(e);
    t != null && mr(t);
  },
  clearNotifications() {
    Y.destroyNotification();
  },
  replaceMessage(e, t) {
    if (Wn("message"), t != null && t.key) {
      const r = Qe.get(t.key);
      r != null && Kn(r);
      const i = hr(e, t);
      return Qe.set(t.key, i._messageId), we = [...we, i], so(), Ee("message"), i._messageId;
    }
    for (const r of we)
      Cn(r, Qe), Bt(r);
    Qe.clear();
    const n = hr(e, t);
    return we = [n], Ee("message"), n._messageId;
  },
  showMessage(e, t) {
    if (Wn("message"), t != null && t.key) {
      const r = Qe.get(t.key);
      r != null && Kn(r);
    }
    const n = hr(e, t);
    return t != null && t.key && Qe.set(t.key, n._messageId), we = [...we, n], so(), Ee("message"), n._messageId;
  },
  removeMessage(e) {
    we.every((t) => t._messageId !== e) || Kn(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of we)
        Bt(n);
      we = [], Qe.clear(), Ee("message");
      return;
    }
    const t = Qe.get(e);
    t != null && Kn(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    Ke = [], we = [], Be = [], _r = 0, Gn = !1, $t.clear(), Qe.clear(), Ft.clear(), Pe = zr(), Ee("notification"), Ee("message"), Ee("modal"), fr();
  }
};
function Ra() {
  const e = se(
    (r) => Y.subscribe("notification", r),
    []
  ), t = se(() => Y.getNotificationSnapshot(), []), n = se(() => Ia, []);
  return Ht(e, t, n);
}
function Ba() {
  const e = se(
    (r) => Y.subscribe("message", r),
    []
  ), t = se(() => Y.getMessageSnapshot(), []), n = se(() => Aa, []);
  return Ht(e, t, n);
}
function za() {
  const e = se(
    (r) => Y.subscribe("modal", r),
    []
  ), t = se(() => Y.getModalSnapshot(), []), n = se(() => Oa, []);
  return Ht(e, t, n);
}
const Ha = zr();
function Ka() {
  const e = se(
    (r) => Y.subscribeConfig(r),
    []
  ), t = se(() => Y.getConfigSnapshot(), []), n = se(() => Ha, []);
  return Ht(e, t, n);
}
const Wo = rr(null);
function Yo() {
  return Mn(Wo);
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
  showProgress: _ = !1,
  style: h,
  _messageId: m
}) {
  const p = Yo(), M = se(() => {
    m != null && (p == null || p.remove(m)), l == null || l();
  }, [m, l, p]), { visible: k, progressRatio: x, handlePause: P, handleResume: O, showProgressBar: R } = Dr({
    life: c,
    sticky: s,
    pauseOnHover: f,
    showProgress: _,
    onDismiss: M
  });
  if (!k)
    return null;
  const I = r ?? (n == null && !i), F = i ? /* @__PURE__ */ o(Fr, { size: 18, thickness: 4 }) : n || (I ? /* @__PURE__ */ o(Or, { color: t }) : null);
  return /* @__PURE__ */ g(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: w("dmc-message", R ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: Z(h, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: P,
      onMouseLeave: O,
      children: [
        F ? /* @__PURE__ */ o("div", { className: "dmc-message__icon", children: F }) : null,
        /* @__PURE__ */ o("div", { className: "dmc-message__content", children: e }),
        R ? /* @__PURE__ */ o(
          Ar,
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
  return /* @__PURE__ */ g("header", { className: "dmc-ui-modal-header", style: Z(void 0, i), children: [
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
function rl({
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
  style: _,
  layoutStyle: h,
  rootStyle: m,
  usePortal: p = !0,
  closeOnBackdrop: M = !0
}) {
  const { theme: k } = ir(), [x, P] = E(!1);
  if (pe(() => {
    if (!e) {
      P(!1);
      return;
    }
    const C = requestAnimationFrame(() => P(!0));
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
  const O = (C) => {
    M && t && C.target === C.currentTarget && t();
  }, R = c ?? s, I = Number.isInteger(Number(n)) && Number(n) >= 0 && Number(n) <= 5 ? Number(n) : 2, F = /* @__PURE__ */ o(
    "div",
    {
      className: "dmc-ui-modal-background",
      "data-animation-background": I,
      onClick: O,
      children: /* @__PURE__ */ o(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": i,
          className: "dmc-ui-drawer",
          "data-dmc-theme": k,
          "data-entered": x ? "true" : "false",
          style: Z(f != null ? { width: f } : void 0, m),
          children: /* @__PURE__ */ g("div", { className: "dmc-ui-drawer-layout", style: h, children: [
            /* @__PURE__ */ g("section", { className: "dmc-ui-drawer-body", style: _, "aria-labelledby": i, children: [
              r ? /* @__PURE__ */ o(Ya, { title: r, titleId: i, toolbar: R }) : null,
              l
            ] }),
            u ? /* @__PURE__ */ o("div", { className: "dmc-ui-drawer-footer", children: u }) : null
          ] })
        }
      )
    }
  );
  return p ? Ir(F, document.body) : F;
}
let Rt = null, co = !1;
function Ua(e) {
  return typeof window > "u" ? !1 : e.x >= 0 && e.y >= 0 && e.x <= window.innerWidth && e.y <= window.innerHeight;
}
function Va() {
  return typeof window > "u" ? { x: 0, y: 0 } : { x: window.innerWidth / 2, y: 0 };
}
function Xa(e) {
  Rt = { x: e.clientX, y: e.clientY };
}
function Ga(e) {
  Rt = { x: e.clientX, y: e.clientY };
}
function qa(e) {
  e.relatedTarget == null && (Rt = null);
}
function Kr() {
  co || typeof window > "u" || (co = !0, window.addEventListener("pointerdown", Xa, !0), window.addEventListener("pointermove", Ga, !0), document.addEventListener("pointerout", qa, !0));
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
  Kr();
  const t = Za(e);
  return t || (Rt && Ua(Rt) ? { x: Rt.x, y: Rt.y } : Va());
}
function es(e, t) {
  return {
    x: t.x - (e.left + e.width / 2),
    y: t.y - (e.top + e.height / 2)
  };
}
const ts = 400;
Kr();
const gr = [
  "n",
  "s",
  "e",
  "w",
  "ne",
  "nw",
  "se",
  "sw"
], lo = 280, Sr = 160;
function ns(e) {
  return e ? e === !0 ? [...gr] : typeof e == "string" ? gr.includes(e) ? [e] : [] : e.filter((t) => gr.includes(t)) : [];
}
function uo(e, t) {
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
function nr(e, t, n) {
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
  return /* @__PURE__ */ g("div", { className: "dmc-modal-footer", children: [
    f ? /* @__PURE__ */ o(He, { variant: "outline", onClick: () => {
      var h;
      (h = r ?? i) == null || h();
    }, disabled: u, children: l }) : null,
    n ? /* @__PURE__ */ o(He, { variant: "outline", color: "primary", onClick: n, loading: u, children: s }) : null,
    t ? /* @__PURE__ */ o(He, { onClick: t, loading: u, children: c }) : null
  ] });
}
function is(e, t, n, r) {
  let { left: i, top: c, width: s, height: l } = e;
  return t.includes("e") && (s = Math.max(lo, e.width + n)), t.includes("s") && (l = Math.max(Sr, e.height + r)), t.includes("w") && (s = Math.max(lo, e.width - n), i = e.left + (e.width - s)), t.includes("n") && (l = Math.max(Sr, e.height - r), c = e.top + (e.height - l)), i = nr(i, 0, Math.max(0, window.innerWidth - s)), c = nr(c, 0, Math.max(0, window.innerHeight - l)), { left: i, top: c, width: s, height: l };
}
function fo(e, t) {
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
  applyText: _,
  cancelText: h,
  confirmLoading: m = !1,
  width: p = 520,
  height: M,
  centered: k = !0,
  mask: x = !0,
  maskClosable: P = !0,
  keyboard: O = !0,
  destroyOnClose: R = !1,
  zIndex: I = 1e3,
  resize: F = !1,
  draggable: C = !1,
  anchor: y,
  style: D,
  bodyStyle: ue,
  maskStyle: Q,
  wrapStyle: ne,
  closable: te = !0
}) {
  const ce = Kt(), j = r ?? ce, ye = ae(null), G = ae({ x: 0, y: 0 }), ve = ae(e), [xe, ke] = E(!1), [z, he] = E(!1), [le, Me] = E(!1), [ge, Se] = E({}), [fe, be] = E(null), Ce = ae(null), S = ns(F), U = e || z || le || !e && xe;
  if (pe(() => {
    Kr();
  }, []), et(() => {
    e ? (G.current = Qa(y), Me(!1), he(!1), ke(!1), be(null)) : ve.current && Me(!0), ve.current = e;
  }, [e, y]), et(() => {
    if (!e || z || le)
      return;
    const v = ye.current;
    if (!v)
      return;
    v.style.transition = "none", v.style.transform = "none", v.style.opacity = "0", v.offsetWidth;
    const X = fo(v, G.current), J = String(X["--dmc-modal-dx"] ?? "0px"), oe = String(X["--dmc-modal-dy"] ?? "0px");
    v.style.setProperty("--dmc-modal-dx", J), v.style.setProperty("--dmc-modal-dy", oe), Se(X), v.style.transform = `translate(${J}, ${oe}) scale(0.05)`, v.style.opacity = "0", v.offsetWidth, v.style.transition = "";
    let Ne = 0;
    const De = requestAnimationFrame(() => {
      Ne = requestAnimationFrame(() => {
        v.style.transform = "", v.style.opacity = "", ke(!0);
      });
    });
    return () => {
      cancelAnimationFrame(De), cancelAnimationFrame(Ne);
    };
  }, [e, z, le, p, M, k]), et(() => {
    if (!le)
      return;
    if (!xe) {
      Me(!1), he(!1), ke(!1), be(null);
      return;
    }
    const v = ye.current;
    if (v && fe != null) {
      const X = v.style.transform, J = v.style.transition;
      v.style.transition = "none", v.style.transform = "none", v.offsetWidth;
      const oe = fo(v, G.current);
      v.style.transform = X, v.style.transition = J;
      const Ne = String(oe["--dmc-modal-dx"] ?? "0px"), De = String(oe["--dmc-modal-dy"] ?? "0px");
      v.style.setProperty("--dmc-modal-dx", Ne), v.style.setProperty("--dmc-modal-dy", De), Se(oe), v.offsetWidth;
    } else v && v.offsetWidth;
    ke(!1), he(!0), Me(!1);
  }, [le, xe, fe]), pe(() => {
    if (!z)
      return;
    const v = window.setTimeout(() => {
      he(!1), be(null);
    }, ts + 50);
    return () => window.clearTimeout(v);
  }, [z]), pe(() => {
    if (!U)
      return;
    const v = document.body.style.overflow, X = document.body.style.paddingRight, J = window.innerWidth - document.documentElement.clientWidth;
    return document.body.style.overflow = "hidden", J > 0 && (document.body.style.paddingRight = `${J}px`), () => {
      document.body.style.overflow = v, document.body.style.paddingRight = X;
    };
  }, [U]), pe(() => {
    if (!e || !O || !t)
      return;
    const v = (X) => {
      X.key === "Escape" && t();
    };
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, [e, O, t]), pe(() => {
    const v = (J) => {
      const oe = Ce.current;
      if (!oe)
        return;
      const Ne = J.clientX - oe.startX, De = J.clientY - oe.startY;
      if (oe.kind === "drag") {
        const nt = {
          ...oe.origin,
          left: nr(oe.origin.left + Ne, 0, Math.max(0, window.innerWidth - oe.origin.width)),
          top: nr(oe.origin.top + De, 0, Math.max(0, window.innerHeight - oe.origin.height))
        };
        be(nt);
        return;
      }
      be(is(oe.origin, oe.edge, Ne, De));
    }, X = () => {
      Ce.current = null;
    };
    return window.addEventListener("pointermove", v), window.addEventListener("pointerup", X), () => {
      window.removeEventListener("pointermove", v), window.removeEventListener("pointerup", X);
    };
  }, []), !U && R || typeof document > "u")
    return null;
  const q = !U, We = () => {
    z && (he(!1), be(null));
  }, Ae = (v) => {
    v.target === v.currentTarget && (v.propertyName !== "transform" && v.propertyName !== "opacity" || !e && z && We());
  }, A = () => {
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
    const J = fe ?? A();
    J && (v.preventDefault(), Ce.current = {
      kind: "drag",
      startX: v.clientX,
      startY: v.clientY,
      origin: J
    }, be(J));
  }, ee = (v) => (X) => {
    if (X.button !== 0 || !e || z)
      return;
    const J = fe ?? A();
    J && (X.preventDefault(), X.stopPropagation(), Ce.current = {
      kind: "resize",
      edge: v,
      startX: X.clientX,
      startY: X.clientY,
      origin: J
    }, be(J));
  }, Ge = () => {
    P && t && e && !z && t();
  }, re = (v) => {
    v.stopPropagation();
  }, Ye = c === void 0 ? os({
    onSave: s,
    onApply: l,
    onCancel: u,
    onClose: t,
    okText: f,
    applyText: _,
    cancelText: h,
    confirmLoading: m
  }) : null, Mt = c === void 0 ? Ye : c, st = fe != null, tt = xe && !z, Te = Z(
    st ? {
      position: "fixed",
      left: fe.left,
      top: fe.top,
      width: fe.width,
      height: fe.height,
      margin: 0
    } : {
      width: uo(p, 520),
      height: M != null ? uo(M, rs(M, Sr)) : void 0
    },
    ge,
    D
  ), Oe = /* @__PURE__ */ g(
    "div",
    {
      className: "dmc-modal-root",
      style: Z({ zIndex: I }, q && { display: "none" }),
      "aria-hidden": q || void 0,
      children: [
        x ? /* @__PURE__ */ o(
          "div",
          {
            className: w("dmc-modal-mask", tt ? "dmc-modal-mask--visible" : void 0),
            style: Q,
            onClick: Ge
          }
        ) : null,
        /* @__PURE__ */ o(
          "div",
          {
            className: w(
              "dmc-modal-wrap",
              k && !st ? "dmc-modal-wrap--centered" : void 0
            ),
            style: ne,
            onClick: x ? Ge : void 0,
            children: /* @__PURE__ */ g(
              "div",
              {
                ref: ye,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": n != null ? j : void 0,
                className: w("dmc-modal-panel", tt ? "dmc-modal-panel--visible" : void 0),
                onClick: re,
                onTransitionEnd: Ae,
                style: Te,
                children: [
                  n != null || te ? /* @__PURE__ */ g(
                    "div",
                    {
                      className: w("dmc-modal-header", C ? "dmc-modal-header--draggable" : void 0),
                      onPointerDown: Xe,
                      children: [
                        n != null ? /* @__PURE__ */ o("h2", { id: j, className: "dmc-modal-title", children: n }) : /* @__PURE__ */ o("span", {}),
                        te && t ? /* @__PURE__ */ o(ja, { onClick: t }) : null
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ o("div", { className: "dmc-modal-body", style: ue, children: i }),
                  Mt,
                  S.map((v) => /* @__PURE__ */ o(
                    "div",
                    {
                      className: w("dmc-modal-resize", `dmc-modal-resize--${v}`),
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
  return Ir(Oe, document.body);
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
    Y.removeModal(e._modalId);
  }, f = async () => {
    if (!e.onOk) {
      u();
      return;
    }
    try {
      const m = e.onOk();
      m && typeof m.then == "function" && (n(!0), Y.updateModal(e._modalId, { _confirmLoading: !0 }), await m), u();
    } catch {
      n(!1), Y.updateModal(e._modalId, { _confirmLoading: !1 });
    }
  }, _ = () => {
    var m;
    (m = e.onCancel) == null || m.call(e), u();
  }, h = /* @__PURE__ */ o("div", { className: "dmc-modal-footer", children: /* @__PURE__ */ o(He, { onClick: f, loading: t, children: s }) });
  return /* @__PURE__ */ o(
    as,
    {
      open: !0,
      title: c,
      onClose: _,
      width: e.width,
      maskClosable: e.maskClosable ?? !0,
      keyboard: e.keyboard ?? !0,
      zIndex: e.zIndex ?? 1e3,
      destroyOnClose: !0,
      closable: !0,
      resize: !1,
      draggable: !1,
      confirmLoading: t,
      footer: r ? void 0 : h,
      onSave: r ? f : void 0,
      onCancel: r ? _ : void 0,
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
      className: w("dmc-feedback-close-btn", n),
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
  onClose: _,
  onClick: h,
  pauseOnHover: m = !1,
  showProgress: p = !1,
  style: M,
  _messageId: k
}) {
  const x = Yo(), P = se(() => {
    k != null && (x == null || x.remove(k)), _ == null || _();
  }, [k, _, x]), { visible: O, dismiss: R, progressRatio: I, handlePause: F, handleResume: C, showProgressBar: y } = Dr({
    life: u,
    sticky: f,
    pauseOnHover: m,
    showProgress: p,
    onDismiss: P
  });
  if (!O)
    return null;
  const D = c ?? (i == null && !l), ue = s || k != null && x != null, Q = l ? /* @__PURE__ */ o(Fr, { size: 18, thickness: 4 }) : i || (D ? /* @__PURE__ */ o(Or, { color: r }) : null);
  return /* @__PURE__ */ g(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: w(
        "dmc-notification",
        y ? "dmc-notification--with-progress" : void 0
      ),
      "data-color": r,
      style: Z(M, h ? { cursor: "pointer" } : void 0),
      onClick: h,
      onMouseEnter: F,
      onMouseLeave: C,
      children: [
        Q ? /* @__PURE__ */ o("div", { className: "dmc-notification__icon", children: Q }) : null,
        /* @__PURE__ */ g("div", { className: "dmc-notification__body", children: [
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
        ue ? /* @__PURE__ */ o(
          "div",
          {
            className: "dmc-notification__close",
            onClick: (ne) => {
              ne.stopPropagation();
            },
            children: /* @__PURE__ */ o(ds, { label: "Закрыть", onClick: () => R() })
          }
        ) : null,
        y ? /* @__PURE__ */ o(
          Ar,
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
function fs(e) {
  const { _messageId: t, _placement: n, _key: r, ...i } = e;
  return { ...i, _messageId: t };
}
function ms(e) {
  const { _messageId: t, _placement: n, _key: r, ...i } = e;
  return { ...i, _messageId: t };
}
function mo({
  channel: e,
  placement: t,
  items: n,
  remove: r,
  offsetStyle: i
}) {
  const c = ot(() => ({ remove: r }), [r]);
  if (n.length === 0)
    return null;
  const s = e === "message" ? `dmc-feedback-host--message-${t}` : `dmc-feedback-host--${t}`;
  return /* @__PURE__ */ o(
    "div",
    {
      className: w(
        "dmc-feedback-host",
        e === "notification" ? "dmc-feedback-host--notification" : "dmc-feedback-host--message",
        s,
        t === "bottom" || t === "bottomLeft" || t === "bottomRight" ? "dmc-feedback-host--from-bottom" : void 0
      ),
      style: i,
      "aria-live": "polite",
      children: /* @__PURE__ */ o(Wo.Provider, { value: c, children: e === "message" ? n.map((u) => /* @__PURE__ */ o(Wa, { ...fs(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ o(us, { ...ms(u) }, u._messageId)) })
    }
  );
}
function ps() {
  const e = Ra(), t = Ba(), n = Ka();
  return et(() => (Y.setHostReady(!0), () => {
    Y.setHostReady(!1);
  }), []), /* @__PURE__ */ g(zt, { children: [
    Ta.map((r) => /* @__PURE__ */ o(
      mo,
      {
        channel: "notification",
        placement: r,
        items: e.filter((i) => i._placement === r),
        remove: (i) => Y.removeNotification(i),
        offsetStyle: ao(r, n.notification)
      },
      `notification-${r}`
    )),
    Na.map((r) => /* @__PURE__ */ o(
      mo,
      {
        channel: "message",
        placement: r,
        items: t.filter((i) => i._placement === r),
        remove: (i) => Y.removeMessage(i),
        offsetStyle: ao(r, n.message)
      },
      `message-${r}`
    )),
    /* @__PURE__ */ o(ls, {})
  ] });
}
const wr = rr(null), hs = () => () => {
};
function ir() {
  const e = Mn(wr), t = Ht(
    e === null ? ln.subscribe : hs,
    ln.getSnapshot,
    ln.getServerSnapshot
  );
  return e ?? t;
}
const gs = ["light", "dark", "gray"];
function ol({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light"
}) {
  const c = Mn(wr) === null, s = t !== void 0, [l, u] = E(r), f = s ? t : l, _ = ae(f);
  _.current = f;
  const h = ae(s);
  h.current = s;
  const m = ae(n);
  m.current = n;
  const p = se((k) => {
    var P;
    const x = typeof k == "function" ? k(_.current) : k;
    h.current || (_.current = x, u(x)), (P = m.current) == null || P.call(m, x);
  }, []), M = ot(
    () => Bo({ theme: f }, p),
    [f, p]
  );
  return et(() => {
    if (!c || typeof document > "u")
      return;
    const { classList: k } = document.documentElement;
    for (const x of gs)
      x !== f && k.remove(x);
    k.add(f);
  }, [c, f]), et(() => {
    c && ln.syncController({
      theme: f,
      onThemeChange: p
    });
  }, [c, f, p]), et(() => {
    if (c)
      return ln.incProvider(), () => {
        ln.decProvider();
      };
  }, [c]), /* @__PURE__ */ o(wr.Provider, { value: M, children: /* @__PURE__ */ g("div", { className: "dmc-ui-root", "data-dmc-theme": f, children: [
    e,
    /* @__PURE__ */ o(ps, {})
  ] }) });
}
const ar = ["xs", "s", "m", "l", "xl"], sr = {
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
function wn(e) {
  const t = bs();
  for (const n of ar)
    t[n] = e(sr[n]);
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
const il = {
  spacing: wn((e) => e.spacing),
  padding: wn((e) => e.padding),
  margin: wn((e) => e.margin),
  radius: wn((e) => e.borderRadius),
  fontSize: wn((e) => e.fontSize)
}, al = ar.reduce(
  (e, t) => (e[t] = ys(sr[t]), e),
  {}
);
function $e(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const Re = sr.m, sl = {
  controlMinHeight: $e(Re.controlMinHeight),
  controlPaddingY: $e(Re.controlPaddingY),
  controlPaddingX: $e(Re.controlPaddingX),
  controlFontSize: $e(Re.controlFontSize),
  captionFontSize: $e(Re.captionFontSize),
  chipPaddingY: $e(Re.chipPaddingY),
  chipPaddingX: $e(Re.chipPaddingX),
  chipMinHeight: $e(Re.chipMinHeight),
  groupGap: $e(Re.gap),
  toggleTrackW: $e(Re.toggleTrackW),
  toggleTrackH: $e(Re.toggleTrackH),
  toggleKnob: $e(Re.toggleKnob),
  toggleKnobTranslate: $e(Re.toggleKnobTranslate),
  iconSize: $e(Re.iconSize)
}, jo = ar.reduce(
  (e, t) => (e[t] = Number.parseFloat(sr[t].fontScale) || 1, e),
  {}
);
function it(e) {
  return ar.includes(e ?? "") ? e : "m";
}
function cl(e) {
  return jo[it(e)];
}
function ll(e, t) {
  return Math.round(e * jo[it(t)]);
}
const dl = cn.light;
function ul({
  title: e,
  children: t,
  size: n,
  style: r,
  ...i
}) {
  const c = it(n);
  return /* @__PURE__ */ g(
    "div",
    {
      className: w("dmc-ui-container-border-title", `size-${c}`),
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
const po = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function vs(e) {
  return `(max-width: ${e in po ? po[e] : e})`;
}
function wt(e, t) {
  return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
function dn(e, t) {
  const n = e[t];
  return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
}
function br(e) {
  return !!e && !e.startsWith(".");
}
function yr(e, t) {
  return {
    field: e.field,
    header: e.header ?? e.field,
    source: e,
    segmentId: t
  };
}
function xs(e) {
  return Uo(e).flatMap((t) => t.leaves);
}
function Uo(e) {
  const t = [];
  return e.forEach((n, r) => {
    const i = n.nested.filter((s) => br(s.field)), c = n.nested.filter((s) => !br(s.field));
    if (i.length > 0) {
      const s = n.field ?? `group:${r}:${wt(n.header, String(r))}`;
      t.push({
        id: s,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: i.map((l) => yr(l, s)),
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
        leaves: [yr(n, n.field)],
        subheaders: c.map((s) => s.header ?? s.field ?? "")
      });
      return;
    }
    br(n.field) && t.push({
      id: n.field,
      kind: "leaf",
      header: n.header ?? n.field,
      source: n,
      leaves: [yr(n, n.field)],
      subheaders: []
    });
  }), t;
}
function Jn(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function ho(e, t, n) {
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
function Vo(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function ws(e) {
  return Vo(e).reduce((t, n) => t + Jn(n), 0);
}
const Xo = 80;
function Ts(e, t, n, r = Xo) {
  const i = e - r, c = t - r, s = Math.max(-i, Math.min(n, c));
  return {
    width: e + s,
    nextWidth: t - s
  };
}
const Go = "dmc-data-table-column";
function Wr(e) {
  return null;
}
Wr.displayName = Go;
function qo(e) {
  const t = [];
  return Lr.forEach(e, (n) => {
    if (!Nt(n) || n.type.displayName !== Go && n.type !== Wr) return;
    const i = n.props;
    t.push({ ...i, nested: qo(i.children) });
  }), t;
}
function go(e) {
  return /[",\n;]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
}
function Ns(e, t) {
  const n = t.map((i) => go(wt(i.header, i.field))).join(","), r = e.map((i) => t.map((c) => go(dn(i, c.field))).join(","));
  return [n, ...r].join(`
`);
}
function Yn(e) {
  return e && Jo(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function Jo(e) {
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
  if (i === "compare" && Jo(r)) {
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
      (c) => Cs(dn(i.row, c.field), i.row, c, n[c.field])
    )
  );
}
function Tr(e, t, n = 0) {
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
    nodes: Tr(l, i, n + 1),
    groupLevel: n,
    expandKey: `${r}:${s}`,
    label: s
  }));
}
function sn(e) {
  return e.flatMap((t) => t.isParent ? sn(t.nodes) : [t]);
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
function fl(e, t, n = "start", r = "grouped") {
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
function Rs(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, i) => {
    for (const c of t) {
      const s = $s(dn(r.row, c.key), dn(i.row, c.key));
      if (s !== 0) return c.descending ? -s : s;
    }
    return 0;
  }), n;
}
function Bs(e, t, n) {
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
function nn(e, t, n) {
  if (!e) return n;
  const r = e.getItem(t);
  return r ?? n;
}
function Zo(e) {
  if (e === "center") return "dmc-markup-table__align-center";
  if (e === "end") return "dmc-markup-table__align-end";
}
const Hs = Ie(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ o("div", { ref: r, ...n, children: t });
}), Ks = Ie(
  function({ className: t, children: n, ...r }, i) {
    return /* @__PURE__ */ o("caption", { ref: i, className: w("dmc-markup-table__caption", t), ...r, children: n });
  }
), Ws = Ie(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("span", { ref: i, className: w("dmc-markup-table__cell-title", t), ...r, children: n });
}), Ys = Ie(function({ className: t, children: n, bg: r, c: i, style: c, ...s }, l) {
  return /* @__PURE__ */ o(
    Le,
    {
      ...s,
      as: "table",
      ref: l,
      className: w("dmc-markup-table__table", t),
      bg: r,
      c: i,
      style: c,
      children: n
    }
  );
}), js = Ie(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ o("col", { ref: r, className: w("dmc-markup-table__col", t), ...n });
}), Us = Ie(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("thead", { ref: i, className: w("dmc-markup-table__thead", t), ...r, children: n });
}), Vs = Ie(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("tbody", { ref: i, className: w("dmc-markup-table__tbody", t), ...r, children: n });
}), Xs = Ie(function({ className: t, children: n, ...r }, i) {
  return /* @__PURE__ */ o("tfoot", { ref: i, className: w("dmc-markup-table__tfoot", t), ...r, children: n });
}), Gs = Ie(function({ className: t, children: n, bg: r, c: i, style: c, ...s }, l) {
  return /* @__PURE__ */ o(
    Le,
    {
      ...s,
      as: "tr",
      ref: l,
      className: w("dmc-markup-table__tr", t),
      bg: r,
      c: i,
      style: c,
      children: n
    }
  );
}), qs = Ie(
  function({ className: t, align: n, children: r, bg: i, c, style: s, ...l }, u) {
    return /* @__PURE__ */ o(
      Le,
      {
        ...l,
        as: "th",
        ref: u,
        className: w("dmc-markup-table__th", Zo(n), t),
        bg: i,
        c,
        style: Z(s),
        children: r
      }
    );
  }
), Js = Ie(
  function({ className: t, align: n, children: r, bg: i, c, style: s, ...l }, u) {
    return /* @__PURE__ */ o(
      Le,
      {
        ...l,
        as: "td",
        ref: u,
        className: w("dmc-markup-table__td", Zo(n), t),
        bg: i,
        c,
        style: Z(s),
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
  layout: _ = "fixed",
  stickyHeader: h = !1,
  style: m,
  className: p,
  ...M
}) {
  const k = typeof h == "object" ? h.top : 0, x = Zs(c, s, l, u);
  return /* @__PURE__ */ o(
    "div",
    {
      ...M,
      className: w(
        "dmc-markup-table",
        n ? "dmc-markup-table--striped" : void 0,
        r ? "dmc-markup-table--hover" : void 0,
        i ? "dmc-markup-table--dense" : void 0,
        x.row ? "dmc-markup-table--row-border" : void 0,
        x.col ? "dmc-markup-table--col-border" : void 0,
        x.outer ? "dmc-markup-table--border" : void 0,
        f ? "dmc-markup-table--show-title" : void 0,
        `size-${it(t)}`,
        p
      ),
      "data-dmc-size": it(t),
      "data-layout": _,
      "data-sticky": h ? "true" : void 0,
      style: Z(
        h ? { "--dmc-markup-sticky-top": `${k}px` } : void 0,
        m
      ),
      children: e
    }
  );
}
N.Container = Hs;
N.Table = Ys;
N.Caption = Ks;
N.CellTitle = Ws;
N.Col = js;
N.Thead = Us;
N.Tbody = Vs;
N.Tfoot = Xs;
N.Tr = Gs;
N.Th = qs;
N.Td = Js;
const Qo = {
  text: "text",
  number: "number",
  key: "number"
}, Qs = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function ec(e) {
  return Object.hasOwn(Qo, e) ? e : "text";
}
function bo(e) {
  return {
    target: { value: e },
    currentTarget: { value: e }
  };
}
function yo(e, t = 0) {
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
function vo({ digit: e, disabled: t, onPress: n, wide: r }) {
  const [i, c] = E(!1), s = () => c(!1);
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: w("dmc-input__keypad-btn", r ? "dmc-input__keypad-btn--wide" : void 0),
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
  return /* @__PURE__ */ g(
    "div",
    {
      className: w(
        "dmc-input__keypad",
        n === "top" ? "dmc-input__keypad--above" : void 0
      ),
      "data-placement": n,
      role: "group",
      "aria-label": "Цифровая клавиатура",
      children: [
        Qs.flatMap(
          (r, i) => r.map((c) => /* @__PURE__ */ o(
            vo,
            {
              digit: c,
              disabled: e,
              onPress: t
            },
            `${i}-${c}`
          ))
        ),
        /* @__PURE__ */ o(vo, { digit: "0", disabled: e, onPress: t, wide: !0 })
      ]
    }
  );
}
function ac(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : oc;
  return window.innerHeight - t.bottom >= r + rc ? "bottom" : "top";
}
function xo({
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
  id: _,
  style: h,
  inputStyle: m,
  className: p,
  size: M,
  min: k = 0,
  max: x,
  step: P = 1,
  wheel: O = !1,
  error: R = !1,
  msg: I,
  hint: F,
  hideHint: C = !1,
  hideMessage: y = !1,
  leftSection: D,
  rightSection: ue,
  before: Q,
  after: ne,
  color: te,
  outline: ce = !1,
  filled: j = !1,
  underlined: ye = !1,
  square: G = !1,
  stackLabel: ve = !1,
  dense: xe = !1,
  "aria-label": ke
}) {
  const z = Kt(), he = _ ?? z, le = ae(null), Me = ae(null), [ge, Se] = E(!1), [fe, be] = E("bottom"), Ce = it(M), S = ec(e), U = Qo[S], q = n !== void 0, [We, Ae] = E(r ?? ""), A = q ? n ?? "" : We, Xe = String(A), ee = Xe.length > 0, Ge = !!t && (ve || ge || ee), re = !!(R && I), Ye = !!F && !C && !re, Mt = !y && (re || !!(F && !C)), st = `${he}-error`, tt = `${he}-hint`, Te = [Ye ? tt : null, re ? st : null].filter(Boolean).join(" ") || void 0, Oe = s || l, v = (_e) => {
    q || Ae(_e.target.value), i == null || i(_e);
  }, X = (_e) => {
    q || Ae(_e), i == null || i(bo(_e));
  }, J = (_e) => {
    Oe || X(`${Xe}${_e}`);
  }, oe = k == null || k === "" ? void 0 : Number(k), Ne = x == null || x === "" ? void 0 : Number(x), De = Number.isFinite(P) && P > 0 ? P : 1, nt = O && !Oe && (S === "number" || S === "key"), Yt = ae({
    enabled: nt,
    focused: ge,
    currentValue: A,
    stepValue: De,
    minBound: oe,
    maxBound: Ne,
    isControlled: q,
    onChange: i
  });
  Yt.current = {
    enabled: nt,
    focused: ge,
    currentValue: A,
    stepValue: De,
    minBound: oe,
    maxBound: Ne,
    isControlled: q,
    onChange: i
  }, pe(() => {
    const _e = le.current;
    if (!_e || !O)
      return;
    const je = (lt) => {
      var qe;
      const de = Yt.current;
      if (!de.enabled || !de.focused)
        return;
      lt.preventDefault();
      const dt = lt.deltaY < 0 ? 1 : lt.deltaY > 0 ? -1 : 0;
      if (dt === 0)
        return;
      const yt = yo(de.currentValue, yo(de.minBound ?? 0)), mn = tc(yt + dt * de.stepValue, de.minBound, de.maxBound), Ut = nc(mn, de.stepValue);
      de.isControlled || Ae(Ut), (qe = de.onChange) == null || qe.call(de, bo(Ut));
    };
    return _e.addEventListener("wheel", je, { passive: !1 }), () => {
      _e.removeEventListener("wheel", je);
    };
  }, [O]);
  const un = U === "number" ? {
    min: k,
    step: De,
    ...x != null ? { max: x } : {}
  } : {}, Ct = w(
    "dmc-input",
    te ? `dmc-input--${te}` : void 0,
    ce ? "dmc-input--outline" : void 0,
    j ? "dmc-input--filled" : void 0,
    ye ? "dmc-input--underlined" : void 0,
    G ? "dmc-input--square" : void 0,
    ve ? "dmc-input--stack-label" : void 0,
    xe ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    R ? "dmc-input--error" : void 0,
    S === "key" ? "dmc-input--key" : void 0,
    p
  ), jt = /* @__PURE__ */ g(
    $r,
    {
      className: w(
        "dmc-input__field",
        D ? "dmc-input__field--with-left" : void 0,
        ue ? "dmc-input__field--with-right" : void 0
      ),
      noWrap: !0,
      noPadding: !0,
      square: G,
      align: "center",
      justify: "start",
      bodyClass: "dmc-input__control",
      leftSection: D ? /* @__PURE__ */ o("span", { className: "dmc-input__section", children: D }) : void 0,
      rightSection: ue ? /* @__PURE__ */ o("span", { className: "dmc-input__section", children: ue }) : void 0,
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
            ref: le,
            id: he,
            className: "dmc-input__native",
            type: U,
            name: f,
            ...un,
            value: A,
            disabled: s,
            readOnly: l,
            required: u || void 0,
            placeholder: c || " ",
            "aria-label": t ? void 0 : ke || void 0,
            "aria-invalid": R || void 0,
            "aria-describedby": Te,
            style: Z(
              m
            ),
            onChange: v,
            onFocus: () => Se(!0),
            onBlur: () => Se(!1)
          }
        ),
        t ? /* @__PURE__ */ g(
          "label",
          {
            htmlFor: he,
            className: w("dmc-input__label", Ge ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ o("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), fn = Mt ? /* @__PURE__ */ g(
    "div",
    {
      className: w(
        "dmc-input__messages",
        re ? "dmc-input__messages--error" : void 0,
        Ye ? "dmc-input__messages--hint" : void 0
      ),
      role: re ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        F && !C ? /* @__PURE__ */ o("span", { id: tt, className: "dmc-input__hint", children: F }) : null,
        re ? /* @__PURE__ */ o("span", { id: st, className: "dmc-input__error", children: I }) : null
      ]
    }
  ) : null, rt = /* @__PURE__ */ g(zt, { children: [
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
      className: w(Ct, `size-${Ce}`),
      "data-dmc-size": Ce,
      style: Z(S === "key" ? void 0 : h),
      children: rt
    }
  ), ct = S === "key" && ge && !Oe;
  return et(() => {
    if (!ct) {
      be("bottom");
      return;
    }
    const _e = Me.current;
    if (!_e) return;
    let je = 0;
    const lt = () => {
      je = 0;
      const dt = ac(_e);
      be((yt) => yt === dt ? yt : dt);
    }, de = () => {
      je || (je = window.requestAnimationFrame(lt));
    };
    return de(), window.addEventListener("resize", de), window.addEventListener("scroll", de, !0), () => {
      je && window.cancelAnimationFrame(je), window.removeEventListener("resize", de), window.removeEventListener("scroll", de, !0);
    };
  }, [ct]), S === "key" ? /* @__PURE__ */ g(
    "div",
    {
      ref: Me,
      className: w("dmc-input--key-shell", G ? "dmc-input--square" : void 0, `size-${Ce}`),
      "data-dmc-size": Ce,
      style: Z(h),
      children: [
        Et,
        ct ? /* @__PURE__ */ o(
          ic,
          {
            disabled: Oe,
            onDigit: J,
            placement: fe
          }
        ) : null
      ]
    }
  ) : Et;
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
  ), [f, _] = E({ top: 0, left: 0 });
  et(() => {
    if (!e) return;
    const m = e.getBoundingClientRect();
    _({ top: m.bottom + 4, left: m.left });
  }, [e]);
  const h = {
    selectedKeys: l == null ? [] : [l],
    setSelectedKeys: (m) => u(m[0] ?? null),
    confirm: () => r(l),
    clearFilters: i,
    close: c
  };
  return Ir(
    /* @__PURE__ */ g(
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
            xo,
            {
              placeholder: s.placeholder ?? "Поиск",
              value: typeof l == "string" ? l : "",
              onChange: (m) => u(m.target.value)
            }
          ) : null,
          s.type === "compare" ? /* @__PURE__ */ g("div", { className: "dmc-data-table__compare", children: [
            /* @__PURE__ */ o(
              "select",
              {
                "aria-label": "Оператор",
                value: Yn(l).op,
                onChange: (m) => u({
                  op: m.target.value,
                  value: Yn(l).value
                }),
                children: (s.operators ?? sc).map((m) => /* @__PURE__ */ o("option", { value: m, children: m }, m))
              }
            ),
            /* @__PURE__ */ o(
              xo,
              {
                type: s.valueType === "date" ? "text" : "number",
                value: Yn(l).value,
                onChange: (m) => u({
                  op: Yn(l).op,
                  value: m.target.value
                })
              }
            )
          ] }) : null,
          s.type === "select" ? /* @__PURE__ */ o("div", { className: "dmc-data-table__select-list", children: s.filters.map((m) => {
            const p = Array.isArray(l) ? l : [], M = p.includes(m.value);
            return /* @__PURE__ */ g("label", { children: [
              /* @__PURE__ */ o(
                "input",
                {
                  type: s.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: M,
                  onChange: () => {
                    if (s.multiple) {
                      u(M ? p.filter((k) => k !== m.value) : [...p, m.value]);
                      return;
                    }
                    u([m.value]);
                  }
                }
              ),
              m.text
            ] }, String(m.value));
          }) }) : null,
          s.type === "custom" ? s.filterDropdown(h) : null,
          s.type === "custom" ? null : /* @__PURE__ */ g("div", { className: "dmc-data-table__filter-actions", children: [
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
function lc(e) {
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
    rowActions: _,
    rowActionsPanel: h,
    rowActionsAt: m,
    rowActionsOnHover: p,
    showHoverSlot: M,
    hoverSlotStart: k,
    hoverSlotEnd: x,
    actionLeavesStart: P,
    actionLeavesEnd: O,
    dataSegments: R,
    bulkActions: I,
    breakpoint: F,
    layout: C,
    onRow: y,
    maxBodyHeight: D,
    limits: ue,
    groupLayout: Q,
    groupAt: ne,
    editMode: te,
    multiSort: ce,
    selected: j,
    setSelected: ye,
    edit: G,
    draft: ve,
    setDraft: xe,
    startEdit: ke,
    saveEdit: z,
    openArrays: he,
    setOpenArrays: le,
    menuKey: Me,
    setMenuKey: ge,
    toggleExpand: Se,
    filters: fe,
    setFilters: be,
    openFilter: Ce,
    setOpenFilter: S,
    filterAnchors: U,
    rules: q,
    commitRules: We,
    setPage: Ae,
    widths: A,
    startResize: Xe,
    drag: ee,
    setDrag: Ge,
    dragOver: re,
    setDragOver: Ye,
    dropSegment: Mt,
    dropField: st,
    segments: tt,
    ordered: Te,
    keys: Oe,
    pageNodes: v,
    bodyNodes: X,
    windowed: J,
    busy: oe,
    colSpan: Ne,
    source: De,
    leaves: nt,
    columnsOpen: Yt,
    setColumnsOpen: un,
    hideField: Ct,
    hidden: jt,
    downloadCsv: fn,
    safePage: rt,
    isFetcher: Et,
    remotePages: ct,
    pageCount: _e,
    clientPageCount: je,
    pageSize: lt,
    setLimitState: de,
    setScrollTop: dt,
    compact: yt,
    expanded: mn,
    markup: Ut
  } = e, qe = sn(v).map((a) => a.index), Pt = qe.length > 0 && qe.every((a) => j.includes(a)), En = ot(
    () => Te.filter((a) => !a.source.actions).map((a) => a.field),
    [Te]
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
    const L = a[d.field];
    if (d.source.group && Array.isArray(L)) {
      const H = `${b}:${d.field}`;
      return /* @__PURE__ */ g("button", { type: "button", className: "dmc-data-table__expand", onClick: () => le((K) => K.includes(H) ? K.filter((W) => W !== H) : [...K, H]), children: [
        he.includes(H) ? "▾" : "▸",
        " ",
        L.length
      ] });
    }
    return dn(a, d.field);
  }, Pn = (a) => (_ ?? []).filter((d) => !jn(d.hidden, a)), cr = Te.some((a) => a.source.editor), gn = (a) => te === "row" && cr && !a.isParent, Ln = (a) => {
    gn(a) && (G == null ? void 0 : G.index) !== a.index && ke(a.data, a.index);
  }, lr = (a, d) => jn(a.disabled, d) || !!(a.edit && !gn(d)), bn = (a, d, b) => {
    var $;
    if (b == null || b.stopPropagation(), a.edit) {
      Ln(d);
      return;
    }
    ($ = a.onClick) == null || $.call(a, d.data, d);
  }, In = (a) => (G == null ? void 0 : G.index) === a.index && te === "row", An = (a, d) => {
    const b = Pn(a), $ = In(a), L = b.some((V) => V.edit);
    if (h)
      return h({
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
        disabled: lr(V, a),
        onClick: (ze) => bn(V, a, ze),
        children: V.label
      },
      V.id
    ));
    if ($ && !L && b.length > 0 && K.push(H), !d) return K;
    const W = Me === a.expandKey;
    return /* @__PURE__ */ g("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": W, onClick: () => ge(W ? null : a.expandKey), children: "⋯" }),
      W ? /* @__PURE__ */ o("div", { className: "dmc-data-table__menu-list", children: K }) : null
    ] });
  }, On = (Q === "unified" && Oe.length > 0 ? 1 : 0) + (f === "start" ? 1 : 0) + P.length + (k ? 1 : 0), yn = (x ? 1 : 0) + O.length + (f === "end" ? 1 : 0), Gt = (a) => (a.source.actionsAt ?? m) === "start" ? "flex-start" : "flex-end", Dn = (a) => ({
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
  }), ut = (a, d, b, $, L = 0) => {
    const H = $ ? Os($.level, L) : 0;
    return /* @__PURE__ */ o(
      N.Td,
      {
        className: w(
          d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
          d.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          H > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: H > 0 ? { paddingLeft: `${H}px` } : void 0,
        onDoubleClick: () => {
          te === "cell" && d.source.editor && ke(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ o("span", { style: { display: "flex", justifyContent: Gt(d) }, children: An(a, !!d.source.actionsMenu) }) : (b == null ? void 0 : b.field) === d.field ? /* @__PURE__ */ g("span", { className: "dmc-data-table__group-cell", children: [
          ne === "end" ? null : /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": b.open, onClick: () => Se(a.expandKey), children: b.open ? "▾" : "▸" }),
          /* @__PURE__ */ o("strong", { style: { fontWeight: b.open ? 700 : 400 }, children: a.label ?? vt(a.data, d, a.index) }),
          ne === "end" ? /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": b.open, onClick: () => Se(a.expandKey), children: b.open ? "▾" : "▸" }) : null
        ] }) : vt(a.data, d, a.index)
      },
      d.field
    );
  }, vn = (a, d, b, $) => {
    const L = $ ? 0 : On, H = $ ? 0 : yn;
    return /* @__PURE__ */ g(N.Tr, { className: "dmc-data-table__nest-row", children: [
      L > 0 ? /* @__PURE__ */ o(N.Td, { colSpan: L, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ o(N.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ g(N.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ o(N.Thead, { children: /* @__PURE__ */ o(N.Tr, { children: d.map((K) => /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__th", children: wt(K.header, K.field) }, K.field)) }) }),
        /* @__PURE__ */ o(N.Tbody, { children: b })
      ] }) }),
      H > 0 ? /* @__PURE__ */ o(N.Td, { colSpan: H, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, qt = (a, d, b, $ = !1, L) => {
    const H = a.data, K = d.filter(
      (W) => W.source.group && !W.source.grouped && he.includes(`${a.index}:${W.field}`)
    );
    return /* @__PURE__ */ g(Po, { children: [
      /* @__PURE__ */ g(
        N.Tr,
        {
          className: w(
            j.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !$ && (k || x) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": j.includes(a.index) ? "true" : void 0,
          ...Dn(a),
          children: [
            !$ && Q === "unified" && Oe.length > 0 ? /* @__PURE__ */ o(N.Td, {}) : null,
            !$ && f === "start" ? Xt(a.index) : null,
            !$ && d === Te ? P.map((W) => ut(a, W, b, L, 0)) : null,
            !$ && k ? xt(a, "start") : null,
            _t(a, H, d, b, L),
            !$ && x ? xt(a, "end") : null,
            !$ && d === Te ? O.map((W) => ut(a, W, b, L, 0)) : null,
            !$ && f === "end" ? Xt(a.index) : null
          ]
        }
      ),
      K.map((W) => {
        const V = H[W.field], ze = Array.isArray(V) ? V : [];
        return vn(
          `${a.expandKey}-${W.field}-group`,
          d,
          ze.map((Je, pt) => {
            const ht = `${a.index}:${W.field}:${pt}`;
            return Je && typeof Je == "object" ? qt({
              data: Je,
              index: ht,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: ht
            }, d, void 0, !0) : /* @__PURE__ */ o(N.Tr, { children: /* @__PURE__ */ o(N.Td, { colSpan: Math.max(d.length, 1), children: String(Je) }) }, ht);
          }),
          $
        );
      })
    ] }, a.expandKey);
  }, xt = (a, d) => {
    const b = Pn(a).length > 0 || In(a);
    return /* @__PURE__ */ o(N.Td, { className: "dmc-data-table__hover-slot", children: b ? /* @__PURE__ */ o("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: An(a, !1) }) : null }, `hover-${d}`);
  }, _t = (a, d, b, $, L) => {
    const H = (W) => {
      const V = b.findIndex((ze) => ze.field === W.field);
      return ut(a, W, $, L, Math.max(0, V));
    };
    return b !== Te ? b.map((W) => H(W)) : ((W) => W.flatMap(
      (V) => V.kind === "split" ? /* @__PURE__ */ o(
        N.Td,
        {
          colSpan: Jn(V),
          className: w(V.source.align ? `dmc-data-table__align-${V.source.align}` : void 0, V.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            te === "cell" && V.source.editor && ke(d, a.index, V.leaves[0].field);
          },
          children: vt(d, V.leaves[0], a.index)
        },
        V.id
      ) : V.leaves.map((ze) => H(ze))
    ))(R);
  }, xn = (a, d, b = !1, $ = 0) => a.flatMap((L) => {
    const H = Is($);
    if (!L.isParent)
      return [qt(L, d, void 0, b, H)];
    const K = mn.includes(L.expandKey), W = Oe[L.groupLevel], ze = (W ? d.findIndex((ht) => ht.field === W) : -1) >= 0, Je = Ps(W, d, Q), pt = ze ? qt(L, d, { field: W, open: K }, b, H) : /* @__PURE__ */ g(N.Tr, { className: "dmc-data-table__group", children: [
      !b && Q === "unified" ? /* @__PURE__ */ o(N.Td, { children: /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": K, onClick: () => Se(L.expandKey), children: K ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ o(
        N.Td,
        {
          colSpan: Math.max(
            d.length + (b ? 0 : On + yn) - (!b && Q === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ g("span", { className: "dmc-data-table__group-cell", children: [
            ne === "end" ? /* @__PURE__ */ g("span", { children: [
              L.label,
              " (",
              sn(L.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ o("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": K, onClick: () => Se(L.expandKey), children: K ? "▾" : "▸" }),
            ne === "start" ? /* @__PURE__ */ g("span", { children: [
              L.label,
              " (",
              sn(L.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, L.expandKey);
    return K ? Je === "nested-table" ? [
      pt,
      vn(`${L.expandKey}-nest`, d, xn(L.nodes, d, !0, 0), b)
    ] : [pt, ...xn(L.nodes, d, b, $ + 1)] : [pt];
  }), ft = R.some((a) => a.kind !== "leaf"), _n = (a) => /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__th", style: { width: A[a.field] ?? a.source.width }, children: Lt(a) }, a.field), $n = (a) => {
    const d = q.find((b) => b.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, Jt = (a) => q.some((d) => d.key === a), kt = (a) => {
    We(Bs(q, a, ce)), Ae(1);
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
    return /* @__PURE__ */ g(zt, { children: [
      /* @__PURE__ */ g("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ o("span", { className: "dmc-data-table__head-title", children: a.header ?? b }),
        $ ? /* @__PURE__ */ g("span", { className: "dmc-data-table__head-actions", children: [
          d ? Zt(b, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: w("dmc-data-table__sort", Jt(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${b}`,
              onClick: () => kt(a.field),
              children: $n(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              ref: (L) => {
                U.current[a.field] = L;
              },
              className: w("dmc-data-table__filter-btn", fe[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${b}`,
              onClick: () => S((L) => L === a.field ? null : a.field),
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
          onPointerDown: (L) => {
            const H = L.currentTarget;
            H.classList.add("dmc-data-table__resizer--active");
            const K = () => {
              H.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", K, { once: !0 }), window.addEventListener("pointercancel", K, { once: !0 }), Xe(a.field, L);
          }
        }
      ) : null,
      Ce === a.field ? /* @__PURE__ */ o(
        cc,
        {
          anchor: U.current[a.field] ?? null,
          column: a,
          value: fe[a.field],
          onApply: (L) => {
            be({ ...fe, [a.field]: L }), S(null);
          },
          onClear: () => {
            be({ ...fe, [a.field]: void 0 }), S(null);
          },
          onClose: () => S(null)
        }
      ) : null
    ] });
  }, dr = R.map((a) => {
    var H, K, W;
    const d = Jn(a), b = (H = a.leaves[0]) == null ? void 0 : H.field, $ = wt(a.header, b ?? a.id), L = !!a.source.draggable;
    return /* @__PURE__ */ o(
      N.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && ft ? 2 : void 0,
        onDragOver: (V) => {
          var pt;
          const ze = !!(a.source.draggable || (pt = a.leaves[0]) != null && pt.source.draggable), Je = (ee == null ? void 0 : ee.kind) === "segment" && ee.id === a.id;
          !ze || (ee == null ? void 0 : ee.kind) !== "segment" || Je || (V.preventDefault(), Ye({ kind: "segment", id: a.id }));
        },
        onDragLeave: (V) => {
          V.currentTarget.contains(V.relatedTarget) || Ye(null);
        },
        onDrop: () => Mt(a.id),
        className: w(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (re == null ? void 0 : re.kind) === "segment" && re.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: A[((K = a.leaves[0]) == null ? void 0 : K.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ g("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ o("span", { className: "dmc-data-table__head-title", children: a.header }),
          L || a.source.sortable && b ? /* @__PURE__ */ g("span", { className: "dmc-data-table__head-actions", children: [
            L ? Zt($, () => Ge({ kind: "segment", id: a.id })) : null,
            a.source.sortable && b ? /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: w("dmc-data-table__sort", Jt(b) ? "dmc-data-table__sort--on" : void 0),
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
  }), Rn = R.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, b) => /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${b}`)) : a.leaves.map((d) => /* @__PURE__ */ o(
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
        b.stopPropagation(), st(a.id, d.field);
      },
      className: w(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (re == null ? void 0 : re.kind) === "field" && re.segmentId === a.id && re.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: A[d.field] ?? d.source.width },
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
  ))), Qt = { items: De.filter((a, d) => j.includes(d)), indexes: j }, mt = /* @__PURE__ */ o("div", { className: "dmc-data-table__cards", children: sn(v).map((a) => /* @__PURE__ */ o(ca, { style: { cursor: y ? "pointer" : void 0 }, ...Fn(a), children: Te.map((d) => /* @__PURE__ */ g("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ o("span", { children: wt(d.header, d.field) }),
    /* @__PURE__ */ o("strong", { children: vt(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), It = /* @__PURE__ */ o(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: D ? { maxHeight: D } : void 0,
      onScroll: (a) => dt(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ o(N, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...Ut, children: /* @__PURE__ */ g(N.Table, { className: "dmc-data-table__table", children: [
        s ? /* @__PURE__ */ g(N.Thead, { children: [
          /* @__PURE__ */ g(N.Tr, { children: [
            Q === "unified" && Oe.length > 0 ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__select" }) : null,
            f === "start" ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__select", rowSpan: ft ? 2 : void 0, children: /* @__PURE__ */ o("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Pt, onChange: hn }) }) : null,
            P.map((a) => _n(a)),
            k ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__hover-slot", rowSpan: ft ? 2 : void 0, "aria-hidden": !0 }) : null,
            dr,
            x ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__hover-slot", rowSpan: ft ? 2 : void 0, "aria-hidden": !0 }) : null,
            O.map((a) => _n(a)),
            f === "end" ? /* @__PURE__ */ o(N.Th, { className: "dmc-data-table__select", rowSpan: ft ? 2 : void 0, children: /* @__PURE__ */ o("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: Pt, onChange: hn }) }) : null
          ] }),
          ft ? /* @__PURE__ */ o(N.Tr, { children: Rn }) : null
        ] }) : null,
        /* @__PURE__ */ o(N.Tbody, { children: oe ? /* @__PURE__ */ o(N.Tr, { children: /* @__PURE__ */ o(N.Td, { colSpan: Ne, className: "dmc-data-table__empty", children: "Загрузка" }) }) : i ? /* @__PURE__ */ o(N.Tr, { children: /* @__PURE__ */ o(N.Td, { colSpan: Ne, className: "dmc-data-table__empty", children: i }) }) : v.length === 0 ? /* @__PURE__ */ o(N.Tr, { children: /* @__PURE__ */ o(N.Td, { colSpan: Ne, className: "dmc-data-table__empty", children: r }) }) : /* @__PURE__ */ g(zt, { children: [
          J && J.padTop > 0 ? /* @__PURE__ */ o(N.Tr, { "aria-hidden": "true", style: { height: J.padTop } }) : null,
          Oe.length > 0 ? xn(X, Te) : X.map((a) => qt(a, Te)),
          J && J.padBottom > 0 ? /* @__PURE__ */ o(N.Tr, { "aria-hidden": "true", style: { height: J.padBottom } }) : null
        ] }) }),
        tt.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ o(N.Tfoot, { children: /* @__PURE__ */ o(N.Tr, { children: tt.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ o(N.Td, { colSpan: Jn(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ o(N.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), en = !!F && yt;
  return /* @__PURE__ */ g("div", { className: "dmc-data-table", style: n, children: [
    /* @__PURE__ */ g("div", { className: "dmc-data-table__toolbar", children: [
      l && nt.some((a) => a.source.toggleable) ? /* @__PURE__ */ g("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ o(He, { type: "button", variant: "outline", onClick: () => un((a) => !a), children: "Колонки" }),
        Yt ? /* @__PURE__ */ o("div", { className: "dmc-data-table__columns-menu", children: nt.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ g("label", { children: [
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
      I && j.length > 0 ? /* @__PURE__ */ o("div", { className: "dmc-data-table__bulk", children: I.filter((a) => !jn(a.hidden, Qt)).map((a) => /* @__PURE__ */ o(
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
    en ? C ? C({ nodes: v, columns: Te, onRow: y }) : v.length === 0 ? /* @__PURE__ */ o("div", { className: "dmc-data-table__empty", children: r }) : mt : It,
    c ? /* @__PURE__ */ g("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ o(He, { type: "button", variant: "outline", disabled: rt <= 1, onClick: () => Ae(rt - 1), children: "Назад" }),
      /* @__PURE__ */ g("span", { children: [
        rt,
        " / ",
        Et && ct == null ? "…" : _e
      ] }),
      /* @__PURE__ */ o(He, { type: "button", variant: "outline", disabled: Et ? ct != null && rt >= ct : rt >= je, onClick: () => Ae(rt + 1), children: "Дальше" }),
      /* @__PURE__ */ g("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ o(
          "select",
          {
            "aria-label": "Размер страницы",
            value: lt,
            onChange: (a) => {
              de(Number(a.target.value)), Ae(1);
            },
            children: ue.map((a) => /* @__PURE__ */ o("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
const dc = 40;
function uc(e) {
  const [t, n] = E(!1);
  return pe(() => {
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
  withPagination: _ = !0,
  withHeader: h = !0,
  withHeaderToggling: m = !0,
  withExcelExport: p = !1,
  excelFileName: M = "table",
  selectable: k,
  selectedRows: x,
  onSelectedRowsChange: P,
  storage: O,
  hiddenColumns: R,
  onToggleColumn: I,
  columnOrder: F,
  onColumnOrder: C,
  columnWidths: y,
  onColumnResize: D,
  columnFilters: ue,
  onColumnFiltersChange: Q,
  filterMode: ne,
  sortKey: te,
  sortDesc: ce = !1,
  sortRules: j,
  onSortRulesChange: ye,
  multiSort: G = !1,
  groupKeys: ve,
  groupLayout: xe = "default",
  groupAt: ke = "start",
  editMode: z,
  onRowEditComplete: he,
  rowActions: le,
  rowActionsPanel: Me,
  rowActionsAt: ge = "end",
  rowActionsOnHover: Se,
  bulkActions: fe,
  breakpoint: be,
  layout: Ce,
  onRow: S,
  markup: U,
  virtualizeThreshold: q,
  maxBodyHeight: We
}) {
  const { colors: Ae } = ir(), A = ot(() => O ? zs(O) : void 0, [O]), Xe = ot(() => qo(t), [t]), ee = ot(() => xs(Xe), [Xe]), Ge = uc(be), re = typeof e == "function", Ye = ne ?? (re ? "server" : "client"), [Mt, st] = E(() => nn(A, "columns.hidden", [])), [tt, Te] = E(() => nn(A, "columns.sorted", [])), [Oe, v] = E(() => nn(A, "columns.segments", [])), [X, J] = E(
    () => nn(A, "columns.sort", j ?? (te ? [{ key: te, descending: ce }] : []))
  ), [oe, Ne] = E(
    () => nn(A, "columns.filters", {})
  ), [De, nt] = E({}), [Yt, un] = E(() => nn(A, "nodes.selected", [])), [Ct, jt] = E(s), [fn, rt] = E(1), [Et, ct] = E(null), [_e, je] = E(!1), [lt, de] = E([]), [dt, yt] = E([]), [mn, Ut] = E(null), [qe, Pt] = E(null), [En, pn] = E(null), [Vt, hn] = E(null), [Xt, vt] = E(null), [Pn, cr] = E([]), [gn, Ln] = E(), [lr, bn] = E(!1), [In, An] = E(0), On = ae({}), yn = ae(!1), Gt = R ?? Mt, Dn = F ?? tt, Fn = j ?? X, ut = ue ?? oe, vn = { ...De, ...y }, qt = x ?? Yt, xt = u ?? fn, _t = Ct > 0 ? Ct : 15;
  pe(() => {
    if (!A || yn.current) return;
    yn.current = !0;
    const T = {};
    for (const B of ee) {
      const ie = A.getItem(`columns.${B.field}.width`);
      typeof ie == "number" && (T[B.field] = ie);
    }
    Object.keys(T).length > 0 && nt(T);
  }, [A, ee]);
  const xn = JSON.stringify(ut);
  pe(() => {
    if (typeof e != "function") return;
    let T = !1;
    return bn(!0), e({ limit: _t, page: xt, filters: ut }).then((B) => {
      T || (cr(B.data), Ln(B.pages ?? (B.total != null ? Math.max(1, Math.ceil(B.total / _t)) : void 0)), bn(!1));
    }).catch(() => {
      T || bn(!1);
    }), () => {
      T = !0;
    };
  }, [e, xt, _t, xn, ut]);
  const ft = re ? Pn : e, _n = ft.map((T, B) => ({ row: T, index: B })), $n = Ye === "client" ? Es(_n, ee.map((T) => T.source), ut) : _n, Jt = Rs($n, Fn), kt = ve ?? ee.filter((T) => T.source.grouped).map((T) => T.field), Zt = kt.length > 0 ? Tr(Jt, kt) : Tr(Jt, []), Lt = Math.max(1, Math.ceil(Zt.length / _t)), dr = re ? gn ?? xt : Lt, Rn = re ? xt : Math.min(xt, Lt), Bn = re ? Zt : Ds(Zt, Rn, _t), Qt = ot(() => Uo(Xe), [Xe]), mt = _s(ho(Qt, Oe, Dn), Gt), It = mt.flatMap((T) => T.leaves), en = It.some((T) => T.source.actions), a = Se ?? (!!(le != null && le.length) && !en), d = a && !en && !!(le != null && le.length), b = z === "row" && Vt !== null && !en && !d, $ = d && ge === "start" || b && ge === "start", L = d && ge === "end" || b && ge === "end", { actionLeavesStart: H, actionLeavesEnd: K } = Ss(It, ge), W = ot(() => Vo(mt), [mt]), ze = ws(mt) + (k ? 1 : 0) + H.length + K.length + ($ ? 1 : 0) + (L ? 1 : 0) + (xe === "unified" && kt.length > 0 ? 1 : 0), Je = sn(Bn), ht = kt.length === 0 && q != null && We != null && Je.length >= q && We != null ? Fs(Je, In, We, dc) : null, Xr = ht ? ht.items : Bn, gi = i || lr, Gr = (T) => {
    f == null || f(T), u === void 0 && rt(T);
  }, bi = (T) => {
    P == null || P(T), x === void 0 && (un(T), A == null || A.setItem("nodes.selected", T));
  }, yi = (T) => {
    Q == null || Q(T), ue === void 0 && (Ne(T), A == null || A.setItem("columns.filters", T)), Gr(1);
  }, vi = (T, B) => {
    const ie = B ? [.../* @__PURE__ */ new Set([...Gt, T])] : Gt.filter((Fe) => Fe !== T);
    I == null || I(T, B), R === void 0 && (st(ie), A == null || A.setItem("columns.hidden", ie));
  }, xi = (T) => {
    ye == null || ye(T), j === void 0 && (J(T), A == null || A.setItem("columns.sort", T));
  }, _i = (T) => {
    de((B) => B.includes(T) ? B.filter((ie) => ie !== T) : [...B, T]);
  }, ki = (T, B, ie) => {
    hn({ index: B, field: ie }), vt({ ...T });
  }, Si = () => {
    !Vt || !Xt || (he == null || he(Xt, Vt.index), hn(null), vt(null));
  }, wi = () => {
    const T = Ns(Jt.map((me) => me.row), It), B = new Blob([T], { type: "text/csv;charset=utf-8" }), ie = URL.createObjectURL(B), Fe = document.createElement("a");
    Fe.href = ie, Fe.download = `${M}.csv`, Fe.click(), URL.revokeObjectURL(ie);
  }, Ti = (T, B) => {
    B.preventDefault(), B.stopPropagation();
    const ie = It.filter((Ve) => !Ve.source.actions).map((Ve) => Ve.field), Fe = ie.indexOf(T), me = Fe >= 0 ? ie[Fe + 1] : void 0;
    if (!me) return;
    const Ue = B.clientX, At = (Ve) => {
      var St;
      return vn[Ve] ?? ((St = ee.find((Dt) => Dt.field === Ve)) == null ? void 0 : St.source.width) ?? 160;
    }, Ot = At(T), Ze = At(me), tn = (Ve) => {
      const { width: St, nextWidth: Dt } = Ts(Ot, Ze, Ve, Xo);
      return nt((Ni) => ({ ...Ni, [T]: St, [me]: Dt })), { width: St, nextWidth: Dt };
    }, zn = (Ve) => {
      tn(Ve.clientX - Ue);
    }, gt = (Ve) => {
      const { width: St, nextWidth: Dt } = tn(Ve.clientX - Ue);
      D == null || D(T, St), D == null || D(me, Dt), A == null || A.setItem(`columns.${T}.width`, St), A == null || A.setItem(`columns.${me}.width`, Dt), window.removeEventListener("pointermove", zn), window.removeEventListener("pointerup", gt);
    };
    window.addEventListener("pointermove", zn), window.addEventListener("pointerup", gt);
  }, qr = (T, B) => {
    C == null || C(B), F === void 0 && (Te(B), A == null || A.setItem("columns.sorted", B)), v(T), A == null || A.setItem("columns.segments", T);
  };
  return /* @__PURE__ */ o(
    lc,
    {
      colors: Ae,
      style: n,
      noDataText: r,
      error: c,
      withPagination: _,
      withHeader: h,
      withHeaderToggling: m,
      withExcelExport: p,
      selectable: k,
      rowActions: le,
      rowActionsPanel: Me,
      rowActionsAt: ge,
      rowActionsOnHover: a,
      hasActionsColumn: en,
      showHoverSlot: d,
      hoverSlotStart: $,
      hoverSlotEnd: L,
      actionLeavesStart: H,
      actionLeavesEnd: K,
      dataSegments: W,
      bulkActions: fe,
      breakpoint: be,
      layout: Ce,
      onRow: S,
      maxBodyHeight: We,
      limits: l,
      groupLayout: xe,
      groupAt: ke,
      editMode: z,
      multiSort: G,
      selected: qt,
      setSelected: bi,
      edit: Vt,
      draft: Xt,
      setDraft: vt,
      startEdit: ki,
      saveEdit: Si,
      openArrays: dt,
      setOpenArrays: yt,
      menuKey: mn,
      setMenuKey: Ut,
      toggleExpand: _i,
      filters: ut,
      setFilters: yi,
      openFilter: Et,
      setOpenFilter: ct,
      filterAnchors: On,
      rules: Fn,
      commitRules: xi,
      setPage: Gr,
      widths: vn,
      startResize: Ti,
      drag: qe,
      setDrag: Pt,
      dragOver: En,
      setDragOver: pn,
      dropSegment: (T) => {
        const B = qe;
        if (Pt(null), pn(null), !B || B.kind !== "segment" || B.id === T) return;
        const ie = mt.map((Ze) => Ze.id), Fe = ie.indexOf(B.id), me = ie.indexOf(T);
        if (Fe < 0 || me < 0) return;
        const Ue = [...ie], [At] = Ue.splice(Fe, 1);
        Ue.splice(me, 0, At);
        const Ot = ho(Qt, Ue, Dn);
        qr(
          Ot.map((Ze) => Ze.id),
          Ot.flatMap((Ze) => Ze.leaves.map((tn) => tn.field))
        );
      },
      dropField: (T, B) => {
        const ie = qe;
        if (Pt(null), pn(null), !ie || ie.kind !== "field" || ie.segmentId !== T || ie.field === B) return;
        const Fe = mt.map((me) => {
          if (me.id !== T) return me;
          const Ue = me.leaves.map((gt) => gt.field), At = Ue.indexOf(ie.field), Ot = Ue.indexOf(B);
          if (At < 0 || Ot < 0) return me;
          const Ze = [...Ue], [tn] = Ze.splice(At, 1);
          Ze.splice(Ot, 0, tn);
          const zn = new Map(me.leaves.map((gt) => [gt.field, gt]));
          return { ...me, leaves: Ze.map((gt) => zn.get(gt)) };
        });
        qr(
          Fe.map((me) => me.id),
          Fe.flatMap((me) => me.leaves.map((Ue) => Ue.field))
        );
      },
      segments: mt,
      ordered: It,
      keys: kt,
      pageNodes: Bn,
      bodyNodes: Xr,
      windowed: ht,
      busy: gi,
      colSpan: ze,
      source: ft,
      leaves: ee,
      columnsOpen: _e,
      setColumnsOpen: je,
      hideField: vi,
      hidden: Gt,
      downloadCsv: wi,
      safePage: Rn,
      isFetcher: re,
      remotePages: gn,
      pageCount: dr,
      clientPageCount: Lt,
      pageSize: _t,
      setLimitState: jt,
      setScrollTop: An,
      compact: Ge,
      expanded: lt,
      markup: U
    }
  );
}
fc.Column = Wr;
function mc(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function pc(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function ml({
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
  const { theme: _ } = ir(), h = it(u), m = mc(_, { component: n, darkComponent: r }), p = s != null || l != null, M = p ? { width: s, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (m)
    return /* @__PURE__ */ o(
      m,
      {
        className: w("dmc-icon", p ? void 0 : `size-${h}`),
        "data-dmc-size": p ? void 0 : h,
        style: Z(M, c),
        "aria-hidden": i ? void 0 : !0,
        role: i ? "img" : void 0,
        "aria-label": i || void 0,
        ...f
      }
    );
  const k = pc(_, { src: e, darkSrc: t });
  return k ? /* @__PURE__ */ o(
    "img",
    {
      src: k,
      alt: i,
      width: s,
      height: l,
      className: w("dmc-icon", p ? void 0 : `size-${h}`),
      "data-dmc-size": p ? void 0 : h,
      style: Z(M, c),
      ...f
    }
  ) : null;
}
const ei = rr({ animate: !1 });
function hc() {
  return Mn(ei);
}
const Yr = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, ti = "transform 0.6s ease, opacity 0.6s ease", gc = {
  transform: "translateX(100%)",
  opacity: 0.92
}, bc = {
  transform: "translateX(0)",
  opacity: 1,
  transition: ti
};
function jr(e) {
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
  }, [e]), e ? t ? bc : { ...gc, transition: ti } : null;
}
function ni({ children: e, style: t, className: n, ...r }) {
  return /* @__PURE__ */ o(
    "header",
    {
      className: w("dmc-layout-header", n),
      style: t,
      ...r,
      children: e
    }
  );
}
ni.__DMC_LAYOUT_PART = "header";
function ri({ children: e, style: t, className: n, ...r }) {
  return /* @__PURE__ */ o(
    "footer",
    {
      className: w("dmc-layout-footer", n),
      style: t,
      ...r,
      children: e
    }
  );
}
ri.__DMC_LAYOUT_PART = "footer";
function oi({ children: e, style: t, className: n, animate: r, ...i }) {
  const { animate: c } = hc(), l = jr(r ?? c);
  return /* @__PURE__ */ o(
    "main",
    {
      className: w("dmc-layout-content", "dmc-ui-layout", n),
      style: Z(
        Yr,
        l,
        t
      ),
      ...i,
      children: e
    }
  );
}
oi.__DMC_LAYOUT_PART = "content";
const yc = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function vc(e) {
  return yc[e];
}
function Ur(e) {
  return e.type;
}
function xc(e) {
  return Nt(e) ? Ur(e).__DMC_LAYOUT_PART != null : !1;
}
function _c(e) {
  return Nt(e) ? Ur(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function kc(e) {
  return Lr.toArray(e).some((t) => xc(t) || _c(t));
}
function Sc(e) {
  return Lr.toArray(e).some((t) => Nt(t) ? Ur(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function _o(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function wc({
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
          className: w(
            "dmc-layout-sider-trigger-arrow",
            (t ? !e : e) ? "dmc-layout-sider-trigger-arrow--right" : void 0
          ),
          "aria-hidden": !0
        }
      )
    }
  );
}
function Tc(e, t) {
  const [n, r] = E(!1);
  return pe(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const c = `(max-width: ${vc(e) - 1}px)`, s = window.matchMedia(c), l = (f) => {
      r(f), t == null || t(f);
    };
    l(s.matches);
    const u = (f) => {
      l(f.matches);
    };
    return s.addEventListener("change", u), () => s.removeEventListener("change", u);
  }, [e, t]), n;
}
function ii({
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
  zeroWidthTriggerStyle: _,
  style: h,
  className: m,
  onCollapse: p,
  onBreakpoint: M,
  ...k
}) {
  const x = Tc(f, M), P = i !== void 0, [O, R] = E(c), I = ae(x), F = P ? i : O, C = x || F;
  pe(() => {
    const ce = I.current;
    x && !ce ? p == null || p(!0, "responsive") : !x && ce && !P && (R(c), p == null || p(c, "responsive")), I.current = x;
  }, [x, P, c, p]);
  const y = se(
    (ce, j) => {
      P || R(ce), p == null || p(ce, j);
    },
    [P, p]
  ), D = (ce) => {
    ce.stopPropagation(), !x && y(!F, "clickTrigger");
  }, ue = _o(t, 200), Q = _o(n, 80), ne = C && (n === 0 || Q === "0px"), te = u === null ? null : u ?? /* @__PURE__ */ o(
    wc,
    {
      collapsed: C,
      reverseArrow: s,
      onClick: D
    }
  );
  return /* @__PURE__ */ g(
    "aside",
    {
      className: w(
        "dmc-layout-sider",
        C ? "dmc-layout-sider--collapsed" : void 0,
        s ? "dmc-layout-sider--reverse" : void 0,
        ne ? "dmc-layout-sider--zero-width" : void 0,
        m
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": C ? "true" : "false",
      style: Z(
        {
          width: C ? Q : ue,
          flexBasis: C ? Q : ue
        },
        h
      ),
      ...k,
      children: [
        /* @__PURE__ */ o("div", { className: "dmc-layout-sider-children", children: e }),
        r && te && !ne ? /* @__PURE__ */ o("div", { className: "dmc-layout-sider-trigger", children: te }) : null,
        r && te && ne ? /* @__PURE__ */ o("div", { className: "dmc-layout-sider-zero-trigger", style: _, children: te }) : null
      ]
    }
  );
}
ii.__DMC_LAYOUT_PART = "sider";
const Nc = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function Mc({
  children: e,
  outlet: t,
  style: n,
  animate: r = !1,
  className: i,
  ...c
}) {
  const s = jr(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ o(
    "div",
    {
      className: w("dmc-ui-layout", i),
      style: Z(Yr, s, n),
      ...c,
      children: l
    }
  );
}
function Cc({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: i,
  animate: c = !1,
  className: s,
  ...l
}) {
  const u = jr(c), f = n !== void 0 ? n : e;
  return /* @__PURE__ */ g("div", { className: w("dmc-ui-layout-shell", s), style: r, ...l, children: [
    /* @__PURE__ */ o("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ o(
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: Z(Yr, u, i),
        children: f
      }
    )
  ] });
}
function Ec({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: i,
  ...c
}) {
  const s = r ?? Sc(e);
  return /* @__PURE__ */ o(ei.Provider, { value: { animate: n }, children: /* @__PURE__ */ o(
    "div",
    {
      className: w("dmc-layout", s ? "dmc-layout--has-sider" : void 0, i),
      style: Z(Nc, t),
      ...c,
      children: e
    }
  ) });
}
function ai({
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
    Cc,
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
  ) : kc(e) ? /* @__PURE__ */ o(
    Ec,
    {
      animate: c,
      hasSider: s,
      style: r,
      className: l,
      ...u,
      children: e
    }
  ) : /* @__PURE__ */ o(
    Mc,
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
ai.__DMC_LAYOUT_ROOT = !0;
const pl = Object.assign(ai, {
  Header: ni,
  Sider: ii,
  Content: oi,
  Footer: ri
}), Pc = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function hl({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ o("div", { style: Z(Pc, t), ...n, children: e });
}
function si(e) {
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
const Lc = 4.5, Ic = 3;
function ci(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function Ac(e) {
  const t = e.type ?? "info", { notification: n } = Y.getConfigSnapshot();
  return {
    title: e.title,
    children: e.message,
    color: si(t),
    closable: !0,
    icon: e.icon,
    action: e.actions,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null ? !0 : void 0,
    life: ci(
      e.duration ?? n.duration,
      Lc,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function Oc(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = Y.getConfigSnapshot();
  return {
    children: e.content,
    color: si(t),
    loading: n,
    sticky: n,
    icon: e.icon,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null && !n ? !0 : void 0,
    life: ci(
      e.duration ?? r.duration,
      Ic,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const Dc = { destroy: () => {
} };
function Fc(e) {
  return { placement: e.placement, key: e.key };
}
function li() {
  const e = (n) => {
    const r = Oc(n), i = Fc(n), c = Y.getConfigSnapshot().message.maxCount ?? Br;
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
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? Dc,
    config: (n) => {
      Y.patchMessageConfig(n);
    },
    destroy: (n) => {
      Y.destroyMessage(n);
    }
  };
}
const gl = li();
function bl() {
  return ot(() => li(), []);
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
function di() {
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
const yl = di();
function vl() {
  return ot(() => di(), []);
}
const vr = /* @__PURE__ */ new Map(), ko = 3e3;
function $c(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = vr.get(e);
  return n != null && t - n < ko ? !1 : (vr.set(e, t), setTimeout(() => {
    vr.delete(e);
  }, ko), !0);
}
function ui(e) {
  !e.key && !$c(e.message) || Y.pushNotification(Ac(e), {
    placement: e.placement,
    key: e.key
  });
}
function on(e, t, n, r) {
  ui({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const Rc = {
  /** Как antd `notification.open`. */
  open: (e) => {
    ui(e);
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
function xl() {
  return Rc;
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
  stripe: s = !1,
  animation: l = !1,
  indeterminate: u = !1,
  thickness: f = 4,
  reverse: _ = !1,
  border: h = !1,
  style: m
}) {
  const p = So(n), M = So(r);
  return /* @__PURE__ */ g(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": u ? void 0 : p,
      className: w(
        "dmc-progress-bar",
        i ? `dmc-progress-bar--${i}` : void 0,
        !u && s ? "dmc-progress-bar--stripe" : void 0,
        !u && l ? "dmc-progress-bar--animation" : void 0,
        u ? "dmc-progress-bar--indeterminate" : void 0,
        _ ? "dmc-progress-bar--reverse" : void 0,
        h ? "dmc-progress-bar--border" : void 0,
        t
      ),
      style: { height: f, ...m },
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
              width: n != null && !u ? `${p}%` : void 0
            }
          }
        ),
        !u && e ? /* @__PURE__ */ o("div", { className: "dmc-progress-bar__label", children: e }) : null,
        !u && !e && c ? /* @__PURE__ */ g("div", { className: "dmc-progress-bar__label", children: [
          p,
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
function zc({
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
  border: _ = !1,
  style: h
}) {
  const m = Kt().replace(/:/g, ""), p = l > 0 ? l : 128, M = u > 0 ? u : 5, k = p / 2 - M / 2, x = 2 * Math.PI * k, P = wo(n), O = wo(r), R = (100 - P) / 100 * x, I = (100 - O) / 100 * x, F = k / (1 - M / p) * 2, C = M / p * F, y = f ? "-" : "";
  return /* @__PURE__ */ g(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": s ? void 0 : P,
      style: { width: F, height: F, ...h },
      className: w(
        "dmc-progress-circular",
        i ? `dmc-progress-circular--${i}` : void 0,
        s ? "dmc-progress-circular--indeterminate" : void 0,
        f ? "dmc-progress-circular--reverse" : void 0,
        _ ? "dmc-progress-circular--border" : void 0,
        t
      ),
      children: [
        /* @__PURE__ */ g(
          "svg",
          {
            style: { transform: "rotate(-90deg)" },
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${F} ${F}`,
            children: [
              /* @__PURE__ */ o("defs", { children: /* @__PURE__ */ g("linearGradient", { id: m || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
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
                  r: k,
                  strokeWidth: C,
                  strokeDasharray: x,
                  strokeDashoffset: y + (s ? 0 : I)
                }
              ),
              /* @__PURE__ */ o(
                "circle",
                {
                  className: "dmc-progress-circular__overlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: k,
                  strokeWidth: C,
                  strokeDasharray: x,
                  strokeDashoffset: y + R,
                  style: i === "gradient" ? { stroke: `url(#${m || "dmc-progress-gradient"})` } : void 0
                }
              )
            ]
          }
        ),
        e ? /* @__PURE__ */ o("div", { className: "dmc-progress-circular__label", children: e }) : null,
        !s && !e && c ? /* @__PURE__ */ g("div", { className: "dmc-progress-circular__label", children: [
          P,
          "%"
        ] }) : null
      ]
    }
  );
}
function _l({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ o(zc, { ...t }) : /* @__PURE__ */ o(Bc, { ...t });
}
function Hc({ name: e, active: t, action: n }) {
  const [r, i] = E(!1), [c, s] = E(!1), l = r || c, u = (f) => {
    f.preventDefault(), n == null || n();
  };
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: w("dmc-radio-btn__chip"),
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
function kl({ items: e, style: t, size: n }) {
  const r = it(n);
  return /* @__PURE__ */ o(
    "div",
    {
      className: w("dmc-radio-btn", `size-${r}`),
      "data-dmc-size": r,
      style: Z(t),
      children: e == null ? void 0 : e.map((i) => /* @__PURE__ */ o(Hc, { name: i.name, active: i.active, action: i.action }, i.name))
    }
  );
}
function To(e) {
  return e != null && e !== "";
}
function Kc(e) {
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
function Sl({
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
  size: _,
  id: h,
  name: m,
  "aria-label": p,
  style: M,
  ...k
}) {
  const x = it(_), P = Kt(), O = h ?? P, R = `${O}-label`, I = `${O}-listbox`, F = `${O}-error`, C = ae(null), y = ae(null), D = Kc(e), ue = t !== void 0, [Q, ne] = E(n), te = ue ? t : Q, ce = te != null ? D.findIndex((S) => S.value === te) : -1, j = ce >= 0 ? D[ce] : null, [ye, G] = E(!1), [ve, xe] = E(-1), ke = !!(l && u), z = ye && !s, he = z && ve >= 0 && ve < D.length ? `${I}-option-${ve}` : void 0;
  pe(() => {
    s && ye && G(!1);
  }, [s, ye]), pe(() => {
    if (!z) return;
    const S = (U) => {
      C.current && !C.current.contains(U.target) && G(!1);
    };
    return document.addEventListener("mousedown", S), () => document.removeEventListener("mousedown", S);
  }, [z]);
  const le = () => D.findIndex((S) => !S.disabled), Me = () => {
    for (let S = D.length - 1; S >= 0; S -= 1)
      if (!D[S].disabled) return S;
    return -1;
  }, ge = (S, U) => {
    if (D.length === 0) return -1;
    if (S < 0 || S >= D.length)
      return U > 0 ? le() : Me();
    let q = S + U;
    for (; q >= 0 && q < D.length; ) {
      if (!D[q].disabled) return q;
      q += U;
    }
    return S;
  }, Se = (S = 1) => {
    if (s) return;
    let U = -1;
    ce >= 0 && !D[ce].disabled ? U = ce : U = S < 0 ? Me() : le(), xe(U), G(!0);
  }, fe = (S) => {
    var U;
    !S || S.disabled || (ue || ne(S.value), r == null || r(S.value, S), G(!1), (U = y.current) == null || U.focus());
  }, be = () => {
    s || (z ? G(!1) : Se(1));
  }, Ce = (S) => {
    var U;
    if (!s)
      switch (S.key) {
        case "Enter":
        case " ": {
          S.preventDefault(), z ? ve >= 0 && ve < D.length ? fe(D[ve]) : G(!1) : Se(1);
          break;
        }
        case "ArrowDown": {
          S.preventDefault(), z ? xe((q) => ge(q, 1)) : Se(1);
          break;
        }
        case "ArrowUp": {
          S.preventDefault(), z ? xe((q) => ge(q, -1)) : Se(-1);
          break;
        }
        case "Home": {
          z && (S.preventDefault(), xe(le()));
          break;
        }
        case "End": {
          z && (S.preventDefault(), xe(Me()));
          break;
        }
        case "Escape": {
          z && (S.preventDefault(), G(!1), (U = y.current) == null || U.focus());
          break;
        }
        case "Tab": {
          z && G(!1);
          break;
        }
      }
  };
  return /* @__PURE__ */ g(
    "div",
    {
      ref: C,
      className: w("dmc-ui-select", `size-${x}`),
      "data-dmc-size": x,
      "data-open": z ? "true" : "false",
      "data-disabled": s ? "true" : "false",
      "data-error": l ? "true" : "false",
      style: M,
      ...k,
      children: [
        i ? /* @__PURE__ */ o(
          "label",
          {
            id: R,
            htmlFor: O,
            className: "dmc-ui-select-caption",
            children: i
          }
        ) : null,
        m ? /* @__PURE__ */ o("input", { type: "hidden", name: m, value: te ?? "" }) : null,
        /* @__PURE__ */ g("div", { className: "dmc-ui-select-control", children: [
          /* @__PURE__ */ g(
            "button",
            {
              ref: y,
              id: O,
              type: "button",
              className: "dmc-ui-select-trigger",
              role: "combobox",
              "aria-expanded": z,
              "aria-haspopup": "listbox",
              "aria-controls": I,
              "aria-activedescendant": he,
              "aria-labelledby": i ? R : void 0,
              "aria-label": i ? void 0 : p || c || "Выбор значения",
              "aria-invalid": l || void 0,
              "aria-describedby": ke ? F : void 0,
              disabled: s,
              onClick: be,
              onKeyDown: Ce,
              children: [
                /* @__PURE__ */ o("span", { className: "dmc-ui-select-value", children: j ? /* @__PURE__ */ g(zt, { children: [
                  j.color ? /* @__PURE__ */ o(
                    "span",
                    {
                      className: "dmc-ui-select-dot",
                      style: { backgroundColor: j.color },
                      "aria-hidden": "true"
                    }
                  ) : null,
                  /* @__PURE__ */ o("span", { className: "dmc-ui-select-label", children: j.label }),
                  To(j.badge) ? /* @__PURE__ */ o(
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
              id: I,
              className: "dmc-ui-select-dropdown",
              role: "listbox",
              "aria-labelledby": i ? R : void 0,
              children: D.length === 0 ? /* @__PURE__ */ o("li", { className: "dmc-ui-select-empty", role: "presentation", children: f }) : D.map((S, U) => {
                const q = ce === U, We = U === ve;
                return /* @__PURE__ */ g(
                  "li",
                  {
                    id: `${I}-option-${U}`,
                    role: "option",
                    className: "dmc-ui-select-option",
                    "aria-selected": q,
                    "aria-disabled": S.disabled || void 0,
                    "data-selected": q ? "true" : "false",
                    "data-active": We ? "true" : "false",
                    "data-disabled": S.disabled ? "true" : "false",
                    onMouseEnter: () => {
                      S.disabled || xe(U);
                    },
                    onMouseDown: (Ae) => {
                      Ae.preventDefault();
                    },
                    onClick: () => fe(S),
                    children: [
                      S.color ? /* @__PURE__ */ o(
                        "span",
                        {
                          className: "dmc-ui-select-dot",
                          style: { backgroundColor: S.color },
                          "aria-hidden": "true"
                        }
                      ) : null,
                      /* @__PURE__ */ o("span", { className: "dmc-ui-select-option-label", children: S.label }),
                      To(S.badge) ? /* @__PURE__ */ o(
                        "span",
                        {
                          className: "dmc-ui-select-badge",
                          "data-colored": S.color ? "true" : void 0,
                          style: S.color ? { "--dmc-select-badge-color": S.color } : void 0,
                          children: S.badge
                        }
                      ) : null,
                      q ? /* @__PURE__ */ o("span", { className: "dmc-ui-select-check", "aria-hidden": "true", children: "✓" }) : null
                    ]
                  },
                  String(S.value)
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
function wl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ g(
    at,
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
function Tl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ g(
    at,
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
function Nl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ g(
    at,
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
const Wc = [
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
function Ml({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    at,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: Wc.map(([r, i, c, s]) => /* @__PURE__ */ o("circle", { cx: r, cy: i, r: "12.5", fillOpacity: s, children: /* @__PURE__ */ o(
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
function Cl({ size: e = "1em", color: t, className: n }) {
  const r = Kt().replace(/:/g, ""), i = `${r}-hourglass-clip1`, c = `${r}-hourglass-clip2`;
  return /* @__PURE__ */ o(
    at,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: /* @__PURE__ */ g("g", { children: [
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
        /* @__PURE__ */ o("clipPath", { id: i, children: /* @__PURE__ */ g("rect", { x: "15", y: "20", width: "70", height: "25", children: [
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
        /* @__PURE__ */ o("clipPath", { id: c, children: /* @__PURE__ */ g("rect", { x: "15", y: "55", width: "70", height: "25", children: [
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
function El({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    at,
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
function Pl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    at,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 38 38",
      stroke: "currentColor",
      children: /* @__PURE__ */ g("g", { transform: "translate(1 1)", strokeWidth: "2", fill: "none", fillRule: "evenodd", children: [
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
function Ll({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    at,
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
function Il({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ o(
    at,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      fill: "currentColor",
      children: /* @__PURE__ */ g("g", { transform: "scale(0.55)", children: [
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
const Tn = {}, Zn = /* @__PURE__ */ new Map(), Nr = /* @__PURE__ */ new Set();
let fi = 0;
function No(e) {
  const t = Zn.get(e);
  if (t)
    for (const n of t)
      n();
}
function Mo() {
  fi += 1;
  for (const e of Nr)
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
    return Nr.add(e), () => {
      Nr.delete(e);
    };
  },
  getVersion() {
    return fi;
  },
  getSlot(e) {
    var t;
    return (t = Tn[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const i = Tn[e];
    i && i.owner === r && i.key === n || (Tn[e] = { node: t, key: n, owner: r }, No(e), Mo());
  },
  unregister(e, t) {
    const n = Tn[e];
    !n || n.owner !== t || (delete Tn[e], No(e), Mo());
  }
};
function mi(e) {
  const t = se(
    (r) => bt.subscribe(e, r),
    [e]
  ), n = se(() => bt.getSlot(e), [e]);
  return Ht(t, n, n);
}
function Yc() {
  return Ht(
    bt.subscribeVersion,
    bt.getVersion,
    bt.getVersion
  );
}
const jc = 3;
function Mr(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function Cr(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function pi(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    Cr(r) || (n += `${r}=${Mr(e[r])};`);
  return n;
}
function Uc(e, t) {
  const n = Object.keys(e).filter((i) => !Cr(i)), r = Object.keys(t).filter((i) => !Cr(i));
  if (n.length !== r.length) return !1;
  for (const i of r) {
    if (!Object.hasOwn(e, i)) return !1;
    const c = e[i], s = t[i];
    if (c !== s && Mr(c) !== Mr(s))
      return !1;
  }
  return !0;
}
function Er(e, t = 0) {
  if (t > jc) return "[deep]";
  if (e == null || typeof e == "boolean") return "";
  if (typeof e == "string" || typeof e == "number") return String(e);
  if (Array.isArray(e)) {
    let n = "";
    for (const r of e)
      n += `${Er(r, t + 1)}|`;
    return n;
  }
  if (Nt(e)) {
    const n = e, r = n.type;
    let i = "Component";
    if (typeof r == "string") i = r;
    else if (typeof r == "function") {
      const c = r;
      i = c.displayName || c.name || "Component";
    }
    return `${i}:${pi(n.props)}>${Er(n.props.children, t + 1)}`;
  }
  return "?";
}
function Vr(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ o(Wt, { slot: e, children: n });
  };
}
function Wt({ slot: e = "default", children: t, ...n }) {
  const r = Kt(), i = ae({ node: void 0, key: "" }), c = ae({
    snapshot: {},
    token: ""
  });
  let s;
  i.current.node === t ? s = i.current.key : (s = Er(t), i.current = { node: t, key: s });
  let l = c.current.token;
  Uc(c.current.snapshot, n) || (l = pi(n), c.current = { snapshot: n, token: l });
  const u = `${l}#${s}`, f = ae(n);
  f.current = n;
  const _ = ae(t);
  return _.current = t, et(() => () => {
    bt.unregister(e, r);
  }, [e, r]), et(() => {
    const h = _.current, m = Nt(h) ? Pr(h, { key: r, ...f.current }) : h;
    bt.register(e, m, u, r);
  }, [e, u, r]), null;
}
Wt.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const i = mi(e) ?? t;
  return typeof i == "function" ? i(n) : Nt(i) ? Object.keys(n).length === 0 ? i : Pr(i, { ...n, key: i.key }) : /* @__PURE__ */ o(zt, { children: i });
};
Wt.use = () => (Yc(), {
  get: (e) => bt.getSlot(e),
  has: (e) => bt.getSlot(e) != null
});
Wt.Has = ({ name: e, children: t }) => mi(e) ? t : null;
Wt.Title = Vr("title");
Wt.Header = Vr("header");
Wt.Footer = Vr("footer");
const hi = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function Vc(e) {
  return Object.hasOwn(hi, e) ? e : "span";
}
function Al({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: i,
  fz: c,
  style: s,
  ...l
}) {
  const u = Vc(t), { tag: f } = hi[u];
  return /* @__PURE__ */ o(
    Le,
    {
      as: f,
      ...l,
      className: w("dmc-text"),
      "data-dmc-variant": u,
      c: r ?? n,
      fz: c ?? i,
      style: s,
      children: e
    }
  );
}
function Ol({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = _a,
  disabled: i = !1,
  style: c,
  id: s
}) {
  const { theme: l, setTheme: u } = ir(), f = e ?? l, _ = e !== void 0 && t !== void 0, h = s ?? Kt();
  return /* @__PURE__ */ g("label", { htmlFor: h, className: "dmc-theme-select", children: [
    n ? /* @__PURE__ */ o("span", { className: "dmc-theme-select-label", children: n }) : null,
    /* @__PURE__ */ o(
      "select",
      {
        id: h,
        value: f,
        onChange: (p) => {
          const M = p.target.value;
          if (_) {
            t(M);
            return;
          }
          u(M);
        },
        disabled: i,
        "aria-label": n || "Выбор темы",
        className: "dmc-theme-select-control",
        style: Z(c),
        children: r.map(({ value: p, label: M }) => /* @__PURE__ */ o("option", { value: p, children: M }, p))
      }
    )
  ] });
}
function Dl({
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
  trackEndIcon: _
}) {
  const h = it(s);
  if (n === "text")
    return t ? /* @__PURE__ */ o("span", { className: w("dmc-toggle", "dmc-toggle--text", `size-${h}`), "data-dmc-size": h, style: c, children: /* @__PURE__ */ o("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const m = (p) => {
    p.preventDefault(), !l && (r == null || r(p), i == null || i(!e));
  };
  return /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: w("dmc-toggle", `size-${h}`),
      "data-dmc-size": h,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: Z(c),
      onClick: m,
      "aria-pressed": !!e,
      "aria-label": u || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ g("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          f || _ ? /* @__PURE__ */ g("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ o("span", { className: "dmc-toggle__track-icon", children: f }),
            /* @__PURE__ */ o("span", { className: "dmc-toggle__track-icon", children: _ })
          ] }) : null,
          /* @__PURE__ */ o("span", { className: "dmc-toggle__knob" })
        ] }),
        t ? /* @__PURE__ */ o("span", { className: "dmc-toggle__label", children: t }) : null
      ]
    }
  );
}
export {
  gr as ALL_RESIZE_EDGES,
  Qc as Alert,
  ca as Box,
  He as Button,
  el as Container,
  ul as ContainerBorderTitle,
  po as DATA_TABLE_BREAKPOINTS,
  fc as DataTable,
  Wr as DataTableColumn,
  jo as FONT_SCALE,
  Ls as GROUPED_INDENT_STEP,
  Qo as INPUT_NATIVE_TYPE,
  ml as Icon,
  xo as Input,
  sl as LEGACY_M_TOKENS,
  nl as LIGHT_GREY,
  pl as Layout,
  tl as MAST_BLUE,
  Xo as MIN_COLUMN_WIDTH,
  Sr as MODAL_MIN_HEIGHT,
  lo as MODAL_MIN_WIDTH,
  hl as Main,
  N as MarkupTable,
  Wa as Message,
  as as Modal,
  us as Notification,
  _l as Progress,
  Bc as ProgressBar,
  zc as ProgressCircle,
  kl as RadioBtn,
  ar as SIZE_KEYS,
  Sl as Select,
  rl as SideDrawer,
  ja as SideDrawerCloseButton,
  Ya as SiteModalHeader,
  Fr as Spinner,
  at as SpinnerBase,
  wl as SpinnerClock,
  Tl as SpinnerComment,
  Nl as SpinnerCube,
  Ml as SpinnerGrid,
  Cl as SpinnerHourglass,
  El as SpinnerIos,
  Pl as SpinnerOval,
  Ll as SpinnerPie,
  Il as SpinnerRadio,
  _a as THEME_OPTIONS,
  Wt as Template,
  Al as Text,
  ol as ThemeProvider,
  Ol as ThemeSelect,
  Dl as Toggle,
  Ts as applyColumnResizePair,
  vs as breakpointQuery,
  dn as cellText,
  xs as collectLeaves,
  Uo as collectSegments,
  Yn as compareDraft,
  al as controlSizes,
  zs as createTableStorage,
  ws as dataColumnsSpan,
  Vo as dataSegmentsWithoutActions,
  Es as filterRows,
  cl as getFontScale,
  ka as getThemeColors,
  Tr as groupNodes,
  Os as groupedIndentPx,
  As as groupedIndentSteps,
  Is as groupedInlineLayout,
  wt as headerText,
  sn as leafNodes,
  Z as mergeStyle,
  gl as message,
  yl as modal,
  fl as nestedExpandLayout,
  Bs as nextSortRules,
  ns as normalizeResizeEdges,
  Rc as notification,
  ks as orderLeaves,
  ho as orderSegments,
  Ds as paginateRows,
  Ss as partitionActionLeaves,
  _s as presentSegments,
  qo as readColumns,
  nn as readStored,
  Ps as resolveGroupedPresentation,
  mc as resolveIconComponent,
  pc as resolveIconSrc,
  it as resolveSize,
  il as rootMetrics,
  ll as scalePx,
  Jn as segmentSpan,
  Rs as sortRows,
  cn as themes,
  Ns as toCsv,
  dl as tokens,
  bl as useMessage,
  vl as useModal,
  xl as useNotification,
  ir as useTheme,
  Fs as windowRows
};
