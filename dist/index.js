import { jsx as d, jsxs as g, Fragment as he } from "react/jsx-runtime";
import { createContext as pe, useState as k, useCallback as be, useMemo as ge, useContext as ve, useEffect as M, useId as G, useRef as ye } from "react";
import { createPortal as xe } from "react-dom";
const ke = `/* Литералы бренда и значения по умолчанию (светлая тема) на :root */

:root {
  --dmc-blue-lg: #2196f3;
  --dmc-blue: #236192;
  --dmc-yellow: #f0b323;
  --dmc-error: #df2727;
  --dmc-green: #3cab42;
  --lgt-grey-border: 1px solid #0000001f;

  --dmc-color-background: #ffffff;
  --dmc-color-surface: #ffffff;
  --dmc-color-text-primary: #1e293b;
  --dmc-color-text-secondary: #64748b;
  --dmc-color-border: #e2e8f0;
  --dmc-color-primary: var(--dmc-blue-lg);
  --dmc-color-error: var(--dmc-error);
  --dmc-color-toggle-track-off: #cbd5e1;
  --dmc-color-knob: #ffffff;
  --dmc-color-input-text-primary: #1e293b;
  --dmc-color-input-text-muted: #64748b;
  --dmc-color-focus-bg: #f0f7ff;
  --dmc-color-chip-idle-border: #cbd5e1;
  --dmc-color-chip-idle-text: #1e293b;
  --dmc-focus-ring: 0 0 0 3px rgba(33, 150, 243, 0.15);
  --dmc-card-shadow-color: rgba(0, 0, 0, 0.25);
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
    const i = t[c] ?? r[c];
    i !== void 0 && (n[a] = X(i, o));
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
const T = ze();
var H;
const er = ((H = T.light) == null ? void 0 : H.primary) ?? "#2196f3";
var K;
const rr = ((K = T.light) == null ? void 0 : K.border) ?? "#e2e8f0", Oe = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function J(e) {
  return T[e] ?? T.light;
}
const tr = T.light;
function m(...e) {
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
  const [n, c] = k(o), a = r !== void 0, i = a ? r : n, l = be(
    (u) => {
      const f = typeof u == "function" ? u(i) : u;
      a || c(f), t == null || t(f);
    },
    [a, t, i]
  ), s = ge(
    () => ({
      theme: i,
      setTheme: l,
      colors: J(i)
    }),
    [i, l]
  );
  return /* @__PURE__ */ d(Q.Provider, { value: s, children: /* @__PURE__ */ d("div", { className: "dmc-ui-root", "data-dmc-theme": i, children: e }) });
}
function E() {
  return ve(Q);
}
function or({ children: e, style: r, title: t, w: o, shadow: n = 12, ...c }) {
  const { colors: a } = E();
  return /* @__PURE__ */ g(
    "div",
    {
      className: "dmc-ui-box",
      style: m(
        o != null ? { width: o } : void 0,
        n !== 12 ? { boxShadow: Z(a, n) } : void 0,
        r
      ),
      ...c,
      children: [
        t ? /* @__PURE__ */ d("span", { className: "dmc-ui-box-title", children: t }) : null,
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
  ...i
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      className: "dmc-ui-container",
      "data-direction": We(o),
      "data-justify": j(n, "start"),
      "data-align": j(c, "stretch"),
      style: m(
        a !== 10 ? { gap: a } : void 0,
        t != null ? { width: t } : void 0,
        r
      ),
      ...i,
      children: e
    }
  );
}
function ar({ children: e, style: r, animate: t = !1, ...o }) {
  const [n, c] = k(!t);
  return M(() => {
    if (!t) return;
    if (typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      c(!0);
      return;
    }
    const l = requestAnimationFrame(() => c(!0));
    return () => cancelAnimationFrame(l);
  }, [t]), /* @__PURE__ */ d(
    "div",
    {
      className: "dmc-ui-layout",
      "data-animate": t ? n ? "entered" : "entering" : void 0,
      style: m(void 0, r),
      ...o,
      children: e
    }
  );
}
function dr({ children: e, style: r, ...t }) {
  return /* @__PURE__ */ d(
    "div",
    {
      className: "dmc-ui-main",
      style: m(void 0, r),
      ...t,
      children: e
    }
  );
}
const Ve = ["xs", "s", "m", "l", "xl"], ir = {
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
function w(e) {
  return Ve.includes(e) ? e : "m";
}
function lr(e) {
  return ee[w(e)];
}
function sr(e, r) {
  return Math.round(e * ee[w(r)]);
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
  ...i
}) {
  const l = Le(r), s = w(t);
  return /* @__PURE__ */ d(
    "button",
    {
      type: o,
      className: "dmc-ui-button",
      "data-dmc-variant": l,
      "data-dmc-size": s,
      "data-disabled": n ? "true" : "false",
      disabled: n,
      style: m(void 0, a),
      onClick: c,
      ...i,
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
  disabled: i = !1,
  ariaLabel: l,
  trackStartIcon: s,
  trackEndIcon: u
}) {
  const f = w(a);
  if (t === "text")
    return r ? /* @__PURE__ */ d(
      "span",
      {
        className: "dmc-ui-toggle",
        "data-dmc-variant": "text",
        "data-dmc-size": f,
        style: c,
        children: /* @__PURE__ */ d("span", { className: "dmc-ui-toggle-label", children: r })
      }
    ) : null;
  const v = (y) => {
    y.preventDefault(), !i && (o == null || o(y), n == null || n(!e));
  };
  return /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: "dmc-ui-toggle",
      "data-dmc-size": f,
      "data-active": e ? "true" : "false",
      "data-disabled": i ? "true" : "false",
      style: m(void 0, c),
      onClick: v,
      "aria-pressed": !!e,
      "aria-label": l || (r ? void 0 : "Переключатель"),
      disabled: i,
      children: [
        /* @__PURE__ */ g("span", { className: "dmc-ui-toggle-track", "aria-hidden": "true", children: [
          s || u ? /* @__PURE__ */ g("span", { className: "dmc-ui-toggle-track-icons", children: [
            /* @__PURE__ */ d("span", { className: "dmc-ui-toggle-track-icon", children: s }),
            /* @__PURE__ */ d("span", { className: "dmc-ui-toggle-track-icon", children: u })
          ] }) : null,
          /* @__PURE__ */ d("span", { className: "dmc-ui-toggle-knob" })
        ] }),
        r ? /* @__PURE__ */ d("span", { className: "dmc-ui-toggle-label", children: r }) : null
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
  const i = G(), { theme: l, setTheme: s } = E(), u = e ?? l, f = e !== void 0 && r !== void 0, v = a ?? i;
  return /* @__PURE__ */ g("label", { htmlFor: v, className: "dmc-ui-theme-select", children: [
    t ? /* @__PURE__ */ d("span", { className: "dmc-ui-theme-select-label", children: t }) : null,
    /* @__PURE__ */ d(
      "select",
      {
        id: v,
        value: u,
        onChange: (h) => {
          const p = h.target.value;
          if (f) {
            r(p);
            return;
          }
          s(p);
        },
        disabled: n,
        "aria-label": t || "Выбор темы",
        className: "dmc-ui-theme-select-control",
        style: m(void 0, c),
        children: o.map(({ value: h, label: p }) => /* @__PURE__ */ d("option", { value: h, children: p }, h))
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
  height: i,
  size: l,
  ...s
}) {
  const { theme: u } = E(), f = w(l), v = Re(u, { component: t, darkComponent: o }), y = a != null || i != null, h = y ? a != null || i != null ? { width: a, height: i, display: "block" } : null : {
    width: "var(--dmc-icon-size)",
    height: "var(--dmc-icon-size)"
  };
  if (v)
    return /* @__PURE__ */ d(
      v,
      {
        className: "dmc-ui-icon",
        "data-dmc-size": y ? void 0 : f,
        style: m(h, c),
        "aria-hidden": n ? void 0 : !0,
        role: n ? "img" : void 0,
        "aria-label": n || void 0,
        ...s
      }
    );
  const p = $e(u, { src: e, darkSrc: r });
  return p ? /* @__PURE__ */ d(
    "img",
    {
      src: p,
      alt: n,
      width: a,
      height: i,
      className: "dmc-ui-icon",
      "data-dmc-size": y ? void 0 : f,
      style: m(h ?? { display: "block" }, c),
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
  return /* @__PURE__ */ g(
    "header",
    {
      className: "dmc-ui-modal-header",
      style: m(void 0, n),
      children: [
        /* @__PURE__ */ d("h2", { id: r, className: "dmc-ui-modal-header-title", children: e }),
        t ? o ? /* @__PURE__ */ d("div", { className: "dmc-ui-modal-header-toolbar", children: t }) : t : null
      ]
    }
  );
}
function pr({ onClick: e, title: r = "Закрыть", style: t }) {
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: "dmc-ui-drawer-close",
      title: r,
      "aria-label": r,
      onClick: e,
      style: m(void 0, t),
      children: /* @__PURE__ */ d("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ d(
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
function br({
  open: e = !0,
  onClose: r,
  title: t,
  titleId: o,
  toolbar: n,
  headerActions: c,
  children: a,
  footer: i,
  w: l,
  style: s,
  layoutStyle: u,
  rootStyle: f,
  usePortal: v = !0,
  closeOnBackdrop: y = !0
}) {
  const { theme: h } = E(), [p, N] = k(!1);
  if (M(() => {
    if (!e) {
      N(!1);
      return;
    }
    const b = requestAnimationFrame(() => N(!0));
    return () => cancelAnimationFrame(b);
  }, [e]), M(() => {
    if (!e)
      return;
    const b = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = b;
    };
  }, [e]), M(() => {
    if (!e || !r)
      return;
    const b = (I) => {
      I.key === "Escape" && r();
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [e, r]), !e)
    return null;
  const P = (b) => {
    y && r && b.target === b.currentTarget && r();
  }, B = n ?? c, x = /* @__PURE__ */ d(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": o,
      className: "dmc-ui-drawer",
      "data-dmc-theme": h,
      "data-entered": p ? "true" : "false",
      onClick: P,
      style: m(l != null ? { width: l } : void 0, f),
      children: /* @__PURE__ */ g(
        "div",
        {
          className: "dmc-ui-drawer-layout",
          style: u,
          onClick: (b) => b.stopPropagation(),
          children: [
            /* @__PURE__ */ g(
              "section",
              {
                className: "dmc-ui-drawer-body",
                style: s,
                "aria-labelledby": o,
                children: [
                  t ? /* @__PURE__ */ d(
                    je,
                    {
                      title: t,
                      titleId: o,
                      toolbar: B
                    }
                  ) : null,
                  a
                ]
              }
            ),
            i ? /* @__PURE__ */ d("div", { className: "dmc-ui-drawer-footer", children: i }) : null
          ]
        }
      )
    }
  );
  return v ? xe(x, document.body) : x;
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
  const [n, c] = k(!1), a = () => c(!1);
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: "dmc-ui-input-keypad-button",
      "data-wide": o ? "true" : void 0,
      "data-pressed": n && !r ? "true" : "false",
      disabled: r,
      "aria-label": `Цифра ${e}`,
      style: o ? { gridColumn: o } : void 0,
      onMouseDown: (i) => {
        r || i.preventDefault();
      },
      onPointerDown: (i) => {
        r || (i.preventDefault(), c(!0));
      },
      onPointerUp: a,
      onPointerLeave: a,
      onPointerCancel: a,
      onBlur: a,
      onClick: (i) => {
        r || t(e), i.currentTarget.blur();
      },
      children: e
    }
  );
}
function Ge({ disabled: e, onDigit: r }) {
  return /* @__PURE__ */ g("div", { className: "dmc-ui-input-keypad", role: "group", "aria-label": "Цифровая клавиатура", children: [
    He.flatMap(
      (t, o) => t.map((n) => /* @__PURE__ */ d(
        Y,
        {
          digit: n,
          disabled: e,
          onPress: r
        },
        `${o}-${n}`
      ))
    ),
    /* @__PURE__ */ d(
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
function gr({
  type: e = "text",
  label: r,
  value: t,
  defaultValue: o,
  onChange: n,
  placeholder: c,
  disabled: a = !1,
  readOnly: i = !1,
  name: l,
  id: s,
  style: u,
  inputStyle: f,
  size: v,
  min: y = 0,
  max: h,
  error: p = !1,
  msg: N,
  "aria-label": P
}) {
  const B = G(), x = s ?? B, b = ye(null), [I, D] = k(!1), F = w(v), _ = Ke(e), W = re[_], z = Ye[_], O = t !== void 0, [ne, V] = k(o ?? ""), A = O ? t ?? "" : ne, oe = c && String(A).length === 0 && !I, C = !!(p && N), L = `${x}-error`, ce = [c && r ? `${x}-hint` : null, C ? L : null].filter(Boolean).join(" ") || void 0, ae = {
    maxWidth: z.maxWidth
  }, de = {
    minWidth: z.minWidth,
    maxWidth: z.maxWidth
  }, R = a || i, ie = (S) => {
    O || V(S.target.value), n == null || n(S);
  }, le = (S) => {
    i || a || (O || V(S), n == null || n({ target: { value: S, name: l ?? "" } }));
  }, se = (S) => {
    if (R) return;
    const fe = `${A}${S}`;
    le(fe);
  }, ue = W === "number" ? {
    min: y,
    ...h != null ? { max: h } : {}
  } : {}, me = /* @__PURE__ */ g("div", { className: "dmc-ui-input-wrap", style: ae, children: [
    /* @__PURE__ */ d(
      "input",
      {
        ref: b,
        id: x,
        className: "dmc-ui-input-field",
        "data-focus": I && !a ? "true" : "false",
        "data-error": p ? "true" : "false",
        type: W,
        name: l,
        ...ue,
        value: A,
        disabled: a,
        readOnly: i,
        placeholder: "",
        "aria-label": r ? void 0 : P || c,
        "aria-invalid": p || void 0,
        "aria-describedby": ce,
        style: m(de, f),
        onChange: ie,
        onFocus: () => D(!0),
        onBlur: () => D(!1)
      }
    ),
    oe ? /* @__PURE__ */ d("span", { className: "dmc-ui-input-placeholder", "aria-hidden": "true", children: c }) : null
  ] }), $ = /* @__PURE__ */ g(he, { children: [
    r ? /* @__PURE__ */ d("span", { className: "dmc-ui-input-caption", children: r }) : null,
    c && r ? /* @__PURE__ */ d("span", { id: `${x}-hint`, style: { display: "none" }, children: c }) : null,
    me,
    C ? /* @__PURE__ */ d("span", { id: L, className: "dmc-ui-input-error", children: N }) : null
  ] });
  return _ === "key" ? /* @__PURE__ */ d(
    "div",
    {
      className: "dmc-ui-input-key-shell",
      "data-dmc-size": F,
      style: m(void 0, u),
      children: /* @__PURE__ */ g("div", { className: "dmc-ui-input-key-row", children: [
        /* @__PURE__ */ d(
          "label",
          {
            htmlFor: x,
            className: "dmc-ui-input-key-column",
            children: $
          }
        ),
        /* @__PURE__ */ d(Ge, { disabled: R, onDigit: se })
      ] })
    }
  ) : /* @__PURE__ */ d(
    "label",
    {
      htmlFor: x,
      className: "dmc-ui-input",
      "data-dmc-size": F,
      style: m(void 0, u),
      children: $
    }
  );
}
function Ue({ name: e, active: r, action: t }) {
  const [o, n] = k(!1), [c, a] = k(!1);
  return /* @__PURE__ */ d(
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
  const o = w(t);
  return /* @__PURE__ */ d(
    "div",
    {
      className: "dmc-ui-radio-group",
      "data-dmc-size": o,
      style: m(void 0, r),
      children: e == null ? void 0 : e.map((n) => /* @__PURE__ */ d(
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
  const { colors: c } = E(), a = Xe(r), { tag: i } = te[a], l = i, s = w(o), u = m(
    t != null ? { color: t } : { color: c.textPrimary },
    n
  );
  return /* @__PURE__ */ d(
    l,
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
  gr as Input,
  ir as LEGACY_M_TOKENS,
  rr as LIGHT_GREY,
  ar as Layout,
  er as MAST_BLUE,
  dr as Main,
  vr as RadioBtn,
  Ve as SIZE_KEYS,
  br as SideDrawer,
  pr as SideDrawerCloseButton,
  je as SiteModalHeader,
  Oe as THEME_OPTIONS,
  yr as Text,
  nr as ThemeProvider,
  fr as ThemeSelect,
  mr as Toggle,
  lr as getFontScale,
  J as getThemeColors,
  xr as joinClass,
  m as mergeStyle,
  Re as resolveIconComponent,
  $e as resolveIconSrc,
  w as resolveSize,
  sr as scalePx,
  T as themes,
  tr as tokens,
  E as useTheme
};
