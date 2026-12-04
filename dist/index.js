import { jsx as n, jsxs as p, Fragment as me } from "react/jsx-runtime";
import { createContext as Se, useState as D, useCallback as ne, useMemo as Te, useContext as _e, useEffect as Y, useId as le, useRef as oe } from "react";
import { createPortal as Ie } from "react-dom";
const Ee = `/* Литералы бренда и значения по умолчанию (светлая тема) на :root */\r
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
}`, Me = {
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
function Be(e) {
  const t = e.indexOf(":root");
  if (t === -1) return "";
  const c = e.indexOf("{", t);
  let o = 0;
  for (let a = c; a < e.length; a++)
    if (e[a] === "{" && (o += 1), e[a] === "}" && (o -= 1, o === 0))
      return e.slice(c + 1, a);
  return "";
}
function De(e, r) {
  const t = `[data-dmc-theme="${r}"]`, c = e.indexOf(t);
  if (c === -1) return "";
  const o = e.indexOf("{", c);
  let a = 0;
  for (let l = o; l < e.length; l++)
    if (e[l] === "{" && (a += 1), e[l] === "}" && (a -= 1, a === 0))
      return e.slice(o + 1, l);
  return "";
}
function fe(e) {
  const r = {}, t = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let c;
  for (; (c = t.exec(e)) !== null; )
    r[c[1]] = c[2].trim();
  return r;
}
function he(e, r, t = 0) {
  if (t > 8) return e;
  const c = /^var\(\s*(--[\w-]+)\s*\)$/.exec(e);
  if (!c) return e;
  const o = r[c[1]];
  return o === void 0 ? e : he(o, r, t + 1);
}
function Ae(e, r = {}) {
  const t = fe(e), c = { ...r, ...t }, o = {};
  for (const [a, l] of Object.entries(Me)) {
    const d = t[a] ?? r[a];
    d !== void 0 && (o[l] = he(d, c));
  }
  return o;
}
const Oe = /\[data-dmc-theme="([^"]+)"\]\s*\{/g;
function Le(e) {
  const r = [];
  let t;
  for (; (t = Oe.exec(e)) !== null; )
    r.push(t[1]);
  return r;
}
function Pe(e) {
  return fe(Be(e));
}
function ze(e) {
  const r = Pe(e), t = {};
  for (const c of Le(e)) {
    const o = De(e, c);
    t[c] = Ae(o, r);
  }
  return t;
}
const Fe = 4, be = ze(Ee);
function Ce(e) {
  var t;
  const r = `1px solid ${e.border}`;
  return {
    ...e,
    cardShadow: pe(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: r,
    lightGrey: ((t = be.light) == null ? void 0 : t.border) ?? e.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function pe(e, r = 12) {
  if (r === 0) return "none";
  const t = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${Fe}px ${r}px ${t}`;
}
function Ve() {
  const e = {};
  for (const [r, t] of Object.entries(be))
    e[r] = Ce(t);
  return e;
}
const ee = Ve();
var se;
const mr = ((se = ee.light) == null ? void 0 : se.primary) ?? "#2196f3";
var ue;
const fr = ((ue = ee.light) == null ? void 0 : ue.border) ?? "#e2e8f0", $e = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function ve(e) {
  return ee[e] ?? ee.light;
}
const hr = ee.light;
function y(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
const We = () => {
}, ge = Se({
  theme: "light",
  setTheme: We,
  colors: ve("light")
});
function br({
  children: e,
  theme: r,
  onThemeChange: t,
  defaultTheme: c = "light"
}) {
  const [o, a] = D(c), l = r !== void 0, d = l ? r : o, h = ne(
    (f) => {
      const v = typeof f == "function" ? f(d) : f;
      l || a(v), t == null || t(v);
    },
    [l, t, d]
  ), b = Te(
    () => ({
      theme: d,
      setTheme: h,
      colors: ve(d)
    }),
    [d, h]
  );
  return /* @__PURE__ */ n(ge.Provider, { value: b, children: /* @__PURE__ */ n("div", { className: "dmc-ui-root", "data-dmc-theme": d, children: e }) });
}
function q() {
  return _e(ge);
}
function pr({ children: e, style: r, title: t, w: c, shadow: o = 12, ...a }) {
  const { colors: l } = q();
  return /* @__PURE__ */ p(
    "div",
    {
      className: "dmc-ui-box",
      style: y(
        c != null ? { width: c } : void 0,
        o !== 12 ? { boxShadow: pe(l, o) } : void 0,
        r
      ),
      ...a,
      children: [
        t ? /* @__PURE__ */ n("span", { className: "dmc-ui-box-title", children: t }) : null,
        e
      ]
    }
  );
}
const Re = /* @__PURE__ */ new Set(["row", "col"]), je = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]);
function He(e) {
  return Re.has(e) ? e : "row";
}
function ae(e, r) {
  return je.has(e) ? e : r;
}
function vr({
  children: e,
  style: r,
  w: t,
  direction: c = "row",
  justify: o = "start",
  align: a = "stretch",
  gap: l = 10,
  ...d
}) {
  return /* @__PURE__ */ n(
    "div",
    {
      className: "dmc-ui-container",
      "data-direction": He(c),
      "data-justify": ae(o, "start"),
      "data-align": ae(a, "stretch"),
      style: y(
        l !== 10 ? { gap: l } : void 0,
        t != null ? { width: t } : void 0,
        r
      ),
      ...d,
      children: e
    }
  );
}
const Ye = ["xs", "s", "m", "l", "xl"], gr = {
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
}, ye = {
  xs: 0.85,
  s: 0.92,
  m: 1,
  l: 1.08,
  xl: 1.16
};
function C(e) {
  return Ye.includes(e) ? e : "m";
}
function yr(e) {
  return ye[C(e)];
}
function xr(e, r) {
  return Math.round(e * ye[C(r)]);
}
function wr({
  title: e,
  children: r,
  size: t,
  style: c,
  ...o
}) {
  const { colors: a } = q(), l = C(t);
  return /* @__PURE__ */ p(
    "div",
    {
      className: "dmc-ui-container-border-title",
      "data-dmc-size": l,
      style: y({ color: a.textPrimary }, c),
      ...o,
      children: [
        e ? /* @__PURE__ */ n("span", { className: "dmc-ui-container-border-title-label", children: e }) : null,
        r
      ]
    }
  );
}
const ce = (...e) => e.filter(Boolean).join(" "), Ke = "dmc-ui-header-collapsed";
function Ge(e, r) {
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
function Ue(e, r) {
  if (!(typeof window > "u" || !e))
    try {
      window.localStorage.setItem(e, String(!!r));
    } catch {
    }
}
function Xe({ collapsed: e }) {
  return /* @__PURE__ */ n("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ n(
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
function qe({ open: e }) {
  return /* @__PURE__ */ n("svg", { width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true", children: e ? /* @__PURE__ */ n(
    "path",
    {
      d: "M5 5l10 10M15 5L5 15",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round"
    }
  ) : /* @__PURE__ */ n(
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
function Nr({
  logo: e,
  collapsedLogo: r,
  title: t,
  subtitle: c,
  topActions: o,
  items: a,
  children: l,
  footer: d,
  collapsed: h,
  defaultCollapsed: b = !1,
  onCollapsedChange: f,
  storageKey: v = Ke,
  mobileOpen: N,
  onMobileOpenChange: x,
  closeOnItemClick: S = !0,
  collapseLabel: k = "Свернуть меню",
  expandLabel: E = "Развернуть меню",
  menuOpenLabel: R = "Открыть меню",
  menuCloseLabel: K = "Закрыть меню",
  className: T,
  style: L,
  ..._
}) {
  const O = h !== void 0, [j, V] = D(
    () => Ge(v, b)
  ), u = O ? h : j, P = N !== void 0, [G, Q] = D(!1), g = P ? N : G, A = ne(
    (s) => {
      const m = typeof s == "function" ? s(u) : !!s;
      O || V(m), Ue(v, m), f == null || f(m);
    },
    [u, O, f, v]
  ), I = ne(
    (s) => {
      const m = typeof s == "function" ? s(g) : !!s;
      P || Q(m), x == null || x(m);
    },
    [P, g, x]
  );
  Y(() => {
    if (!g) return;
    const s = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = s;
    };
  }, [g]), Y(() => {
    if (!g) return;
    const s = (m) => {
      m.key === "Escape" && I(!1);
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [g, I]);
  const H = () => {
    A(!u);
  }, M = () => {
    I(!g);
  }, z = (s, m) => {
    var $;
    ($ = s.onClick) == null || $.call(s, m), S && g && I(!1);
  }, F = u && !g && r !== void 0 ? r : e !== void 0 ? e : t || c ? /* @__PURE__ */ p("div", { className: "dmc-ui-header__brand", children: [
    t ? /* @__PURE__ */ n("span", { className: "dmc-ui-header__title", children: t }) : null,
    c ? /* @__PURE__ */ n("span", { className: "dmc-ui-header__subtitle", children: c }) : null
  ] }) : null;
  return /* @__PURE__ */ p(
    "header",
    {
      className: ce("dmc-ui-header", T),
      "data-collapsed": u ? "true" : "false",
      "data-mobile-open": g ? "true" : "false",
      style: y(void 0, L),
      ..._,
      children: [
        /* @__PURE__ */ p("div", { className: "dmc-ui-header__top", children: [
          F,
          o ? /* @__PURE__ */ n("div", { className: "dmc-ui-header__top-actions", children: o }) : null,
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "dmc-ui-header__burger",
              "aria-expanded": g,
              "aria-label": g ? K : R,
              onClick: M,
              children: /* @__PURE__ */ n(qe, { open: g })
            }
          )
        ] }),
        /* @__PURE__ */ p("nav", { className: "dmc-ui-header__nav", children: [
          Array.isArray(a) ? a.map((s, m) => {
            const $ = s.key ?? s.href ?? s.label ?? m, U = s.href ? "a" : "button", X = s.href ? { href: s.href } : { type: "button" };
            return /* @__PURE__ */ p(
              U,
              {
                ...X,
                className: "dmc-ui-header__item",
                "data-active": s.active ? "true" : void 0,
                "aria-current": s.active ? "page" : void 0,
                title: u && !g ? s.label : void 0,
                onClick: (Z) => z(s, Z),
                children: [
                  s.icon ? /* @__PURE__ */ n("span", { className: "dmc-ui-header__item-icon", children: s.icon }) : null,
                  /* @__PURE__ */ n("span", { className: "dmc-ui-header__item-label", children: s.label }),
                  s.badge !== void 0 && s.badge !== null ? /* @__PURE__ */ n("span", { className: "dmc-ui-header__item-badge", children: s.badge }) : null
                ]
              },
              $
            );
          }) : null,
          l
        ] }),
        /* @__PURE__ */ p("div", { className: "dmc-ui-header__bottom", children: [
          d ? /* @__PURE__ */ n("div", { className: "dmc-ui-header__footer", children: d }) : null,
          /* @__PURE__ */ n("div", { className: "dmc-ui-header__collapse-row", children: /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "dmc-ui-header__collapse-btn",
              "aria-expanded": !u,
              "aria-label": u ? E : k,
              title: u ? E : k,
              onClick: H,
              children: /* @__PURE__ */ n(Xe, { collapsed: u })
            }
          ) })
        ] })
      ]
    }
  );
}
function kr({
  header: e,
  outlet: r,
  children: t,
  className: c,
  style: o,
  contentStyle: a,
  animate: l = !1,
  ...d
}) {
  const [h, b] = D(!l);
  Y(() => {
    if (!l) return;
    if (typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      b(!0);
      return;
    }
    const x = requestAnimationFrame(() => b(!0));
    return () => cancelAnimationFrame(x);
  }, [l]);
  const f = l ? h ? "entered" : "entering" : void 0, v = r !== void 0 ? r : t;
  return e ? /* @__PURE__ */ p(
    "div",
    {
      className: ce("dmc-ui-layout-shell", c),
      style: y(void 0, o),
      ...d,
      children: [
        /* @__PURE__ */ n("div", { className: "dmc-ui-layout-header", children: e }),
        /* @__PURE__ */ n(
          "main",
          {
            className: "dmc-ui-layout dmc-ui-layout-content",
            "data-animate": f,
            style: y(void 0, a),
            children: v
          }
        )
      ]
    }
  ) : /* @__PURE__ */ n(
    "div",
    {
      className: ce("dmc-ui-layout", c),
      "data-animate": f,
      style: y(void 0, o),
      ...d,
      children: v
    }
  );
}
function Sr({ children: e, style: r, ...t }) {
  return /* @__PURE__ */ n(
    "div",
    {
      className: "dmc-ui-main",
      style: y(void 0, r),
      ...t,
      children: e
    }
  );
}
const Ze = /* @__PURE__ */ new Set(["primary", "error", "outline", "green"]);
function Je(e) {
  return Ze.has(e) ? e : "primary";
}
function Tr({
  children: e,
  variant: r = "primary",
  size: t,
  type: c = "button",
  disabled: o = !1,
  onClick: a,
  style: l,
  ...d
}) {
  const h = Je(r), b = C(t);
  return /* @__PURE__ */ n(
    "button",
    {
      type: c,
      className: "dmc-ui-button",
      "data-dmc-variant": h,
      "data-dmc-size": b,
      "data-disabled": o ? "true" : "false",
      disabled: o,
      style: y(void 0, l),
      onClick: a,
      ...d,
      children: e
    }
  );
}
function _r({
  active: e,
  label: r,
  variant: t = "switch",
  onClick: c,
  onChange: o,
  style: a,
  size: l,
  disabled: d = !1,
  ariaLabel: h,
  trackStartIcon: b,
  trackEndIcon: f
}) {
  const v = C(l);
  if (t === "text")
    return r ? /* @__PURE__ */ n(
      "span",
      {
        className: "dmc-ui-toggle",
        "data-dmc-variant": "text",
        "data-dmc-size": v,
        style: a,
        children: /* @__PURE__ */ n("span", { className: "dmc-ui-toggle-label", children: r })
      }
    ) : null;
  const N = (x) => {
    x.preventDefault(), !d && (c == null || c(x), o == null || o(!e));
  };
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      className: "dmc-ui-toggle",
      "data-dmc-size": v,
      "data-active": e ? "true" : "false",
      "data-disabled": d ? "true" : "false",
      style: y(void 0, a),
      onClick: N,
      "aria-pressed": !!e,
      "aria-label": h || (r ? void 0 : "Переключатель"),
      disabled: d,
      children: [
        /* @__PURE__ */ p("span", { className: "dmc-ui-toggle-track", "aria-hidden": "true", children: [
          b || f ? /* @__PURE__ */ p("span", { className: "dmc-ui-toggle-track-icons", children: [
            /* @__PURE__ */ n("span", { className: "dmc-ui-toggle-track-icon", children: b }),
            /* @__PURE__ */ n("span", { className: "dmc-ui-toggle-track-icon", children: f })
          ] }) : null,
          /* @__PURE__ */ n("span", { className: "dmc-ui-toggle-knob" })
        ] }),
        r ? /* @__PURE__ */ n("span", { className: "dmc-ui-toggle-label", children: r }) : null
      ]
    }
  );
}
function Ir({
  theme: e,
  onThemeChange: r,
  label: t = "Тема",
  options: c = $e,
  disabled: o = !1,
  style: a,
  id: l
}) {
  const d = le(), { theme: h, setTheme: b } = q(), f = e ?? h, v = e !== void 0 && r !== void 0, N = l ?? d;
  return /* @__PURE__ */ p("label", { htmlFor: N, className: "dmc-ui-theme-select", children: [
    t ? /* @__PURE__ */ n("span", { className: "dmc-ui-theme-select-label", children: t }) : null,
    /* @__PURE__ */ n(
      "select",
      {
        id: N,
        value: f,
        onChange: (S) => {
          const k = S.target.value;
          if (v) {
            r(k);
            return;
          }
          b(k);
        },
        disabled: o,
        "aria-label": t || "Выбор темы",
        className: "dmc-ui-theme-select-control",
        style: y(void 0, a),
        children: c.map(({ value: S, label: k }) => /* @__PURE__ */ n("option", { value: S, children: k }, S))
      }
    )
  ] });
}
function Qe(e, { component: r, darkComponent: t }) {
  return e === "dark" && t ? t : r || null;
}
function er(e, { src: r, darkSrc: t }) {
  return e === "dark" && t || r;
}
function Er({
  src: e,
  darkSrc: r,
  component: t,
  darkComponent: c,
  alt: o = "",
  style: a,
  width: l,
  height: d,
  size: h,
  ...b
}) {
  const { theme: f } = q(), v = C(h), N = Qe(f, { component: t, darkComponent: c }), x = l != null || d != null, S = x ? l != null || d != null ? { width: l, height: d, display: "block" } : null : {
    width: "var(--dmc-icon-size)",
    height: "var(--dmc-icon-size)"
  };
  if (N)
    return /* @__PURE__ */ n(
      N,
      {
        className: "dmc-ui-icon",
        "data-dmc-size": x ? void 0 : v,
        style: y(S, a),
        "aria-hidden": o ? void 0 : !0,
        role: o ? "img" : void 0,
        "aria-label": o || void 0,
        ...b
      }
    );
  const k = er(f, { src: e, darkSrc: r });
  return k ? /* @__PURE__ */ n(
    "img",
    {
      src: k,
      alt: o,
      width: l,
      height: d,
      className: "dmc-ui-icon",
      "data-dmc-size": x ? void 0 : v,
      style: y(S ?? { display: "block" }, a),
      ...b
    }
  ) : null;
}
function rr({
  title: e,
  titleId: r,
  toolbar: t,
  toolbarWrap: c = !0,
  style: o
}) {
  return /* @__PURE__ */ p(
    "header",
    {
      className: "dmc-ui-modal-header",
      style: y(void 0, o),
      children: [
        /* @__PURE__ */ n("h2", { id: r, className: "dmc-ui-modal-header-title", children: e }),
        t ? c ? /* @__PURE__ */ n("div", { className: "dmc-ui-modal-header-toolbar", children: t }) : t : null
      ]
    }
  );
}
function Mr({ onClick: e, title: r = "Закрыть", style: t }) {
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: "dmc-ui-drawer-close",
      title: r,
      "aria-label": r,
      onClick: e,
      style: y(void 0, t),
      children: /* @__PURE__ */ n("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n(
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
function Br({
  open: e = !0,
  onClose: r,
  animation_background: t = 2,
  title: c,
  titleId: o,
  toolbar: a,
  headerActions: l,
  children: d,
  footer: h,
  w: b,
  style: f,
  layoutStyle: v,
  rootStyle: N,
  usePortal: x = !0,
  closeOnBackdrop: S = !0
}) {
  const { theme: k } = q(), [E, R] = D(!1);
  if (Y(() => {
    if (!e) {
      R(!1);
      return;
    }
    const _ = requestAnimationFrame(() => R(!0));
    return () => cancelAnimationFrame(_);
  }, [e]), Y(() => {
    if (!e)
      return;
    const _ = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = _;
    };
  }, [e]), Y(() => {
    if (!e || !r)
      return;
    const _ = (O) => {
      O.key === "Escape" && r();
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [e, r]), !e)
    return null;
  const K = a ?? l, T = Number.isInteger(Number(t)) && Number(t) >= 0 && Number(t) <= 5 ? Number(t) : 2, L = /* @__PURE__ */ n(
    "div",
    {
      className: "dmc-ui-modal-background",
      "data-animation-background": T,
      children: /* @__PURE__ */ n(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": o,
          className: "dmc-ui-drawer",
          "data-dmc-theme": k,
          "data-entered": E ? "true" : "false",
          style: y(b != null ? { width: b } : void 0, N),
          children: /* @__PURE__ */ p("div", { className: "dmc-ui-drawer-layout", style: v, children: [
            /* @__PURE__ */ p(
              "section",
              {
                className: "dmc-ui-drawer-body",
                style: f,
                "aria-labelledby": o,
                children: [
                  c ? /* @__PURE__ */ n(
                    rr,
                    {
                      title: c,
                      titleId: o,
                      toolbar: K
                    }
                  ) : null,
                  d
                ]
              }
            ),
            h ? /* @__PURE__ */ n("div", { className: "dmc-ui-drawer-footer", children: h }) : null
          ] })
        }
      )
    }
  );
  return x ? Ie(L, document.body) : L;
}
const xe = {
  text: "text",
  number: "number",
  key: "number"
}, tr = {
  text: { minWidth: 132 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, nr = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function or(e) {
  return Object.hasOwn(xe, e) ? e : "text";
}
function de({ digit: e, disabled: r, onPress: t, gridColumn: c }) {
  const [o, a] = D(!1), l = () => a(!1);
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: "dmc-ui-input-keypad-button",
      "data-wide": c ? "true" : void 0,
      "data-pressed": o && !r ? "true" : "false",
      disabled: r,
      "aria-label": `Цифра ${e}`,
      style: c ? { gridColumn: c } : void 0,
      onMouseDown: (d) => {
        r || d.preventDefault();
      },
      onPointerDown: (d) => {
        r || (d.preventDefault(), a(!0));
      },
      onPointerUp: l,
      onPointerLeave: l,
      onPointerCancel: l,
      onBlur: l,
      onClick: (d) => {
        r || t(e), d.currentTarget.blur();
      },
      children: e
    }
  );
}
function cr({ disabled: e, onDigit: r }) {
  return /* @__PURE__ */ p("div", { className: "dmc-ui-input-keypad", role: "group", "aria-label": "Цифровая клавиатура", children: [
    nr.flatMap(
      (t, c) => t.map((o) => /* @__PURE__ */ n(
        de,
        {
          digit: o,
          disabled: e,
          onPress: r
        },
        `${c}-${o}`
      ))
    ),
    /* @__PURE__ */ n(
      de,
      {
        digit: "0",
        disabled: e,
        onPress: r,
        gridColumn: "1 / -1"
      }
    )
  ] });
}
function Dr({
  type: e = "text",
  label: r,
  value: t,
  defaultValue: c,
  onChange: o,
  placeholder: a,
  disabled: l = !1,
  readOnly: d = !1,
  name: h,
  id: b,
  style: f,
  inputStyle: v,
  size: N,
  min: x = 0,
  max: S,
  error: k = !1,
  msg: E,
  "aria-label": R
}) {
  const K = le(), T = b ?? K, L = oe(null), [_, O] = D(!1), j = C(N), V = or(e), u = xe[V], P = tr[V], G = t !== void 0, [Q, g] = D(c ?? ""), A = G ? t ?? "" : Q, I = a && String(A).length === 0 && !_, H = !!(k && E), M = `${T}-error`, F = [a && r ? `${T}-hint` : null, H ? M : null].filter(Boolean).join(" ") || void 0, s = {
    maxWidth: P.maxWidth
  }, m = {
    minWidth: P.minWidth,
    maxWidth: P.maxWidth
  }, $ = l || d, U = (W) => {
    G || g(W.target.value), o == null || o(W);
  }, X = (W) => {
    d || l || (G || g(W), o == null || o({ target: { value: W, name: h ?? "" } }));
  }, Z = (W) => {
    if ($) return;
    const i = `${A}${W}`;
    X(i);
  }, J = u === "number" ? {
    min: x,
    ...S != null ? { max: S } : {}
  } : {}, re = /* @__PURE__ */ p("div", { className: "dmc-ui-input-wrap", style: s, children: [
    /* @__PURE__ */ n(
      "input",
      {
        ref: L,
        id: T,
        className: "dmc-ui-input-field",
        "data-focus": _ && !l ? "true" : "false",
        "data-error": k ? "true" : "false",
        type: u,
        name: h,
        ...J,
        value: A,
        disabled: l,
        readOnly: d,
        placeholder: "",
        "aria-label": r ? void 0 : R || a,
        "aria-invalid": k || void 0,
        "aria-describedby": F,
        style: y(m, v),
        onChange: U,
        onFocus: () => O(!0),
        onBlur: () => O(!1)
      }
    ),
    I ? /* @__PURE__ */ n("span", { className: "dmc-ui-input-placeholder", "aria-hidden": "true", children: a }) : null
  ] }), te = /* @__PURE__ */ p(me, { children: [
    r ? /* @__PURE__ */ n("span", { className: "dmc-ui-input-caption", children: r }) : null,
    a && r ? /* @__PURE__ */ n("span", { id: `${T}-hint`, style: { display: "none" }, children: a }) : null,
    re,
    H ? /* @__PURE__ */ n("span", { id: M, className: "dmc-ui-input-error", children: E }) : null
  ] });
  return V === "key" ? /* @__PURE__ */ n(
    "div",
    {
      className: "dmc-ui-input-key-shell",
      "data-dmc-size": j,
      style: y(void 0, f),
      children: /* @__PURE__ */ p("div", { className: "dmc-ui-input-key-row", children: [
        /* @__PURE__ */ n(
          "label",
          {
            htmlFor: T,
            className: "dmc-ui-input-key-column",
            children: te
          }
        ),
        /* @__PURE__ */ n(cr, { disabled: $, onDigit: Z })
      ] })
    }
  ) : /* @__PURE__ */ n(
    "label",
    {
      htmlFor: T,
      className: "dmc-ui-input",
      "data-dmc-size": j,
      style: y(void 0, f),
      children: te
    }
  );
}
function lr(e) {
  return Array.isArray(e) ? e.map((r) => r !== null && typeof r == "object" ? {
    ...r,
    label: r.label ?? String(r.value ?? ""),
    disabled: !!r.disabled
  } : {
    value: r,
    label: String(r),
    disabled: !1
  }) : [];
}
function ie(e) {
  return e != null && e !== "";
}
function Ar({
  options: e = [],
  value: r,
  defaultValue: t,
  onChange: c,
  label: o,
  placeholder: a = "Выберите значение",
  disabled: l = !1,
  error: d = !1,
  msg: h,
  emptyText: b = "Нет вариантов",
  size: f,
  id: v,
  name: N,
  "aria-label": x,
  style: S,
  ...k
}) {
  const { colors: E } = q(), R = C(f), K = le(), T = v ?? K, L = `${T}-label`, _ = `${T}-listbox`, O = `${T}-error`, j = oe(null), V = oe(null), u = lr(e), P = r !== void 0, [G, Q] = D(t), g = P ? r : G, A = g != null ? u.findIndex((i) => i.value === g) : -1, I = A >= 0 ? u[A] : null, [H, M] = D(!1), [z, F] = D(-1), s = !!(d && h), m = H && !l, $ = m && z >= 0 && z < u.length ? `${_}-option-${z}` : void 0;
  Y(() => {
    l && H && M(!1);
  }, [l, H]), Y(() => {
    if (!m) return;
    const i = (w) => {
      j.current && !j.current.contains(w.target) && M(!1);
    };
    return document.addEventListener("mousedown", i), () => document.removeEventListener("mousedown", i);
  }, [m]);
  const U = () => u.findIndex((i) => !i.disabled), X = () => {
    for (let i = u.length - 1; i >= 0; i -= 1)
      if (!u[i].disabled) return i;
    return -1;
  }, Z = (i, w) => {
    if (u.length === 0) return -1;
    if (i < 0 || i >= u.length)
      return w > 0 ? U() : X();
    let B = i + w;
    for (; B >= 0 && B < u.length; ) {
      if (!u[B].disabled) return B;
      B += w;
    }
    return i;
  }, J = (i = 1) => {
    if (l) return;
    let w = -1;
    A >= 0 && !u[A].disabled ? w = A : w = i < 0 ? X() : U(), F(w), M(!0);
  }, re = (i) => {
    var w;
    !i || i.disabled || (P || Q(i.value), c == null || c(i.value, i), M(!1), (w = V.current) == null || w.focus());
  }, te = () => {
    l || (m ? M(!1) : J(1));
  }, W = (i) => {
    var w;
    if (!l)
      switch (i.key) {
        case "Enter":
        case " ": {
          i.preventDefault(), m ? z >= 0 && z < u.length ? re(u[z]) : M(!1) : J(1);
          break;
        }
        case "ArrowDown": {
          i.preventDefault(), m ? F((B) => Z(B, 1)) : J(1);
          break;
        }
        case "ArrowUp": {
          i.preventDefault(), m ? F((B) => Z(B, -1)) : J(-1);
          break;
        }
        case "Home": {
          m && (i.preventDefault(), F(U()));
          break;
        }
        case "End": {
          m && (i.preventDefault(), F(X()));
          break;
        }
        case "Escape": {
          m && (i.preventDefault(), M(!1), (w = V.current) == null || w.focus());
          break;
        }
        case "Tab": {
          m && M(!1);
          break;
        }
      }
  };
  return /* @__PURE__ */ p(
    "div",
    {
      ref: j,
      className: "dmc-ui-select",
      "data-dmc-size": R,
      "data-open": m ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      "data-error": d ? "true" : "false",
      style: y({ color: E.textPrimary }, S),
      ...k,
      children: [
        o ? /* @__PURE__ */ n(
          "label",
          {
            id: L,
            htmlFor: T,
            className: "dmc-ui-select-caption",
            style: { color: E.textMuted },
            children: o
          }
        ) : null,
        N ? /* @__PURE__ */ n("input", { type: "hidden", name: N, value: g ?? "" }) : null,
        /* @__PURE__ */ p("div", { className: "dmc-ui-select-control", children: [
          /* @__PURE__ */ p(
            "button",
            {
              ref: V,
              id: T,
              type: "button",
              className: "dmc-ui-select-trigger",
              role: "combobox",
              "aria-expanded": m,
              "aria-haspopup": "listbox",
              "aria-controls": _,
              "aria-activedescendant": $,
              "aria-labelledby": o ? L : void 0,
              "aria-label": o ? void 0 : x || a || "Выбор значения",
              "aria-invalid": d || void 0,
              "aria-describedby": s ? O : void 0,
              disabled: l,
              onClick: te,
              onKeyDown: W,
              children: [
                /* @__PURE__ */ n("span", { className: "dmc-ui-select-value", children: I ? /* @__PURE__ */ p(me, { children: [
                  I.color ? /* @__PURE__ */ n(
                    "span",
                    {
                      className: "dmc-ui-select-dot",
                      style: { backgroundColor: I.color },
                      "aria-hidden": "true"
                    }
                  ) : null,
                  /* @__PURE__ */ n("span", { className: "dmc-ui-select-label", children: I.label }),
                  ie(I.badge) ? /* @__PURE__ */ n(
                    "span",
                    {
                      className: "dmc-ui-select-badge",
                      "data-colored": I.color ? "true" : void 0,
                      style: I.color ? { "--dmc-select-badge-color": I.color } : void 0,
                      children: I.badge
                    }
                  ) : null
                ] }) : /* @__PURE__ */ n(
                  "span",
                  {
                    className: "dmc-ui-select-placeholder",
                    style: { color: E.textMuted },
                    children: a
                  }
                ) }),
                /* @__PURE__ */ n("span", { className: "dmc-ui-select-arrow", "aria-hidden": "true", children: /* @__PURE__ */ n(
                  "svg",
                  {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 16 16",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: /* @__PURE__ */ n(
                      "path",
                      {
                        d: "M4 6L8 10L12 6",
                        stroke: "currentColor",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    )
                  }
                ) })
              ]
            }
          ),
          m ? /* @__PURE__ */ n(
            "ul",
            {
              id: _,
              className: "dmc-ui-select-dropdown",
              role: "listbox",
              "aria-labelledby": o ? L : void 0,
              children: u.length === 0 ? /* @__PURE__ */ n(
                "li",
                {
                  className: "dmc-ui-select-empty",
                  role: "presentation",
                  style: { color: E.textMuted },
                  children: b
                }
              ) : u.map((i, w) => {
                const B = A === w, Ne = w === z;
                return /* @__PURE__ */ p(
                  "li",
                  {
                    id: `${_}-option-${w}`,
                    role: "option",
                    className: "dmc-ui-select-option",
                    "aria-selected": B,
                    "aria-disabled": i.disabled || void 0,
                    "data-selected": B ? "true" : "false",
                    "data-active": Ne ? "true" : "false",
                    "data-disabled": i.disabled ? "true" : "false",
                    onMouseEnter: () => {
                      i.disabled || F(w);
                    },
                    onMouseDown: (ke) => {
                      ke.preventDefault();
                    },
                    onClick: () => re(i),
                    children: [
                      i.color ? /* @__PURE__ */ n(
                        "span",
                        {
                          className: "dmc-ui-select-dot",
                          style: { backgroundColor: i.color },
                          "aria-hidden": "true"
                        }
                      ) : null,
                      /* @__PURE__ */ n("span", { className: "dmc-ui-select-option-label", children: i.label }),
                      ie(i.badge) ? /* @__PURE__ */ n(
                        "span",
                        {
                          className: "dmc-ui-select-badge",
                          "data-colored": i.color ? "true" : void 0,
                          style: i.color ? { "--dmc-select-badge-color": i.color } : void 0,
                          children: i.badge
                        }
                      ) : null,
                      B ? /* @__PURE__ */ n("span", { className: "dmc-ui-select-check", "aria-hidden": "true", children: "✓" }) : null
                    ]
                  },
                  String(i.value)
                );
              })
            }
          ) : null
        ] }),
        s ? /* @__PURE__ */ n("span", { id: O, className: "dmc-ui-select-error", children: h }) : null
      ]
    }
  );
}
function ar({ name: e, active: r, action: t }) {
  const [c, o] = D(!1), [a, l] = D(!1);
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: "dmc-ui-radio-chip",
      "data-active": r ? "true" : "false",
      "data-highlight": c || a ? "true" : "false",
      onClick: (b) => {
        b.preventDefault(), t == null || t();
      },
      onMouseEnter: () => o(!0),
      onMouseLeave: () => o(!1),
      onFocus: () => l(!0),
      onBlur: () => l(!1),
      children: e
    }
  );
}
function Or({ items: e, style: r, size: t }) {
  const c = C(t);
  return /* @__PURE__ */ n(
    "div",
    {
      className: "dmc-ui-radio-group",
      "data-dmc-size": c,
      style: y(void 0, r),
      children: e == null ? void 0 : e.map((o) => /* @__PURE__ */ n(
        ar,
        {
          name: o.name,
          active: o.active,
          action: o.action
        },
        o.name
      ))
    }
  );
}
const we = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function dr(e) {
  return Object.hasOwn(we, e) ? e : "span";
}
function Lr({ children: e, variant: r = "span", color: t, size: c, style: o }) {
  const { colors: a } = q(), l = dr(r), { tag: d } = we[l], h = d, b = C(c), f = y(
    t != null ? { color: t } : { color: a.textPrimary },
    o
  );
  return /* @__PURE__ */ n(
    h,
    {
      className: "dmc-ui-text",
      "data-dmc-variant": l,
      "data-dmc-size": b,
      style: f,
      children: e
    }
  );
}
export {
  pr as Box,
  Tr as Button,
  vr as Container,
  wr as ContainerBorderTitle,
  Ke as HEADER_STORAGE_KEY,
  Nr as Header,
  xe as INPUT_NATIVE_TYPE,
  Er as Icon,
  Dr as Input,
  gr as LEGACY_M_TOKENS,
  fr as LIGHT_GREY,
  kr as Layout,
  mr as MAST_BLUE,
  Sr as Main,
  Or as RadioBtn,
  Ye as SIZE_KEYS,
  Ar as Select,
  Br as SideDrawer,
  Mr as SideDrawerCloseButton,
  rr as SiteModalHeader,
  $e as THEME_OPTIONS,
  Lr as Text,
  br as ThemeProvider,
  Ir as ThemeSelect,
  _r as Toggle,
  yr as getFontScale,
  ve as getThemeColors,
  ce as joinClass,
  y as mergeStyle,
  Qe as resolveIconComponent,
  er as resolveIconSrc,
  C as resolveSize,
  xr as scalePx,
  ee as themes,
  hr as tokens,
  q as useTheme
};
