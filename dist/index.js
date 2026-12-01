import { jsx as i, jsxs as b, Fragment as he } from "react/jsx-runtime";
import { createContext as pe, useState as x, useCallback as ge, useMemo as be, useContext as ve, useEffect as E, useId as G, useRef as ye } from "react";
import { createPortal as xe } from "react-dom";
const ke = `/* Литералы бренда и общие токены; style.css ссылается через var() на :root */\r
\r
:root {\r
  --dmc-blue-lg: #2196f3;\r
  --dmc-blue: #236192;\r
  --dmc-yellow: #f0b323;\r
  --dmc-error: #df2727;\r
  --dmc-green: #3cab42;\r
  --lgt-grey-border: 1px solid #0000001f;\r
}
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
}`, we = {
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
function Se(e) {
  const t = e.indexOf(":root");
  if (t === -1) return "";
  const o = e.indexOf("{", t);
  let n = 0;
  for (let c = o; c < e.length; c++)
    if (e[c] === "{" && (n += 1), e[c] === "}" && (n -= 1, n === 0))
      return e.slice(o + 1, c);
  return "";
}
function Ne(e, r) {
  const t = `[data-dmc-theme="${r}"]`, o = e.indexOf(t);
  if (o === -1) return "";
  const n = e.indexOf("{", o);
  let c = 0;
  for (let a = n; a < e.length; a++)
    if (e[a] === "{" && (c += 1), e[a] === "}" && (c -= 1, c === 0))
      return e.slice(n + 1, a);
  return "";
}
function U(e) {
  const r = {}, t = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let o;
  for (; (o = t.exec(e)) !== null; )
    r[o[1]] = o[2].trim();
  return r;
}
function X(e, r, t = 0) {
  if (t > 8) return e;
  const o = /^var\(\s*(--[\w-]+)\s*\)$/.exec(e);
  if (!o) return e;
  const n = r[o[1]];
  return n === void 0 ? e : X(n, r, t + 1);
}
function Te(e, r = {}) {
  const t = U(e), o = { ...r, ...t }, n = {};
  for (const [c, a] of Object.entries(we)) {
    const l = t[c] ?? r[c];
    l !== void 0 && (n[a] = X(l, o));
  }
  return n;
}
const Ee = /\[data-dmc-theme="([^"]+)"\]\s*\{/g;
function Ie(e) {
  const r = [];
  let t;
  for (; (t = Ee.exec(e)) !== null; )
    r.push(t[1]);
  return r;
}
function Me(e) {
  return U(Se(e));
}
function Pe(e) {
  const r = Me(e), t = {};
  for (const o of Ie(e)) {
    const n = Ne(e, o);
    t[o] = Te(n, r);
  }
  return t;
}
const Be = 4, q = Pe(ke);
function _e(e) {
  var t;
  const r = `1px solid ${e.border}`;
  return {
    ...e,
    cardShadow: Z(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: r,
    lightGrey: ((t = q.light) == null ? void 0 : t.border) ?? e.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function Z(e, r = 12) {
  if (r === 0) return "none";
  const t = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${Be}px ${r}px ${t}`;
}
function ze() {
  const e = {};
  for (const [r, t] of Object.entries(q))
    e[r] = _e(t);
  return e;
}
const N = ze();
var H;
const er = ((H = N.light) == null ? void 0 : H.primary) ?? "#2196f3";
var K;
const rr = ((K = N.light) == null ? void 0 : K.border) ?? "#e2e8f0", Oe = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function J(e) {
  return N[e] ?? N.light;
}
const tr = N.light;
function f(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
const Ae = () => {
}, Q = pe({
  theme: "light",
  setTheme: Ae,
  colors: J("light")
});
function nr({
  children: e,
  theme: r,
  onThemeChange: t,
  defaultTheme: o = "light"
}) {
  const [n, c] = x(o), a = r !== void 0, l = a ? r : n, d = ge(
    (u) => {
      const h = typeof u == "function" ? u(l) : u;
      a || c(h), t == null || t(h);
    },
    [a, t, l]
  ), s = be(
    () => ({
      theme: l,
      setTheme: d,
      colors: J(l)
    }),
    [l, d]
  );
  return /* @__PURE__ */ i(Q.Provider, { value: s, children: /* @__PURE__ */ i("div", { className: "dmc-ui-root", "data-dmc-theme": l, children: e }) });
}
function I() {
  return ve(Q);
}
function or({ children: e, style: r, title: t, w: o, shadow: n = 12, ...c }) {
  const { colors: a } = I();
  return /* @__PURE__ */ b(
    "div",
    {
      className: "dmc-ui-box",
      style: f(
        o != null ? { width: o } : void 0,
        n !== 12 ? { boxShadow: Z(a, n) } : void 0,
        r
      ),
      ...c,
      children: [
        t ? /* @__PURE__ */ i("span", { className: "dmc-ui-box-title", children: t }) : null,
        e
      ]
    }
  );
}
const De = /* @__PURE__ */ new Set(["row", "col"]), Fe = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]);
function We(e) {
  return De.has(e) ? e : "row";
}
function j(e, r) {
  return Fe.has(e) ? e : r;
}
function cr({
  children: e,
  style: r,
  w: t,
  direction: o = "row",
  justify: n = "start",
  align: c = "stretch",
  gap: a = 10,
  ...l
}) {
  return /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-ui-container",
      "data-direction": We(o),
      "data-justify": j(n, "start"),
      "data-align": j(c, "stretch"),
      style: f(
        a !== 10 ? { gap: a } : void 0,
        t != null ? { width: t } : void 0,
        r
      ),
      ...l,
      children: e
    }
  );
}
function ar({ children: e, style: r, animate: t = !1, ...o }) {
  const [n, c] = x(!t);
  return E(() => {
    if (!t) return;
    if (typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      c(!0);
      return;
    }
    const d = requestAnimationFrame(() => c(!0));
    return () => cancelAnimationFrame(d);
  }, [t]), /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-ui-layout",
      "data-animate": t ? n ? "entered" : "entering" : void 0,
      style: f(void 0, r),
      ...o,
      children: e
    }
  );
}
function ir({ children: e, style: r, ...t }) {
  return /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-ui-main",
      style: f(void 0, r),
      ...t,
      children: e
    }
  );
}
const Ve = ["xs", "s", "m", "l", "xl"], lr = {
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
}, ee = {
  xs: 0.85,
  s: 0.92,
  m: 1,
  l: 1.08,
  xl: 1.16
};
function k(e) {
  return Ve.includes(e) ? e : "m";
}
function dr(e) {
  return ee[k(e)];
}
function sr(e, r) {
  return Math.round(e * ee[k(r)]);
}
const Ce = /* @__PURE__ */ new Set(["primary", "error", "outline", "green"]);
function Le(e) {
  return Ce.has(e) ? e : "primary";
}
function ur({
  children: e,
  variant: r = "primary",
  size: t,
  type: o = "button",
  disabled: n = !1,
  onClick: c,
  style: a,
  ...l
}) {
  const d = Le(r), s = k(t);
  return /* @__PURE__ */ i(
    "button",
    {
      type: o,
      className: "dmc-ui-button",
      "data-dmc-variant": d,
      "data-dmc-size": s,
      "data-disabled": n ? "true" : "false",
      disabled: n,
      style: f(void 0, a),
      onClick: c,
      ...l,
      children: e
    }
  );
}
function mr({
  active: e,
  label: r,
  variant: t = "switch",
  onClick: o,
  onChange: n,
  style: c,
  size: a,
  disabled: l = !1,
  ariaLabel: d,
  trackStartIcon: s,
  trackEndIcon: u
}) {
  const h = k(a);
  if (t === "text")
    return r ? /* @__PURE__ */ i(
      "span",
      {
        className: "dmc-ui-toggle",
        "data-dmc-variant": "text",
        "data-dmc-size": h,
        style: c,
        children: /* @__PURE__ */ i("span", { className: "dmc-ui-toggle-label", children: r })
      }
    ) : null;
  const v = (y) => {
    y.preventDefault(), !l && (o == null || o(y), n == null || n(!e));
  };
  return /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: "dmc-ui-toggle",
      "data-dmc-size": h,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: f(void 0, c),
      onClick: v,
      "aria-pressed": !!e,
      "aria-label": d || (r ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ b("span", { className: "dmc-ui-toggle-track", "aria-hidden": "true", children: [
          s || u ? /* @__PURE__ */ b("span", { className: "dmc-ui-toggle-track-icons", children: [
            /* @__PURE__ */ i("span", { className: "dmc-ui-toggle-track-icon", children: s }),
            /* @__PURE__ */ i("span", { className: "dmc-ui-toggle-track-icon", children: u })
          ] }) : null,
          /* @__PURE__ */ i("span", { className: "dmc-ui-toggle-knob" })
        ] }),
        r ? /* @__PURE__ */ i("span", { className: "dmc-ui-toggle-label", children: r }) : null
      ]
    }
  );
}
function fr({
  theme: e,
  onThemeChange: r,
  label: t = "Тема",
  options: o = Oe,
  disabled: n = !1,
  style: c,
  id: a
}) {
  const l = G(), { theme: d, setTheme: s } = I(), u = e ?? d, h = e !== void 0 && r !== void 0, v = a ?? l;
  return /* @__PURE__ */ b("label", { htmlFor: v, className: "dmc-ui-theme-select", children: [
    t ? /* @__PURE__ */ i("span", { className: "dmc-ui-theme-select-label", children: t }) : null,
    /* @__PURE__ */ i(
      "select",
      {
        id: v,
        value: u,
        onChange: (g) => {
          const p = g.target.value;
          if (h) {
            r(p);
            return;
          }
          s(p);
        },
        disabled: n,
        "aria-label": t || "Выбор темы",
        className: "dmc-ui-theme-select-control",
        style: f(void 0, c),
        children: o.map(({ value: g, label: p }) => /* @__PURE__ */ i("option", { value: g, children: p }, g))
      }
    )
  ] });
}
function Re(e, { component: r, darkComponent: t }) {
  return e === "dark" && t ? t : r || null;
}
function $e(e, { src: r, darkSrc: t }) {
  return e === "dark" && t || r;
}
function hr({
  src: e,
  darkSrc: r,
  component: t,
  darkComponent: o,
  alt: n = "",
  style: c,
  width: a,
  height: l,
  size: d,
  ...s
}) {
  const { theme: u } = I(), h = k(d), v = Re(u, { component: t, darkComponent: o }), y = a != null || l != null, g = y ? a != null || l != null ? { width: a, height: l, display: "block" } : null : {
    width: "var(--dmc-icon-size)",
    height: "var(--dmc-icon-size)"
  };
  if (v)
    return /* @__PURE__ */ i(
      v,
      {
        className: "dmc-ui-icon",
        "data-dmc-size": y ? void 0 : h,
        style: f(g, c),
        "aria-hidden": n ? void 0 : !0,
        role: n ? "img" : void 0,
        "aria-label": n || void 0,
        ...s
      }
    );
  const p = $e(u, { src: e, darkSrc: r });
  return p ? /* @__PURE__ */ i(
    "img",
    {
      src: p,
      alt: n,
      width: a,
      height: l,
      className: "dmc-ui-icon",
      "data-dmc-size": y ? void 0 : h,
      style: f(g ?? { display: "block" }, c),
      ...s
    }
  ) : null;
}
function je({
  title: e,
  titleId: r,
  toolbar: t,
  toolbarWrap: o = !0,
  style: n
}) {
  return /* @__PURE__ */ b(
    "header",
    {
      className: "dmc-ui-modal-header",
      style: f(void 0, n),
      children: [
        /* @__PURE__ */ i("h2", { id: r, className: "dmc-ui-modal-header-title", children: e }),
        t ? o ? /* @__PURE__ */ i("div", { className: "dmc-ui-modal-header-toolbar", children: t }) : t : null
      ]
    }
  );
}
function pr({ onClick: e, title: r = "Закрыть", style: t }) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: "dmc-ui-drawer-close",
      title: r,
      "aria-label": r,
      onClick: e,
      style: f(void 0, t),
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
function gr({
  open: e = !0,
  onClose: r,
  title: t,
  titleId: o,
  toolbar: n,
  headerActions: c,
  children: a,
  footer: l,
  w: d,
  style: s,
  layoutStyle: u,
  rootStyle: h,
  usePortal: v = !0,
  closeOnBackdrop: y = !0
}) {
  const [g, p] = x(!1);
  if (E(() => {
    if (!e) {
      p(!1);
      return;
    }
    const m = requestAnimationFrame(() => p(!0));
    return () => cancelAnimationFrame(m);
  }, [e]), E(() => {
    if (!e)
      return;
    const m = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = m;
    };
  }, [e]), E(() => {
    if (!e || !r)
      return;
    const m = (P) => {
      P.key === "Escape" && r();
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [e, r]), !e)
    return null;
  const S = (m) => {
    y && r && m.target === m.currentTarget && r();
  }, M = n ?? c, T = /* @__PURE__ */ i(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": o,
      className: "dmc-ui-drawer",
      "data-entered": g ? "true" : "false",
      onClick: S,
      style: f(d != null ? { width: d } : void 0, h),
      children: /* @__PURE__ */ b(
        "div",
        {
          className: "dmc-ui-drawer-layout",
          style: u,
          onClick: (m) => m.stopPropagation(),
          children: [
            /* @__PURE__ */ b(
              "section",
              {
                className: "dmc-ui-drawer-body",
                style: s,
                "aria-labelledby": o,
                children: [
                  t ? /* @__PURE__ */ i(
                    je,
                    {
                      title: t,
                      titleId: o,
                      toolbar: M
                    }
                  ) : null,
                  a
                ]
              }
            ),
            l ? /* @__PURE__ */ i("div", { className: "dmc-ui-drawer-footer", children: l }) : null
          ]
        }
      )
    }
  );
  return v ? xe(T, document.body) : T;
}
const re = {
  text: "text",
  number: "number",
  key: "number"
}, Ye = {
  text: { minWidth: 132, maxWidth: 500 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, He = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function Ke(e) {
  return Object.hasOwn(re, e) ? e : "text";
}
function Y({ digit: e, disabled: r, onPress: t, gridColumn: o }) {
  const [n, c] = x(!1), a = () => c(!1);
  return /* @__PURE__ */ i(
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
        r || (l.preventDefault(), c(!0));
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
function Ge({ disabled: e, onDigit: r }) {
  return /* @__PURE__ */ b("div", { className: "dmc-ui-input-keypad", role: "group", "aria-label": "Цифровая клавиатура", children: [
    He.flatMap(
      (t, o) => t.map((n) => /* @__PURE__ */ i(
        Y,
        {
          digit: n,
          disabled: e,
          onPress: r
        },
        `${o}-${n}`
      ))
    ),
    /* @__PURE__ */ i(
      Y,
      {
        digit: "0",
        disabled: e,
        onPress: r,
        gridColumn: "1 / -1"
      }
    )
  ] });
}
function br({
  type: e = "text",
  label: r,
  value: t,
  defaultValue: o,
  onChange: n,
  placeholder: c,
  disabled: a = !1,
  readOnly: l = !1,
  name: d,
  id: s,
  style: u,
  inputStyle: h,
  size: v,
  min: y = 0,
  max: g,
  error: p = !1,
  msg: S,
  "aria-label": M
}) {
  const T = G(), m = s ?? T, P = ye(null), [A, D] = x(!1), F = k(v), B = Ke(e), W = re[B], _ = Ye[B], z = t !== void 0, [ne, V] = x(o ?? ""), O = z ? t ?? "" : ne, oe = c && String(O).length === 0 && !A, C = !!(p && S), L = `${m}-error`, ce = [c && r ? `${m}-hint` : null, C ? L : null].filter(Boolean).join(" ") || void 0, ae = {
    maxWidth: _.maxWidth
  }, ie = {
    minWidth: _.minWidth,
    maxWidth: _.maxWidth
  }, R = a || l, le = (w) => {
    z || V(w.target.value), n == null || n(w);
  }, de = (w) => {
    l || a || (z || V(w), n == null || n({ target: { value: w, name: d ?? "" } }));
  }, se = (w) => {
    if (R) return;
    const fe = `${O}${w}`;
    de(fe);
  }, ue = W === "number" ? {
    min: y,
    ...g != null ? { max: g } : {}
  } : {}, me = /* @__PURE__ */ b("div", { className: "dmc-ui-input-wrap", style: ae, children: [
    /* @__PURE__ */ i(
      "input",
      {
        ref: P,
        id: m,
        className: "dmc-ui-input-field",
        "data-focus": A && !a ? "true" : "false",
        "data-error": p ? "true" : "false",
        type: W,
        name: d,
        ...ue,
        value: O,
        disabled: a,
        readOnly: l,
        placeholder: "",
        "aria-label": r ? void 0 : M || c,
        "aria-invalid": p || void 0,
        "aria-describedby": ce,
        style: f(ie, h),
        onChange: le,
        onFocus: () => D(!0),
        onBlur: () => D(!1)
      }
    ),
    oe ? /* @__PURE__ */ i("span", { className: "dmc-ui-input-placeholder", "aria-hidden": "true", children: c }) : null
  ] }), $ = /* @__PURE__ */ b(he, { children: [
    r ? /* @__PURE__ */ i("span", { className: "dmc-ui-input-caption", children: r }) : null,
    c && r ? /* @__PURE__ */ i("span", { id: `${m}-hint`, style: { display: "none" }, children: c }) : null,
    me,
    C ? /* @__PURE__ */ i("span", { id: L, className: "dmc-ui-input-error", children: S }) : null
  ] });
  return B === "key" ? /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-ui-input-key-shell",
      "data-dmc-size": F,
      style: f(void 0, u),
      children: /* @__PURE__ */ b("div", { className: "dmc-ui-input-key-row", children: [
        /* @__PURE__ */ i(
          "label",
          {
            htmlFor: m,
            className: "dmc-ui-input-key-column",
            children: $
          }
        ),
        /* @__PURE__ */ i(Ge, { disabled: R, onDigit: se })
      ] })
    }
  ) : /* @__PURE__ */ i(
    "label",
    {
      htmlFor: m,
      className: "dmc-ui-input",
      "data-dmc-size": F,
      style: f(void 0, u),
      children: $
    }
  );
}
function Ue({ name: e, active: r, action: t }) {
  const [o, n] = x(!1), [c, a] = x(!1);
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: "dmc-ui-radio-chip",
      "data-active": r ? "true" : "false",
      "data-highlight": o || c ? "true" : "false",
      onClick: (s) => {
        s.preventDefault(), t == null || t();
      },
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(!1),
      onFocus: () => a(!0),
      onBlur: () => a(!1),
      children: e
    }
  );
}
function vr({ items: e, style: r, size: t }) {
  const o = k(t);
  return /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-ui-radio-group",
      "data-dmc-size": o,
      style: f(void 0, r),
      children: e == null ? void 0 : e.map((n) => /* @__PURE__ */ i(
        Ue,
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
const te = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function Xe(e) {
  return Object.hasOwn(te, e) ? e : "span";
}
function yr({ children: e, variant: r = "span", color: t, size: o, style: n }) {
  const { colors: c } = I(), a = Xe(r), { tag: l } = te[a], d = l, s = k(o), u = f(
    t != null ? { color: t } : { color: c.textPrimary },
    n
  );
  return /* @__PURE__ */ i(
    d,
    {
      className: "dmc-ui-text",
      "data-dmc-variant": a,
      "data-dmc-size": s,
      style: u,
      children: e
    }
  );
}
const xr = (...e) => e.filter(Boolean).join(" ");
export {
  or as Box,
  ur as Button,
  cr as Container,
  re as INPUT_NATIVE_TYPE,
  hr as Icon,
  br as Input,
  lr as LEGACY_M_TOKENS,
  rr as LIGHT_GREY,
  ar as Layout,
  er as MAST_BLUE,
  ir as Main,
  vr as RadioBtn,
  Ve as SIZE_KEYS,
  gr as SideDrawer,
  pr as SideDrawerCloseButton,
  je as SiteModalHeader,
  Oe as THEME_OPTIONS,
  yr as Text,
  nr as ThemeProvider,
  fr as ThemeSelect,
  mr as Toggle,
  dr as getFontScale,
  J as getThemeColors,
  xr as joinClass,
  f as mergeStyle,
  Re as resolveIconComponent,
  $e as resolveIconSrc,
  k as resolveSize,
  sr as scalePx,
  N as themes,
  tr as tokens,
  I as useTheme
};
