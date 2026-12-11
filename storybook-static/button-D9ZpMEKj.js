import { jsx as f } from "react/jsx-runtime";
import { U as M, S as x } from "./sections--IVGITUJ.js";
import { g as N } from "./iframe-BKayGo9D.js";
const A = {
  primary: { variant: "filled", color: "primary" },
  error: { variant: "filled", color: "error" },
  green: { variant: "filled", color: "success" }
};
function L(e, a) {
  if (e == null)
    return { variant: "filled", color: a };
  const l = A[e];
  return l ? { variant: l.variant, color: l.color } : e === "outline" ? { variant: "outline", color: a } : { variant: e, color: a };
}
function R({
  children: e,
  variant: a = "filled",
  color: l = "primary",
  size: i = "m",
  shape: t = "default",
  block: p = !1,
  flat: v = !1,
  loading: n = !1,
  disabled: y = !1,
  active: u = !1,
  leftSection: o,
  rightSection: s,
  type: b = "button",
  style: T,
  onClick: r,
  className: q,
  ...g
}) {
  const { variant: V, color: w } = L(a, l), d = y || n, m = !e && !!o != !!s, B = m || t === "round", E = (c) => {
    if (d) {
      c.preventDefault();
      return;
    }
    r == null || r(c);
  };
  return /* @__PURE__ */ f(
    M,
    {
      as: "button",
      type: b,
      prefix: "button",
      d: "inline-flex",
      align: "center",
      justify: "center",
      pos: "relative",
      p: B ? 0 : i,
      ...g,
      "data-dmc-size": i,
      "data-color": w,
      className: N(
        "dmc-button",
        `dmc-button--${V}`,
        t !== "default" ? `dmc-button--${t}` : void 0,
        p ? "dmc-button--block" : void 0,
        v ? "dmc-button--flat" : void 0,
        n ? "dmc-button--loading" : void 0,
        u ? "dmc-button--active" : void 0,
        m ? "dmc-button--icon" : void 0,
        q
      ),
      style: T,
      disabled: d,
      "aria-busy": n || void 0,
      "aria-pressed": u || void 0,
      onClick: E,
      children: /* @__PURE__ */ f(
        x,
        {
          row: !0,
          noWrap: !0,
          align: "center",
          justify: "center",
          leftSection: o,
          rightSection: s,
          style: { padding: 0, borderRadius: 0 },
          children: e
        }
      )
    }
  );
}
R.__docgenInfo = { description: "Кнопка на Unstyled и Sections. Цвета и состояния — в button.css, токены `--dmc-button-`.", methods: [], displayName: "Button", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, variant: { required: !1, tsType: { name: "union", raw: 'ButtonVariant | ButtonLegacyVariant | "error"', elements: [{ name: "union", raw: '"filled" | "outline" | "tonal" | "text" | "plain" | "link"', elements: [{ name: "literal", value: '"filled"' }, { name: "literal", value: '"outline"' }, { name: "literal", value: '"tonal"' }, { name: "literal", value: '"text"' }, { name: "literal", value: '"plain"' }, { name: "literal", value: '"link"' }] }, { name: "union", raw: '"primary" | "green"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"green"' }] }, { name: "literal", value: '"error"' }] }, description: "", defaultValue: { value: '"filled"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "error" | "warning" | "secondary" | "success"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }] }, description: "", defaultValue: { value: '"primary"', computed: !1 } }, size: { required: !1, tsType: { name: "union", raw: '"s" | "m" | "l"', elements: [{ name: "literal", value: '"s"' }, { name: "literal", value: '"m"' }, { name: "literal", value: '"l"' }] }, description: "", defaultValue: { value: '"m"', computed: !1 } }, shape: { required: !1, tsType: { name: "union", raw: '"default" | "round" | "rounded" | "square"', elements: [{ name: "literal", value: '"default"' }, { name: "literal", value: '"round"' }, { name: "literal", value: '"rounded"' }, { name: "literal", value: '"square"' }] }, description: "", defaultValue: { value: '"default"', computed: !1 } }, block: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, flat: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, loading: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, disabled: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, active: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, leftSection: { required: !1, tsType: { name: "ReactNode" }, description: "" }, rightSection: { required: !1, tsType: { name: "ReactNode" }, description: "" }, type: { required: !1, tsType: { name: "union", raw: '"button" | "submit" | "reset"', elements: [{ name: "literal", value: '"button"' }, { name: "literal", value: '"submit"' }, { name: "literal", value: '"reset"' }] }, description: "", defaultValue: { value: '"button"', computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, onClick: { required: !1, tsType: { name: "signature", type: "function", raw: "(event: MouseEvent<HTMLButtonElement>) => void", signature: { arguments: [{ type: { name: "MouseEvent", elements: [{ name: "HTMLButtonElement" }], raw: "MouseEvent<HTMLButtonElement>" }, name: "event" }], return: { name: "void" } } }, description: "" } } };
export {
  R as B
};
