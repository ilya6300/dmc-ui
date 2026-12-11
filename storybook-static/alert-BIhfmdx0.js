import { jsxs as p, jsx as e } from "react/jsx-runtime";
import { useCallback as C } from "react";
import { e as x, F as A, m as B, g as F, S as I, h as M } from "./iframe-BKayGo9D.js";
function j({
  onClick: a,
  label: l
}) {
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: "dmc-alert__close-btn",
      "aria-label": l,
      title: l,
      onClick: a,
      children: /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ e(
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
function D({
  title: a,
  children: l,
  color: s = "primary",
  variant: f = "tonal",
  icon: i,
  showIcon: v,
  action: n,
  banner: o = !1,
  closable: y = !1,
  onClose: r,
  onClick: d,
  life: h,
  sticky: g = !1,
  loading: b = !1,
  pauseOnHover: _ = !1,
  showProgress: T = !1,
  style: q
}) {
  const N = C(() => {
    r == null || r();
  }, [r]), { visible: k, dismiss: w, progressRatio: V, handlePause: P, handleResume: S, showProgressBar: u } = x({
    life: h,
    sticky: g,
    pauseOnHover: _,
    showProgress: T,
    onDismiss: N
  });
  if (!k)
    return null;
  const R = v ?? !!o, c = l ?? null, m = b ? /* @__PURE__ */ e(I, { size: 18, thickness: 4 }) : i || (R ? /* @__PURE__ */ e(M, { color: s }) : null);
  return /* @__PURE__ */ p(
    "div",
    {
      role: "alert",
      "aria-live": "polite",
      "aria-atomic": "true",
      className: F(
        "dmc-alert",
        o ? "dmc-alert--banner" : void 0,
        u ? "dmc-alert--with-progress" : void 0
      ),
      "data-color": s,
      "data-variant": f,
      style: B(q, d ? { cursor: "pointer" } : void 0),
      onClick: d,
      onMouseEnter: P,
      onMouseLeave: S,
      children: [
        m ? /* @__PURE__ */ e("div", { className: "dmc-alert__icon", children: m }) : null,
        /* @__PURE__ */ p("div", { className: "dmc-alert__body", children: [
          a ? /* @__PURE__ */ e("div", { className: "dmc-alert__title", children: a }) : null,
          c ? /* @__PURE__ */ e("div", { className: "dmc-alert__description", children: c }) : null,
          n ? /* @__PURE__ */ e(
            "div",
            {
              className: "dmc-alert__action",
              onClick: (t) => {
                t.stopPropagation();
              },
              children: n
            }
          ) : null
        ] }),
        y ? /* @__PURE__ */ e(
          "div",
          {
            className: "dmc-alert__close",
            onClick: (t) => {
              t.stopPropagation();
            },
            children: /* @__PURE__ */ e(j, { label: "Закрыть", onClick: () => w() })
          }
        ) : null,
        u ? /* @__PURE__ */ e(
          A,
          {
            ratio: V,
            color: s,
            trackClassName: "dmc-alert__progress-track",
            barClassName: "dmc-alert__progress-bar"
          }
        ) : null
      ]
    }
  );
}
D.__docgenInfo = { description: "Блок обратной связи на странице (не toast).", methods: [], displayName: "Alert", props: { title: { required: !1, tsType: { name: "ReactNode" }, description: "" }, children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "", defaultValue: { value: '"primary"', computed: !1 } }, variant: { required: !1, tsType: { name: "union", raw: '"tonal" | "outline" | "filled"', elements: [{ name: "literal", value: '"tonal"' }, { name: "literal", value: '"outline"' }, { name: "literal", value: '"filled"' }] }, description: "", defaultValue: { value: '"tonal"', computed: !1 } }, icon: { required: !1, tsType: { name: "ReactNode" }, description: "" }, showIcon: { required: !1, tsType: { name: "boolean" }, description: "" }, action: { required: !1, tsType: { name: "ReactNode" }, description: "" }, banner: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, closable: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, onClose: { required: !1, tsType: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, description: "" }, onClick: { required: !1, tsType: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, description: "" }, life: { required: !1, tsType: { name: "number" }, description: "" }, sticky: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, loading: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, pauseOnHover: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, showProgress: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" } } };
export {
  D as A
};
