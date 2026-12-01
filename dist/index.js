import { jsx as a, jsxs as b, Fragment as ge } from "react/jsx-runtime";
import { createContext as ye, useState as k, useCallback as xe, useMemo as ve, useContext as Se, useEffect as z, useId as U, useRef as ke } from "react";
import { createPortal as _e } from "react-dom";
const Te = `/* Литералы бренда и общие токены; style.css ссылается через var() на :root */\r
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
function Ne(e) {
  const t = e.indexOf(":root");
  if (t === -1) return "";
  const n = e.indexOf("{", t);
  let o = 0;
  for (let l = n; l < e.length; l++)
    if (e[l] === "{" && (o += 1), e[l] === "}" && (o -= 1, o === 0))
      return e.slice(n + 1, l);
  return "";
}
function Ee(e, r) {
  const t = `[data-dmc-theme="${r}"]`, n = e.indexOf(t);
  if (n === -1) return "";
  const o = e.indexOf("{", n);
  let l = 0;
  for (let c = o; c < e.length; c++)
    if (e[c] === "{" && (l += 1), e[c] === "}" && (l -= 1, l === 0))
      return e.slice(o + 1, c);
  return "";
}
function q(e) {
  const r = {}, t = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let n;
  for (; (n = t.exec(e)) !== null; )
    r[n[1]] = n[2].trim();
  return r;
}
function Z(e, r, t = 0) {
  if (t > 8) return e;
  const n = /^var\(\s*(--[\w-]+)\s*\)$/.exec(e);
  if (!n) return e;
  const o = r[n[1]];
  return o === void 0 ? e : Z(o, r, t + 1);
}
function Be(e, r = {}) {
  const t = q(e), n = { ...r, ...t }, o = {};
  for (const [l, c] of Object.entries(we)) {
    const i = t[l] ?? r[l];
    i !== void 0 && (o[c] = Z(i, n));
  }
  return o;
}
const Ie = /\[data-dmc-theme="([^"]+)"\]\s*\{/g;
function Me(e) {
  const r = [];
  let t;
  for (; (t = Ie.exec(e)) !== null; )
    r.push(t[1]);
  return r;
}
function ze(e) {
  return q(Ne(e));
}
function Pe(e) {
  const r = ze(e), t = {};
  for (const n of Me(e)) {
    const o = Ee(e, n);
    t[n] = Be(o, r);
  }
  return t;
}
const Oe = 4, J = Pe(Te);
function Ce(e) {
  var t;
  const r = `1px solid ${e.border}`;
  return {
    ...e,
    cardShadow: Q(e, 12),
    mainBlue1: e.primary,
    textMain: e.textPrimary,
    textMuted: e.textSecondary,
    bgCard: e.surface,
    borderLight: r,
    lightGrey: ((t = J.light) == null ? void 0 : t.border) ?? e.border,
    borderInput: e.border,
    inputTextPrimary: e.inputTextPrimary ?? e.textPrimary,
    inputTextMuted: e.inputTextMuted ?? e.textSecondary
  };
}
function Q(e, r = 12) {
  if (r === 0) return "none";
  const t = e.cardShadowColor ?? "rgba(0, 0, 0, 0.25)";
  return `0 ${Oe}px ${r}px ${t}`;
}
function Re() {
  const e = {};
  for (const [r, t] of Object.entries(J))
    e[r] = Ce(t);
  return e;
}
const I = Re();
var X;
const ur = ((X = I.light) == null ? void 0 : X.primary) ?? "#2196f3";
var G;
const mr = ((G = I.light) == null ? void 0 : G.border) ?? "#e2e8f0", Ae = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "gray", label: "Серая" }
];
function ee(e) {
  return I[e] ?? I.light;
}
const fr = I.light;
function m(...e) {
  return Object.assign({}, ...e.filter(Boolean));
}
const Fe = () => {
}, re = ye({
  theme: "light",
  setTheme: Fe,
  colors: ee("light")
});
function pr({
  children: e,
  theme: r,
  onThemeChange: t,
  defaultTheme: n = "light"
}) {
  const [o, l] = k(n), c = r !== void 0, i = c ? r : o, s = xe(
    (d) => {
      const f = typeof d == "function" ? d(i) : d;
      c || l(f), t == null || t(f);
    },
    [c, t, i]
  ), u = ve(
    () => ({
      theme: i,
      setTheme: s,
      colors: ee(i)
    }),
    [i, s]
  );
  return /* @__PURE__ */ a(re.Provider, { value: u, children: /* @__PURE__ */ a("div", { className: "dmc-root", "data-dmc-theme": i, children: e }) });
}
function w() {
  return Se(re);
}
function hr({ children: e, style: r, title: t, w: n, shadow: o = 12, ...l }) {
  const { colors: c } = w(), i = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    gap: 10,
    backgroundColor: c.bgCard,
    borderRadius: 12,
    padding: 24,
    boxShadow: Q(c, o),
    border: c.borderLight,
    boxSizing: "border-box",
    color: c.textPrimary
  }, s = {
    fontSize: 16,
    fontWeight: 600,
    color: c.mastBlue
  };
  return /* @__PURE__ */ b("div", { style: m(i, { width: n ?? "100%" }, r), ...l, children: [
    t ? /* @__PURE__ */ a("span", { style: s, children: t }) : null,
    e
  ] });
}
const De = {
  display: "flex",
  boxSizing: "border-box",
  flexWrap: "wrap"
}, V = {
  start: "flex-start",
  end: "flex-end",
  center: "center",
  stretch: "stretch",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function j(e, r) {
  return V[e] ?? V[r];
}
const We = {
  row: "row",
  col: "column"
};
function Le(e) {
  return We[e] ?? "row";
}
function He({ direction: e, justify: r, align: t, gap: n, w: o }) {
  return {
    flexDirection: Le(e),
    justifyContent: j(r, "start"),
    alignItems: j(t, "stretch"),
    gap: n,
    width: o ?? "100%"
  };
}
function br({
  children: e,
  style: r,
  w: t,
  direction: n = "row",
  justify: o = "start",
  align: l = "stretch",
  gap: c = 10,
  ...i
}) {
  const { colors: s } = w();
  return /* @__PURE__ */ a(
    "div",
    {
      style: m(
        De,
        He({ direction: n, justify: o, align: l, gap: c, w: t }),
        { color: s.textPrimary },
        r
      ),
      ...i,
      children: e
    }
  );
}
const Ye = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, te = "transform 0.6s ease, opacity 0.6s ease", $e = {
  transform: "translateX(100%)",
  opacity: 0.92
}, Ve = {
  transform: "translateX(0)",
  opacity: 1,
  transition: te
};
function gr({ children: e, style: r, animate: t = !1, ...n }) {
  const [o, l] = k(!t);
  z(() => {
    if (!t) return;
    if (typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      l(!0);
      return;
    }
    const s = requestAnimationFrame(() => l(!0));
    return () => cancelAnimationFrame(s);
  }, [t]);
  const c = t && !o ? { ...$e, transition: te } : t ? Ve : null;
  return /* @__PURE__ */ a("div", { style: m(Ye, c, r), ...n, children: e });
}
const je = {
  minHeight: "100%",
  boxSizing: "border-box"
};
function yr({ children: e, style: r, ...t }) {
  return /* @__PURE__ */ a("div", { style: m(je, r), ...t, children: e });
}
const g = (...e) => e.filter(Boolean).join(" "), Ke = ["xs", "s", "m", "l", "xl"], xr = {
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
}, oe = {
  xs: 0.85,
  s: 0.92,
  m: 1,
  l: 1.08,
  xl: 1.16
};
function N(e) {
  return Ke.includes(e) ? e : "m";
}
function vr(e) {
  return oe[N(e)];
}
function Sr(e, r) {
  return Math.round(e * oe[N(r)]);
}
const Xe = /* @__PURE__ */ new Set(["primary", "error", "outline", "green"]);
function Ge(e) {
  return Xe.has(e) ? e : "primary";
}
function kr({
  children: e,
  variant: r = "primary",
  size: t,
  type: n = "button",
  disabled: o = !1,
  onClick: l,
  style: c,
  ...i
}) {
  const s = Ge(r), u = N(t);
  return /* @__PURE__ */ a(
    "button",
    {
      type: n,
      className: g("dmc-button"),
      "data-dmc-variant": s,
      "data-dmc-size": u,
      "data-disabled": o ? "true" : "false",
      disabled: o,
      style: m(void 0, c),
      onClick: l,
      ...i,
      children: e
    }
  );
}
function _r({
  active: e,
  label: r,
  variant: t = "switch",
  onClick: n,
  onChange: o,
  style: l,
  size: c,
  disabled: i = !1,
  ariaLabel: s,
  trackStartIcon: u,
  trackEndIcon: d
}) {
  const f = N(c);
  if (t === "text")
    return r ? /* @__PURE__ */ a(
      "span",
      {
        className: g("dmc-toggle", "dmc-toggle--text"),
        "data-dmc-size": f,
        style: l,
        children: /* @__PURE__ */ a("span", { className: "dmc-toggle__label", children: r })
      }
    ) : null;
  const S = (h) => {
    h.preventDefault(), !i && (n == null || n(h), o == null || o(!e));
  };
  return /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: g("dmc-toggle"),
      "data-dmc-size": f,
      "data-active": e ? "true" : "false",
      "data-disabled": i ? "true" : "false",
      style: m(void 0, l),
      onClick: S,
      "aria-pressed": !!e,
      "aria-label": s || (r ? void 0 : "Переключатель"),
      disabled: i,
      children: [
        /* @__PURE__ */ b("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          u || d ? /* @__PURE__ */ b("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ a("span", { className: "dmc-toggle__track-icon", children: u }),
            /* @__PURE__ */ a("span", { className: "dmc-toggle__track-icon", children: d })
          ] }) : null,
          /* @__PURE__ */ a("span", { className: "dmc-toggle__knob" })
        ] }),
        r ? /* @__PURE__ */ a("span", { className: "dmc-toggle__label", children: r }) : null
      ]
    }
  );
}
const Ue = {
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
function Tr({
  theme: e,
  onThemeChange: r,
  label: t = "Тема",
  options: n = Ae,
  disabled: o = !1,
  style: l,
  id: c
}) {
  const i = U(), { theme: s, setTheme: u, colors: d } = w(), f = e ?? s, S = e !== void 0 && r !== void 0, h = c ?? i, y = (v) => {
    const _ = v.target.value;
    if (S) {
      r(_);
      return;
    }
    u(_);
  }, x = m(
    Ue,
    {
      color: d.textPrimary,
      backgroundColor: d.surface,
      borderColor: d.border
    },
    l
  );
  return /* @__PURE__ */ b(
    "label",
    {
      htmlFor: h,
      style: {
        display: "inline-flex",
        flexDirection: "column",
        gap: 4,
        color: d.textPrimary,
        fontSize: 13
      },
      children: [
        t ? /* @__PURE__ */ a("span", { style: { fontSize: 12, color: d.textSecondary }, children: t }) : null,
        /* @__PURE__ */ a(
          "select",
          {
            id: h,
            value: f,
            onChange: y,
            disabled: o,
            "aria-label": t || "Выбор темы",
            style: x,
            children: n.map(({ value: v, label: _ }) => /* @__PURE__ */ a("option", { value: v, children: _ }, v))
          }
        )
      ]
    }
  );
}
function qe(e, { component: r, darkComponent: t }) {
  return e === "dark" && t ? t : r || null;
}
function Ze(e, { src: r, darkSrc: t }) {
  return e === "dark" && t || r;
}
function wr({
  src: e,
  darkSrc: r,
  component: t,
  darkComponent: n,
  alt: o = "",
  style: l,
  width: c,
  height: i,
  size: s,
  ...u
}) {
  const { theme: d } = w(), f = N(s), S = qe(d, { component: t, darkComponent: n }), h = c != null || i != null, y = h ? c != null || i != null ? { width: c, height: i, display: "block" } : null : {
    width: "var(--dmc-icon-size)",
    height: "var(--dmc-icon-size)"
  };
  if (S)
    return /* @__PURE__ */ a(
      S,
      {
        className: g("dmc-icon"),
        "data-dmc-size": h ? void 0 : f,
        style: m(y, l),
        "aria-hidden": o ? void 0 : !0,
        role: o ? "img" : void 0,
        "aria-label": o || void 0,
        ...u
      }
    );
  const x = Ze(d, { src: e, darkSrc: r });
  return x ? /* @__PURE__ */ a(
    "img",
    {
      src: x,
      alt: o,
      width: c,
      height: i,
      className: g("dmc-icon"),
      "data-dmc-size": h ? void 0 : f,
      style: m(y ?? { display: "block" }, l),
      ...u
    }
  ) : null;
}
const Je = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0
}, Qe = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexShrink: 0
};
function er({
  title: e,
  titleId: r,
  toolbar: t,
  toolbarWrap: n = !0,
  style: o
}) {
  const { colors: l } = w(), c = {
    margin: 0,
    fontSize: 16,
    fontWeight: 600,
    color: l.mastBlue,
    lineHeight: 1.3
  };
  return /* @__PURE__ */ b("header", { style: m(Je, o), children: [
    /* @__PURE__ */ a("h2", { id: r, style: c, children: e }),
    t ? n ? /* @__PURE__ */ a("div", { style: Qe, children: t }) : t : null
  ] });
}
function Nr({ onClick: e, title: r = "Закрыть", style: t }) {
  const { colors: n } = w(), [o, l] = k(!1), [c, i] = k(!1), s = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    padding: 0,
    border: `1px solid ${n.borderInput}`,
    borderRadius: 6,
    background: n.bgCard,
    color: n.textMuted,
    cursor: "pointer",
    transition: "border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease"
  }, u = {
    borderColor: n.mainBlue1,
    color: n.mainBlue1,
    backgroundColor: n.focusBg
  };
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      title: r,
      "aria-label": r,
      onClick: e,
      style: m(
        s,
        (o || c) && u,
        c && { outline: "none" },
        t
      ),
      onMouseEnter: () => l(!0),
      onMouseLeave: () => l(!1),
      onFocus: () => i(!0),
      onBlur: () => i(!1),
      children: /* @__PURE__ */ a("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ a(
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
function Er({
  open: e = !0,
  onClose: r,
  title: t,
  titleId: n,
  toolbar: o,
  headerActions: l,
  children: c,
  footer: i,
  w: s,
  style: u,
  layoutStyle: d,
  rootStyle: f,
  usePortal: S = !0,
  closeOnBackdrop: h = !0
}) {
  const { colors: y } = w(), [x, v] = k(!1), _ = {
    position: "fixed",
    zIndex: 3,
    top: 0,
    right: 0,
    bottom: 0,
    boxShadow: "0 0 10px 1px #00000070",
    borderRadius: 3,
    background: y.bgCard,
    height: "100%",
    minHeight: 500,
    padding: "20px 24px",
    overflowY: "auto",
    overflowX: "hidden",
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    boxSizing: "border-box",
    color: y.textPrimary,
    transition: "transform 0.6s ease, opacity 0.6s ease"
  };
  if (z(() => {
    if (!e) {
      v(!1);
      return;
    }
    const p = requestAnimationFrame(() => v(!0));
    return () => cancelAnimationFrame(p);
  }, [e]), z(() => {
    if (!e)
      return;
    const p = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = p;
    };
  }, [e]), z(() => {
    if (!e || !r)
      return;
    const p = (M) => {
      M.key === "Escape" && r();
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [e, r]), !e)
    return null;
  const P = (p) => {
    h && r && p.target === p.currentTarget && r();
  }, T = o ?? l, B = /* @__PURE__ */ a(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": n,
      onClick: P,
      style: m(_, {
        transform: x ? "translateX(0)" : "translateX(100%)",
        opacity: x ? 1 : 0.92
      }, s != null && { width: s }, f),
      children: /* @__PURE__ */ b(
        "div",
        {
          className: "sd_layout",
          style: d,
          onClick: (p) => p.stopPropagation(),
          children: [
            /* @__PURE__ */ b(
              "section",
              {
                className: "sd_body",
                style: u,
                "aria-labelledby": n,
                children: [
                  t ? /* @__PURE__ */ a(
                    er,
                    {
                      title: t,
                      titleId: n,
                      toolbar: T
                    }
                  ) : null,
                  c
                ]
              }
            ),
            i ? /* @__PURE__ */ a("div", { className: "sd_footer", children: i }) : null
          ]
        }
      )
    }
  );
  return S ? _e(B, document.body) : B;
}
const ne = {
  text: "text",
  number: "number",
  key: "number"
}, rr = {
  text: { minWidth: 132, maxWidth: 500 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, tr = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function or(e) {
  return Object.hasOwn(ne, e) ? e : "text";
}
function K({ digit: e, disabled: r, onPress: t, gridColumn: n }) {
  const [o, l] = k(!1), c = () => l(!1);
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: g(
        "dmc-input__keypad-btn",
        n ? "dmc-input__keypad-btn--wide" : null
      ),
      "data-pressed": o && !r ? "true" : "false",
      disabled: r,
      "aria-label": `Цифра ${e}`,
      style: n ? { gridColumn: n } : void 0,
      onMouseDown: (i) => {
        r || i.preventDefault();
      },
      onPointerDown: (i) => {
        r || (i.preventDefault(), l(!0));
      },
      onPointerUp: c,
      onPointerLeave: c,
      onPointerCancel: c,
      onBlur: c,
      onClick: (i) => {
        r || t(e), i.currentTarget.blur();
      },
      children: e
    }
  );
}
function nr({ disabled: e, onDigit: r }) {
  return /* @__PURE__ */ b("div", { className: "dmc-input__keypad", role: "group", "aria-label": "Цифровая клавиатура", children: [
    tr.flatMap(
      (t, n) => t.map((o) => /* @__PURE__ */ a(
        K,
        {
          digit: o,
          disabled: e,
          onPress: r
        },
        `${n}-${o}`
      ))
    ),
    /* @__PURE__ */ a(
      K,
      {
        digit: "0",
        disabled: e,
        onPress: r,
        gridColumn: "1 / -1"
      }
    )
  ] });
}
function Br({
  type: e = "text",
  label: r,
  value: t,
  defaultValue: n,
  onChange: o,
  placeholder: l,
  disabled: c = !1,
  readOnly: i = !1,
  name: s,
  id: u,
  style: d,
  inputStyle: f,
  size: S,
  min: h = 0,
  max: y,
  error: x = !1,
  msg: v,
  "aria-label": _
}) {
  const P = U(), T = u ?? P, F = ke(null), [B, p] = k(!1), M = N(S), O = or(e), D = ne[O], C = rr[O], R = t !== void 0, [le, W] = k(n ?? ""), A = R ? t ?? "" : le, ie = l && String(A).length === 0 && !B, L = !!(x && v), H = `${T}-error`, ae = [l && r ? `${T}-hint` : null, L ? H : null].filter(Boolean).join(" ") || void 0, se = {
    maxWidth: C.maxWidth
  }, de = {
    minWidth: C.minWidth,
    maxWidth: C.maxWidth
  }, Y = c || i, ue = (E) => {
    R || W(E.target.value), o == null || o(E);
  }, me = (E) => {
    i || c || (R || W(E), o == null || o({ target: { value: E, name: s ?? "" } }));
  }, fe = (E) => {
    if (Y) return;
    const be = `${A}${E}`;
    me(be);
  }, pe = D === "number" ? {
    min: h,
    ...y != null ? { max: y } : {}
  } : {}, he = /* @__PURE__ */ b("div", { className: "dmc-input__wrap", style: se, children: [
    /* @__PURE__ */ a(
      "input",
      {
        ref: F,
        id: T,
        className: "dmc-input__field",
        "data-focus": B && !c ? "true" : "false",
        "data-error": x ? "true" : "false",
        type: D,
        name: s,
        ...pe,
        value: A,
        disabled: c,
        readOnly: i,
        placeholder: "",
        "aria-label": r ? void 0 : _ || l,
        "aria-invalid": x || void 0,
        "aria-describedby": ae,
        style: m(de, f),
        onChange: ue,
        onFocus: () => p(!0),
        onBlur: () => p(!1)
      }
    ),
    ie ? /* @__PURE__ */ a("span", { className: "dmc-input__placeholder", "aria-hidden": "true", children: l }) : null
  ] }), $ = /* @__PURE__ */ b(ge, { children: [
    r ? /* @__PURE__ */ a("span", { className: "dmc-input__caption", children: r }) : null,
    l && r ? /* @__PURE__ */ a("span", { id: `${T}-hint`, style: { display: "none" }, children: l }) : null,
    he,
    L ? /* @__PURE__ */ a("span", { id: H, className: "dmc-input__error", children: v }) : null
  ] });
  return O === "key" ? /* @__PURE__ */ a(
    "div",
    {
      className: g("dmc-input--key-shell"),
      "data-dmc-size": M,
      style: m(void 0, d),
      children: /* @__PURE__ */ b("div", { className: "dmc-input--key-row", children: [
        /* @__PURE__ */ a(
          "label",
          {
            htmlFor: T,
            className: g("dmc-input", "dmc-input--key-column"),
            children: $
          }
        ),
        /* @__PURE__ */ a(nr, { disabled: Y, onDigit: fe })
      ] })
    }
  ) : /* @__PURE__ */ a(
    "label",
    {
      htmlFor: T,
      className: g("dmc-input"),
      "data-dmc-size": M,
      style: m(void 0, d),
      children: $
    }
  );
}
function cr({ name: e, active: r, action: t }) {
  const [n, o] = k(!1), [l, c] = k(!1), i = n || l, s = (u) => {
    u.preventDefault(), t == null || t();
  };
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: g("dmc-radio-btn__chip"),
      "data-active": r ? "true" : "false",
      "data-highlight": i ? "true" : "false",
      onClick: s,
      onMouseEnter: () => o(!0),
      onMouseLeave: () => o(!1),
      onFocus: () => c(!0),
      onBlur: () => c(!1),
      children: e
    }
  );
}
function Ir({ items: e, style: r, size: t }) {
  const n = N(t);
  return /* @__PURE__ */ a(
    "div",
    {
      className: g("dmc-radio-btn"),
      "data-dmc-size": n,
      style: m(void 0, r),
      children: e == null ? void 0 : e.map((o) => /* @__PURE__ */ a(
        cr,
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
const ce = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function lr(e) {
  return Object.hasOwn(ce, e) ? e : "span";
}
function Mr({ children: e, variant: r = "span", color: t, size: n, style: o }) {
  const { colors: l } = w(), c = lr(r), { tag: i } = ce[c], s = i, u = N(n), d = m(
    t != null ? { color: t } : { color: l.textPrimary },
    o
  );
  return /* @__PURE__ */ a(
    s,
    {
      className: g("dmc-text"),
      "data-dmc-variant": c,
      "data-dmc-size": u,
      style: d,
      children: e
    }
  );
}
export {
  hr as Box,
  kr as Button,
  br as Container,
  ne as INPUT_NATIVE_TYPE,
  wr as Icon,
  Br as Input,
  xr as LEGACY_M_TOKENS,
  mr as LIGHT_GREY,
  gr as Layout,
  ur as MAST_BLUE,
  yr as Main,
  Ir as RadioBtn,
  Ke as SIZE_KEYS,
  Er as SideDrawer,
  Nr as SideDrawerCloseButton,
  er as SiteModalHeader,
  Ae as THEME_OPTIONS,
  Mr as Text,
  pr as ThemeProvider,
  Tr as ThemeSelect,
  _r as Toggle,
  vr as getFontScale,
  ee as getThemeColors,
  g as joinClass,
  m as mergeStyle,
  qe as resolveIconComponent,
  Ze as resolveIconSrc,
  N as resolveSize,
  Sr as scalePx,
  I as themes,
  fr as tokens,
  w as useTheme
};
