import { jsx as i, jsxs as q } from "react/jsx-runtime";
import { U as K } from "./sections--IVGITUJ.js";
import { m, u as T, g as f, k as ne } from "./iframe-BKayGo9D.js";
import { r as P } from "./markup-table-DX0s1nR7.js";
import { useContext as re, createContext as ae, useState as _, useEffect as L, Children as X, isValidElement as M, useRef as ie, useCallback as se, useId as oe } from "react";
import { createPortal as le } from "react-dom";
const de = /* @__PURE__ */ new Set([
  "start",
  "end",
  "center",
  "stretch",
  "between",
  "around",
  "evenly"
]), ue = /* @__PURE__ */ new Set(["start", "end", "center", "stretch"]), ce = {
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly"
};
function me(e) {
  return de.has(e) ? e : "start";
}
function pe(e) {
  return e === "between" || e === "around" || e === "evenly" ? { alignItems: ce[e] } : ue.has(e) ? { align: e } : { align: "stretch" };
}
function fe({
  children: e,
  style: t,
  w: n,
  direction: r = "row",
  justify: a = "start",
  align: s = "stretch",
  gap: o = 10,
  ...l
}) {
  const d = pe(s);
  return /* @__PURE__ */ i(
    K,
    {
      ...l,
      d: "flex",
      wrap: "wrap",
      dir: r === "col" ? "column" : "row",
      justify: me(a),
      align: d.align,
      gap: o,
      w: n ?? "100%",
      c: "primary",
      style: m(
        { boxSizing: "border-box" },
        d.alignItems ? { alignItems: d.alignItems } : void 0,
        t
      ),
      children: e
    }
  );
}
fe.__docgenInfo = { description: "Flex-строка или колонка для группировки контента. Раскладка через Unstyled.", methods: [], displayName: "Container", props: { direction: { required: !1, tsType: { name: "union", raw: '"row" | "col"', elements: [{ name: "literal", value: '"row"' }, { name: "literal", value: '"col"' }] }, description: "", defaultValue: { value: '"row"', computed: !1 } }, justify: { required: !1, tsType: { name: "union", raw: `| "start"\r
| "end"\r
| "center"\r
| "stretch"\r
| "between"\r
| "around"\r
| "evenly"`, elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"stretch"' }, { name: "literal", value: '"between"' }, { name: "literal", value: '"around"' }, { name: "literal", value: '"evenly"' }] }, description: "", defaultValue: { value: '"start"', computed: !1 } }, align: { required: !1, tsType: { name: "union", raw: `| "start"\r
| "end"\r
| "center"\r
| "stretch"\r
| "between"\r
| "around"\r
| "evenly"`, elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"stretch"' }, { name: "literal", value: '"between"' }, { name: "literal", value: '"around"' }, { name: "literal", value: '"evenly"' }] }, description: "", defaultValue: { value: '"stretch"', computed: !1 } }, gap: { required: !1, tsType: { name: 'CSSProperties["gap"]', raw: 'CSSProperties["gap"]' }, description: "", defaultValue: { value: "10", computed: !1 } }, w: { required: !1, tsType: { name: "string" }, description: "" }, children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
function ye(e, { component: t, darkComponent: n }) {
  return e === "dark" && n ? n : t || null;
}
function ge(e, { src: t, darkSrc: n }) {
  return e === "dark" && n || t;
}
function ve({
  src: e,
  darkSrc: t,
  component: n,
  darkComponent: r,
  alt: a = "",
  style: s,
  width: o,
  height: l,
  size: d,
  ...u
}) {
  const { theme: p } = T(), v = P(d), h = ye(p, { component: n, darkComponent: r }), c = o != null || l != null, b = c ? { width: o, height: l, display: "block" } : { width: "var(--dmc-icon-size)", height: "var(--dmc-icon-size)" };
  if (h)
    return /* @__PURE__ */ i(
      h,
      {
        className: f("dmc-icon"),
        "data-dmc-size": c ? void 0 : v,
        style: m(b, s),
        "aria-hidden": a ? void 0 : !0,
        role: a ? "img" : void 0,
        "aria-label": a || void 0,
        ...u
      }
    );
  const S = ge(p, { src: e, darkSrc: t });
  return S ? /* @__PURE__ */ i(
    "img",
    {
      src: S,
      alt: a,
      width: o,
      height: l,
      className: f("dmc-icon"),
      "data-dmc-size": c ? void 0 : v,
      style: m(b, s),
      ...u
    }
  ) : null;
}
ve.__docgenInfo = { description: "Иконка: img (src / darkSrc) или React-компонент (component / darkComponent).", methods: [], displayName: "Icon", props: { component: { required: !1, tsType: { name: "ElementType" }, description: "" }, darkComponent: { required: !1, tsType: { name: "ElementType" }, description: "" }, src: { required: !1, tsType: { name: "string" }, description: "" }, darkSrc: { required: !1, tsType: { name: "string" }, description: "" }, alt: { required: !1, tsType: { name: "string" }, description: "", defaultValue: { value: '""', computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, width: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, height: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, size: { required: !1, tsType: { name: "unknown[number]", raw: "(typeof SIZE_KEYS)[number]" }, description: "" } } };
const Z = ae({ animate: !1 });
function he() {
  return re(Z);
}
const z = {
  display: "flex",
  flexDirection: "column",
  padding: "2% 4%",
  boxSizing: "border-box",
  gap: "10px"
}, $ = "transform 0.6s ease, opacity 0.6s ease", Te = {
  transform: "translateX(100%)",
  opacity: 0.92
}, be = {
  transform: "translateX(0)",
  opacity: 1,
  transition: $
};
function B(e) {
  const [t, n] = _(!e);
  return L(() => {
    if (!e)
      return;
    if (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      n(!0);
      return;
    }
    const a = requestAnimationFrame(() => n(!0));
    return () => cancelAnimationFrame(a);
  }, [e]), e ? t ? be : { ...Te, transition: $ } : null;
}
function V({ children: e, style: t, className: n, ...r }) {
  const { colors: a } = T();
  return /* @__PURE__ */ i(
    "header",
    {
      className: f("dmc-layout-header", n),
      style: m(
        {
          color: a.textPrimary,
          background: a.bgCard
        },
        t
      ),
      ...r,
      children: e
    }
  );
}
V.__DMC_LAYOUT_PART = "header";
function H({ children: e, style: t, className: n, ...r }) {
  const { colors: a } = T();
  return /* @__PURE__ */ i(
    "footer",
    {
      className: f("dmc-layout-footer", n),
      style: m(
        {
          color: a.textPrimary,
          background: a.bgCard
        },
        t
      ),
      ...r,
      children: e
    }
  );
}
H.__DMC_LAYOUT_PART = "footer";
function D({ children: e, style: t, className: n, animate: r, ...a }) {
  const { colors: s } = T(), { animate: o } = he(), d = B(r ?? o);
  return /* @__PURE__ */ i(
    "main",
    {
      className: f("dmc-layout-content", "dmc-ui-layout", n),
      style: m(
        z,
        { color: s.textPrimary },
        d,
        t
      ),
      ...a,
      children: e
    }
  );
}
D.__DMC_LAYOUT_PART = "content";
D.__docgenInfo = { description: "", methods: [], displayName: "LayoutContent", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, animate: { required: !1, tsType: { name: "boolean" }, description: "Переопределяет `animate` с корневого `Layout`." } } };
H.__docgenInfo = { description: "", methods: [], displayName: "LayoutFooter", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
V.__docgenInfo = { description: "", methods: [], displayName: "LayoutHeader", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
const Se = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1200,
  xl: 1600,
  xxl: 1920
};
function we(e) {
  return Se[e];
}
function Y(e) {
  return e.type;
}
function qe(e) {
  return M(e) ? Y(e).__DMC_LAYOUT_PART != null : !1;
}
function _e(e) {
  return M(e) ? Y(e).__DMC_LAYOUT_ROOT === !0 : !1;
}
function xe(e) {
  return X.toArray(e).some((t) => qe(t) || _e(t));
}
function Ne(e) {
  return X.toArray(e).some((t) => M(t) ? Y(t).__DMC_LAYOUT_PART === "sider" : !1);
}
function j(e, t) {
  return e == null ? typeof t == "number" ? `${t}px` : t : typeof e == "number" ? `${e}px` : e;
}
function Ce({
  collapsed: e,
  reverseArrow: t,
  onClick: n
}) {
  const { colors: r } = T(), a = t ? !e : e;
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
          className: f(
            "dmc-layout-sider-trigger-arrow",
            a ? "dmc-layout-sider-trigger-arrow--right" : void 0
          ),
          "aria-hidden": !0
        }
      )
    }
  );
}
function Le(e, t) {
  const [n, r] = _(!1);
  return L(() => {
    if (e == null || typeof window > "u") {
      r(!1);
      return;
    }
    const s = `(max-width: ${we(e) - 1}px)`, o = window.matchMedia(s), l = (u) => {
      r(u), t == null || t(u);
    };
    l(o.matches);
    const d = (u) => {
      l(u.matches);
    };
    return o.addEventListener("change", d), () => o.removeEventListener("change", d);
  }, [e, t]), n;
}
function F({
  children: e,
  width: t = 200,
  collapsedWidth: n = 80,
  collapsible: r = !1,
  collapsed: a,
  defaultCollapsed: s = !1,
  reverseArrow: o = !1,
  theme: l = "dark",
  trigger: d,
  breakpoint: u,
  zeroWidthTriggerStyle: p,
  style: v,
  className: h,
  onCollapse: c,
  onBreakpoint: b,
  ...S
}) {
  const { colors: w } = T(), y = Le(u, b), x = a !== void 0, [I, E] = _(s), g = ie(y), k = x ? a : I, C = y || k;
  L(() => {
    const N = g.current;
    y && !N ? c == null || c(!0, "responsive") : !y && N && !x && (E(s), c == null || c(s, "responsive")), g.current = y;
  }, [y, x, s, c]);
  const Q = se(
    (N, te) => {
      x || E(N), c == null || c(N, te);
    },
    [x, c]
  ), ee = (N) => {
    N.stopPropagation(), !y && Q(!k, "clickTrigger");
  }, W = j(t, 200), O = j(n, 80), A = C && (n === 0 || O === "0px"), R = d === null ? null : d ?? /* @__PURE__ */ i(
    Ce,
    {
      collapsed: C,
      reverseArrow: o,
      onClick: ee
    }
  );
  return /* @__PURE__ */ q(
    "aside",
    {
      className: f(
        "dmc-layout-sider",
        C ? "dmc-layout-sider--collapsed" : void 0,
        o ? "dmc-layout-sider--reverse" : void 0,
        A ? "dmc-layout-sider--zero-width" : void 0,
        h
      ),
      "data-dmc-sider-theme": l,
      "data-collapsed": C ? "true" : "false",
      style: m(
        {
          width: C ? O : W,
          flexBasis: C ? O : W,
          color: w.textPrimary
        },
        v
      ),
      ...S,
      children: [
        /* @__PURE__ */ i("div", { className: "dmc-layout-sider-children", children: e }),
        r && R && !A ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-trigger", children: R }) : null,
        r && R && A ? /* @__PURE__ */ i("div", { className: "dmc-layout-sider-zero-trigger", style: p, children: R }) : null
      ]
    }
  );
}
F.__DMC_LAYOUT_PART = "sider";
F.__docgenInfo = { description: "", methods: [], displayName: "LayoutSider", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, width: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "", defaultValue: { value: "200", computed: !1 } }, collapsedWidth: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "", defaultValue: { value: "80", computed: !1 } }, collapsible: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, collapsed: { required: !1, tsType: { name: "boolean" }, description: "" }, defaultCollapsed: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, reverseArrow: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, theme: { required: !1, tsType: { name: "union", raw: '"light" | "dark"', elements: [{ name: "literal", value: '"light"' }, { name: "literal", value: '"dark"' }] }, description: "", defaultValue: { value: '"dark"', computed: !1 } }, trigger: { required: !1, tsType: { name: "union", raw: "ReactNode | null", elements: [{ name: "ReactNode" }, { name: "null" }] }, description: "" }, breakpoint: { required: !1, tsType: { name: "union", raw: "keyof typeof LAYOUT_BREAKPOINTS", elements: [{ name: "literal", value: "xs" }, { name: "literal", value: "sm" }, { name: "literal", value: "md" }, { name: "literal", value: "lg" }, { name: "literal", value: "xl" }, { name: "literal", value: "xxl" }] }, description: "" }, zeroWidthTriggerStyle: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, onCollapse: { required: !1, tsType: { name: "signature", type: "function", raw: "(collapsed: boolean, type: LayoutSiderCollapseType) => void", signature: { arguments: [{ type: { name: "boolean" }, name: "collapsed" }, { type: { name: "union", raw: '"clickTrigger" | "responsive"', elements: [{ name: "literal", value: '"clickTrigger"' }, { name: "literal", value: '"responsive"' }] }, name: "type" }], return: { name: "void" } } }, description: "" }, onBreakpoint: { required: !1, tsType: { name: "signature", type: "function", raw: "(broken: boolean) => void", signature: { arguments: [{ type: { name: "boolean" }, name: "broken" }], return: { name: "void" } } }, description: "" } } };
const Ee = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100%",
  width: "100%",
  boxSizing: "border-box"
};
function ke({
  children: e,
  outlet: t,
  style: n,
  animate: r = !1,
  className: a,
  ...s
}) {
  const o = B(r), l = t !== void 0 ? t : e;
  return /* @__PURE__ */ i(
    "div",
    {
      className: f("dmc-ui-layout", a),
      style: m(z, o, n),
      ...s,
      children: l
    }
  );
}
function Re({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: a,
  animate: s = !1,
  className: o,
  ...l
}) {
  const d = B(s), u = n !== void 0 ? n : e;
  return /* @__PURE__ */ q("div", { className: f("dmc-ui-layout-shell", o), style: r, ...l, children: [
    /* @__PURE__ */ i("div", { className: "dmc-ui-layout-header", children: t }),
    /* @__PURE__ */ i(
      "div",
      {
        className: "dmc-ui-layout dmc-ui-layout-content",
        style: m(z, d, a),
        children: u
      }
    )
  ] });
}
function Ie({
  children: e,
  style: t,
  animate: n = !1,
  hasSider: r,
  className: a,
  ...s
}) {
  const o = r ?? Ne(e);
  return /* @__PURE__ */ i(Z.Provider, { value: { animate: n }, children: /* @__PURE__ */ i(
    "div",
    {
      className: f("dmc-layout", o ? "dmc-layout--has-sider" : void 0, a),
      style: m(Ee, t),
      ...s,
      children: e
    }
  ) });
}
function U({
  children: e,
  header: t,
  outlet: n,
  style: r,
  contentStyle: a,
  animate: s = !1,
  hasSider: o,
  className: l,
  ...d
}) {
  return t ? /* @__PURE__ */ i(
    Re,
    {
      header: t,
      outlet: n,
      style: r,
      contentStyle: a,
      animate: s,
      className: l,
      ...d,
      children: e
    }
  ) : xe(e) ? /* @__PURE__ */ i(
    Ie,
    {
      animate: s,
      hasSider: o,
      style: r,
      className: l,
      ...d,
      children: e
    }
  ) : /* @__PURE__ */ i(
    ke,
    {
      outlet: n,
      style: r,
      animate: s,
      className: l,
      ...d,
      children: e
    }
  );
}
U.__DMC_LAYOUT_ROOT = !0;
const rt = Object.assign(U, {
  Header: V,
  Sider: F,
  Content: D,
  Footer: H
});
U.__docgenInfo = { description: "Колонка контента страницы / flex-оболочка (antd) с опциональной входной анимацией.", methods: [], displayName: "LayoutComponent", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, header: { required: !1, tsType: { name: "ReactNode" }, description: "Боковая колонка (меню): на десктопе слева, на узком экране сверху. Не путать с `Layout.Header`." }, outlet: { required: !1, tsType: { name: "ReactNode" }, description: "Контент вместо `children` (как React Router `Outlet`)." }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, contentStyle: { required: !1, tsType: { name: "CSSProperties" }, description: "Стили колонки контента при переданном `header`." }, animate: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, hasSider: { required: !1, tsType: { name: "boolean" }, description: "Как antd: горизонтальная раскладка при наличии `Layout.Sider`; иначе вычисляется из `children`." } } };
function Oe({ name: e, active: t, action: n }) {
  const [r, a] = _(!1), [s, o] = _(!1), l = r || s, d = (u) => {
    u.preventDefault(), n == null || n();
  };
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: f("dmc-radio-btn__chip"),
      "data-active": t ? "true" : "false",
      "data-highlight": l ? "true" : "false",
      onClick: d,
      onMouseEnter: () => a(!0),
      onMouseLeave: () => a(!1),
      onFocus: () => o(!0),
      onBlur: () => o(!1),
      children: e
    }
  );
}
function Ae({ items: e, style: t, size: n }) {
  const r = P(n);
  return /* @__PURE__ */ i(
    "div",
    {
      className: f("dmc-radio-btn"),
      "data-dmc-size": r,
      style: m(t),
      children: e == null ? void 0 : e.map((a) => /* @__PURE__ */ i(Oe, { name: a.name, active: a.active, action: a.action }, a.name))
    }
  );
}
Ae.__docgenInfo = { description: "Группа chip-кнопок; выбор и `active` управляются родителем через `items`.", methods: [], displayName: "RadioBtn", props: { items: { required: !1, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  name: string;\r
  active?: boolean;\r
  action?: () => void;\r
}`, signature: { properties: [{ key: "name", value: { name: "string", required: !0 } }, { key: "active", value: { name: "boolean", required: !1 } }, { key: "action", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !1 } }] } }], raw: "RadioBtnItem[]" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, size: { required: !1, tsType: { name: "unknown[number]", raw: "(typeof SIZE_KEYS)[number]" }, description: "" } } };
const Pe = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0
}, Me = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexShrink: 0
}, ze = {
  margin: 0,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.3
};
function G({
  title: e,
  titleId: t,
  toolbar: n,
  toolbarWrap: r = !0,
  style: a
}) {
  const { colors: s } = T(), o = m(ze, { color: s.mastBlue });
  return /* @__PURE__ */ q("header", { style: m(Pe, a), children: [
    /* @__PURE__ */ i("h2", { id: t, style: o, children: e }),
    n ? r ? /* @__PURE__ */ i("div", { style: Me, children: n }) : n : null
  ] });
}
G.__docgenInfo = { description: "", methods: [], displayName: "SiteModalHeader", props: { title: { required: !1, tsType: { name: "ReactNode" }, description: "" }, titleId: { required: !1, tsType: { name: "string" }, description: "" }, toolbar: { required: !1, tsType: { name: "ReactNode" }, description: "" }, toolbarWrap: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "true", computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
const Be = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 36,
  height: 36,
  padding: 0,
  borderRadius: 6,
  cursor: "pointer",
  transition: "border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease"
}, Ve = { outline: "none" };
function He({ onClick: e, title: t = "Закрыть", style: n }) {
  const { colors: r } = T(), [a, s] = _(!1), [o, l] = _(!1), d = a || o;
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      title: t,
      "aria-label": t,
      onClick: e,
      style: m(
        Be,
        {
          border: `1px solid ${r.borderInput}`,
          background: r.bgCard,
          color: r.textMuted
        },
        d && {
          borderColor: r.mainBlue1,
          color: r.mainBlue1,
          backgroundColor: r.focusBg
        },
        o && Ve,
        n
      ),
      onMouseEnter: () => s(!0),
      onMouseLeave: () => s(!1),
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
const De = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  flex: 1,
  minHeight: 0
}, Ye = {
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minHeight: 0,
  gap: 16,
  width: "100%"
}, Fe = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  justifyContent: "flex-end",
  width: "100%",
  marginTop: 16
}, Ue = {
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
function We({
  open: e = !0,
  onClose: t,
  title: n,
  titleId: r,
  toolbar: a,
  headerActions: s,
  children: o,
  footer: l,
  w: d,
  style: u,
  layoutStyle: p,
  rootStyle: v,
  usePortal: h = !0,
  closeOnBackdrop: c = !0
}) {
  const { colors: b } = T(), [S, w] = _(!1);
  if (L(() => {
    if (!e) {
      w(!1);
      return;
    }
    const g = requestAnimationFrame(() => w(!0));
    return () => cancelAnimationFrame(g);
  }, [e]), L(() => {
    if (!e)
      return;
    const g = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = g;
    };
  }, [e]), L(() => {
    if (!e || !t)
      return;
    const g = (k) => {
      k.key === "Escape" && t();
    };
    return window.addEventListener("keydown", g), () => window.removeEventListener("keydown", g);
  }, [e, t]), !e)
    return null;
  const y = (g) => {
    c && t && g.target === g.currentTarget && t();
  }, x = a ?? s, I = {
    transform: S ? "translateX(0)" : "translateX(100%)",
    opacity: S ? 1 : 0.92
  }, E = /* @__PURE__ */ i(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": r,
      onClick: y,
      style: m(
        Ue,
        { background: b.bgCard, color: b.textPrimary },
        I,
        d != null && { width: d },
        v
      ),
      children: /* @__PURE__ */ q(
        "div",
        {
          style: m(De, p),
          onClick: (g) => g.stopPropagation(),
          children: [
            /* @__PURE__ */ q(
              "section",
              {
                style: m(Ye, u),
                "aria-labelledby": r,
                children: [
                  n ? /* @__PURE__ */ i(
                    G,
                    {
                      title: n,
                      titleId: r,
                      toolbar: x
                    }
                  ) : null,
                  o
                ]
              }
            ),
            l ? /* @__PURE__ */ i("div", { style: Fe, children: l }) : null
          ]
        }
      )
    }
  );
  return h ? le(E, document.body) : E;
}
He.__docgenInfo = { description: "", methods: [], displayName: "SideDrawerCloseButton", props: { onClick: { required: !1, tsType: { name: "signature", type: "function", raw: "(event: MouseEvent<HTMLButtonElement>) => void", signature: { arguments: [{ type: { name: "MouseEvent", elements: [{ name: "HTMLButtonElement" }], raw: "MouseEvent<HTMLButtonElement>" }, name: "event" }], return: { name: "void" } } }, description: "" }, title: { required: !1, tsType: { name: "string" }, description: "", defaultValue: { value: '"Закрыть"', computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
We.__docgenInfo = { description: "", methods: [], displayName: "SideDrawer", props: { open: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "true", computed: !1 } }, onClose: { required: !1, tsType: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, description: "" }, title: { required: !1, tsType: { name: "ReactNode" }, description: "" }, titleId: { required: !1, tsType: { name: "string" }, description: "" }, toolbar: { required: !1, tsType: { name: "ReactNode" }, description: "" }, headerActions: { required: !1, tsType: { name: "ReactNode" }, description: "" }, children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, footer: { required: !1, tsType: { name: "ReactNode" }, description: "" }, w: { required: !1, tsType: { name: "string" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, layoutStyle: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, rootStyle: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, usePortal: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "true", computed: !1 } }, closeOnBackdrop: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "true", computed: !1 } } } };
const J = {
  subt: { tag: "span" },
  title: { tag: "span" },
  p: { tag: "p" },
  li: { tag: "li" },
  span: { tag: "span" }
};
function je(e) {
  return Object.hasOwn(J, e) ? e : "span";
}
function Ke({
  children: e,
  variant: t = "span",
  color: n,
  c: r,
  size: a,
  fz: s,
  style: o,
  ...l
}) {
  const d = je(t), { tag: u } = J[d];
  return /* @__PURE__ */ i(
    K,
    {
      as: u,
      ...l,
      className: f("dmc-text"),
      "data-dmc-variant": d,
      c: r ?? n,
      fz: s ?? a,
      style: o,
      children: e
    }
  );
}
Ke.__docgenInfo = { description: "Типографический текст с вариантами оформления.", methods: [], displayName: "Text", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, variant: { required: !1, tsType: { name: "unknown" }, description: "", defaultValue: { value: '"span"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }] }, description: "Синоним `c` — цвет текста (ключевое слово темы или CSS-значение)." }, c: { required: !1, tsType: { name: "union", raw: "Color | (string & {}) | number", elements: [{ name: "union", raw: "keyof typeof COLORS", elements: [{ name: "literal", value: "primary" }, { name: "literal", value: "secondary" }, { name: "literal", value: "success" }, { name: "literal", value: "warning" }, { name: "literal", value: "error" }, { name: "literal", value: "surface" }] }, { name: "unknown" }, { name: "number" }] }, description: "" }, size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "Синоним `fz` — размер шрифта." }, fz: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
const Xe = {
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
function Ze({
  theme: e,
  onThemeChange: t,
  label: n = "Тема",
  options: r = ne,
  disabled: a = !1,
  style: s,
  id: o
}) {
  const l = oe(), { preference: d, setTheme: u, colors: p } = T(), v = e ?? d, h = e !== void 0 && t !== void 0, c = o ?? l, b = (w) => {
    const y = w.target.value;
    if (h) {
      t(y);
      return;
    }
    u(y);
  }, S = m(
    Xe,
    {
      color: p.textPrimary,
      backgroundColor: p.surface,
      borderColor: p.border
    },
    s
  );
  return /* @__PURE__ */ q(
    "label",
    {
      htmlFor: c,
      style: {
        display: "inline-flex",
        flexDirection: "column",
        gap: 4,
        color: p.textPrimary,
        fontSize: 13
      },
      children: [
        n ? /* @__PURE__ */ i("span", { style: { fontSize: 12, color: p.textSecondary }, children: n }) : null,
        /* @__PURE__ */ i(
          "select",
          {
            id: c,
            value: v,
            onChange: b,
            disabled: a,
            "aria-label": n || "Выбор темы",
            style: S,
            children: r.map(({ value: w, label: y }) => /* @__PURE__ */ i("option", { value: w, children: y }, w))
          }
        )
      ]
    }
  );
}
Ze.__docgenInfo = { description: "", methods: [], displayName: "ThemeSelect", props: { theme: { required: !1, tsType: { name: "union", raw: 'ThemeName | "system"', elements: [{ name: "union", raw: '"light" | "dark" | "gray"', elements: [{ name: "literal", value: '"light"' }, { name: "literal", value: '"dark"' }, { name: "literal", value: '"gray"' }] }, { name: "literal", value: '"system"' }] }, description: "" }, onThemeChange: { required: !1, tsType: { name: "signature", type: "function", raw: "(theme: ThemeChoice) => void", signature: { arguments: [{ type: { name: "union", raw: 'ThemeName | "system"', elements: [{ name: "union", raw: '"light" | "dark" | "gray"', elements: [{ name: "literal", value: '"light"' }, { name: "literal", value: '"dark"' }, { name: "literal", value: '"gray"' }] }, { name: "literal", value: '"system"' }] }, name: "theme" }], return: { name: "void" } } }, description: "" }, label: { required: !1, tsType: { name: "string" }, description: "", defaultValue: { value: '"Тема"', computed: !1 } }, options: { required: !1, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  value: ThemeChoice;\r
  label: string;\r
}`, signature: { properties: [{ key: "value", value: { name: "union", raw: 'ThemeName | "system"', elements: [{ name: "union", raw: '"light" | "dark" | "gray"', elements: [{ name: "literal", value: '"light"' }, { name: "literal", value: '"dark"' }, { name: "literal", value: '"gray"' }] }, { name: "literal", value: '"system"' }], required: !0 } }, { key: "label", value: { name: "string", required: !0 } }] } }], raw: "ThemeOption[]" }, description: "", defaultValue: { value: `[\r
  { value: "system", label: "Системная" },\r
  { value: "light", label: "Светлая" },\r
  { value: "dark", label: "Тёмная" },\r
  { value: "gray", label: "Серая" },\r
]`, computed: !1 } }, disabled: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, id: { required: !1, tsType: { name: "string" }, description: "" } } };
function $e({
  active: e,
  label: t,
  variant: n = "switch",
  onClick: r,
  onChange: a,
  style: s,
  size: o,
  disabled: l = !1,
  ariaLabel: d,
  trackStartIcon: u,
  trackEndIcon: p
}) {
  const v = P(o);
  if (n === "text")
    return t ? /* @__PURE__ */ i("span", { className: f("dmc-toggle", "dmc-toggle--text"), "data-dmc-size": v, style: s, children: /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) }) : null;
  const h = (c) => {
    c.preventDefault(), !l && (r == null || r(c), a == null || a(!e));
  };
  return /* @__PURE__ */ q(
    "button",
    {
      type: "button",
      className: f("dmc-toggle"),
      "data-dmc-size": v,
      "data-active": e ? "true" : "false",
      "data-disabled": l ? "true" : "false",
      style: m(s),
      onClick: h,
      "aria-pressed": !!e,
      "aria-label": d || (t ? void 0 : "Переключатель"),
      disabled: l,
      children: [
        /* @__PURE__ */ q("span", { className: "dmc-toggle__track", "aria-hidden": "true", children: [
          u || p ? /* @__PURE__ */ q("span", { className: "dmc-toggle__track-icons", children: [
            /* @__PURE__ */ i("span", { className: "dmc-toggle__track-icon", children: u }),
            /* @__PURE__ */ i("span", { className: "dmc-toggle__track-icon", children: p })
          ] }) : null,
          /* @__PURE__ */ i("span", { className: "dmc-toggle__knob" })
        ] }),
        t ? /* @__PURE__ */ i("span", { className: "dmc-toggle__label", children: t }) : null
      ]
    }
  );
}
$e.__docgenInfo = { description: "", methods: [], displayName: "Toggle", props: { active: { required: !1, tsType: { name: "boolean" }, description: "" }, label: { required: !1, tsType: { name: "ReactNode" }, description: "" }, variant: { required: !1, tsType: { name: "union", raw: '"switch" | "text"', elements: [{ name: "literal", value: '"switch"' }, { name: "literal", value: '"text"' }] }, description: "", defaultValue: { value: '"switch"', computed: !1 } }, onClick: { required: !1, tsType: { name: "signature", type: "function", raw: "(event: MouseEvent<HTMLButtonElement>) => void", signature: { arguments: [{ type: { name: "MouseEvent", elements: [{ name: "HTMLButtonElement" }], raw: "MouseEvent<HTMLButtonElement>" }, name: "event" }], return: { name: "void" } } }, description: "" }, onChange: { required: !1, tsType: { name: "signature", type: "function", raw: "(active: boolean) => void", signature: { arguments: [{ type: { name: "boolean" }, name: "active" }], return: { name: "void" } } }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, size: { required: !1, tsType: { name: "unknown[number]", raw: "(typeof SIZE_KEYS)[number]" }, description: "" }, disabled: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, ariaLabel: { required: !1, tsType: { name: "string" }, description: "" }, trackStartIcon: { required: !1, tsType: { name: "ReactNode" }, description: "" }, trackEndIcon: { required: !1, tsType: { name: "ReactNode" }, description: "" } } };
export {
  fe as C,
  ve as I,
  rt as L,
  Ae as R,
  We as S,
  Ze as T,
  He as a,
  Ke as b,
  $e as c
};
