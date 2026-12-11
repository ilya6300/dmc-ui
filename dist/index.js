import { jsx as i, jsxs as g, Fragment as bn } from "react/jsx-runtime";
import { useState as E, useRef as ne, useCallback as J, useEffect as pe, createContext as Vn, Fragment as io, isValidElement as bt, cloneElement as hr, createElement as li, useContext as Un, forwardRef as se, useSyncExternalStore as vn, useLayoutEffect as yn, useMemo as $e, Children as gr, useId as xn } from "react";
import { createPortal as ao } from "react-dom";
function br({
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
function yr({
  color: e,
  size: t = 20
}) {
  switch (e) {
    case "success":
      return /* @__PURE__ */ g("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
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
      return /* @__PURE__ */ g("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ i("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ i("path", { d: "M7 7l6 6M13 7l-6 6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
    case "warning":
      return /* @__PURE__ */ g("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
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
      return /* @__PURE__ */ g("svg", { width: t, height: t, viewBox: "0 0 20 20", "aria-hidden": "true", children: [
        /* @__PURE__ */ i("circle", { cx: "10", cy: "10", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ i("path", { d: "M10 9v5M10 6.5h.01", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] });
  }
}
function vr({
  life: e,
  sticky: t = !1,
  pauseOnHover: n = !1,
  showProgress: r = !1,
  onDismiss: o
}) {
  const [c, s] = E(!0), [l, u] = E(1), m = ne(0), v = ne(null), h = ne(null), _ = ne(0), f = ne(!1), T = J(() => {
    s(!1), o();
  }, [o]), S = J(() => {
    v.current != null && (window.clearTimeout(v.current), v.current = null), h.current = null;
  }, []), y = J(
    (I) => {
      if (S(), I <= 0) {
        T();
        return;
      }
      m.current = I, _.current = e ?? I, h.current = Date.now() + I, v.current = window.setTimeout(() => {
        T();
      }, I);
    },
    [S, T, e]
  );
  pe(() => {
    if (!(t || e == null || e <= 0))
      return m.current = e, _.current = e, y(e), () => {
        S();
      };
  }, [S, e, y, t]), pe(() => {
    if (!r || t || e == null || e <= 0 || f.current)
      return;
    let I = 0;
    const C = () => {
      const $ = h.current, b = _.current;
      if ($ == null || b <= 0)
        return;
      const V = Math.max(0, $ - Date.now());
      u(V / b), V > 0 && (I = window.requestAnimationFrame(C));
    };
    return I = window.requestAnimationFrame(C), () => {
      window.cancelAnimationFrame(I);
    };
  }, [e, r, t]);
  const w = J(() => {
    !n || t || e == null || e <= 0 || (f.current = !0, h.current != null && (m.current = Math.max(0, h.current - Date.now())), S());
  }, [S, e, n, t]), A = J(() => {
    !n || t || e == null || e <= 0 || (f.current = !1, y(m.current));
  }, [e, n, y, t]), B = r && e != null && e > 0 && !t;
  return {
    visible: c,
    dismiss: T,
    progressRatio: l,
    handlePause: w,
    handleResume: A,
    showProgressBar: B
  };
}
const di = {}.hasOwnProperty;
function ui(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
  if (typeof e != "object")
    return "";
  if (Array.isArray(e))
    return N(...e);
  if (e.toString !== Object.prototype.toString && !e.toString.toString().includes("[native code]"))
    return e.toString();
  let t = "";
  for (const n in e)
    di.call(e, n) && e[n] && (t = co(t, n));
  return t;
}
function co(e, t) {
  return t ? e ? e + " " + t : e + t : e;
}
function N(...e) {
  return e.reduce(
    (t, n) => co(t, ui(n)),
    ""
  );
}
function We({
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
      className: N("dmc-spinner", r ? `dmc-spinner--${r}` : void 0, t),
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
function xr({ size: e = "1em", thickness: t = 5, color: n, className: r }) {
  return /* @__PURE__ */ i(
    We,
    {
      className: N("dmc-spinner--mat", r),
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
const so = `/* Единственный источник литералов тем: CSS (dmc-*) и JS (useTheme / themes) читают отсюда. */\r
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
`, lo = `/* Size scale: data-dmc-size on component roots — фиксированные --dmc-* без суффиксов */\r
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
`, uo = {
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
}, fi = Object.fromEntries(
  Object.entries(uo).map(([e, t]) => [t, e])
), mi = {
  ...fi,
  mainBlue1: "--dmc-color-primary",
  textMain: "--dmc-color-text-primary",
  textMuted: "--dmc-color-text-secondary",
  bgCard: "--dmc-color-surface",
  lightGrey: "--dmc-color-border",
  borderInput: "--dmc-color-border"
}, fo = ["xs", "s", "m", "l", "xl"], Fe = {
  spacing: "--dmc-spacing",
  padding: "--dmc-padding",
  margin: "--dmc-margin",
  radius: "--dmc-border-radius",
  fontSize: "--dmc-font-size"
}, mo = {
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
  Object.entries(mo).map(([e, t]) => [t, e])
);
function _r(e, t) {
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
function pi(e, t) {
  return _r(e, `[data-dmc-theme="${t}"]`);
}
function hi(e) {
  return _r(e, ":root");
}
function po(e, t) {
  return _r(e, `[data-dmc-size="${t}"]`);
}
function jn(e) {
  const t = {}, n = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    t[r[1]] = r[2].trim();
  return t;
}
function Gn(e, t, n = 0) {
  if (n > 8) return e;
  const r = /^var\(\s*(--[\w-]+)\s*\)$/.exec(e);
  if (!r) return e;
  const o = t[r[1]];
  return o === void 0 ? e : Gn(o, t, n + 1);
}
function gi(e) {
  const t = jn(e), n = {};
  for (const [r, o] of Object.entries(uo)) {
    const c = t[r];
    c !== void 0 && (n[o] = Gn(c, t));
  }
  return n;
}
const bi = /\[data-dmc-theme="([^"]+)"\]\s*\{/g;
function yi(e) {
  const t = [];
  let n;
  for (; (n = bi.exec(e)) !== null; )
    t.push(n[1]);
  return t;
}
function vi(e) {
  const t = {};
  for (const n of yi(e))
    t[n] = gi(pi(e, n));
  return t;
}
function hn() {
  return { base: "", xs: "", s: "", m: "", l: "", xl: "" };
}
function Be(e, t) {
  const n = e[t];
  return n === void 0 ? "" : Gn(n, e);
}
function xi(e, t) {
  const n = jn(hi(e)), r = hn(), o = hn(), c = hn(), s = hn(), l = hn(), u = Be(n, Fe.spacing), m = Be(n, Fe.padding), v = Be(n, Fe.margin), h = Be(n, Fe.radius), _ = Be(n, Fe.fontSize);
  r.base = u, r.m = u, o.base = m, o.m = m, c.base = v, c.m = v, s.base = h, s.m = h, l.base = _, l.m = _;
  for (const f of fo) {
    const T = jn(po(t, f));
    r[f] = Be(T, Fe.spacing) || r[f], o[f] = Be(T, Fe.padding) || o[f], c[f] = Be(T, Fe.margin) || c[f], s[f] = Be(T, Fe.radius) || s[f], l[f] = Be(T, Fe.fontSize) || l[f];
  }
  return { spacing: r, padding: o, margin: c, radius: s, fontSize: l };
}
function _i(e) {
  const t = jn(e), n = {};
  for (const [r, o] of Object.entries(mo)) {
    const c = t[r];
    c !== void 0 && (n[o] = Gn(c, t));
  }
  return n;
}
function ki(e) {
  const t = {};
  for (const n of fo) {
    const r = _i(po(e, n));
    t[n] = r;
  }
  return t;
}
const Si = 4, cr = vi(so);
function wi(e, t = 12) {
  if (t === 0) return "none";
  const n = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${Si}px ${t}px ${n}`;
}
function Ti(e) {
  var t;
  return {
    ...e,
    cardShadow: wi(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: `1px solid ${e.border}`,
    lightGrey: ((t = cr.light) == null ? void 0 : t.border) ?? e.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function Ni() {
  const e = {};
  for (const t of Object.keys(cr))
    e[t] = Ti(cr[t]);
  return e;
}
const en = Ni();
var ro;
const Ms = ((ro = en.light) == null ? void 0 : ro.primary) ?? "#2196f3";
var oo;
const Cs = ((oo = en.light) == null ? void 0 : oo.border) ?? "#e2e8f0", Mi = [
  { value: "system", label: "Системная" },
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function ho(e) {
  return e && Object.hasOwn(en, e) ? en[e] : en.light;
}
const He = xi(so, lo), qn = ki(lo), Es = en.light;
function H(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
function Ci({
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
function Ps({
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
  onClick: v,
  life: h,
  sticky: _ = !1,
  loading: f = !1,
  pauseOnHover: T = !1,
  showProgress: S = !1,
  style: y
}) {
  const w = J(() => {
    m == null || m();
  }, [m]), { visible: A, dismiss: B, progressRatio: I, handlePause: C, handleResume: $, showProgressBar: b } = vr({
    life: h,
    sticky: _,
    pauseOnHover: T,
    showProgress: S,
    onDismiss: w
  });
  if (!A)
    return null;
  const V = c ?? !!l, re = t ?? null, U = f ? /* @__PURE__ */ i(xr, { size: 18, thickness: 4 }) : o || (V ? /* @__PURE__ */ i(yr, { color: n }) : null);
  return /* @__PURE__ */ g(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: N(
        "dmc-alert",
        l ? "dmc-alert--banner" : void 0,
        b ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": n,
      "data-variant": r,
      style: H(y, v ? { cursor: "pointer" } : void 0),
      onClick: v,
      onMouseEnter: C,
      onMouseLeave: $,
      children: [
        U ? /* @__PURE__ */ i("div", { className: "dmc-alert__icon", children: U }) : null,
        /* @__PURE__ */ g("div", { className: "dmc-alert__body", children: [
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
            children: /* @__PURE__ */ i(Ci, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        b ? /* @__PURE__ */ i(
          br,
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
function go({ as: e, to: t }) {
  return t ? "a" : e;
}
const Ei = {
  render: go
}, Pi = Vn(Ei);
function Li(e) {
  const t = {};
  for (const n of Object.keys(e))
    n !== "render" && (t[n] = e[n]);
  return t;
}
function Ai(e) {
  return typeof e != "object" || e === null ? !1 : typeof e.render == "function";
}
function Kn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ir(e) {
  if (typeof e == "string" || typeof e == "number" || Kn(e))
    return e;
}
function Or(e) {
  return Kn(e) ? e : void 0;
}
function Ii() {
  return Un(Pi);
}
function Oi(e) {
  const t = e, n = se(
    e
  );
  return n.displayName = t.displayName ?? t.name, n;
}
function zi(e, t, n, r) {
  return typeof e != "function" ? e : Ai(t) ? (o) => e({ ...o, ...Kn(n) ? n : {} }, r) : e(Kn(n) ? n : {}, r);
}
function bo(e, t, n) {
  const r = Ii(), o = r.render ?? go, c = {
    ...Li(r),
    ...t,
    as: o(t)
  }, s = c.as, l = c.children, u = c.if, m = { ...c };
  if (delete m.as, delete m.children, delete m.if, delete m.render, (u == null ? void 0 : u(n)) === !1)
    return null;
  const v = s === void 0 ? e : s;
  if (!v)
    return null;
  const h = { ...m };
  for (const f of ["className", "style"])
    f in m && m[f] && typeof m[f] == "function" && (h[f] = zi(m[f], v, n, m));
  h["aria-labelledby"] && h["aria-labelledby"] === h.id && delete h["aria-labelledby"];
  const _ = typeof l == "function" ? l(n) : l;
  if (v === io) {
    if (!bt(_))
      return _;
    const f = _.props ?? {}, T = Ir(
      typeof f.className == "function" ? f.className(n, h.className) : f.className
    ), S = Or(
      typeof f.style == "function" ? f.style(n, h.style) : f.style
    ), y = Or(h.style), w = N(T, Ir(h.className)), A = { ...S, ...y }, { className: B, style: I, ...C } = h, $ = { ...C };
    return w && ($.className = w), Object.keys(A).length > 0 && ($.style = A), hr(_, $);
  }
  return li(v, h, _);
}
bo.displayName = "internal/render";
const Di = "_side_1icj5_1", Fi = {
  side: Di
}, Xn = [
  { key: "xl", query: "(min-width: 1280px)" },
  { key: "l", query: "(min-width: 1024px)" },
  { key: "m", query: "(min-width: 768px)" },
  { key: "s", query: "(min-width: 640px)" },
  { key: "xs", query: "(min-width: 384px)" }
], Bi = /* @__PURE__ */ new Set([
  "base",
  ...Xn.map((e) => e.key)
]), Yn = {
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
}, zr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Dr = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
  stretch: "stretch",
  baseline: "baseline",
  normal: "normal"
}, Fr = {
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
}, $i = /* @__PURE__ */ new Set(["p", "px", "py", "pt", "pr", "pb", "pl"]), Hi = /* @__PURE__ */ new Set(["m", "mx", "my", "mt", "mr", "mb", "ml"]), Wi = /* @__PURE__ */ new Set([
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
function Br() {
  const e = /* @__PURE__ */ new Set();
  if (typeof window > "u" || typeof window.matchMedia != "function")
    return e;
  for (const t of Xn)
    window.matchMedia(t.query).matches && e.add(t.key);
  return e;
}
function ji() {
  const [e, t] = E(Br);
  return pe(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const n = Xn.map((o) => window.matchMedia(o.query)), r = () => {
      const o = Br();
      t((c) => c.size === o.size && [...o].every((s) => c.has(s)) ? c : o);
    };
    return n.forEach((o) => o.addEventListener("change", r)), r(), () => {
      n.forEach((o) => o.removeEventListener("change", r));
    };
  }, []), e;
}
function yo(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Object.keys(e).some((t) => Bi.has(t));
}
function Ki(e, t) {
  if (!yo(e))
    return e;
  for (const n of Xn) {
    const r = e[n.key];
    if (t.has(n.key) && r != null)
      return r;
  }
  return e.base;
}
function On(e, t) {
  return `var(--dmc-${t ? `${t}-` : ""}${e})`;
}
function Yi(e, t, n) {
  if (typeof t != "string")
    return t;
  if (e === "align" && t in zr)
    return zr[t];
  if (e === "justify" && t in Dr)
    return Dr[t];
  if ((e === "bg" || e === "c") && t in Fr)
    return On(Fr[t], n);
  if (t in Ri) {
    if ($i.has(e))
      return On("padding", n);
    if (Hi.has(e))
      return On("margin", n);
    if (e === "bd")
      return On("border-radius", n);
  }
  return t;
}
function Vi(e, t, n) {
  const r = Yi(e, t, n);
  if (!(r == null || r === !1))
    return typeof r == "number" && Wi.has(e) ? `${r}px` : String(r);
}
function Ui(e, t, n) {
  const r = {};
  for (const o of Object.keys(Yn)) {
    if (!(o in e))
      continue;
    const c = Vi(o, Ki(e[o], t), n);
    c != null && (r[Yn[o]] = c);
  }
  return r;
}
const Gi = /* @__PURE__ */ new Set();
function qi(e) {
  const t = e;
  for (const n of Object.keys(Yn))
    if (n in t && yo(t[n]))
      return !0;
  return !1;
}
function vo(e, t, n, r, o, c, s) {
  const l = {};
  for (const u of Object.keys(t))
    u in Yn || (l[u] = t[u]);
  return bo(e ?? "div", {
    ...l,
    style: { ...Ui(t, c, s), ...n },
    children: r,
    ref: o
  });
}
const Xi = se(function({ as: t, style: n, children: r, prefix: o, ...c }, s) {
  return vo(t, c, n, r, s, Gi, o);
}), Ji = se(function({ as: t, style: n, children: r, prefix: o, ...c }, s) {
  const l = ji();
  return vo(t, c, n, r, s, l, o);
}), ce = se(function(t, n) {
  return qi(t) ? /* @__PURE__ */ i(Ji, { ...t, ref: n }) : /* @__PURE__ */ i(Xi, { ...t, ref: n });
});
ce.displayName = "internal/Unstyled";
const Zi = {
  xs: { p: "4px", gap: 4, fz: 12, lh: "1.33" },
  s: { p: "4px 8px", gap: 8, fz: 14, lh: "1.25" },
  l: { p: "12px 16px", gap: 16, fz: 18, lh: "1.55" },
  xl: { p: "12px 16px", gap: 16, fz: 20, lh: "1.4" }
};
function Qi({
  dense: e,
  size: t,
  noPadding: n
}) {
  let r = "8px 12px", o = 12, c, s;
  if (e && (r = "4px 8px", o = 8), t) {
    const l = Zi[t];
    r = l.p, o = l.gap, c = l.fz, s = l.lh;
  }
  return n && (r = 0, o = 0), { p: r, gap: o, fz: c, lh: s };
}
function Rr(e) {
  return e ? /* @__PURE__ */ i(
    ce,
    {
      as: "span",
      className: Fi.side,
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
const kr = Oi(function({
  className: t,
  bodyClass: n,
  noPadding: r,
  col: o,
  row: c,
  noWrap: s,
  dense: l,
  square: u,
  size: m,
  align: v,
  justify: h,
  children: _,
  leftSection: f,
  rightSection: T,
  style: S,
  ...y
}, w) {
  const A = Qi({ dense: l, size: m, noPadding: r }), B = N(typeof t == "function" ? t({}) : t), I = _ ? /* @__PURE__ */ i(
    ce,
    {
      as: "span",
      className: n,
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      dir: c ? "row" : "column",
      align: v ?? "start",
      justify: h ?? "center",
      flex: "1 1 auto",
      children: _
    }
  ) : null;
  return /* @__PURE__ */ g(
    ce,
    {
      ...y,
      ref: w,
      d: "flex",
      wrap: s ? "nowrap" : "wrap",
      dir: o ? "column" : void 0,
      pos: "relative",
      p: A.p,
      gap: A.gap,
      fz: A.fz,
      lh: A.lh,
      className: B || void 0,
      style: { borderRadius: u ? 0 : 4, ...S },
      children: [
        Rr(f),
        I,
        Rr(T)
      ]
    }
  );
});
kr.displayName = "internal/Sections";
function ea({
  children: e,
  style: t,
  title: n,
  w: r,
  shadow: o = 12,
  as: c = "div",
  ...s
}) {
  return /* @__PURE__ */ g(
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
const ta = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" }
};
function na(e, t) {
  if (e == null)
    return { variant: "filled", color: t };
  const n = ta[e];
  return n ? { variant: n.variant, color: n.color } : e === "outline" ? { variant: "outline", color: t } : { variant: e, color: t };
}
function tt({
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
  leftSection: v,
  rightSection: h,
  type: _ = "button",
  style: f,
  onClick: T,
  className: S,
  ...y
}) {
  const { variant: w, color: A } = na(t, n), B = u || l, I = !e && !!v != !!h, C = I || o === "round", $ = (b) => {
    if (B) {
      b.preventDefault();
      return;
    }
    T == null || T(b);
  };
  return /* @__PURE__ */ i(
    ce,
    {
      as: "button",
      type: _,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: C ? 0 : r,
      ...y,
      "data-dmc-size": r,
      "data-color": A,
      className: N(
        "dmc-button",
        `dmc-button--${w}`,
        o !== "default" ? `dmc-button--${o}` : void 0,
        c ? "dmc-button--block" : void 0,
        s ? "dmc-button--flat" : void 0,
        l ? "dmc-button--loading" : void 0,
        m ? "dmc-button--active" : void 0,
        I ? "dmc-button--icon" : void 0,
        S
      ),
      style: f,
      disabled: B,
      "aria-busy": l || void 0,
      "aria-pressed": m || void 0,
      onClick: $,
      children: /* @__PURE__ */ i(
        kr,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: v,
          rightSection: h,
          style: { padding: 0, borderRadius: 0 },
          children: e
        }
      )
    }
  );
}
const ra = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]), oa = /* @__PURE__ */ new Set(["start", "end", "center", "stretch"]), ia = {
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function aa(e) {
  return ra.has(e) ? e : "start";
}
function ca(e) {
  return e === "between" || e === "around" || e === "evenly" ? { alignItems: ia[e] } : oa.has(e) ? { align: e } : { align: "stretch" };
}
function Ls({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: o = "start",
  align: c = "stretch",
  gap: s = 10,
  ...l
}) {
  const u = ca(c);
  return /* @__PURE__ */ i(
    ce,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: aa(o),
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
const $r = 24, Sr = 1, xo = "topRight", _o = "top", sa = [
  "top",
  "topLeft",
  "topRight",
  "bottom",
  "bottomLeft",
  "bottomRight",
  "center",
  "centerLeft",
  "centerRight"
], la = [
  "top",
  "bottom",
  "center",
  "centerLeft",
  "centerRight"
];
function wr() {
  return {
    notification: { placement: xo },
    message: { placement: _o, maxCount: Sr }
  };
}
function da(e, t) {
  return e ?? t.placement ?? xo;
}
function ua(e, t) {
  return e ?? t.placement ?? _o;
}
function fa(e) {
  return e === "top" || e.startsWith("top");
}
function ma(e) {
  return e === "bottom" || e.startsWith("bottom");
}
function pa(e) {
  return e === "center" || e.startsWith("center");
}
function Hr(e, t) {
  return pa(e) ? {} : fa(e) ? { top: t.top ?? $r, bottom: void 0 } : ma(e) ? { bottom: t.bottom ?? $r, top: void 0 } : {};
}
const ha = [], ga = [];
let be = [], te = [], sr = 0, Rn = !1, ae = wr();
const Ct = /* @__PURE__ */ new Map(), Ae = /* @__PURE__ */ new Map(), $n = /* @__PURE__ */ new Map(), lr = /* @__PURE__ */ new Set();
function Re(e) {
  const t = $n.get(e);
  if (t)
    for (const n of t)
      n();
}
function er() {
  for (const e of lr)
    e();
}
function ko() {
  return sr += 1, sr;
}
function Et(e) {
  var t;
  (t = e == null ? void 0 : e.onClose) == null || t.call(e);
}
function _n(e, t) {
  if (!(e != null && e._key))
    return;
  t.get(e._key) === e._messageId && t.delete(e._key);
}
function tr(e) {
  const t = be.find((n) => n._messageId === e);
  t && (_n(t, Ct), Et(t), be = be.filter((n) => n._messageId !== e), Re("notification"));
}
function zn(e) {
  const t = te.find((n) => n._messageId === e);
  t && (_n(t, Ae), Et(t), te = te.filter((n) => n._messageId !== e), Re("message"));
}
function ba() {
  const e = ae.notification.maxCount;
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
      _n(l, Ct), Et(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  be = n;
}
function Wr() {
  const e = ae.message.maxCount ?? Sr;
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
      _n(l, Ae), Et(l);
    n = n.filter((l) => !s.has(l._messageId));
  }
  te = n;
}
function ya(e, t) {
  const n = da(
    t == null ? void 0 : t.placement,
    ae.notification
  );
  return {
    ...e,
    _messageId: ko(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function nr(e, t) {
  const n = ua(t == null ? void 0 : t.placement, ae.message);
  return {
    ...e,
    _messageId: ko(),
    _placement: n,
    _key: t == null ? void 0 : t.key
  };
}
function rr(e) {
  var t;
  Rn || typeof process < "u" && ((t = process.env) == null ? void 0 : t.NODE_ENV) !== "production" && console.warn(
    `[dmc-ui] ${e} вызван до mount FeedbackHost (ThemeProvider); событие буферизуется в store.`
  );
}
const Y = {
  subscribe(e, t) {
    let n = $n.get(e);
    return n || (n = /* @__PURE__ */ new Set(), $n.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && $n.delete(e);
    };
  },
  subscribeConfig(e) {
    return lr.add(e), () => {
      lr.delete(e);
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
    }, er();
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
    }, er();
  },
  getNotificationSnapshot() {
    return be;
  },
  getMessageSnapshot() {
    return te;
  },
  setHostReady(e) {
    Rn = e;
  },
  isHostReady() {
    return Rn;
  },
  pushNotification(e, t) {
    if (rr("notification"), t != null && t.key) {
      const r = Ct.get(t.key);
      r != null && tr(r);
    }
    const n = ya(e, t);
    return t != null && t.key && Ct.set(t.key, n._messageId), be = [...be, n], ba(), Re("notification"), n._messageId;
  },
  removeNotification(e) {
    be.every((t) => t._messageId !== e) || tr(e);
  },
  destroyNotification(e) {
    if (e == null) {
      for (const n of be)
        Et(n);
      be = [], Ct.clear(), Re("notification");
      return;
    }
    const t = Ct.get(e);
    t != null && tr(t);
  },
  clearNotifications() {
    Y.destroyNotification();
  },
  replaceMessage(e, t) {
    if (rr("message"), t != null && t.key) {
      const r = Ae.get(t.key);
      r != null && zn(r);
      const o = nr(e, t);
      return Ae.set(t.key, o._messageId), te = [...te, o], Wr(), Re("message"), o._messageId;
    }
    for (const r of te)
      _n(r, Ae), Et(r);
    Ae.clear();
    const n = nr(e, t);
    return te = [n], Re("message"), n._messageId;
  },
  showMessage(e, t) {
    if (rr("message"), t != null && t.key) {
      const r = Ae.get(t.key);
      r != null && zn(r);
    }
    const n = nr(e, t);
    return t != null && t.key && Ae.set(t.key, n._messageId), te = [...te, n], Wr(), Re("message"), n._messageId;
  },
  removeMessage(e) {
    te.every((t) => t._messageId !== e) || zn(e);
  },
  destroyMessage(e) {
    if (e == null) {
      for (const n of te)
        Et(n);
      te = [], Ae.clear(), Re("message");
      return;
    }
    const t = Ae.get(e);
    t != null && zn(t);
  },
  /** Только для unit-тестов. */
  resetForTests() {
    be = [], te = [], sr = 0, Rn = !1, Ct.clear(), Ae.clear(), ae = wr(), Re("notification"), Re("message"), er();
  }
};
function va() {
  const e = J(
    (r) => Y.subscribe("notification", r),
    []
  ), t = J(() => Y.getNotificationSnapshot(), []), n = J(() => ha, []);
  return vn(e, t, n);
}
function xa() {
  const e = J(
    (r) => Y.subscribe("message", r),
    []
  ), t = J(() => Y.getMessageSnapshot(), []), n = J(() => ga, []);
  return vn(e, t, n);
}
const _a = wr();
function ka() {
  const e = J(
    (r) => Y.subscribeConfig(r),
    []
  ), t = J(() => Y.getConfigSnapshot(), []), n = J(() => _a, []);
  return vn(e, t, n);
}
const So = Vn(null);
function wo() {
  return Un(So);
}
function Sa({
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
  showProgress: v = !1,
  style: h,
  _messageId: _
}) {
  const f = wo(), T = J(() => {
    _ != null && (f == null || f.remove(_)), l == null || l();
  }, [_, l, f]), { visible: S, progressRatio: y, handlePause: w, handleResume: A, showProgressBar: B } = vr({
    life: c,
    sticky: s,
    pauseOnHover: m,
    showProgress: v,
    onDismiss: T
  });
  if (!S)
    return null;
  const I = r ?? (n == null && !o), C = o ? /* @__PURE__ */ i(xr, { size: 18, thickness: 4 }) : n || (I ? /* @__PURE__ */ i(yr, { color: t }) : null);
  return /* @__PURE__ */ g(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: N("dmc-message", B ? "dmc-message--with-progress" : void 0),
      "data-color": t,
      style: H(h, u ? { cursor: "pointer" } : void 0),
      onClick: u,
      onMouseEnter: w,
      onMouseLeave: A,
      children: [
        C ? /* @__PURE__ */ i("div", { className: "dmc-message__icon", children: C }) : null,
        /* @__PURE__ */ i("div", { className: "dmc-message__content", children: e }),
        B ? /* @__PURE__ */ i(
          br,
          {
            ratio: y,
            color: t,
            trackClassName: "dmc-message__progress-track",
            barClassName: "dmc-message__progress-bar"
          }
        ) : null
      ]
    }
  );
}
function wa({
  onClick: e,
  label: t,
  className: n
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: N("dmc-feedback-close-btn", n),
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
function Ta({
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
  onClose: v,
  onClick: h,
  pauseOnHover: _ = !1,
  showProgress: f = !1,
  style: T,
  _messageId: S
}) {
  const y = wo(), w = J(() => {
    S != null && (y == null || y.remove(S)), v == null || v();
  }, [S, v, y]), { visible: A, dismiss: B, progressRatio: I, handlePause: C, handleResume: $, showProgressBar: b } = vr({
    life: u,
    sticky: m,
    pauseOnHover: _,
    showProgress: f,
    onDismiss: w
  });
  if (!A)
    return null;
  const V = c ?? (o == null && !l), re = s || S != null && y != null, U = l ? /* @__PURE__ */ i(xr, { size: 18, thickness: 4 }) : o || (V ? /* @__PURE__ */ i(yr, { color: r }) : null);
  return /* @__PURE__ */ g(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: N(
        "dmc-notification",
        b ? "dmc-notification--with-progress" : void 0
      ),
      "data-color": r,
      style: H(T, h ? { cursor: "pointer" } : void 0),
      onClick: h,
      onMouseEnter: C,
      onMouseLeave: $,
      children: [
        U ? /* @__PURE__ */ i("div", { className: "dmc-notification__icon", children: U }) : null,
        /* @__PURE__ */ g("div", { className: "dmc-notification__body", children: [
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
            children: /* @__PURE__ */ i(wa, { label: "Закрыть", onClick: () => B() })
          }
        ) : null,
        b ? /* @__PURE__ */ i(
          br,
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
function Na(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function Ma(e) {
  const { _messageId: t, _placement: n, _key: r, ...o } = e;
  return { ...o, _messageId: t };
}
function jr({
  channel: e,
  placement: t,
  items: n,
  remove: r,
  offsetStyle: o
}) {
  const c = $e(() => ({ remove: r }), [r]);
  if (n.length === 0)
    return null;
  const s = e === "message" ? `dmc-feedback-host--message-${t}` : `dmc-feedback-host--${t}`;
  return /* @__PURE__ */ i(
    "div",
    {
      className: N(
        "dmc-feedback-host",
        e === "notification" ? "dmc-feedback-host--notification" : "dmc-feedback-host--message",
        s,
        t === "bottom" || t === "bottomLeft" || t === "bottomRight" ? "dmc-feedback-host--from-bottom" : void 0
      ),
      style: o,
      "aria-live": "polite",
      children: /* @__PURE__ */ i(So.Provider, { value: c, children: e === "message" ? n.map((u) => /* @__PURE__ */ i(Sa, { ...Na(u) }, u._messageId)) : n.map((u) => /* @__PURE__ */ i(Ta, { ...Ma(u) }, u._messageId)) })
    }
  );
}
function Ca() {
  const e = va(), t = xa(), n = ka();
  return yn(() => (Y.setHostReady(!0), () => {
    Y.setHostReady(!1);
  }), []), /* @__PURE__ */ g(bn, { children: [
    sa.map((r) => /* @__PURE__ */ i(
      jr,
      {
        channel: "notification",
        placement: r,
        items: e.filter((o) => o._placement === r),
        remove: (o) => Y.removeNotification(o),
        offsetStyle: Hr(r, n.notification)
      },
      `notification-${r}`
    )),
    la.map((r) => /* @__PURE__ */ i(
      jr,
      {
        channel: "message",
        placement: r,
        items: t.filter((o) => o._placement === r),
        remove: (o) => Y.removeMessage(o),
        offsetStyle: Hr(r, n.message)
      },
      `message-${r}`
    ))
  ] });
}
function Ea(e) {
  const t = {};
  if (e)
    for (const [n, r] of Object.entries(e)) {
      if (r == null || r === "") continue;
      const o = mi[n];
      o && (t[o] = String(r));
    }
  return t;
}
const To = "(prefers-color-scheme: dark)";
function Pa() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? "light" : window.matchMedia(To).matches ? "dark" : "light";
}
function La(e, t) {
  return e === "system" ? t : e;
}
const Aa = ho("light"), Ia = () => {
};
function Oa(e, t) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  const n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (const o of r)
    if (e[o] !== t[o]) return !1;
  return !0;
}
function za(e) {
  const t = ne(e);
  return Oa(t.current, e) || (t.current = e), t.current;
}
const No = Vn({
  theme: "light",
  preference: "light",
  setTheme: Ia,
  colors: Aa,
  spacing: He.spacing,
  padding: He.padding,
  margin: He.margin,
  radius: He.radius,
  fontSize: He.fontSize,
  sizes: qn
});
function As({
  children: e,
  theme: t,
  onThemeChange: n,
  defaultTheme: r = "light",
  colors: o
}) {
  const c = za(o), [s, l] = E(r), [u, m] = E(Pa), v = t !== void 0, h = v ? t : s, _ = La(h, u);
  pe(() => {
    if (h !== "system" || typeof window.matchMedia != "function")
      return;
    const y = window.matchMedia(To), w = () => m(y.matches ? "dark" : "light");
    return w(), y.addEventListener("change", w), () => y.removeEventListener("change", w);
  }, [h]);
  const f = J(
    (y) => {
      const w = typeof y == "function" ? y(h) : y;
      v || l(w), n == null || n(w);
    },
    [v, n, h]
  ), T = $e(() => {
    const y = ho(_);
    return {
      theme: _,
      preference: h,
      setTheme: f,
      colors: c ? { ...y, ...c } : y,
      spacing: He.spacing,
      padding: He.padding,
      margin: He.margin,
      radius: He.radius,
      fontSize: He.fontSize,
      sizes: qn
    };
  }, [_, h, f, c]), S = $e(() => Ea(c), [c]);
  return /* @__PURE__ */ i(No.Provider, { value: T, children: /* @__PURE__ */ g("div", { className: "dmc-root", "data-dmc-theme": _, style: S, children: [
    e,
    /* @__PURE__ */ i(Ca, {})
  ] }) });
}
function ye() {
  return Un(No);
}
const Kr = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function Da(e) {
  return `(max-width: ${e in Kr ? Kr[e] : e})`;
}
function gt(e, t) {
  return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
function tn(e, t) {
  const n = e[t];
  return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
}
function or(e) {
  return !!e && !e.startsWith(".");
}
function ir(e, t) {
  return {
    field: e.field,
    header: e.header ?? e.field,
    source: e,
    segmentId: t
  };
}
function Fa(e) {
  return Mo(e).flatMap((t) => t.leaves);
}
function Mo(e) {
  const t = [];
  return e.forEach((n, r) => {
    const o = n.nested.filter((s) => or(s.field)), c = n.nested.filter((s) => !or(s.field));
    if (o.length > 0) {
      const s = n.field ?? `group:${r}:${gt(n.header, String(r))}`;
      t.push({
        id: s,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: o.map((l) => ir(l, s)),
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
        leaves: [ir(n, n.field)],
        subheaders: c.map((s) => s.header ?? s.field ?? "")
      });
      return;
    }
    or(n.field) && t.push({
      id: n.field,
      kind: "leaf",
      header: n.header ?? n.field,
      source: n,
      leaves: [ir(n, n.field)],
      subheaders: []
    });
  }), t;
}
function Hn(e) {
  return e.kind === "split" ? Math.max(1, e.subheaders.length) : Math.max(1, e.leaves.length);
}
function Yr(e, t, n) {
  const r = new Map(e.map((s) => [s.id, s])), o = t.filter((s) => r.has(s)), c = e.map((s) => s.id).filter((s) => !o.includes(s));
  return [...o, ...c].map((s) => {
    const l = r.get(s);
    return l.kind !== "group" ? l : { ...l, leaves: Ra(l.leaves, n) };
  });
}
function Ba(e, t) {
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
function Ra(e, t) {
  const n = new Map(e.map((c) => [c.field, c])), r = t.filter((c) => n.has(c)), o = e.map((c) => c.field).filter((c) => !r.includes(c));
  return [...r, ...o].map((c) => n.get(c));
}
function $a(e, t) {
  const n = e.filter((s) => s.source.actions), r = n.filter((s) => (s.source.actionsAt ?? t) === "start"), o = n.filter((s) => (s.source.actionsAt ?? t) === "end");
  return { dataLeaves: e.filter((s) => !s.source.actions), actionLeavesStart: r, actionLeavesEnd: o };
}
function Co(e) {
  return e.flatMap((t) => {
    const n = t.leaves.filter((r) => !r.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function Ha(e) {
  return Co(e).reduce((t, n) => t + Hn(n), 0);
}
const Eo = 80;
function Wa(e, t, n, r = Eo) {
  const o = e - r, c = t - r, s = Math.max(-o, Math.min(n, c));
  return {
    width: e + s,
    nextWidth: t - s
  };
}
const Po = "dmc-data-table-column";
function Tr(e) {
  return null;
}
Tr.displayName = Po;
function Lo(e) {
  const t = [];
  return gr.forEach(e, (n) => {
    if (!bt(n) || n.type.displayName !== Po && n.type !== Tr) return;
    const o = n.props;
    t.push({ ...o, nested: Lo(o.children) });
  }), t;
}
const Ao = ["xs", "s", "m", "l", "xl"];
function fe(e) {
  if (e == null) return 0;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
const me = qn.m, Is = {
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
}, Io = Ao.reduce(
  (e, t) => {
    var n;
    return e[t] = Number.parseFloat(((n = qn[t]) == null ? void 0 : n.fontScale) ?? "1") || 1, e;
  },
  {}
);
function Pt(e) {
  return Ao.includes(e ?? "") ? e : "m";
}
function Os(e) {
  return Io[Pt(e)];
}
function zs(e, t) {
  return Math.round(e * Io[Pt(t)]);
}
function Oo(e) {
  if (e === "center") return "dmc-markup-table__align-center";
  if (e === "end") return "dmc-markup-table__align-end";
}
const ja = se(function({ children: t, ...n }, r) {
  return /* @__PURE__ */ i("div", { ref: r, ...n, children: t });
}), Ka = se(
  function({ className: t, children: n, ...r }, o) {
    return /* @__PURE__ */ i("caption", { ref: o, className: N("dmc-markup-table__caption", t), ...r, children: n });
  }
), Ya = se(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("span", { ref: o, className: N("dmc-markup-table__cell-title", t), ...r, children: n });
}), Va = se(function({ className: t, children: n, bg: r, c: o, style: c, ...s }, l) {
  return /* @__PURE__ */ i(
    ce,
    {
      ...s,
      as: "table",
      ref: l,
      className: N("dmc-markup-table__table", t),
      bg: r,
      c: o,
      style: c,
      children: n
    }
  );
}), Ua = se(function({ className: t, ...n }, r) {
  return /* @__PURE__ */ i("col", { ref: r, className: N("dmc-markup-table__col", t), ...n });
}), Ga = se(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("thead", { ref: o, className: N("dmc-markup-table__thead", t), ...r, children: n });
}), qa = se(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tbody", { ref: o, className: N("dmc-markup-table__tbody", t), ...r, children: n });
}), Xa = se(function({ className: t, children: n, ...r }, o) {
  return /* @__PURE__ */ i("tfoot", { ref: o, className: N("dmc-markup-table__tfoot", t), ...r, children: n });
}), Ja = se(function({ className: t, children: n, bg: r, c: o, style: c, ...s }, l) {
  return /* @__PURE__ */ i(
    ce,
    {
      ...s,
      as: "tr",
      ref: l,
      className: N("dmc-markup-table__tr", t),
      bg: r,
      c: o,
      style: c,
      children: n
    }
  );
}), Za = se(
  function({ className: t, align: n, children: r, bg: o, c, style: s, ...l }, u) {
    return /* @__PURE__ */ i(
      ce,
      {
        ...l,
        as: "th",
        ref: u,
        className: N("dmc-markup-table__th", Oo(n), t),
        bg: o,
        c,
        style: H(s),
        children: r
      }
    );
  }
), Qa = se(
  function({ className: t, align: n, children: r, bg: o, c, style: s, ...l }, u) {
    return /* @__PURE__ */ i(
      ce,
      {
        ...l,
        as: "td",
        ref: u,
        className: N("dmc-markup-table__td", Oo(n), t),
        bg: o,
        c,
        style: H(s),
        children: r
      }
    );
  }
);
function ec(e, t, n, r) {
  const o = e ?? "rows";
  return {
    row: t ?? (o === "rows" || o === "all"),
    col: n ?? (o === "columns" || o === "all"),
    outer: r ?? o === "all"
  };
}
function k({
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
  layout: v = "fixed",
  stickyHeader: h = !1,
  style: _,
  className: f,
  ...T
}) {
  const { colors: S } = ye(), y = typeof h == "object" ? h.top : 0, w = ec(c, s, l, u);
  return /* @__PURE__ */ i(
    "div",
    {
      ...T,
      className: N(
        "dmc-markup-table",
        n ? "dmc-markup-table--striped" : void 0,
        r ? "dmc-markup-table--hover" : void 0,
        o ? "dmc-markup-table--dense" : void 0,
        w.row ? "dmc-markup-table--row-border" : void 0,
        w.col ? "dmc-markup-table--col-border" : void 0,
        w.outer ? "dmc-markup-table--border" : void 0,
        m ? "dmc-markup-table--show-title" : void 0,
        f
      ),
      "data-dmc-size": Pt(t),
      "data-layout": v,
      "data-sticky": h ? "true" : void 0,
      style: H(
        { color: S.textPrimary },
        h ? { "--dmc-markup-sticky-top": `${y}px` } : void 0,
        _
      ),
      children: e
    }
  );
}
k.Container = ja;
k.Table = Va;
k.Caption = Ka;
k.CellTitle = Ya;
k.Col = Ua;
k.Thead = Ga;
k.Tbody = qa;
k.Tfoot = Xa;
k.Tr = Ja;
k.Th = Za;
k.Td = Qa;
function Vr(e) {
  return /[",\n;]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
}
function tc(e, t) {
  const n = t.map((o) => Vr(gt(o.header, o.field))).join(","), r = e.map((o) => t.map((c) => Vr(tn(o, c.field))).join(","));
  return [n, ...r].join(`
`);
}
function Dn(e) {
  return e && zo(e) ? { op: e.op, value: String(e.value) } : { op: "eq", value: "" };
}
function zo(e) {
  return !e || Array.isArray(e) || typeof e != "object" || !("op" in e) ? !1 : e.op === "gt" || e.op === "lt" || e.op === "gte" || e.op === "lte" || e.op === "eq";
}
function nc(e) {
  return e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : "op" in e && "value" in e ? String(e.value).trim() === "" : Object.keys(e).length === 0;
}
function rc(e, t, n, r) {
  var c, s;
  if (n.onFilter) return n.onFilter(r, t);
  const o = ((c = n.filter) == null ? void 0 : c.type) ?? "search";
  if (o === "search" || typeof r == "string") {
    const l = typeof r == "string" ? r.trim() : "";
    return (((s = n.filter) == null ? void 0 : s.type) === "search" ? n.filter.operator ?? "contains" : "contains") === "equals" ? e === l : e.toLowerCase().includes(l.toLowerCase());
  }
  if (o === "compare" && zo(r)) {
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
function oc(e, t, n) {
  const r = t.filter((o) => {
    if (!o.field) return !1;
    const c = n[o.field];
    return c != null && !nc(c);
  });
  return r.length === 0 ? e : e.filter(
    (o) => r.every(
      (c) => rc(tn(o.row, c.field), o.row, c, n[c.field])
    )
  );
}
function dr(e, t, n = 0) {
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
    const l = tn(s.row, r), u = c.get(l);
    u ? u.push(s) : c.set(l, [s]);
  }
  return [...c.entries()].map(([s, l]) => ({
    data: l[0].row,
    index: `g:${r}:${s}`,
    isParent: !0,
    isChildren: n > 0,
    nodes: dr(l, o, n + 1),
    groupLevel: n,
    expandKey: `${r}:${s}`,
    label: s
  }));
}
function Qt(e) {
  return e.flatMap((t) => t.isParent ? Qt(t.nodes) : [t]);
}
function ic(e, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!e) return "inline";
  const r = t.find((o) => o.field === e);
  return r != null && r.source.group && r.source.grouped ? "nested-table" : "inline";
}
const ac = 16;
function cc(e) {
  return { level: Math.max(0, e) };
}
function sc(e, t) {
  return e <= 0 || t < 0 ? 0 : Math.max(0, e - t);
}
function lc(e, t) {
  const n = sc(e, t);
  return n > 0 ? 8 + n * ac : 0;
}
function Ds(e, t, n = "start", r = "grouped") {
  if (t < 0 || e <= 0)
    return { padStart: 0, padEnd: 0, nestedColspan: Math.max(e, 0), leafOffset: 0 };
  const o = r === "group" ? t + 1 : t, c = Math.min(Math.max(o, 0), e), s = e - c;
  return n === "end" ? { padStart: 0, padEnd: c, nestedColspan: s, leafOffset: c } : { padStart: c, padEnd: 0, nestedColspan: s, leafOffset: c };
}
function dc(e, t, n) {
  const r = n > 0 ? n : e.length || 1, o = Math.max(0, t - 1) * r;
  return e.slice(o, o + r);
}
function uc(e, t, n, r) {
  const o = Math.max(0, Math.floor(t / r) - 2), c = Math.ceil(n / r) + 4, s = e.slice(o, o + c);
  return {
    items: s,
    padTop: o * r,
    padBottom: Math.max(0, (e.length - o - s.length) * r)
  };
}
function fc(e, t) {
  const n = Number(e), r = Number(t);
  return e !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(r) ? n - r : e.localeCompare(t, "ru");
}
function mc(e, t) {
  if (t.length === 0) return e;
  const n = [...e];
  return n.sort((r, o) => {
    for (const c of t) {
      const s = fc(tn(r.row, c.key), tn(o.row, c.key));
      if (s !== 0) return c.descending ? -s : s;
    }
    return 0;
  }), n;
}
function pc(e, t, n) {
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
const Do = {
  text: "text",
  number: "number",
  key: "number"
}, hc = {
  text: { minWidth: 132, maxWidth: 500 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, gc = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function bc(e) {
  return Object.hasOwn(Do, e) ? e : "text";
}
function Ur(e) {
  return {
    target: { value: e },
    currentTarget: { value: e }
  };
}
function Gr(e, t = 0) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function yc(e, t, n) {
  let r = e;
  return t != null && Number.isFinite(t) && (r = Math.max(t, r)), n != null && Number.isFinite(n) && (r = Math.min(n, r)), r;
}
function vc(e, t) {
  var r;
  if (!Number.isFinite(t) || t <= 0)
    return String(e);
  const n = String(t).includes(".") ? ((r = String(t).split(".")[1]) == null ? void 0 : r.length) ?? 0 : 0;
  return n > 0 ? e.toFixed(n) : String(Math.round(e));
}
function qr({ digit: e, disabled: t, onPress: n, wide: r }) {
  const [o, c] = E(!1), s = () => c(!1);
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: N("dmc-input__keypad-btn", r ? "dmc-input__keypad-btn--wide" : void 0),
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
const xc = 4, _c = 180;
function kc({ disabled: e, onDigit: t, placement: n = "bottom" }) {
  return /* @__PURE__ */ g(
    "div",
    {
      className: N(
        "dmc-input__keypad",
        n === "top" ? "dmc-input__keypad--above" : void 0
      ),
      "data-placement": n,
      role: "group",
      "aria-label": "Цифровая клавиатура",
      children: [
        gc.flatMap(
          (r, o) => r.map((c) => /* @__PURE__ */ i(
            qr,
            {
              digit: c,
              disabled: e,
              onPress: t
            },
            `${o}-${c}`
          ))
        ),
        /* @__PURE__ */ i(qr, { digit: "0", disabled: e, onPress: t, wide: !0 })
      ]
    }
  );
}
function Sc(e) {
  const t = e.getBoundingClientRect(), n = e.querySelector(".dmc-input__keypad"), r = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : _c;
  return window.innerHeight - t.bottom >= r + xc ? "bottom" : "top";
}
function Xr({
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
  id: v,
  style: h,
  inputStyle: _,
  className: f,
  size: T,
  min: S = 0,
  max: y,
  step: w = 1,
  wheel: A = !1,
  error: B = !1,
  msg: I,
  hint: C,
  hideHint: $ = !1,
  hideMessage: b = !1,
  leftSection: V,
  rightSection: re,
  before: U,
  after: q,
  color: ee,
  outline: Ie = !1,
  filled: W = !1,
  underlined: Te = !1,
  square: le = !1,
  stackLabel: yt = !1,
  dense: At = !1,
  "aria-label": je
}) {
  const rt = xn(), Ne = v ?? rt, ve = ne(null), It = ne(null), [he, Ke] = E(!1), [ot, it] = E("bottom"), Ot = Pt(T), oe = bc(e), vt = Do[oe], Me = hc[oe], xe = n !== void 0, [at, P] = E(r ?? ""), Ce = xe ? n ?? "" : at, j = String(Ce), ct = j.length > 0, Z = !!t && (yt || he || ct), de = !!(B && I), zt = !!C && !$ && !de, nn = !b && (de || !!(C && !$)), xt = `${Ne}-error`, ie = `${Ne}-hint`, Ye = [zt ? ie : null, de ? xt : null].filter(Boolean).join(" ") || void 0, _e = s || l, Dt = (Q) => {
    xe || P(Q.target.value), o == null || o(Q);
  }, Oe = (Q) => {
    xe || P(Q), o == null || o(Ur(Q));
  }, rn = (Q) => {
    _e || Oe(`${j}${Q}`);
  }, st = S == null || S === "" ? void 0 : Number(S), Ft = y == null || y === "" ? void 0 : Number(y), Ve = Number.isFinite(w) && w > 0 ? w : 1, Bt = A && !_e && (oe === "number" || oe === "key"), Rt = ne({
    enabled: Bt,
    focused: he,
    currentValue: Ce,
    stepValue: Ve,
    minBound: st,
    maxBound: Ft,
    isControlled: xe,
    onChange: o
  });
  Rt.current = {
    enabled: Bt,
    focused: he,
    currentValue: Ce,
    stepValue: Ve,
    minBound: st,
    maxBound: Ft,
    isControlled: xe,
    onChange: o
  }, pe(() => {
    const Q = ve.current;
    if (!Q || !A)
      return;
    const ke = (Ue) => {
      var De;
      const G = Rt.current;
      if (!G.enabled || !G.focused)
        return;
      Ue.preventDefault();
      const Ge = Ue.deltaY < 0 ? 1 : Ue.deltaY > 0 ? -1 : 0;
      if (Ge === 0)
        return;
      const dt = Gr(G.currentValue, Gr(G.minBound ?? 0)), an = yc(dt + Ge * G.stepValue, G.minBound, G.maxBound), Ee = vc(an, G.stepValue);
      G.isControlled || P(Ee), (De = G.onChange) == null || De.call(G, Ur(Ee));
    };
    return Q.addEventListener("wheel", ke, { passive: !1 }), () => {
      Q.removeEventListener("wheel", ke);
    };
  }, [A]);
  const _t = vt === "number" ? {
    min: S,
    step: Ve,
    ...y != null ? { max: y } : {}
  } : {}, $t = N(
    "dmc-input",
    ee ? `dmc-input--${ee}` : void 0,
    Ie ? "dmc-input--outline" : void 0,
    W ? "dmc-input--filled" : void 0,
    Te ? "dmc-input--underlined" : void 0,
    le ? "dmc-input--square" : void 0,
    yt ? "dmc-input--stack-label" : void 0,
    At ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    B ? "dmc-input--error" : void 0,
    oe === "key" ? "dmc-input--key" : void 0,
    f
  ), on = /* @__PURE__ */ g(
    kr,
    {
      className: N(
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
            "aria-label": t ? void 0 : je || void 0,
            "aria-invalid": B || void 0,
            "aria-describedby": Ye,
            style: H(
              {
                minWidth: Me.minWidth,
                maxWidth: Me.maxWidth
              },
              _
            ),
            onChange: Dt,
            onFocus: () => Ke(!0),
            onBlur: () => Ke(!1)
          }
        ),
        t ? /* @__PURE__ */ g(
          "label",
          {
            htmlFor: Ne,
            className: N("dmc-input__label", Z ? "dmc-input__label--float" : void 0),
            children: [
              t,
              u ? /* @__PURE__ */ i("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), ze = nn ? /* @__PURE__ */ g(
    "div",
    {
      className: N(
        "dmc-input__messages",
        de ? "dmc-input__messages--error" : void 0,
        zt ? "dmc-input__messages--hint" : void 0
      ),
      role: de ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        C && !$ ? /* @__PURE__ */ i("span", { id: ie, className: "dmc-input__hint", children: C }) : null,
        de ? /* @__PURE__ */ i("span", { id: xt, className: "dmc-input__error", children: I }) : null
      ]
    }
  ) : null, Ht = /* @__PURE__ */ g(bn, { children: [
    U ? /* @__PURE__ */ i("div", { className: "dmc-input__before", children: U }) : null,
    on,
    q ? /* @__PURE__ */ i("div", { className: "dmc-input__after", children: q }) : null,
    ze
  ] }), lt = /* @__PURE__ */ i(
    ce,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: $t,
      "data-dmc-size": Ot,
      style: H({ maxWidth: Me.maxWidth }, oe === "key" ? void 0 : h),
      children: Ht
    }
  ), kt = oe === "key" && he && !_e;
  return yn(() => {
    if (!kt) {
      it("bottom");
      return;
    }
    const Q = It.current;
    if (!Q) return;
    let ke = 0;
    const Ue = () => {
      ke = 0;
      const Ge = Sc(Q);
      it((dt) => dt === Ge ? dt : Ge);
    }, G = () => {
      ke || (ke = window.requestAnimationFrame(Ue));
    };
    return G(), window.addEventListener("resize", G), window.addEventListener("scroll", G, !0), () => {
      ke && window.cancelAnimationFrame(ke), window.removeEventListener("resize", G), window.removeEventListener("scroll", G, !0);
    };
  }, [kt]), oe === "key" ? /* @__PURE__ */ g(
    "div",
    {
      ref: It,
      className: "dmc-input--key-shell",
      "data-dmc-size": Ot,
      style: H(h),
      children: [
        lt,
        kt ? /* @__PURE__ */ i(
          kc,
          {
            disabled: _e,
            onDigit: rn,
            placement: ot
          }
        ) : null
      ]
    }
  ) : lt;
}
const wc = ["gt", "gte", "eq", "lte", "lt"];
function Tc({
  anchor: e,
  column: t,
  value: n,
  onApply: r,
  onClear: o,
  onClose: c
}) {
  const { colors: s } = ye(), l = t.source.filter ?? { type: "search" }, [u, m] = E(
    n ?? (l.type === "select" ? [] : l.type === "compare" ? { op: "eq", value: "" } : "")
  ), [v, h] = E({ top: 0, left: 0 });
  yn(() => {
    if (!e) return;
    const f = e.getBoundingClientRect();
    h({ top: f.bottom + 4, left: f.left });
  }, [e]);
  const _ = {
    selectedKeys: u == null ? [] : [u],
    setSelectedKeys: (f) => m(f[0] ?? null),
    confirm: () => r(u),
    clearFilters: o,
    close: c
  };
  return ao(
    /* @__PURE__ */ g(
      "div",
      {
        className: "dmc-data-table__filter",
        role: "dialog",
        "aria-label": `Фильтр ${gt(t.header, t.field)}`,
        style: {
          top: v.top,
          left: v.left,
          background: s.surface,
          color: s.textPrimary,
          border: `1px solid ${s.border}`
        },
        children: [
          l.type === "search" ? /* @__PURE__ */ i(
            Xr,
            {
              placeholder: l.placeholder ?? "Поиск",
              value: typeof u == "string" ? u : "",
              onChange: (f) => m(f.target.value)
            }
          ) : null,
          l.type === "compare" ? /* @__PURE__ */ g("div", { className: "dmc-data-table__compare", children: [
            /* @__PURE__ */ i(
              "select",
              {
                "aria-label": "Оператор",
                value: Dn(u).op,
                onChange: (f) => m({
                  op: f.target.value,
                  value: Dn(u).value
                }),
                children: (l.operators ?? wc).map((f) => /* @__PURE__ */ i("option", { value: f, children: f }, f))
              }
            ),
            /* @__PURE__ */ i(
              Xr,
              {
                type: l.valueType === "date" ? "text" : "number",
                value: Dn(u).value,
                onChange: (f) => m({
                  op: Dn(u).op,
                  value: f.target.value
                })
              }
            )
          ] }) : null,
          l.type === "select" ? /* @__PURE__ */ i("div", { className: "dmc-data-table__select-list", children: l.filters.map((f) => {
            const T = Array.isArray(u) ? u : [], S = T.includes(f.value);
            return /* @__PURE__ */ g("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: l.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: S,
                  onChange: () => {
                    if (l.multiple) {
                      m(S ? T.filter((y) => y !== f.value) : [...T, f.value]);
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
          l.type === "custom" ? null : /* @__PURE__ */ g("div", { className: "dmc-data-table__filter-actions", children: [
            /* @__PURE__ */ i(tt, { type: "button", onClick: () => r(u), children: "Ок" }),
            /* @__PURE__ */ i(tt, { type: "button", variant: "text", onClick: o, children: "Сброс" })
          ] })
        ]
      }
    ),
    document.body
  );
}
function Fn(e, t) {
  return typeof e == "function" ? e(t) : !!e;
}
function Nc(e) {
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
    rowActions: v,
    rowActionsPanel: h,
    rowActionsAt: _,
    rowActionsOnHover: f,
    showHoverSlot: T,
    hoverSlotStart: S,
    hoverSlotEnd: y,
    actionLeavesStart: w,
    actionLeavesEnd: A,
    dataSegments: B,
    bulkActions: I,
    breakpoint: C,
    layout: $,
    onRow: b,
    maxBodyHeight: V,
    limits: re,
    groupLayout: U,
    groupAt: q,
    editMode: ee,
    multiSort: Ie,
    selected: W,
    setSelected: Te,
    edit: le,
    draft: yt,
    setDraft: At,
    startEdit: je,
    saveEdit: rt,
    openArrays: Ne,
    setOpenArrays: ve,
    menuKey: It,
    setMenuKey: he,
    toggleExpand: Ke,
    filters: ot,
    setFilters: it,
    openFilter: Ot,
    setOpenFilter: oe,
    filterAnchors: vt,
    rules: Me,
    commitRules: xe,
    setPage: at,
    widths: P,
    startResize: Ce,
    drag: j,
    setDrag: ct,
    dragOver: Z,
    setDragOver: de,
    dropSegment: zt,
    dropField: nn,
    segments: xt,
    ordered: ie,
    keys: Ye,
    pageNodes: _e,
    bodyNodes: Dt,
    windowed: Oe,
    busy: rn,
    colSpan: st,
    source: Ft,
    leaves: Ve,
    columnsOpen: Bt,
    setColumnsOpen: Rt,
    hideField: _t,
    hidden: $t,
    downloadCsv: on,
    safePage: ze,
    isFetcher: Ht,
    remotePages: lt,
    pageCount: kt,
    clientPageCount: Q,
    pageSize: ke,
    setLimitState: Ue,
    setScrollTop: G,
    compact: Ge,
    expanded: dt,
    markup: an
  } = e, Ee = Qt(_e).map((a) => a.index), De = Ee.length > 0 && Ee.every((a) => W.includes(a)), kn = $e(
    () => ie.filter((a) => !a.source.actions).map((a) => a.field),
    [ie]
  ), cn = (a, d) => {
    if (!d) return !1;
    const p = kn.indexOf(a);
    return p >= 0 && p < kn.length - 1;
  }, Wt = (a) => {
    Te(W.includes(a) ? W.filter((d) => d !== a) : [...W, a]);
  }, sn = () => {
    if (De) {
      Te(W.filter((a) => !Ee.includes(a)));
      return;
    }
    Te([.../* @__PURE__ */ new Set([...W, ...Ee])]);
  }, jt = (a) => /* @__PURE__ */ i(k.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ i(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${a}`,
      checked: W.includes(a),
      onChange: () => Wt(a)
    }
  ) }), ut = (a, d, p) => {
    if ((le == null ? void 0 : le.index) === p && (ee === "row" || le.field === d.field) && yt && d.source.editor)
      return d.source.editor(
        yt,
        d.source,
        (z) => At((D) => D && { ...D, [d.field]: z }),
        rt
      );
    if (d.source.body) return d.source.body(a, d.source);
    const M = a[d.field];
    if (d.source.group && Array.isArray(M)) {
      const z = `${p}:${d.field}`;
      return /* @__PURE__ */ g("button", { type: "button", className: "dmc-data-table__expand", onClick: () => ve((D) => D.includes(z) ? D.filter((F) => F !== z) : [...D, z]), children: [
        Ne.includes(z) ? "▾" : "▸",
        " ",
        M.length
      ] });
    }
    return tn(a, d.field);
  }, Sn = (a) => (v ?? []).filter((d) => !Fn(d.hidden, a)), Jn = ie.some((a) => a.source.editor), ln = (a) => ee === "row" && Jn && !a.isParent, wn = (a) => {
    ln(a) && (le == null ? void 0 : le.index) !== a.index && je(a.data, a.index);
  }, Zn = (a, d) => Fn(a.disabled, d) || !!(a.edit && !ln(d)), dn = (a, d, p) => {
    var L;
    if (p == null || p.stopPropagation(), a.edit) {
      wn(d);
      return;
    }
    (L = a.onClick) == null || L.call(a, d.data, d);
  }, Tn = (a) => (le == null ? void 0 : le.index) === a.index && ee === "row", Nn = (a, d) => {
    const p = Sn(a), L = Tn(a), M = p.some((R) => R.edit);
    if (h)
      return h({
        node: a,
        actions: p,
        beginEdit: wn,
        editingRow: L,
        saveEdit: L ? rt : void 0
      });
    const z = /* @__PURE__ */ i(
      tt,
      {
        type: "button",
        variant: "text",
        onClick: (R) => {
          R.stopPropagation(), rt();
        },
        children: "Сохранить"
      },
      "__save__"
    ), D = L && p.length === 0 ? [z] : p.map((R) => L && R.edit ? z : /* @__PURE__ */ i(
      tt,
      {
        type: "button",
        variant: "text",
        disabled: Zn(R, a),
        onClick: (ge) => dn(R, a, ge),
        children: R.label
      },
      R.id
    ));
    if (L && !M && p.length > 0 && D.push(z), !d) return D;
    const F = It === a.expandKey;
    return /* @__PURE__ */ g("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": F, onClick: () => he(F ? null : a.expandKey), children: "⋯" }),
      F ? /* @__PURE__ */ i("div", { className: "dmc-data-table__menu-list", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: D }) : null
    ] });
  }, Mn = (U === "unified" && Ye.length > 0 ? 1 : 0) + (m === "start" ? 1 : 0) + w.length + (S ? 1 : 0), un = (y ? 1 : 0) + A.length + (m === "end" ? 1 : 0), Kt = (a) => (a.source.actionsAt ?? _) === "start" ? "flex-start" : "flex-end", Cn = (a) => ({
    onClick: b != null && b.onClick ? (d) => b.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var p;
      ee === "row" && je(a.data, a.index), (p = b == null ? void 0 : b.onDoubleClick) == null || p.call(b, d, a.data, a);
    },
    onMouseEnter: b != null && b.onMouseEnter ? (d) => b.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: b != null && b.onMouseLeave ? (d) => b.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: b != null && b.onContextMenu ? (d) => b.onContextMenu(d, a.data, a) : void 0
  }), En = (a) => ({
    onClick: b != null && b.onClick ? (d) => b.onClick(d, a.data, a) : void 0,
    onDoubleClick: (d) => {
      var p;
      ee === "row" && je(a.data, a.index), (p = b == null ? void 0 : b.onDoubleClick) == null || p.call(b, d, a.data, a);
    },
    onMouseEnter: b != null && b.onMouseEnter ? (d) => b.onMouseEnter(d, a.data, a) : void 0,
    onMouseLeave: b != null && b.onMouseLeave ? (d) => b.onMouseLeave(d, a.data, a) : void 0,
    onContextMenu: b != null && b.onContextMenu ? (d) => b.onContextMenu(d, a.data, a) : void 0
  }), qe = (a, d, p, L, M = 0) => {
    const z = L ? lc(L.level, M) : 0;
    return /* @__PURE__ */ i(
      k.Td,
      {
        className: N(
          d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
          d.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          z > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: z > 0 ? { paddingLeft: `${z}px` } : void 0,
        onDoubleClick: () => {
          ee === "cell" && d.source.editor && je(a.data, a.index, d.field);
        },
        children: d.source.actions ? /* @__PURE__ */ i("span", { style: { display: "flex", justifyContent: Kt(d) }, children: Nn(a, !!d.source.actionsMenu) }) : (p == null ? void 0 : p.field) === d.field ? /* @__PURE__ */ g("span", { className: "dmc-data-table__group-cell", children: [
          q === "end" ? null : /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": p.open, onClick: () => Ke(a.expandKey), children: p.open ? "▾" : "▸" }),
          /* @__PURE__ */ i("strong", { style: { fontWeight: p.open ? 700 : 400 }, children: a.label ?? ut(a.data, d, a.index) }),
          q === "end" ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": p.open, onClick: () => Ke(a.expandKey), children: p.open ? "▾" : "▸" }) : null
        ] }) : ut(a.data, d, a.index)
      },
      d.field
    );
  }, fn = (a, d, p, L) => {
    const M = L ? 0 : Mn, z = L ? 0 : un;
    return /* @__PURE__ */ g(k.Tr, { className: "dmc-data-table__nest-row", children: [
      M > 0 ? /* @__PURE__ */ i(k.Td, { colSpan: M, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ i(k.Td, { colSpan: Math.max(d.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ g(k.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ i(k.Thead, { children: /* @__PURE__ */ i(k.Tr, { children: d.map((D) => /* @__PURE__ */ i(k.Th, { className: "dmc-data-table__th", children: gt(D.header, D.field) }, D.field)) }) }),
        /* @__PURE__ */ i(k.Tbody, { children: p })
      ] }) }),
      z > 0 ? /* @__PURE__ */ i(k.Td, { colSpan: z, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, a);
  }, Yt = (a, d, p, L = !1, M) => {
    const z = a.data, D = d.filter(
      (F) => F.source.group && !F.source.grouped && Ne.includes(`${a.index}:${F.field}`)
    );
    return /* @__PURE__ */ g(io, { children: [
      /* @__PURE__ */ g(
        k.Tr,
        {
          className: N(
            W.includes(a.index) ? "dmc-data-table__row--selected" : void 0,
            !L && (S || y) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": W.includes(a.index) ? "true" : void 0,
          ...Cn(a),
          children: [
            !L && U === "unified" && Ye.length > 0 ? /* @__PURE__ */ i(k.Td, {}) : null,
            !L && m === "start" ? jt(a.index) : null,
            !L && d === ie ? w.map((F) => qe(a, F, p, M, 0)) : null,
            !L && S ? ft(a, "start") : null,
            mt(a, z, d, p, M),
            !L && y ? ft(a, "end") : null,
            !L && d === ie ? A.map((F) => qe(a, F, p, M, 0)) : null,
            !L && m === "end" ? jt(a.index) : null
          ]
        }
      ),
      D.map((F) => {
        const R = z[F.field], ge = Array.isArray(R) ? R : [];
        return fn(
          `${a.expandKey}-${F.field}-group`,
          d,
          ge.map((Pe, Ze) => {
            const Qe = `${a.index}:${F.field}:${Ze}`;
            return Pe && typeof Pe == "object" ? Yt({
              data: Pe,
              index: Qe,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: Qe
            }, d, void 0, !0) : /* @__PURE__ */ i(k.Tr, { children: /* @__PURE__ */ i(k.Td, { colSpan: Math.max(d.length, 1), children: String(Pe) }) }, Qe);
          }),
          L
        );
      })
    ] }, a.expandKey);
  }, ft = (a, d) => {
    const p = Sn(a).length > 0 || Tn(a);
    return /* @__PURE__ */ i(k.Td, { className: "dmc-data-table__hover-slot", children: p ? /* @__PURE__ */ i("div", { className: "dmc-data-table__hover-overlay", "data-position": d, children: Nn(a, !1) }) : null }, `hover-${d}`);
  }, mt = (a, d, p, L, M) => {
    const z = (F) => {
      const R = p.findIndex((ge) => ge.field === F.field);
      return qe(a, F, L, M, Math.max(0, R));
    };
    return p !== ie ? p.map((F) => z(F)) : ((F) => F.flatMap(
      (R) => R.kind === "split" ? /* @__PURE__ */ i(
        k.Td,
        {
          colSpan: Hn(R),
          className: N(R.source.align ? `dmc-data-table__align-${R.source.align}` : void 0, R.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            ee === "cell" && R.source.editor && je(d, a.index, R.leaves[0].field);
          },
          children: ut(d, R.leaves[0], a.index)
        },
        R.id
      ) : R.leaves.map((ge) => z(ge))
    ))(B);
  }, mn = (a, d, p = !1, L = 0) => a.flatMap((M) => {
    const z = cc(L);
    if (!M.isParent)
      return [Yt(M, d, void 0, p, z)];
    const D = dt.includes(M.expandKey), F = Ye[M.groupLevel], ge = (F ? d.findIndex((Qe) => Qe.field === F) : -1) >= 0, Pe = ic(F, d, U), Ze = ge ? Yt(M, d, { field: F, open: D }, p, z) : /* @__PURE__ */ g(k.Tr, { className: "dmc-data-table__group", children: [
      !p && U === "unified" ? /* @__PURE__ */ i(k.Td, { children: /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": D, onClick: () => Ke(M.expandKey), children: D ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ i(
        k.Td,
        {
          colSpan: Math.max(
            d.length + (p ? 0 : Mn + un) - (!p && U === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ g("span", { className: "dmc-data-table__group-cell", children: [
            q === "end" ? /* @__PURE__ */ g("span", { children: [
              M.label,
              " (",
              Qt(M.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": D, onClick: () => Ke(M.expandKey), children: D ? "▾" : "▸" }),
            q === "start" ? /* @__PURE__ */ g("span", { children: [
              M.label,
              " (",
              Qt(M.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, M.expandKey);
    return D ? Pe === "nested-table" ? [
      Ze,
      fn(`${M.expandKey}-nest`, d, mn(M.nodes, d, !0, 0), p)
    ] : [Ze, ...mn(M.nodes, d, p, L + 1)] : [Ze];
  }), Xe = B.some((a) => a.kind !== "leaf"), pn = (a) => /* @__PURE__ */ i(k.Th, { className: "dmc-data-table__th", style: { width: P[a.field] ?? a.source.width }, children: St(a) }, a.field), Pn = (a) => {
    const d = Me.find((p) => p.key === a);
    return d ? d.descending ? "▼" : "▲" : "⇅";
  }, Vt = (a) => Me.some((d) => d.key === a), pt = (a) => {
    xe(pc(Me, a, Ie)), at(1);
  }, Ut = (a, d) => /* @__PURE__ */ i(
    "span",
    {
      className: "dmc-data-table__drag-handle",
      role: "button",
      tabIndex: 0,
      draggable: !0,
      "aria-label": `Перетащить ${a}`,
      onDragStart: d,
      onDragEnd: () => {
        ct(null), de(null);
      },
      children: "⠿"
    }
  ), St = (a, d) => {
    const p = gt(a.header, a.field), L = !!(d || a.source.sortable || a.source.filterable || a.source.toggleable);
    return /* @__PURE__ */ g(bn, { children: [
      /* @__PURE__ */ g("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header ?? p }),
        L ? /* @__PURE__ */ g("span", { className: "dmc-data-table__head-actions", children: [
          d ? Ut(p, d.onDragStart) : null,
          a.source.sortable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: N("dmc-data-table__sort", Vt(a.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${p}`,
              onClick: () => pt(a.field),
              children: Pn(a.field)
            }
          ) : null,
          a.source.filterable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              ref: (M) => {
                vt.current[a.field] = M;
              },
              className: N("dmc-data-table__filter-btn", ot[a.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${p}`,
              onClick: () => oe((M) => M === a.field ? null : a.field),
              children: "▾"
            }
          ) : null,
          a.source.toggleable ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${p}`, onClick: () => _t(a.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      cn(a.field, a.source.resizable) ? /* @__PURE__ */ i(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${p}`,
          onPointerDown: (M) => {
            const z = M.currentTarget;
            z.classList.add("dmc-data-table__resizer--active");
            const D = () => {
              z.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", D, { once: !0 }), window.addEventListener("pointercancel", D, { once: !0 }), Ce(a.field, M);
          }
        }
      ) : null,
      Ot === a.field ? /* @__PURE__ */ i(
        Tc,
        {
          anchor: vt.current[a.field] ?? null,
          column: a,
          value: ot[a.field],
          onApply: (M) => {
            it({ ...ot, [a.field]: M }), oe(null);
          },
          onClear: () => {
            it({ ...ot, [a.field]: void 0 }), oe(null);
          },
          onClose: () => oe(null)
        }
      ) : null
    ] });
  }, Qn = B.map((a) => {
    var z, D, F;
    const d = Hn(a), p = (z = a.leaves[0]) == null ? void 0 : z.field, L = gt(a.header, p ?? a.id), M = !!a.source.draggable;
    return /* @__PURE__ */ i(
      k.Th,
      {
        colSpan: d > 1 ? d : void 0,
        rowSpan: a.kind === "leaf" && Xe ? 2 : void 0,
        onDragOver: (R) => {
          var Ze;
          const ge = !!(a.source.draggable || (Ze = a.leaves[0]) != null && Ze.source.draggable), Pe = (j == null ? void 0 : j.kind) === "segment" && j.id === a.id;
          !ge || (j == null ? void 0 : j.kind) !== "segment" || Pe || (R.preventDefault(), de({ kind: "segment", id: a.id }));
        },
        onDragLeave: (R) => {
          R.currentTarget.contains(R.relatedTarget) || de(null);
        },
        onDrop: () => zt(a.id),
        className: N(
          "dmc-data-table__th",
          a.source.align ? `dmc-data-table__align-${a.source.align}` : void 0,
          (Z == null ? void 0 : Z.kind) === "segment" && Z.id === a.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: a.kind === "group" ? void 0 : { width: P[((D = a.leaves[0]) == null ? void 0 : D.field) ?? ""] ?? a.source.width },
        children: a.kind === "group" ? /* @__PURE__ */ g("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: a.header }),
          M || a.source.sortable && p ? /* @__PURE__ */ g("span", { className: "dmc-data-table__head-actions", children: [
            M ? Ut(L, () => ct({ kind: "segment", id: a.id })) : null,
            a.source.sortable && p ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: N("dmc-data-table__sort", Vt(p) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${L}`,
                onClick: () => pt(p),
                children: Pn(p)
              }
            ) : null
          ] }) : null
        ] }) : St(
          a.leaves[0],
          a.source.draggable || (F = a.leaves[0]) != null && F.source.draggable ? {
            onDragStart: () => ct({ kind: "segment", id: a.id })
          } : void 0
        )
      },
      a.id
    );
  }), Ln = B.flatMap((a) => a.kind === "leaf" ? [] : a.kind === "split" ? a.subheaders.map((d, p) => /* @__PURE__ */ i(k.Th, { className: "dmc-data-table__th", children: d }, `${a.id}-${p}`)) : a.leaves.map((d) => /* @__PURE__ */ i(
    k.Th,
    {
      onDragOver: (p) => {
        const L = (j == null ? void 0 : j.kind) === "field" && j.segmentId === a.id && j.field === d.field;
        !d.source.draggable || (j == null ? void 0 : j.kind) !== "field" || j.segmentId !== a.id || L || (p.preventDefault(), de({ kind: "field", segmentId: a.id, field: d.field }));
      },
      onDragLeave: (p) => {
        p.currentTarget.contains(p.relatedTarget) || de(null);
      },
      onDrop: (p) => {
        p.stopPropagation(), nn(a.id, d.field);
      },
      className: N(
        "dmc-data-table__th",
        d.source.align ? `dmc-data-table__align-${d.source.align}` : void 0,
        (Z == null ? void 0 : Z.kind) === "field" && Z.segmentId === a.id && Z.field === d.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: P[d.field] ?? d.source.width },
      children: St(
        d,
        d.source.draggable ? {
          onDragStart: (p) => {
            p.stopPropagation(), ct({ kind: "field", segmentId: a.id, field: d.field });
          }
        } : void 0
      )
    },
    d.field
  ))), Gt = { items: Ft.filter((a, d) => W.includes(d)), indexes: W }, Je = /* @__PURE__ */ i("div", { className: "dmc-data-table__cards", children: Qt(_e).map((a) => /* @__PURE__ */ i(ea, { style: { cursor: b ? "pointer" : void 0 }, ...En(a), children: ie.map((d) => /* @__PURE__ */ g("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ i("span", { children: gt(d.header, d.field) }),
    /* @__PURE__ */ i("strong", { children: ut(a.data, d, a.index) })
  ] }, d.field)) }, a.expandKey)) }), wt = /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: V ? { maxHeight: V } : void 0,
      onScroll: (a) => G(a.currentTarget.scrollTop),
      children: /* @__PURE__ */ i(k, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...an, children: /* @__PURE__ */ g(k.Table, { className: "dmc-data-table__table", children: [
        s ? /* @__PURE__ */ g(k.Thead, { children: [
          /* @__PURE__ */ g(k.Tr, { children: [
            U === "unified" && Ye.length > 0 ? /* @__PURE__ */ i(k.Th, { className: "dmc-data-table__select" }) : null,
            m === "start" ? /* @__PURE__ */ i(k.Th, { className: "dmc-data-table__select", rowSpan: Xe ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: De, onChange: sn }) }) : null,
            w.map((a) => pn(a)),
            S ? /* @__PURE__ */ i(k.Th, { className: "dmc-data-table__hover-slot", rowSpan: Xe ? 2 : void 0, "aria-hidden": !0 }) : null,
            Qn,
            y ? /* @__PURE__ */ i(k.Th, { className: "dmc-data-table__hover-slot", rowSpan: Xe ? 2 : void 0, "aria-hidden": !0 }) : null,
            A.map((a) => pn(a)),
            m === "end" ? /* @__PURE__ */ i(k.Th, { className: "dmc-data-table__select", rowSpan: Xe ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: De, onChange: sn }) }) : null
          ] }),
          Xe ? /* @__PURE__ */ i(k.Tr, { children: Ln }) : null
        ] }) : null,
        /* @__PURE__ */ i(k.Tbody, { children: rn ? /* @__PURE__ */ i(k.Tr, { children: /* @__PURE__ */ i(k.Td, { colSpan: st, className: "dmc-data-table__empty", children: "Загрузка" }) }) : o ? /* @__PURE__ */ i(k.Tr, { children: /* @__PURE__ */ i(k.Td, { colSpan: st, className: "dmc-data-table__empty", children: o }) }) : _e.length === 0 ? /* @__PURE__ */ i(k.Tr, { children: /* @__PURE__ */ i(k.Td, { colSpan: st, className: "dmc-data-table__empty", children: r }) }) : /* @__PURE__ */ g(bn, { children: [
          Oe && Oe.padTop > 0 ? /* @__PURE__ */ i(k.Tr, { "aria-hidden": "true", style: { height: Oe.padTop } }) : null,
          Ye.length > 0 ? mn(Dt, ie) : Dt.map((a) => Yt(a, ie)),
          Oe && Oe.padBottom > 0 ? /* @__PURE__ */ i(k.Tr, { "aria-hidden": "true", style: { height: Oe.padBottom } }) : null
        ] }) }),
        xt.some((a) => a.leaves.some((d) => d.source.footer) || a.source.footer) ? /* @__PURE__ */ i(k.Tfoot, { children: /* @__PURE__ */ i(k.Tr, { children: xt.flatMap(
          (a) => a.kind === "split" ? /* @__PURE__ */ i(k.Td, { colSpan: Hn(a), children: a.source.footer }, a.id) : a.leaves.map((d) => /* @__PURE__ */ i(k.Td, { children: d.source.footer }, d.field))
        ) }) }) : null
      ] }) })
    }
  ), qt = !!C && Ge;
  return /* @__PURE__ */ g("div", { className: "dmc-data-table", style: H({ color: t.textPrimary }, n), children: [
    /* @__PURE__ */ g("div", { className: "dmc-data-table__toolbar", children: [
      l && Ve.some((a) => a.source.toggleable) ? /* @__PURE__ */ g("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ i(tt, { type: "button", variant: "outline", onClick: () => Rt((a) => !a), children: "Колонки" }),
        Bt ? /* @__PURE__ */ i("div", { className: "dmc-data-table__columns-menu", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: Ve.filter((a) => a.source.toggleable).map((a) => /* @__PURE__ */ g("label", { children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: !$t.includes(a.field),
              onChange: () => _t(a.field, !$t.includes(a.field))
            }
          ),
          gt(a.header, a.field)
        ] }, a.field)) }) : null
      ] }) : null,
      u ? /* @__PURE__ */ i(tt, { type: "button", variant: "outline", onClick: on, children: "Скачать CSV" }) : null,
      I && W.length > 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__bulk", children: I.filter((a) => !Fn(a.hidden, Gt)).map((a) => /* @__PURE__ */ i(
        tt,
        {
          type: "button",
          variant: "text",
          disabled: Fn(a.disabled, Gt),
          onClick: () => a.onClick(Gt),
          children: a.label
        },
        a.id
      )) }) : null
    ] }),
    qt ? $ ? $({ nodes: _e, columns: ie, onRow: b }) : _e.length === 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__empty", children: r }) : Je : wt,
    c ? /* @__PURE__ */ g("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ i(tt, { type: "button", variant: "outline", disabled: ze <= 1, onClick: () => at(ze - 1), children: "Назад" }),
      /* @__PURE__ */ g("span", { children: [
        ze,
        " / ",
        Ht && lt == null ? "…" : kt
      ] }),
      /* @__PURE__ */ i(tt, { type: "button", variant: "outline", disabled: Ht ? lt != null && ze >= lt : ze >= Q, onClick: () => at(ze + 1), children: "Дальше" }),
      /* @__PURE__ */ g("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ i(
          "select",
          {
            "aria-label": "Размер страницы",
            value: ke,
            onChange: (a) => {
              Ue(Number(a.target.value)), at(1);
            },
            children: re.map((a) => /* @__PURE__ */ i("option", { value: a, children: a }, a))
          }
        )
      ] })
    ] }) : null
  ] });
}
function Mc(e) {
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
const Cc = 40;
function Ec(e) {
  const [t, n] = E(!1);
  return pe(() => {
    if (!e || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const r = window.matchMedia(Da(e)), o = () => n(r.matches);
    return o(), r.addEventListener("change", o), () => r.removeEventListener("change", o);
  }, [e]), t;
}
function Pc({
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
  withPagination: v = !0,
  withHeader: h = !0,
  withHeaderToggling: _ = !0,
  withExcelExport: f = !1,
  excelFileName: T = "table",
  selectable: S,
  selectedRows: y,
  onSelectedRowsChange: w,
  storage: A,
  hiddenColumns: B,
  onToggleColumn: I,
  columnOrder: C,
  onColumnOrder: $,
  columnWidths: b,
  onColumnResize: V,
  columnFilters: re,
  onColumnFiltersChange: U,
  filterMode: q,
  sortKey: ee,
  sortDesc: Ie = !1,
  sortRules: W,
  onSortRulesChange: Te,
  multiSort: le = !1,
  groupKeys: yt,
  groupLayout: At = "default",
  groupAt: je = "start",
  editMode: rt,
  onRowEditComplete: Ne,
  rowActions: ve,
  rowActionsPanel: It,
  rowActionsAt: he = "end",
  rowActionsOnHover: Ke,
  bulkActions: ot,
  breakpoint: it,
  layout: Ot,
  onRow: oe,
  markup: vt,
  virtualizeThreshold: Me,
  maxBodyHeight: xe
}) {
  const { colors: at } = ye(), P = $e(() => A ? Mc(A) : void 0, [A]), Ce = $e(() => Lo(t), [t]), j = $e(() => Fa(Ce), [Ce]), ct = Ec(it), Z = typeof e == "function", de = q ?? (Z ? "server" : "client"), [zt, nn] = E(() => Jt(P, "columns.hidden", [])), [xt, ie] = E(() => Jt(P, "columns.sorted", [])), [Ye, _e] = E(() => Jt(P, "columns.segments", [])), [Dt, Oe] = E(
    () => Jt(P, "columns.sort", W ?? (ee ? [{ key: ee, descending: Ie }] : []))
  ), [rn, st] = E(
    () => Jt(P, "columns.filters", {})
  ), [Ft, Ve] = E({}), [Bt, Rt] = E(() => Jt(P, "nodes.selected", [])), [_t, $t] = E(s), [on, ze] = E(1), [Ht, lt] = E(null), [kt, Q] = E(!1), [ke, Ue] = E([]), [G, Ge] = E([]), [dt, an] = E(null), [Ee, De] = E(null), [kn, cn] = E(null), [Wt, sn] = E(null), [jt, ut] = E(null), [Sn, Jn] = E([]), [ln, wn] = E(), [Zn, dn] = E(!1), [Tn, Nn] = E(0), Mn = ne({}), un = ne(!1), Kt = B ?? zt, Cn = C ?? xt, En = W ?? Dt, qe = re ?? rn, fn = { ...Ft, ...b }, Yt = y ?? Bt, ft = u ?? on, mt = _t > 0 ? _t : 15;
  pe(() => {
    if (!P || un.current) return;
    un.current = !0;
    const x = {};
    for (const O of j) {
      const K = P.getItem(`columns.${O.field}.width`);
      typeof K == "number" && (x[O.field] = K);
    }
    Object.keys(x).length > 0 && Ve(x);
  }, [P, j]);
  const mn = JSON.stringify(qe);
  pe(() => {
    if (typeof e != "function") return;
    let x = !1;
    return dn(!0), e({ limit: mt, page: ft, filters: qe }).then((O) => {
      x || (Jn(O.data), wn(O.pages ?? (O.total != null ? Math.max(1, Math.ceil(O.total / mt)) : void 0)), dn(!1));
    }).catch(() => {
      x || dn(!1);
    }), () => {
      x = !0;
    };
  }, [e, ft, mt, mn, qe]);
  const Xe = Z ? Sn : e, pn = Xe.map((x, O) => ({ row: x, index: O })), Pn = de === "client" ? oc(pn, j.map((x) => x.source), qe) : pn, Vt = mc(Pn, En), pt = yt ?? j.filter((x) => x.source.grouped).map((x) => x.field), Ut = pt.length > 0 ? dr(Vt, pt) : dr(Vt, []), St = Math.max(1, Math.ceil(Ut.length / mt)), Qn = Z ? ln ?? ft : St, Ln = Z ? ft : Math.min(ft, St), An = Z ? Ut : dc(Ut, Ln, mt), Gt = $e(() => Mo(Ce), [Ce]), Je = Ba(Yr(Gt, Ye, Cn), Kt), wt = Je.flatMap((x) => x.leaves), qt = wt.some((x) => x.source.actions), a = Ke ?? (!!(ve != null && ve.length) && !qt), d = a && !qt && !!(ve != null && ve.length), p = rt === "row" && Wt !== null && !qt && !d, L = d && he === "start" || p && he === "start", M = d && he === "end" || p && he === "end", { actionLeavesStart: z, actionLeavesEnd: D } = $a(wt, he), F = $e(() => Co(Je), [Je]), ge = Ha(Je) + (S ? 1 : 0) + z.length + D.length + (L ? 1 : 0) + (M ? 1 : 0) + (At === "unified" && pt.length > 0 ? 1 : 0), Pe = Qt(An), Qe = pt.length === 0 && Me != null && xe != null && Pe.length >= Me && xe != null ? uc(Pe, Tn, xe, Cc) : null, Pr = Qe ? Qe.items : An, Zo = o || Zn, Lr = (x) => {
    m == null || m(x), u === void 0 && ze(x);
  }, Qo = (x) => {
    w == null || w(x), y === void 0 && (Rt(x), P == null || P.setItem("nodes.selected", x));
  }, ei = (x) => {
    U == null || U(x), re === void 0 && (st(x), P == null || P.setItem("columns.filters", x)), Lr(1);
  }, ti = (x, O) => {
    const K = O ? [.../* @__PURE__ */ new Set([...Kt, x])] : Kt.filter((ue) => ue !== x);
    I == null || I(x, O), B === void 0 && (nn(K), P == null || P.setItem("columns.hidden", K));
  }, ni = (x) => {
    Te == null || Te(x), W === void 0 && (Oe(x), P == null || P.setItem("columns.sort", x));
  }, ri = (x) => {
    Ue((O) => O.includes(x) ? O.filter((K) => K !== x) : [...O, x]);
  }, oi = (x, O, K) => {
    sn({ index: O, field: K }), ut({ ...x });
  }, ii = () => {
    !Wt || !jt || (Ne == null || Ne(jt, Wt.index), sn(null), ut(null));
  }, ai = () => {
    const x = tc(Vt.map((X) => X.row), wt), O = new Blob([x], { type: "text/csv;charset=utf-8" }), K = URL.createObjectURL(O), ue = document.createElement("a");
    ue.href = K, ue.download = `${T}.csv`, ue.click(), URL.revokeObjectURL(K);
  }, ci = (x, O) => {
    O.preventDefault(), O.stopPropagation();
    const K = wt.filter((we) => !we.source.actions).map((we) => we.field), ue = K.indexOf(x), X = ue >= 0 ? K[ue + 1] : void 0;
    if (!X) return;
    const Se = O.clientX, Tt = (we) => {
      var ht;
      return fn[we] ?? ((ht = j.find((Mt) => Mt.field === we)) == null ? void 0 : ht.source.width) ?? 160;
    }, Nt = Tt(x), Le = Tt(X), Xt = (we) => {
      const { width: ht, nextWidth: Mt } = Wa(Nt, Le, we, Eo);
      return Ve((si) => ({ ...si, [x]: ht, [X]: Mt })), { width: ht, nextWidth: Mt };
    }, In = (we) => {
      Xt(we.clientX - Se);
    }, et = (we) => {
      const { width: ht, nextWidth: Mt } = Xt(we.clientX - Se);
      V == null || V(x, ht), V == null || V(X, Mt), P == null || P.setItem(`columns.${x}.width`, ht), P == null || P.setItem(`columns.${X}.width`, Mt), window.removeEventListener("pointermove", In), window.removeEventListener("pointerup", et);
    };
    window.addEventListener("pointermove", In), window.addEventListener("pointerup", et);
  }, Ar = (x, O) => {
    $ == null || $(O), C === void 0 && (ie(O), P == null || P.setItem("columns.sorted", O)), _e(x), P == null || P.setItem("columns.segments", x);
  };
  return /* @__PURE__ */ i(
    Nc,
    {
      colors: at,
      style: n,
      noDataText: r,
      error: c,
      withPagination: v,
      withHeader: h,
      withHeaderToggling: _,
      withExcelExport: f,
      selectable: S,
      rowActions: ve,
      rowActionsPanel: It,
      rowActionsAt: he,
      rowActionsOnHover: a,
      hasActionsColumn: qt,
      showHoverSlot: d,
      hoverSlotStart: L,
      hoverSlotEnd: M,
      actionLeavesStart: z,
      actionLeavesEnd: D,
      dataSegments: F,
      bulkActions: ot,
      breakpoint: it,
      layout: Ot,
      onRow: oe,
      maxBodyHeight: xe,
      limits: l,
      groupLayout: At,
      groupAt: je,
      editMode: rt,
      multiSort: le,
      selected: Yt,
      setSelected: Qo,
      edit: Wt,
      draft: jt,
      setDraft: ut,
      startEdit: oi,
      saveEdit: ii,
      openArrays: G,
      setOpenArrays: Ge,
      menuKey: dt,
      setMenuKey: an,
      toggleExpand: ri,
      filters: qe,
      setFilters: ei,
      openFilter: Ht,
      setOpenFilter: lt,
      filterAnchors: Mn,
      rules: En,
      commitRules: ni,
      setPage: Lr,
      widths: fn,
      startResize: ci,
      drag: Ee,
      setDrag: De,
      dragOver: kn,
      setDragOver: cn,
      dropSegment: (x) => {
        const O = Ee;
        if (De(null), cn(null), !O || O.kind !== "segment" || O.id === x) return;
        const K = Je.map((Le) => Le.id), ue = K.indexOf(O.id), X = K.indexOf(x);
        if (ue < 0 || X < 0) return;
        const Se = [...K], [Tt] = Se.splice(ue, 1);
        Se.splice(X, 0, Tt);
        const Nt = Yr(Gt, Se, Cn);
        Ar(
          Nt.map((Le) => Le.id),
          Nt.flatMap((Le) => Le.leaves.map((Xt) => Xt.field))
        );
      },
      dropField: (x, O) => {
        const K = Ee;
        if (De(null), cn(null), !K || K.kind !== "field" || K.segmentId !== x || K.field === O) return;
        const ue = Je.map((X) => {
          if (X.id !== x) return X;
          const Se = X.leaves.map((et) => et.field), Tt = Se.indexOf(K.field), Nt = Se.indexOf(O);
          if (Tt < 0 || Nt < 0) return X;
          const Le = [...Se], [Xt] = Le.splice(Tt, 1);
          Le.splice(Nt, 0, Xt);
          const In = new Map(X.leaves.map((et) => [et.field, et]));
          return { ...X, leaves: Le.map((et) => In.get(et)) };
        });
        Ar(
          ue.map((X) => X.id),
          ue.flatMap((X) => X.leaves.map((Se) => Se.field))
        );
      },
      segments: Je,
      ordered: wt,
      keys: pt,
      pageNodes: An,
      bodyNodes: Pr,
      windowed: Qe,
      busy: Zo,
      colSpan: ge,
      source: Xe,
      leaves: j,
      columnsOpen: kt,
      setColumnsOpen: Q,
      hideField: ti,
      hidden: Kt,
      downloadCsv: ai,
      safePage: Ln,
      isFetcher: Z,
      remotePages: ln,
      pageCount: Qn,
      clientPageCount: St,
      pageSize: mt,
      setLimitState: $t,
      setScrollTop: Nn,
      compact: ct,
      expanded: ke,
      markup: vt
    }
  );
}
Pc.Column = Tr;
function Lc(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function Ac(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function Fs({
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
  const { theme: v } = ye(), h = Pt(u), _ = Lc(v, { component: n, darkComponent: r }), f = s != null || l != null, T = f ? { width: s, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (_)
    return /* @__PURE__ */ i(
      _,
      {
        className: N("dmc-icon"),
        "data-dmc-size": f ? void 0 : h,
        style: H(T, c),
        "aria-hidden": o ? void 0 : !0,
        role: o ? "img" : void 0,
        "aria-label": o || void 0,
        ...m
      }
    );
  const S = Ac(v, { src: e, darkSrc: t });
  return S ? /* @__PURE__ */ i(
    "img",
    {
      src: S,
      alt: o,
      width: s,
      height: l,
      className: N("dmc-icon"),
      "data-dmc-size": f ? void 0 : h,
      style: H(T, c),
      ...m
    }
  ) : null;
}
const Fo = Vn({ animate: !1 });
function Ic() {
  return Un(Fo);
}
const Nr = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, Bo = "transform 0.6s ease, opacity 0.6s ease", Oc = {
  transform: "translateX(100%)",
  opacity: 0.92
}, zc = {
  transform: "translateX(0)",
  opacity: 1,
  transition: Bo
};
function Mr(e) {
  const [t, n] = E(!e);
  return pe(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const o = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(o);
  }, [e]), e ? t ? zc : { ...Oc, transition: Bo } : null;
}
function Ro({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = ye();
  return /* @__PURE__ */ i(
    "header",
    {
      className: N("dmc-layout-header", n),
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
Ro.__DMC_LAYOUT_PART = "header";
function $o({ children: e, style: t, className: n, ...r }) {
  const { colors: o } = ye();
  return /* @__PURE__ */ i(
    "footer",
    {
      className: N("dmc-layout-footer", n),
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
$o.__DMC_LAYOUT_PART = "footer";
function Ho({ children: e, style: t, className: n, animate: r, ...o }) {
  const { colors: c } = ye(), { animate: s } = Ic(), u = Mr(r ?? s);
  return /* @__PURE__ */ i(
    "main",
    {
      className: N("dmc-layout-content", "dmc-ui-layout", n),
      style: H(
        Nr,
        { color: c.textPrimary },
        u,
        t
      ),
      ...o,
      children: e
    }
  );
}
Ho.__DMC_LAYOUT_PART = "content";
const Dc = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function Fc(e) {
  return Dc[e];
}
function Cr(e) {
  return e.type;
}
function Bc(e) {
  return bt(e) ? Cr(e).__DMC_LAYOUT_PART != null : !1;
}
function Rc(e) {
  return bt(e) ? Cr(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function $c(e) {
  return gr.toArray(e).some((t) => Bc(t) || Rc(t));
}
function Hc(e) {
  return gr.toArray(e).some((t) => bt(t) ? Cr(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function Jr(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function Wc({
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
          className: N(
            "dmc-layout-sider-trigger-arrow",
            o ? "dmc-layout-sider-trigger-arrow--right" : void 0
          ),
          "aria-hidden": !0
        }
      )
    }
  );
}
function jc(e, t) {
  const [n, r] = E(!1);
  return pe(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const c = `(max-width: ${Fc(e) - 1}px)`, s = window.matchMedia(c), l = (m) => {
      r(m), t == null || t(m);
    };
    l(s.matches);
    const u = (m) => {
      l(m.matches);
    };
    return s.addEventListener("change", u), () => s.removeEventListener("change", u);
  }, [e, t]), n;
}
function Wo({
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
  zeroWidthTriggerStyle: v,
  style: h,
  className: _,
  onCollapse: f,
  onBreakpoint: T,
  ...S
}) {
  const { colors: y } = ye(), w = jc(m, T), A = o !== void 0, [B, I] = E(c), C = ne(w), $ = A ? o : B, b = w || $;
  pe(() => {
    const W = C.current;
    w && !W ? f == null || f(!0, "responsive") : !w && W && !A && (I(c), f == null || f(c, "responsive")), C.current = w;
  }, [w, A, c, f]);
  const V = J(
    (W, Te) => {
      A || I(W), f == null || f(W, Te);
    },
    [A, f]
  ), re = (W) => {
    W.stopPropagation(), !w && V(!$, "clickTrigger");
  }, U = Jr(t, 200), q = Jr(n, 80), ee = b && (n === 0 || q === "0px"), Ie = u === null ? null : u ?? /* @__PURE__ */ i(
    Wc,
    {
      collapsed: b,
      reverseArrow: s,
      onClick: re
    }
  );
  return /* @__PURE__ */ g(
    "aside",
    {
      className: N(
        "dmc-layout-sider",
        b ? "dmc-layout-sider--collapsed" : void 0,
        s ? "dmc-layout-sider--reverse" : void 0,
        ee ? "dmc-layout-sider--zero-width" : void 0,
        _
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": b ? "true" : "false",
      style: H(
        {
          width: b ? q : U,
          flexBasis: b ? q : U,
          color: y.textPrimary
        },
        h
      ),
      ...S,
      children: [
        /* @__PURE__ */ i("div", { className: "dmc-layout-sider-children", children: e }),
        r && Ie && !ee ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-trigger", children: Ie }) : null,
        r && Ie && ee ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-zero-trigger", style: v, children: Ie }) : null
      ]
    }
  );
}
Wo.__DMC_LAYOUT_PART = "sider";
const Kc = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function Yc({
  children: e,
  outlet: t,
  style: n,
  animate: r = !1,
  className: o,
  ...c
}) {
  const s = Mr(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ i(
    "div",
    {
      className: N("dmc-ui-layout", o),
      style: H(Nr, s, n),
      ...c,
      children: l
    }
  );
}
function Vc({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: o,
  animate: c = !1,
  className: s,
  ...l
}) {
  const u = Mr(c), m = n !== void 0 ? n : e;
  return /* @__PURE__ */ g("div", { className: N("dmc-ui-layout-shell", s), style: r, ...l, children: [
    /* @__PURE__ */ i("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ i(
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: H(Nr, u, o),
        children: m
      }
    )
  ] });
}
function Uc({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: o,
  ...c
}) {
  const s = r ?? Hc(e);
  return /* @__PURE__ */ i(Fo.Provider, { value: { animate: n }, children: /* @__PURE__ */ i(
    "div",
    {
      className: N("dmc-layout", s ? "dmc-layout--has-sider" : void 0, o),
      style: H(Kc, t),
      ...c,
      children: e
    }
  ) });
}
function jo({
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
    Vc,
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
  ) : $c(e) ? /* @__PURE__ */ i(
    Uc,
    {
      animate: c,
      hasSider: s,
      style: r,
      className: l,
      ...u,
      children: e
    }
  ) : /* @__PURE__ */ i(
    Yc,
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
jo.__DMC_LAYOUT_ROOT = !0;
const Bs = Object.assign(jo, {
  Header: Ro,
  Sider: Wo,
  Content: Ho,
  Footer: $o
}), Gc = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function Rs({ children: e, style: t, ...n }) {
  return /* @__PURE__ */ i("div", { style: H(Gc, t), ...n, children: e });
}
function Ko(e) {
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
const qc = 4.5, Xc = 3;
function Yo(e, t, n) {
  if (n)
    return;
  const r = e ?? t;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function Jc(e) {
  const t = e.type ?? "info", { notification: n } = Y.getConfigSnapshot();
  return {
    title: e.title,
    children: e.message,
    color: Ko(t),
    closable: !0,
    icon: e.icon,
    action: e.actions,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null ? !0 : void 0,
    life: Yo(
      e.duration ?? n.duration,
      qc,
      !1
    ),
    pauseOnHover: e.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? n.showProgress ?? !1
  };
}
function Zc(e) {
  const t = e.type ?? "info", n = t === "loading", { message: r } = Y.getConfigSnapshot();
  return {
    children: e.content,
    color: Ko(t),
    loading: n,
    sticky: n,
    icon: e.icon,
    onClose: e.onClose,
    onClick: e.onClick,
    showIcon: e.icon == null && !n ? !0 : void 0,
    life: Yo(
      e.duration ?? r.duration,
      Xc,
      n
    ),
    pauseOnHover: e.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: e.showProgress ?? r.showProgress ?? !1
  };
}
const Qc = { destroy: () => {
} };
function es(e) {
  return { placement: e.placement, key: e.key };
}
function Vo() {
  const e = (n) => {
    const r = Zc(n), o = es(n), c = Y.getConfigSnapshot().message.maxCount ?? Sr;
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
    loading: (n, r) => e({ ...r, content: n, type: "loading" }) ?? Qc,
    config: (n) => {
      Y.patchMessageConfig(n);
    },
    destroy: (n) => {
      Y.destroyMessage(n);
    }
  };
}
const $s = Vo();
function Hs() {
  return $e(() => Vo(), []);
}
const ar = /* @__PURE__ */ new Map(), Zr = 3e3;
function ts(e) {
  if (typeof e != "string")
    return !0;
  const t = Date.now(), n = ar.get(e);
  return n != null && t - n < Zr ? !1 : (ar.set(e, t), setTimeout(() => {
    ar.delete(e);
  }, Zr), !0);
}
function Uo(e) {
  !e.key && !ts(e.message) || Y.pushNotification(Jc(e), {
    placement: e.placement,
    key: e.key
  });
}
function Zt(e, t, n, r) {
  Uo({
    ...r,
    title: n ? t : void 0,
    message: n || t,
    type: e
  });
}
const ns = {
  /** Как antd `notification.open`. */
  open: (e) => {
    Uo(e);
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
function Ws() {
  return ns;
}
function Qr(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function rs({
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
  reverse: v = !1,
  border: h = !1,
  style: _
}) {
  const f = Qr(n), T = Qr(r);
  return /* @__PURE__ */ g(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": u ? void 0 : f,
      className: N(
        "dmc-progress-bar",
        o ? `dmc-progress-bar--${o}` : void 0,
        !u && s ? "dmc-progress-bar--stripe" : void 0,
        !u && l ? "dmc-progress-bar--animation" : void 0,
        u ? "dmc-progress-bar--indeterminate" : void 0,
        v ? "dmc-progress-bar--reverse" : void 0,
        h ? "dmc-progress-bar--border" : void 0,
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
        !u && !e && c ? /* @__PURE__ */ g("div", { className: "dmc-progress-bar__label", children: [
          f,
          "%"
        ] }) : null
      ]
    }
  );
}
function eo(e) {
  const t = Number.parseFloat(String(e ?? 0));
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function os({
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
  border: v = !1,
  style: h
}) {
  const _ = xn().replace(/:/g, ""), f = l > 0 ? l : 128, T = u > 0 ? u : 5, S = f / 2 - T / 2, y = 2 * Math.PI * S, w = eo(n), A = eo(r), B = (100 - w) / 100 * y, I = (100 - A) / 100 * y, C = S / (1 - T / f) * 2, $ = T / f * C, b = m ? "-" : "";
  return /* @__PURE__ */ g(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": s ? void 0 : w,
      style: { width: C, height: C, ...h },
      className: N(
        "dmc-progress-circular",
        o ? `dmc-progress-circular--${o}` : void 0,
        s ? "dmc-progress-circular--indeterminate" : void 0,
        m ? "dmc-progress-circular--reverse" : void 0,
        v ? "dmc-progress-circular--border" : void 0,
        t
      ),
      children: [
        /* @__PURE__ */ g(
          "svg",
          {
            style: { transform: "rotate(-90deg)" },
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${C} ${C}`,
            children: [
              /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ g("linearGradient", { id: _ || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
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
                  strokeWidth: $,
                  strokeDasharray: y,
                  strokeDashoffset: b + (s ? 0 : I)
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
                  strokeWidth: $,
                  strokeDasharray: y,
                  strokeDashoffset: b + B,
                  style: o === "gradient" ? { stroke: `url(#${_ || "dmc-progress-gradient"})` } : void 0
                }
              )
            ]
          }
        ),
        e ? /* @__PURE__ */ i("div", { className: "dmc-progress-circular__label", children: e }) : null,
        !s && !e && c ? /* @__PURE__ */ g("div", { className: "dmc-progress-circular__label", children: [
          w,
          "%"
        ] }) : null
      ]
    }
  );
}
function js({ type: e = "bar", ...t }) {
  return e === "circle" ? /* @__PURE__ */ i(os, { ...t }) : /* @__PURE__ */ i(rs, { ...t });
}
function is({ name: e, active: t, action: n }) {
  const [r, o] = E(!1), [c, s] = E(!1), l = r || c, u = (m) => {
    m.preventDefault(), n == null || n();
  };
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: N("dmc-radio-btn__chip"),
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
function Ks({ items: e, style: t, size: n }) {
  const r = Pt(n);
  return /* @__PURE__ */ i(
    "div",
    {
      className: N("dmc-radio-btn"),
      "data-dmc-size": r,
      style: H(t),
      children: e == null ? void 0 : e.map((o) => /* @__PURE__ */ i(is, { name: o.name, active: o.active, action: o.action }, o.name))
    }
  );
}
const as = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0
}, cs = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexShrink: 0
}, ss = {
  margin: 0,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.3
};
function ls({
  title: e,
  titleId: t,
  toolbar: n,
  toolbarWrap: r = !0,
  style: o
}) {
  const { colors: c } = ye(), s = H(ss, { color: c.mastBlue });
  return /* @__PURE__ */ g("header", { style: H(as, o), children: [
    /* @__PURE__ */ i("h2", { id: t, style: s, children: e }),
    n ? r ? /* @__PURE__ */ i("div", { style: cs, children: n }) : n : null
  ] });
}
const ds = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 36,
  height: 36,
  padding: 0,
  borderRadius: 6,
  cursor: "pointer",
  transition: "border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease"
}, us = { outline: "none" };
function Ys({ onClick: e, title: t = "Закрыть", style: n }) {
  const { colors: r } = ye(), [o, c] = E(!1), [s, l] = E(!1), u = o || s;
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      title: t,
      "aria-label": t,
      onClick: e,
      style: H(
        ds,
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
        s && us,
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
const fs = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  flex: 1,
  minHeight: 0
}, ms = {
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minHeight: 0,
  gap: 16,
  width: "100%"
}, ps = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  justifyContent: "flex-end",
  width: "100%",
  marginTop: 16
}, hs = {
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
function Vs({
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
  layoutStyle: v,
  rootStyle: h,
  usePortal: _ = !0,
  closeOnBackdrop: f = !0
}) {
  const { colors: T } = ye(), [S, y] = E(!1);
  if (pe(() => {
    if (!e) {
      y(!1);
      return;
    }
    const C = requestAnimationFrame(() => y(!0));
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
    const C = ($) => {
      $.key === "Escape" && t();
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [e, t]), !e)
    return null;
  const w = (C) => {
    f && t && C.target === C.currentTarget && t();
  }, A = o ?? c, B = {
    transform: S ? "translateX(0)" : "translateX(100%)",
    opacity: S ? 1 : 0.92
  }, I = /* @__PURE__ */ i(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": r,
      onClick: w,
      style: H(
        hs,
        { background: T.bgCard, color: T.textPrimary },
        B,
        u != null && { width: u },
        h
      ),
      children: /* @__PURE__ */ g(
        "div",
        {
          style: H(fs, v),
          onClick: (C) => C.stopPropagation(),
          children: [
            /* @__PURE__ */ g(
              "section",
              {
                style: H(ms, m),
                "aria-labelledby": r,
                children: [
                  n ? /* @__PURE__ */ i(
                    ls,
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
            l ? /* @__PURE__ */ i("div", { style: ps, children: l }) : null
          ]
        }
      )
    }
  );
  return _ ? ao(I, document.body) : I;
}
function Us({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ g(
    We,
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
function Gs({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ g(
    We,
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
function Bn({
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
function qs({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ g(
    We,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ i("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ i(Bn, { x: 25, y: 25, opacity: "0.9", begin: "0s" }),
        /* @__PURE__ */ i(Bn, { x: 75, y: 25, opacity: "0.8", begin: "0.1s" }),
        /* @__PURE__ */ i(Bn, { x: 25, y: 75, opacity: "0.7", begin: "0.3s" }),
        /* @__PURE__ */ i(Bn, { x: 75, y: 75, opacity: "0.6", begin: "0.2s" })
      ]
    }
  );
}
const gs = [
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
function Xs({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    We,
    {
      color: t,
      size: e,
      className: n,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: gs.map(([r, o, c, s]) => /* @__PURE__ */ i("circle", { cx: r, cy: o, r: "12.5", fillOpacity: s, children: /* @__PURE__ */ i(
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
function Js({ size: e = "1em", color: t, className: n }) {
  const r = xn().replace(/:/g, ""), o = `${r}-hourglass-clip1`, c = `${r}-hourglass-clip2`;
  return /* @__PURE__ */ i(
    We,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: /* @__PURE__ */ g("g", { children: [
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
        /* @__PURE__ */ i("clipPath", { id: o, children: /* @__PURE__ */ g("rect", { x: "15", y: "20", width: "70", height: "25", children: [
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
        /* @__PURE__ */ i("clipPath", { id: c, children: /* @__PURE__ */ g("rect", { x: "15", y: "55", width: "70", height: "25", children: [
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
function Zs({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    We,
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
function Qs({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    We,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 38 38",
      stroke: "currentColor",
      children: /* @__PURE__ */ g("g", { transform: "translate(1 1)", strokeWidth: "2", fill: "none", fillRule: "evenodd", children: [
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
function el({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    We,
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
function tl({ size: e = "1em", color: t, className: n }) {
  return /* @__PURE__ */ i(
    We,
    {
      size: e,
      color: t,
      className: n,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      fill: "currentColor",
      children: /* @__PURE__ */ g("g", { transform: "scale(0.55)", children: [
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
const gn = {}, Wn = /* @__PURE__ */ new Map(), ur = /* @__PURE__ */ new Set();
let Go = 0;
function to(e) {
  const t = Wn.get(e);
  if (t)
    for (const n of t)
      n();
}
function no() {
  Go += 1;
  for (const e of ur)
    e();
}
const nt = {
  subscribe(e, t) {
    let n = Wn.get(e);
    return n || (n = /* @__PURE__ */ new Set(), Wn.set(e, n)), n.add(t), () => {
      n.delete(t), n.size === 0 && Wn.delete(e);
    };
  },
  subscribeVersion(e) {
    return ur.add(e), () => {
      ur.delete(e);
    };
  },
  getVersion() {
    return Go;
  },
  getSlot(e) {
    var t;
    return (t = gn[e]) == null ? void 0 : t.node;
  },
  register(e, t, n, r) {
    const o = gn[e];
    o && o.owner === r && o.key === n || (gn[e] = { node: t, key: n, owner: r }, to(e), no());
  },
  unregister(e, t) {
    const n = gn[e];
    !n || n.owner !== t || (delete gn[e], to(e), no());
  }
};
function qo(e) {
  const t = J(
    (r) => nt.subscribe(e, r),
    [e]
  ), n = J(() => nt.getSlot(e), [e]);
  return vn(t, n, n);
}
function bs() {
  return vn(
    nt.subscribeVersion,
    nt.getVersion,
    nt.getVersion
  );
}
const ys = 3;
function fr(e) {
  return e == null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" ? String(e) : typeof e == "function" ? "[fn]" : Array.isArray(e) ? "[arr]" : typeof e == "object" ? "[obj]" : String(e);
}
function mr(e) {
  return e === "ref" || e === "_owner" || e === "children";
}
function Xo(e) {
  const t = Object.keys(e);
  t.sort();
  let n = "";
  for (const r of t)
    mr(r) || (n += `${r}=${fr(e[r])};`);
  return n;
}
function vs(e, t) {
  const n = Object.keys(e).filter((o) => !mr(o)), r = Object.keys(t).filter((o) => !mr(o));
  if (n.length !== r.length) return !1;
  for (const o of r) {
    if (!Object.hasOwn(e, o)) return !1;
    const c = e[o], s = t[o];
    if (c !== s && fr(c) !== fr(s))
      return !1;
  }
  return !0;
}
function pr(e, t = 0) {
  if (t > ys) return "[deep]";
  if (e == null || typeof e == "boolean") return "";
  if (typeof e == "string" || typeof e == "number") return String(e);
  if (Array.isArray(e)) {
    let n = "";
    for (const r of e)
      n += `${pr(r, t + 1)}|`;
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
    return `${o}:${Xo(n.props)}>${pr(n.props.children, t + 1)}`;
  }
  return "?";
}
function Er(e) {
  return function({ children: n }) {
    return /* @__PURE__ */ i(Lt, { slot: e, children: n });
  };
}
function Lt({ slot: e = "default", children: t, ...n }) {
  const r = xn(), o = ne({ node: void 0, key: "" }), c = ne({
    snapshot: {},
    token: ""
  });
  let s;
  o.current.node === t ? s = o.current.key : (s = pr(t), o.current = { node: t, key: s });
  let l = c.current.token;
  vs(c.current.snapshot, n) || (l = Xo(n), c.current = { snapshot: n, token: l });
  const u = `${l}#${s}`, m = ne(n);
  m.current = n;
  const v = ne(t);
  return v.current = t, yn(() => () => {
    nt.unregister(e, r);
  }, [e, r]), yn(() => {
    const h = v.current, _ = bt(h) ? hr(h, { key: r, ...m.current }) : h;
    nt.register(e, _, u, r);
  }, [e, u, r]), null;
}
Lt.Slot = ({
  name: e = "default",
  children: t,
  ...n
}) => {
  const o = qo(e) ?? t;
  return typeof o == "function" ? o(n) : bt(o) ? Object.keys(n).length === 0 ? o : hr(o, { ...n, key: o.key }) : /* @__PURE__ */ i(bn, { children: o });
};
Lt.use = () => (bs(), {
  get: (e) => nt.getSlot(e),
  has: (e) => nt.getSlot(e) != null
});
Lt.Has = ({ name: e, children: t }) => qo(e) ? t : null;
Lt.Title = Er("title");
Lt.Header = Er("header");
Lt.Footer = Er("footer");
const Jo = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function xs(e) {
  return Object.hasOwn(Jo, e) ? e : "span";
}
function nl({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: o,
  fz: c,
  style: s,
  ...l
}) {
  const u = xs(t), { tag: m } = Jo[u];
  return /* @__PURE__ */ i(
    ce,
    {
      as: m,
      ...l,
      className: N("dmc-text"),
      "data-dmc-variant": u,
      c: r ?? n,
      fz: c ?? o,
      style: s,
      children: e
    }
  );
}
const _s = {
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
function rl({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = Mi,
  disabled: o = !1,
  style: c,
  id: s
}) {
  const l = xn(), { preference: u, setTheme: m, colors: v } = ye(), h = e ?? u, _ = e !== void 0 && t !== void 0, f = s ?? l, T = (y) => {
    const w = y.target.value;
    if (_) {
      t(w);
      return;
    }
    m(w);
  }, S = H(
    _s,
    {
      color: v.textPrimary,
      backgroundColor: v.surface,
      borderColor: v.border
    },
    c
  );
  return /* @__PURE__ */ g(
    "label",
    {
      htmlFor: f,
      style: {
        display: "inline-flex",
        flexDirection: "column",
        gap: 4,
        color: v.textPrimary,
        fontSize: 13
      },
      children: [
        n ? /* @__PURE__ */ i("span", { style: { fontSize: 12, color: v.textSecondary }, children: n }) : null,
        /* @__PURE__ */ i(
          "select",
          {
            id: f,
            value: h,
            onChange: T,
            disabled: o,
            "aria-label": n || "Выбор темы",
            style: S,
            children: r.map(({ value: y, label: w }) => /* @__PURE__ */ i("option", { value: y, children: w }, y))
          }
        )
      ]
    }
  );
}
function ol({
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
  trackEndIcon: v
}) {
  const h = Pt(s);
  if (n === "text")
    return t ? /* @__PURE__ */ i("span", { className: N("dmc-toggle", "dmc-toggle--text"), "data-dmc-size": h, style: c, children: /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const _ = (f) => {
    f.preventDefault(), !l && (r == null || r(f), o == null || o(!e));
  };
  return /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: N("dmc-toggle"),
      "data-dmc-size": h,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: H(c),
      onClick: _,
      "aria-pressed": !!e,
      "aria-label": u || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ g("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          m || v ? /* @__PURE__ */ g("span", { className: "dmc-toggle__track-icons", children: [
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
  Ps as Alert,
  ea as Box,
  tt as Button,
  Ls as Container,
  Kr as DATA_TABLE_BREAKPOINTS,
  Pc as DataTable,
  Tr as DataTableColumn,
  Io as FONT_SCALE,
  ac as GROUPED_INDENT_STEP,
  Do as INPUT_NATIVE_TYPE,
  Fs as Icon,
  Xr as Input,
  Is as LEGACY_M_TOKENS,
  Cs as LIGHT_GREY,
  Bs as Layout,
  Ms as MAST_BLUE,
  Eo as MIN_COLUMN_WIDTH,
  Rs as Main,
  k as MarkupTable,
  Sa as Message,
  Ta as Notification,
  js as Progress,
  rs as ProgressBar,
  os as ProgressCircle,
  Ks as RadioBtn,
  Ao as SIZE_KEYS,
  Vs as SideDrawer,
  Ys as SideDrawerCloseButton,
  ls as SiteModalHeader,
  xr as Spinner,
  We as SpinnerBase,
  Us as SpinnerClock,
  Gs as SpinnerComment,
  qs as SpinnerCube,
  Xs as SpinnerGrid,
  Js as SpinnerHourglass,
  Zs as SpinnerIos,
  Qs as SpinnerOval,
  el as SpinnerPie,
  tl as SpinnerRadio,
  Mi as THEME_OPTIONS,
  Lt as Template,
  nl as Text,
  As as ThemeProvider,
  rl as ThemeSelect,
  ol as Toggle,
  Wa as applyColumnResizePair,
  Da as breakpointQuery,
  tn as cellText,
  Fa as collectLeaves,
  Mo as collectSegments,
  Dn as compareDraft,
  qn as controlSizes,
  Mc as createTableStorage,
  Ha as dataColumnsSpan,
  Co as dataSegmentsWithoutActions,
  oc as filterRows,
  Os as getFontScale,
  ho as getThemeColors,
  dr as groupNodes,
  lc as groupedIndentPx,
  sc as groupedIndentSteps,
  cc as groupedInlineLayout,
  gt as headerText,
  Qt as leafNodes,
  H as mergeStyle,
  $s as message,
  Ds as nestedExpandLayout,
  pc as nextSortRules,
  ns as notification,
  Ra as orderLeaves,
  Yr as orderSegments,
  dc as paginateRows,
  $a as partitionActionLeaves,
  Ba as presentSegments,
  Lo as readColumns,
  Jt as readStored,
  ic as resolveGroupedPresentation,
  Lc as resolveIconComponent,
  Ac as resolveIconSrc,
  Pt as resolveSize,
  He as rootMetrics,
  zs as scalePx,
  Hn as segmentSpan,
  mc as sortRows,
  en as themes,
  tc as toCsv,
  Es as tokens,
  Hs as useMessage,
  Ws as useNotification,
  ye as useTheme,
  uc as windowRows
};
