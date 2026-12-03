import { jsx as c, jsxs as p, Fragment as ve } from "react/jsx-runtime";
import { createContext as ye, useState as T, useCallback as q, useMemo as ge, useContext as xe, useEffect as D, useId as oe, useRef as we } from "react";
import { createPortal as ke } from "react-dom";
const Ne = `/* Литералы бренда и значения по умолчанию (светлая тема) на :root */\r
\r
:root {\r
  --dmc-blue-lg: #2196f3;\r
  --dmc-blue: #236192;\r
  --dmc-yellow: #f0b323;\r
  --dmc-error: #df2727;\r
  --dmc-green: #3cab42;\r
  --lgt-grey-border: 1px solid #0000001f;\r
\r
  --dmc-color-background: #ffffff;\r
  --dmc-color-surface: #ffffff;\r
  --dmc-color-text-primary: #1e293b;\r
  --dmc-color-text-secondary: #64748b;\r
  --dmc-color-border: #e2e8f0;\r
  --dmc-color-primary: var(--dmc-blue-lg);\r
  --dmc-color-error: var(--dmc-error);\r
  --dmc-color-toggle-track-off: #cbd5e1;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #1e293b;\r
  --dmc-color-input-text-muted: #64748b;\r
  --dmc-color-focus-bg: #f0f7ff;\r
  --dmc-color-chip-idle-border: #cbd5e1;\r
  --dmc-color-chip-idle-text: #1e293b;\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.15);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.25);\r
}\r

/* Тема: переключаемые литералы здесь; бренд — src/styles/tokens.css (:root) */\r
\r
@import "./src/styles/tokens.css";\r
\r
[data-dmc-theme="light"] {\r
  --dmc-color-background: #ffffff;\r
  --dmc-color-surface: #ffffff;\r
  --dmc-color-text-primary: #1e293b;\r
  --dmc-color-text-secondary: #64748b;\r
  --dmc-color-border: #e2e8f0;\r
  --dmc-color-primary: var(--dmc-blue-lg);\r
  --dmc-color-error: var(--dmc-error);\r
  --dmc-color-toggle-track-off: #cbd5e1;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #1e293b;\r
  --dmc-color-input-text-muted: #64748b;\r
  --dmc-color-focus-bg: #f0f7ff;\r
  --dmc-color-chip-idle-border: #cbd5e1;\r
  --dmc-color-chip-idle-text: #1e293b;\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.15);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.25);\r
}\r
\r
[data-dmc-theme="dark"] {\r
  --dmc-color-background: #121212;\r
  --dmc-color-surface: #1e1e1e;\r
  --dmc-color-text-primary: rgb(233, 233, 233);\r
  --dmc-color-text-secondary: rgb(233, 233, 233);\r
  --dmc-color-border: #383838;\r
  --dmc-color-primary: var(--dmc-blue-lg);\r
  --dmc-color-error: var(--dmc-error);\r
  --dmc-color-toggle-track-off: #475569;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #ffffff;\r
  --dmc-color-input-text-muted: #b3b3b3;\r
  --dmc-color-focus-bg: #1e3a5f;\r
  --dmc-color-chip-idle-border: #475569;\r
  --dmc-color-chip-idle-text: rgb(233, 233, 233);\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.25);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.45);\r
}\r
\r
[data-dmc-theme="gray"] {\r
  --dmc-color-background: #3c3c3d;\r
  --dmc-color-surface: #94a3b8;\r
  --dmc-color-text-primary: #f8fafc;\r
  --dmc-color-text-secondary: #e2e8f0;\r
  --dmc-color-border: #475569;\r
  --dmc-color-primary: var(--dmc-blue-lg);\r
  --dmc-color-error: var(--dmc-error);\r
  --dmc-color-toggle-track-off: #475569;\r
  --dmc-color-knob: #ffffff;\r
  --dmc-color-input-text-primary: #ffffff;\r
  --dmc-color-input-text-muted: #cbd5e1;\r
  --dmc-color-focus-bg: #334155;\r
  --dmc-color-chip-idle-border: #475569;\r
  --dmc-color-chip-idle-text: #f8fafc;\r
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.22);\r
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.35);\r
}`, Se = {
  "--dmc-color-background": "background",
  "--dmc-color-surface": "surface",
  "--dmc-color-text-primary": "textPrimary",
  "--dmc-color-text-secondary": "textSecondary",
  "--dmc-color-border": "border",
  "--dmc-color-primary": "primary",
  "--dmc-color-error": "error",
  "--dmc-color-toggle-track-off": "toggleTrackOff",
  "--dmc-color-knob": "knob",
  "--dmc-color-input-text-primary": "inputTextPrimary",
  "--dmc-color-input-text-muted": "inputTextMuted",
  "--dmc-color-focus-bg": "focusBg",
  "--dmc-card-shadow-color": "cardShadowColor",
  "--dmc-blue": "mastBlue",
  "--dmc-yellow": "mastYellow"
};
function Te(e) {
  const t = e.indexOf(":root");
  if (t === -1) return "";
  const o = e.indexOf("{", t);
  let n = 0;
  for (let d = o; d < e.length; d++)
    if (e[d] === "{" && (n += 1), e[d] === "}" && (n -= 1, n === 0))
      return e.slice(o + 1, d);
  return "";
}
function _e(e, r) {
  const t = `[data-dmc-theme="${r}"]`, o = e.indexOf(t);
  if (o === -1) return "";
  const n = e.indexOf("{", o);
  let d = 0;
  for (let a = n; a < e.length; a++)
    if (e[a] === "{" && (d += 1), e[a] === "}" && (d -= 1, d === 0))
      return e.slice(n + 1, a);
  return "";
}
function ce(e) {
  const r = {}, t = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let o;
  for (; (o = t.exec(e)) !== null; )
    r[o[1]] = o[2].trim();
  return r;
}
function ae(e, r, t = 0) {
  if (t > 8) return e;
  const o = /^var\(\s*(--[\w-]+)\s*\)$/.exec(e);
  if (!o) return e;
  const n = r[o[1]];
  return n === void 0 ? e : ae(n, r, t + 1);
}
function Ee(e, r = {}) {
  const t = ce(e), o = { ...r, ...t }, n = {};
  for (const [d, a] of Object.entries(Se)) {
    const l = t[d] ?? r[d];
    l !== void 0 && (n[a] = ae(l, o));
  }
  return n;
}
const Ie = /\[data-dmc-theme="([^"]+)"\]\s*\{/g;
function Me(e) {
  const r = [];
  let t;
  for (; (t = Ie.exec(e)) !== null; )
    r.push(t[1]);
  return r;
}
function Be(e) {
  return ce(Te(e));
}
function Pe(e) {
  const r = Be(e), t = {};
  for (const o of Me(e)) {
    const n = _e(e, o);
    t[o] = Ee(n, r);
  }
  return t;
}
const ze = 4, de = Pe(Ne);
function Ae(e) {
  var t;
  const r = `1px solid ${e.border}`;
  return {
    ...e,
    cardShadow: le(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: r,
    lightGrey: ((t = de.light) == null ? void 0 : t.border) ?? e.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function le(e, r = 12) {
  if (r === 0) return "none";
  const t = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${ze}px ${r}px ${t}`;
}
function De() {
  const e = {};
  for (const [r, t] of Object.entries(de))
    e[r] = Ae(t);
  return e;
}
const R = De();
var te;
const ar = ((te = R.light) == null ? void 0 : te.primary) ?? "#2196f3";
var ne;
const dr = ((ne = R.light) == null ? void 0 : ne.border) ?? "#e2e8f0", Oe = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function ie(e) {
  return R[e] ?? R.light;
}
const lr = R.light;
function h(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
const Fe = () => {
}, se = ye({
  theme: "light",
  setTheme: Fe,
  colors: ie("light")
});
function ir({
  children: e,
  theme: r,
  onThemeChange: t,
  defaultTheme: o = "light"
}) {
  const [n, d] = T(o), a = r !== void 0, l = a ? r : n, u = q(
    (s) => {
      const f = typeof s == "function" ? s(l) : s;
      a || d(f), t == null || t(f);
    },
    [a, t, l]
  ), m = ge(
    () => ({
      theme: l,
      setTheme: u,
      colors: ie(l)
    }),
    [l, u]
  );
  return /* @__PURE__ */ c(se.Provider, { value: m, children: /* @__PURE__ */ c("div", { className: "dmc-ui-root", "data-dmc-theme": l, children: e }) });
}
function O() {
  return xe(se);
}
function sr({ children: e, style: r, title: t, w: o, shadow: n = 12, ...d }) {
  const { colors: a } = O();
  return /* @__PURE__ */ p(
    "div",
    {
      className: "dmc-ui-box",
      style: h(
        o != null ? { width: o } : void 0,
        n !== 12 ? { boxShadow: le(a, n) } : void 0,
        r
      ),
      ...d,
      children: [
        t ? /* @__PURE__ */ c("span", { className: "dmc-ui-box-title", children: t }) : null,
        e
      ]
    }
  );
}
const Le = /* @__PURE__ */ new Set(["row", "col"]), We = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]);
function Ce(e) {
  return Le.has(e) ? e : "row";
}
function ee(e, r) {
  return We.has(e) ? e : r;
}
function ur({
  children: e,
  style: r,
  w: t,
  direction: o = "row",
  justify: n = "start",
  align: d = "stretch",
  gap: a = 10,
  ...l
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      className: "dmc-ui-container",
      "data-direction": Ce(o),
      "data-justify": ee(n, "start"),
      "data-align": ee(d, "stretch"),
      style: h(
        a !== 10 ? { gap: a } : void 0,
        t != null ? { width: t } : void 0,
        r
      ),
      ...l,
      children: e
    }
  );
}
const Ve = ["xs", "s", "m", "l", "xl"], mr = {
  controlMinHeight: 40,
  controlPaddingY: 8,
  controlPaddingX: 12,
  controlFontSize: 14,
  captionFontSize: 12,
  chipPaddingY: 8,
  chipPaddingX: 14,
  chipMinHeight: 30,
  groupGap: 8,
  toggleTrackW: 36,
  toggleTrackH: 20,
  toggleKnob: 16,
  toggleKnobTranslate: 16,
  iconSize: 20
}, ue = {
  xs: 0.85,
  s: 0.92,
  m: 1,
  l: 1.08,
  xl: 1.16
};
function E(e) {
  return Ve.includes(e) ? e : "m";
}
function fr(e) {
  return ue[E(e)];
}
function hr(e, r) {
  return Math.round(e * ue[E(r)]);
}
function pr({
  title: e,
  children: r,
  size: t,
  style: o,
  ...n
}) {
  const { colors: d } = O(), a = E(t);
  return /* @__PURE__ */ p(
    "div",
    {
      className: "dmc-ui-container-border-title",
      "data-dmc-size": a,
      style: h({ color: d.textPrimary }, o),
      ...n,
      children: [
        e ? /* @__PURE__ */ c("span", { className: "dmc-ui-container-border-title-label", children: e }) : null,
        r
      ]
    }
  );
}
const Z = (...e) => e.filter(Boolean).join(" "), Re = "dmc-ui-header-collapsed";
function $e(e, r) {
  if (typeof window > "u" || !e)
    return r;
  try {
    const t = window.localStorage.getItem(e);
    if (t === "true") return !0;
    if (t === "false") return !1;
  } catch {
  }
  return r;
}
function je(e, r) {
  if (!(typeof window > "u" || !e))
    try {
      window.localStorage.setItem(e, String(!!r));
    } catch {
    }
}
function He({ collapsed: e }) {
  return /* @__PURE__ */ c("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ c(
    "path",
    {
      d: e ? "M5 3l4 4-4 4" : "M9 3L5 7l4 4",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }
  ) });
}
function Ye({ open: e }) {
  return /* @__PURE__ */ c("svg", { width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true", children: e ? /* @__PURE__ */ c(
    "path",
    {
      d: "M5 5l10 10M15 5L5 15",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round"
    }
  ) : /* @__PURE__ */ c(
    "path",
    {
      d: "M3 5h14M3 10h14M3 15h14",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round"
    }
  ) });
}
function br({
  logo: e,
  collapsedLogo: r,
  title: t,
  subtitle: o,
  topActions: n,
  items: d,
  children: a,
  footer: l,
  collapsed: u,
  defaultCollapsed: m = !1,
  onCollapsedChange: s,
  storageKey: f = Re,
  mobileOpen: g,
  onMobileOpenChange: b,
  closeOnItemClick: x = !0,
  collapseLabel: y = "Свернуть меню",
  expandLabel: _ = "Развернуть меню",
  menuOpenLabel: F = "Открыть меню",
  menuCloseLabel: L = "Закрыть меню",
  className: S,
  style: w,
  ...P
}) {
  const z = u !== void 0, [$, W] = T(
    () => $e(f, m)
  ), N = z ? u : $, I = g !== void 0, [C, Y] = T(!1), v = I ? g : C, V = q(
    (i) => {
      const k = typeof i == "function" ? i(N) : !!i;
      z || W(k), je(f, k), s == null || s(k);
    },
    [N, z, s, f]
  ), A = q(
    (i) => {
      const k = typeof i == "function" ? i(v) : !!i;
      I || Y(k), b == null || b(k);
    },
    [I, v, b]
  );
  D(() => {
    if (!v) return;
    const i = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = i;
    };
  }, [v]), D(() => {
    if (!v) return;
    const i = (k) => {
      k.key === "Escape" && A(!1);
    };
    return window.addEventListener("keydown", i), () => window.removeEventListener("keydown", i);
  }, [v, A]);
  const j = () => {
    V(!N);
  }, H = () => {
    A(!v);
  }, J = (i, k) => {
    var M;
    (M = i.onClick) == null || M.call(i, k), x && v && A(!1);
  }, K = N && !v && r !== void 0 ? r : e !== void 0 ? e : t || o ? /* @__PURE__ */ p("div", { className: "dmc-ui-header__brand", children: [
    t ? /* @__PURE__ */ c("span", { className: "dmc-ui-header__title", children: t }) : null,
    o ? /* @__PURE__ */ c("span", { className: "dmc-ui-header__subtitle", children: o }) : null
  ] }) : null;
  return /* @__PURE__ */ p(
    "header",
    {
      className: Z("dmc-ui-header", S),
      "data-collapsed": N ? "true" : "false",
      "data-mobile-open": v ? "true" : "false",
      style: h(void 0, w),
      ...P,
      children: [
        /* @__PURE__ */ p("div", { className: "dmc-ui-header__top", children: [
          K,
          n ? /* @__PURE__ */ c("div", { className: "dmc-ui-header__top-actions", children: n }) : null,
          /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "dmc-ui-header__burger",
              "aria-expanded": v,
              "aria-label": v ? L : F,
              onClick: H,
              children: /* @__PURE__ */ c(Ye, { open: v })
            }
          )
        ] }),
        /* @__PURE__ */ p("nav", { className: "dmc-ui-header__nav", children: [
          Array.isArray(d) ? d.map((i, k) => {
            const M = i.key ?? i.href ?? i.label ?? k, G = i.href ? "a" : "button", U = i.href ? { href: i.href } : { type: "button" };
            return /* @__PURE__ */ p(
              G,
              {
                ...U,
                className: "dmc-ui-header__item",
                "data-active": i.active ? "true" : void 0,
                "aria-current": i.active ? "page" : void 0,
                title: N && !v ? i.label : void 0,
                onClick: (X) => J(i, X),
                children: [
                  i.icon ? /* @__PURE__ */ c("span", { className: "dmc-ui-header__item-icon", children: i.icon }) : null,
                  /* @__PURE__ */ c("span", { className: "dmc-ui-header__item-label", children: i.label }),
                  i.badge !== void 0 && i.badge !== null ? /* @__PURE__ */ c("span", { className: "dmc-ui-header__item-badge", children: i.badge }) : null
                ]
              },
              M
            );
          }) : null,
          a
        ] }),
        /* @__PURE__ */ p("div", { className: "dmc-ui-header__bottom", children: [
          l ? /* @__PURE__ */ c("div", { className: "dmc-ui-header__footer", children: l }) : null,
          /* @__PURE__ */ c("div", { className: "dmc-ui-header__collapse-row", children: /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              className: "dmc-ui-header__collapse-btn",
              "aria-expanded": !N,
              "aria-label": N ? _ : y,
              title: N ? _ : y,
              onClick: j,
              children: /* @__PURE__ */ c(He, { collapsed: N })
            }
          ) })
        ] })
      ]
    }
  );
}
function vr({
  header: e,
  outlet: r,
  children: t,
  className: o,
  style: n,
  contentStyle: d,
  animate: a = !1,
  ...l
}) {
  const [u, m] = T(!a);
  D(() => {
    if (!a) return;
    if (typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      m(!0);
      return;
    }
    const b = requestAnimationFrame(() => m(!0));
    return () => cancelAnimationFrame(b);
  }, [a]);
  const s = a ? u ? "entered" : "entering" : void 0, f = r !== void 0 ? r : t;
  return e ? /* @__PURE__ */ p(
    "div",
    {
      className: Z("dmc-ui-layout-shell", o),
      style: h(void 0, n),
      ...l,
      children: [
        /* @__PURE__ */ c("div", { className: "dmc-ui-layout-header", children: e }),
        /* @__PURE__ */ c(
          "main",
          {
            className: "dmc-ui-layout dmc-ui-layout-content",
            "data-animate": s,
            style: h(void 0, d),
            children: f
          }
        )
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      className: Z("dmc-ui-layout", o),
      "data-animate": s,
      style: h(void 0, n),
      ...l,
      children: f
    }
  );
}
function yr({ children: e, style: r, ...t }) {
  return /* @__PURE__ */ c(
    "div",
    {
      className: "dmc-ui-main",
      style: h(void 0, r),
      ...t,
      children: e
    }
  );
}
const Ke = /* @__PURE__ */ new Set(["primary", "error", "outline", "green"]);
function Ge(e) {
  return Ke.has(e) ? e : "primary";
}
function gr({
  children: e,
  variant: r = "primary",
  size: t,
  type: o = "button",
  disabled: n = !1,
  onClick: d,
  style: a,
  ...l
}) {
  const u = Ge(r), m = E(t);
  return /* @__PURE__ */ c(
    "button",
    {
      type: o,
      className: "dmc-ui-button",
      "data-dmc-variant": u,
      "data-dmc-size": m,
      "data-disabled": n ? "true" : "false",
      disabled: n,
      style: h(void 0, a),
      onClick: d,
      ...l,
      children: e
    }
  );
}
function xr({
  active: e,
  label: r,
  variant: t = "switch",
  onClick: o,
  onChange: n,
  style: d,
  size: a,
  disabled: l = !1,
  ariaLabel: u,
  trackStartIcon: m,
  trackEndIcon: s
}) {
  const f = E(a);
  if (t === "text")
    return r ? /* @__PURE__ */ c(
      "span",
      {
        className: "dmc-ui-toggle",
        "data-dmc-variant": "text",
        "data-dmc-size": f,
        style: d,
        children: /* @__PURE__ */ c("span", { className: "dmc-ui-toggle-label", children: r })
      }
    ) : null;
  const g = (b) => {
    b.preventDefault(), !l && (o == null || o(b), n == null || n(!e));
  };
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      className: "dmc-ui-toggle",
      "data-dmc-size": f,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: h(void 0, d),
      onClick: g,
      "aria-pressed": !!e,
      "aria-label": u || (r ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ p("span", { className: "dmc-ui-toggle-track", "aria-hidden": "true", children: [
          m || s ? /* @__PURE__ */ p("span", { className: "dmc-ui-toggle-track-icons", children: [
            /* @__PURE__ */ c("span", { className: "dmc-ui-toggle-track-icon", children: m }),
            /* @__PURE__ */ c("span", { className: "dmc-ui-toggle-track-icon", children: s })
          ] }) : null,
          /* @__PURE__ */ c("span", { className: "dmc-ui-toggle-knob" })
        ] }),
        r ? /* @__PURE__ */ c("span", { className: "dmc-ui-toggle-label", children: r }) : null
      ]
    }
  );
}
function wr({
  theme: e,
  onThemeChange: r,
  label: t = "Тема",
  options: o = Oe,
  disabled: n = !1,
  style: d,
  id: a
}) {
  const l = oe(), { theme: u, setTheme: m } = O(), s = e ?? u, f = e !== void 0 && r !== void 0, g = a ?? l;
  return /* @__PURE__ */ p("label", { htmlFor: g, className: "dmc-ui-theme-select", children: [
    t ? /* @__PURE__ */ c("span", { className: "dmc-ui-theme-select-label", children: t }) : null,
    /* @__PURE__ */ c(
      "select",
      {
        id: g,
        value: s,
        onChange: (x) => {
          const y = x.target.value;
          if (f) {
            r(y);
            return;
          }
          m(y);
        },
        disabled: n,
        "aria-label": t || "Выбор темы",
        className: "dmc-ui-theme-select-control",
        style: h(void 0, d),
        children: o.map(({ value: x, label: y }) => /* @__PURE__ */ c("option", { value: x, children: y }, x))
      }
    )
  ] });
}
function Ue(e, { component: r, darkComponent: t }) {
  return e === "dark" && t ? t : r || null;
}
function Xe(e, { src: r, darkSrc: t }) {
  return e === "dark" && t || r;
}
function kr({
  src: e,
  darkSrc: r,
  component: t,
  darkComponent: o,
  alt: n = "",
  style: d,
  width: a,
  height: l,
  size: u,
  ...m
}) {
  const { theme: s } = O(), f = E(u), g = Ue(s, { component: t, darkComponent: o }), b = a != null || l != null, x = b ? a != null || l != null ? { width: a, height: l, display: "block" } : null : {
    width: "var(--dmc-icon-size)",
    height: "var(--dmc-icon-size)"
  };
  if (g)
    return /* @__PURE__ */ c(
      g,
      {
        className: "dmc-ui-icon",
        "data-dmc-size": b ? void 0 : f,
        style: h(x, d),
        "aria-hidden": n ? void 0 : !0,
        role: n ? "img" : void 0,
        "aria-label": n || void 0,
        ...m
      }
    );
  const y = Xe(s, { src: e, darkSrc: r });
  return y ? /* @__PURE__ */ c(
    "img",
    {
      src: y,
      alt: n,
      width: a,
      height: l,
      className: "dmc-ui-icon",
      "data-dmc-size": b ? void 0 : f,
      style: h(x ?? { display: "block" }, d),
      ...m
    }
  ) : null;
}
function qe({
  title: e,
  titleId: r,
  toolbar: t,
  toolbarWrap: o = !0,
  style: n
}) {
  return /* @__PURE__ */ p(
    "header",
    {
      className: "dmc-ui-modal-header",
      style: h(void 0, n),
      children: [
        /* @__PURE__ */ c("h2", { id: r, className: "dmc-ui-modal-header-title", children: e }),
        t ? o ? /* @__PURE__ */ c("div", { className: "dmc-ui-modal-header-toolbar", children: t }) : t : null
      ]
    }
  );
}
function Nr({ onClick: e, title: r = "Закрыть", style: t }) {
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: "dmc-ui-drawer-close",
      title: r,
      "aria-label": r,
      onClick: e,
      style: h(void 0, t),
      children: /* @__PURE__ */ c("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ c(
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
function Sr({
  open: e = !0,
  onClose: r,
  title: t,
  titleId: o,
  toolbar: n,
  headerActions: d,
  children: a,
  footer: l,
  w: u,
  style: m,
  layoutStyle: s,
  rootStyle: f,
  usePortal: g = !0,
  closeOnBackdrop: b = !0
}) {
  const { theme: x } = O(), [y, _] = T(!1);
  if (D(() => {
    if (!e) {
      _(!1);
      return;
    }
    const w = requestAnimationFrame(() => _(!0));
    return () => cancelAnimationFrame(w);
  }, [e]), D(() => {
    if (!e)
      return;
    const w = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = w;
    };
  }, [e]), D(() => {
    if (!e || !r)
      return;
    const w = (P) => {
      P.key === "Escape" && r();
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [e, r]), !e)
    return null;
  const F = (w) => {
    b && r && w.target === w.currentTarget && r();
  }, L = n ?? d, S = /* @__PURE__ */ c(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": o,
      className: "dmc-ui-drawer",
      "data-dmc-theme": x,
      "data-entered": y ? "true" : "false",
      onClick: F,
      style: h(u != null ? { width: u } : void 0, f),
      children: /* @__PURE__ */ p(
        "div",
        {
          className: "dmc-ui-drawer-layout",
          style: s,
          onClick: (w) => w.stopPropagation(),
          children: [
            /* @__PURE__ */ p(
              "section",
              {
                className: "dmc-ui-drawer-body",
                style: m,
                "aria-labelledby": o,
                children: [
                  t ? /* @__PURE__ */ c(
                    qe,
                    {
                      title: t,
                      titleId: o,
                      toolbar: L
                    }
                  ) : null,
                  a
                ]
              }
            ),
            l ? /* @__PURE__ */ c("div", { className: "dmc-ui-drawer-footer", children: l }) : null
          ]
        }
      )
    }
  );
  return g ? ke(S, document.body) : S;
}
const me = {
  text: "text",
  number: "number",
  key: "number"
}, Ze = {
  text: { minWidth: 132, maxWidth: 500 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, Je = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function Qe(e) {
  return Object.hasOwn(me, e) ? e : "text";
}
function re({ digit: e, disabled: r, onPress: t, gridColumn: o }) {
  const [n, d] = T(!1), a = () => d(!1);
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: "dmc-ui-input-keypad-button",
      "data-wide": o ? "true" : void 0,
      "data-pressed": n && !r ? "true" : "false",
      disabled: r,
      "aria-label": `Цифра ${e}`,
      style: o ? { gridColumn: o } : void 0,
      onMouseDown: (l) => {
        r || l.preventDefault();
      },
      onPointerDown: (l) => {
        r || (l.preventDefault(), d(!0));
      },
      onPointerUp: a,
      onPointerLeave: a,
      onPointerCancel: a,
      onBlur: a,
      onClick: (l) => {
        r || t(e), l.currentTarget.blur();
      },
      children: e
    }
  );
}
function er({ disabled: e, onDigit: r }) {
  return /* @__PURE__ */ p("div", { className: "dmc-ui-input-keypad", role: "group", "aria-label": "Цифровая клавиатура", children: [
    Je.flatMap(
      (t, o) => t.map((n) => /* @__PURE__ */ c(
        re,
        {
          digit: n,
          disabled: e,
          onPress: r
        },
        `${o}-${n}`
      ))
    ),
    /* @__PURE__ */ c(
      re,
      {
        digit: "0",
        disabled: e,
        onPress: r,
        gridColumn: "1 / -1"
      }
    )
  ] });
}
function Tr({
  type: e = "text",
  label: r,
  value: t,
  defaultValue: o,
  onChange: n,
  placeholder: d,
  disabled: a = !1,
  readOnly: l = !1,
  name: u,
  id: m,
  style: s,
  inputStyle: f,
  size: g,
  min: b = 0,
  max: x,
  error: y = !1,
  msg: _,
  "aria-label": F
}) {
  const L = oe(), S = m ?? L, w = we(null), [P, z] = T(!1), $ = E(g), W = Qe(e), N = me[W], I = Ze[W], C = t !== void 0, [Y, v] = T(o ?? ""), V = C ? t ?? "" : Y, A = d && String(V).length === 0 && !P, j = !!(y && _), H = `${S}-error`, K = [d && r ? `${S}-hint` : null, j ? H : null].filter(Boolean).join(" ") || void 0, i = {
    maxWidth: I.maxWidth
  }, k = {
    minWidth: I.minWidth,
    maxWidth: I.maxWidth
  }, M = a || l, G = (B) => {
    C || v(B.target.value), n == null || n(B);
  }, U = (B) => {
    l || a || (C || v(B), n == null || n({ target: { value: B, name: u ?? "" } }));
  }, X = (B) => {
    if (M) return;
    const be = `${V}${B}`;
    U(be);
  }, he = N === "number" ? {
    min: b,
    ...x != null ? { max: x } : {}
  } : {}, pe = /* @__PURE__ */ p("div", { className: "dmc-ui-input-wrap", style: i, children: [
    /* @__PURE__ */ c(
      "input",
      {
        ref: w,
        id: S,
        className: "dmc-ui-input-field",
        "data-focus": P && !a ? "true" : "false",
        "data-error": y ? "true" : "false",
        type: N,
        name: u,
        ...he,
        value: V,
        disabled: a,
        readOnly: l,
        placeholder: "",
        "aria-label": r ? void 0 : F || d,
        "aria-invalid": y || void 0,
        "aria-describedby": K,
        style: h(k, f),
        onChange: G,
        onFocus: () => z(!0),
        onBlur: () => z(!1)
      }
    ),
    A ? /* @__PURE__ */ c("span", { className: "dmc-ui-input-placeholder", "aria-hidden": "true", children: d }) : null
  ] }), Q = /* @__PURE__ */ p(ve, { children: [
    r ? /* @__PURE__ */ c("span", { className: "dmc-ui-input-caption", children: r }) : null,
    d && r ? /* @__PURE__ */ c("span", { id: `${S}-hint`, style: { display: "none" }, children: d }) : null,
    pe,
    j ? /* @__PURE__ */ c("span", { id: H, className: "dmc-ui-input-error", children: _ }) : null
  ] });
  return W === "key" ? /* @__PURE__ */ c(
    "div",
    {
      className: "dmc-ui-input-key-shell",
      "data-dmc-size": $,
      style: h(void 0, s),
      children: /* @__PURE__ */ p("div", { className: "dmc-ui-input-key-row", children: [
        /* @__PURE__ */ c(
          "label",
          {
            htmlFor: S,
            className: "dmc-ui-input-key-column",
            children: Q
          }
        ),
        /* @__PURE__ */ c(er, { disabled: M, onDigit: X })
      ] })
    }
  ) : /* @__PURE__ */ c(
    "label",
    {
      htmlFor: S,
      className: "dmc-ui-input",
      "data-dmc-size": $,
      style: h(void 0, s),
      children: Q
    }
  );
}
function rr({ name: e, active: r, action: t }) {
  const [o, n] = T(!1), [d, a] = T(!1);
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: "dmc-ui-radio-chip",
      "data-active": r ? "true" : "false",
      "data-highlight": o || d ? "true" : "false",
      onClick: (m) => {
        m.preventDefault(), t == null || t();
      },
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(!1),
      onFocus: () => a(!0),
      onBlur: () => a(!1),
      children: e
    }
  );
}
function _r({ items: e, style: r, size: t }) {
  const o = E(t);
  return /* @__PURE__ */ c(
    "div",
    {
      className: "dmc-ui-radio-group",
      "data-dmc-size": o,
      style: h(void 0, r),
      children: e == null ? void 0 : e.map((n) => /* @__PURE__ */ c(
        rr,
        {
          name: n.name,
          active: n.active,
          action: n.action
        },
        n.name
      ))
    }
  );
}
const fe = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function tr(e) {
  return Object.hasOwn(fe, e) ? e : "span";
}
function Er({ children: e, variant: r = "span", color: t, size: o, style: n }) {
  const { colors: d } = O(), a = tr(r), { tag: l } = fe[a], u = l, m = E(o), s = h(
    t != null ? { color: t } : { color: d.textPrimary },
    n
  );
  return /* @__PURE__ */ c(
    u,
    {
      className: "dmc-ui-text",
      "data-dmc-variant": a,
      "data-dmc-size": m,
      style: s,
      children: e
    }
  );
}
export {
  sr as Box,
  gr as Button,
  ur as Container,
  pr as ContainerBorderTitle,
  Re as HEADER_STORAGE_KEY,
  br as Header,
  me as INPUT_NATIVE_TYPE,
  kr as Icon,
  Tr as Input,
  mr as LEGACY_M_TOKENS,
  dr as LIGHT_GREY,
  vr as Layout,
  ar as MAST_BLUE,
  yr as Main,
  _r as RadioBtn,
  Ve as SIZE_KEYS,
  Sr as SideDrawer,
  Nr as SideDrawerCloseButton,
  qe as SiteModalHeader,
  Oe as THEME_OPTIONS,
  Er as Text,
  ir as ThemeProvider,
  wr as ThemeSelect,
  xr as Toggle,
  fr as getFontScale,
  ie as getThemeColors,
  Z as joinClass,
  h as mergeStyle,
  Ue as resolveIconComponent,
  Xe as resolveIconSrc,
  E as resolveSize,
  hr as scalePx,
  R as themes,
  lr as tokens,
  O as useTheme
};
