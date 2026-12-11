import { jsxs as t, jsx as e } from "react/jsx-runtime";
import { g as V } from "./iframe-BKayGo9D.js";
import { useId as $ } from "react";
function N(r) {
  const a = Number.parseFloat(String(r ?? 0));
  return Number.isFinite(a) ? Math.max(0, Math.min(100, a)) : 0;
}
function x({
  children: r,
  className: a,
  value: c,
  buffer: u,
  color: n,
  label: y = !1,
  stripe: i = !1,
  animation: m = !1,
  indeterminate: s = !1,
  thickness: p = 4,
  reverse: b = !1,
  border: T = !1,
  style: f
}) {
  const l = N(c), o = N(u);
  return /* @__PURE__ */ t(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": s ? void 0 : l,
      className: V(
        "dmc-progress-bar",
        n ? `dmc-progress-bar--${n}` : void 0,
        !s && i ? "dmc-progress-bar--stripe" : void 0,
        !s && m ? "dmc-progress-bar--animation" : void 0,
        s ? "dmc-progress-bar--indeterminate" : void 0,
        b ? "dmc-progress-bar--reverse" : void 0,
        T ? "dmc-progress-bar--border" : void 0,
        a
      ),
      style: { height: p, ...f },
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "dmc-progress-bar__track",
            style: {
              width: u != null && !s ? `${o}%` : void 0
            }
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            className: "dmc-progress-bar__value",
            style: {
              width: c != null && !s ? `${l}%` : void 0
            }
          }
        ),
        !s && r ? /* @__PURE__ */ e("div", { className: "dmc-progress-bar__label", children: r }) : null,
        !s && !r && y ? /* @__PURE__ */ t("div", { className: "dmc-progress-bar__label", children: [
          l,
          "%"
        ] }) : null
      ]
    }
  );
}
x.__docgenInfo = { description: "Линейный индикатор прогресса.", methods: [], displayName: "ProgressBar", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" }, value: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, buffer: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning" | "gradient"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }, { name: "literal", value: '"gradient"' }] }, description: "" }, label: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, stripe: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, animation: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, indeterminate: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, thickness: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "", defaultValue: { value: "4", computed: !1 } }, reverse: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, border: { required: !1, tsType: { name: "boolean" }, description: "Рамка вокруг полосы (прямоугольная).", defaultValue: { value: "false", computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
function _(r) {
  const a = Number.parseFloat(String(r ?? 0));
  return Number.isFinite(a) ? Math.max(0, Math.min(100, a)) : 0;
}
function P({
  children: r,
  className: a,
  value: c,
  buffer: u,
  color: n,
  label: y = !1,
  indeterminate: i = !1,
  size: m = 128,
  thickness: s = 5,
  reverse: p = !1,
  border: b = !1,
  style: T
}) {
  const f = $().replace(/:/g, ""), l = m > 0 ? m : 128, o = s > 0 ? s : 5, v = l / 2 - o / 2, g = 2 * Math.PI * v, q = _(c), k = _(u), C = (100 - q) / 100 * g, S = (100 - k) / 100 * g, d = v / (1 - o / l) * 2, h = o / l * d, w = p ? "-" : "";
  return /* @__PURE__ */ t(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": i ? void 0 : q,
      style: { width: d, height: d, ...T },
      className: V(
        "dmc-progress-circular",
        n ? `dmc-progress-circular--${n}` : void 0,
        i ? "dmc-progress-circular--indeterminate" : void 0,
        p ? "dmc-progress-circular--reverse" : void 0,
        b ? "dmc-progress-circular--border" : void 0,
        a
      ),
      children: [
        /* @__PURE__ */ t(
          "svg",
          {
            style: { transform: "rotate(-90deg)" },
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: `0 0 ${d} ${d}`,
            children: [
              /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ t("linearGradient", { id: f || "dmc-progress-gradient", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "var(--dmc-color-primary)" }),
                /* @__PURE__ */ e("stop", { offset: "25%", stopColor: "var(--dmc-color-secondary)" }),
                /* @__PURE__ */ e("stop", { offset: "50%", stopColor: "var(--dmc-color-success)" }),
                /* @__PURE__ */ e("stop", { offset: "75%", stopColor: "var(--dmc-color-warning)" }),
                /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "var(--dmc-color-error)" })
              ] }) }),
              /* @__PURE__ */ e(
                "circle",
                {
                  className: "dmc-progress-circular__underlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: v,
                  strokeWidth: h,
                  strokeDasharray: g,
                  strokeDashoffset: w + (i ? 0 : S)
                }
              ),
              /* @__PURE__ */ e(
                "circle",
                {
                  className: "dmc-progress-circular__overlay",
                  fill: "transparent",
                  cx: "50%",
                  cy: "50%",
                  r: v,
                  strokeWidth: h,
                  strokeDasharray: g,
                  strokeDashoffset: w + C,
                  style: n === "gradient" ? { stroke: `url(#${f || "dmc-progress-gradient"})` } : void 0
                }
              )
            ]
          }
        ),
        r ? /* @__PURE__ */ e("div", { className: "dmc-progress-circular__label", children: r }) : null,
        !i && !r && y ? /* @__PURE__ */ t("div", { className: "dmc-progress-circular__label", children: [
          q,
          "%"
        ] }) : null
      ]
    }
  );
}
P.__docgenInfo = { description: "Круговой индикатор прогресса.", methods: [], displayName: "ProgressCircle", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" }, value: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, buffer: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning" | "gradient"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }, { name: "literal", value: '"gradient"' }] }, description: "" }, label: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, indeterminate: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, size: { required: !1, tsType: { name: "number" }, description: "", defaultValue: { value: "128", computed: !1 } }, thickness: { required: !1, tsType: { name: "number" }, description: "", defaultValue: { value: "5", computed: !1 } }, reverse: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, border: { required: !1, tsType: { name: "boolean" }, description: "Рамка вокруг круга (круглая).", defaultValue: { value: "false", computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
function z({ type: r = "bar", ...a }) {
  return r === "circle" ? /* @__PURE__ */ e(P, { ...a }) : /* @__PURE__ */ e(x, { ...a });
}
z.__docgenInfo = { description: "Индикатор прогресса: линейный (`bar`) или круговой (`circle`).", methods: [], displayName: "Progress", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" }, value: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, buffer: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning" | "gradient"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }, { name: "literal", value: '"gradient"' }] }, description: "" }, label: { required: !1, tsType: { name: "boolean" }, description: "" }, stripe: { required: !1, tsType: { name: "boolean" }, description: "" }, animation: { required: !1, tsType: { name: "boolean" }, description: "" }, indeterminate: { required: !1, tsType: { name: "boolean" }, description: "" }, thickness: { required: !1, tsType: { name: "number" }, description: "" }, reverse: { required: !1, tsType: { name: "boolean" }, description: "" }, border: { required: !1, tsType: { name: "boolean" }, description: "Рамка вокруг полосы (прямоугольная)." }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, size: { required: !1, tsType: { name: "number" }, description: "" }, type: { required: !1, tsType: { name: "union", raw: '"bar" | "circle"', elements: [{ name: "literal", value: '"bar"' }, { name: "literal", value: '"circle"' }] }, description: "", defaultValue: { value: '"bar"', computed: !1 } } } };
export {
  z as P,
  x as a,
  P as b
};
