import { jsxs as f, jsx as i, Fragment as pn } from "react/jsx-runtime";
import { Children as Yn, isValidElement as Gn, useId as Xn, useRef as Ba, useState as N, useEffect as tn, useLayoutEffect as Nn, useMemo as Na, Fragment as Jn } from "react";
import { m as Ia, g as I, u as xn } from "./iframe-BKayGo9D.js";
import { B as Pe } from "./button-D9ZpMEKj.js";
import { U as ln, S as Zn } from "./sections--IVGITUJ.js";
import { r as Qn, M as b } from "./markup-table-DX0s1nR7.js";
import { createPortal as er } from "react-dom";
function Cn({
  children: a,
  style: t,
  title: n,
  w: l,
  shadow: u = 12,
  as: d = "div",
  ...s
}) {
  return /* @__PURE__ */ f(
    ln,
    {
      ...s,
      as: d,
      d: "flex",
      dir: "column",
      justify: "start",
      gap: 10,
      p: 24,
      w: l ?? "100%",
      bg: "surface",
      c: "var(--dmc-color-text-primary)",
      bd: "1px solid var(--dmc-color-border)",
      style: Ia(
        {
          boxSizing: "border-box",
          borderRadius: 12,
          boxShadow: u === 0 ? "none" : `0 4px ${u}px var(--dmc-card-shadow-color)`
        },
        t
      ),
      children: [
        n ? /* @__PURE__ */ i(ln, { as: "span", fz: 16, c: "secondary", style: { fontWeight: 600 }, children: n }) : null,
        a
      ]
    }
  );
}
Cn.__docgenInfo = { description: "Карточка контента. Раскладка через Unstyled, тема — CSS-переменные.", methods: [], displayName: "Box", props: { children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, title: { required: !1, tsType: { name: "ReactNode" }, description: "" }, w: { required: !1, tsType: { name: "string" }, description: "" }, shadow: { required: !1, tsType: { name: "number" }, description: "", defaultValue: { value: "12", computed: !1 } }, as: { required: !1, tsType: { name: "ElementType" }, description: "", defaultValue: { value: '"div"', computed: !1 } } } };
const Tn = {
  xs: "36em",
  s: "48em",
  m: "62em",
  l: "75em",
  xl: "88em"
};
function ar(a) {
  return `(max-width: ${a in Tn ? Tn[a] : a})`;
}
function Ue(a, t) {
  return typeof a == "string" || typeof a == "number" ? String(a) : t;
}
function Ca(a, t) {
  const n = a[t];
  return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
}
function dn(a) {
  return !!a && !a.startsWith(".");
}
function mn(a, t) {
  return {
    field: a.field,
    header: a.header ?? a.field,
    source: a,
    segmentId: t
  };
}
function nr(a) {
  return Rn(a).flatMap((t) => t.leaves);
}
function Rn(a) {
  const t = [];
  return a.forEach((n, l) => {
    const u = n.nested.filter((s) => dn(s.field)), d = n.nested.filter((s) => !dn(s.field));
    if (u.length > 0) {
      const s = n.field ?? `group:${l}:${Ue(n.header, String(l))}`;
      t.push({
        id: s,
        kind: "group",
        header: n.header ?? "",
        source: n,
        leaves: u.map((p) => mn(p, s)),
        subheaders: []
      });
      return;
    }
    if (n.field && d.length > 0) {
      t.push({
        id: n.field,
        kind: "split",
        header: n.header ?? n.field,
        source: n,
        leaves: [mn(n, n.field)],
        subheaders: d.map((s) => s.header ?? s.field ?? "")
      });
      return;
    }
    dn(n.field) && t.push({
      id: n.field,
      kind: "leaf",
      header: n.header ?? n.field,
      source: n,
      leaves: [mn(n, n.field)],
      subheaders: []
    });
  }), t;
}
function rn(a) {
  return a.kind === "split" ? Math.max(1, a.subheaders.length) : Math.max(1, a.leaves.length);
}
function wn(a, t, n) {
  const l = new Map(a.map((s) => [s.id, s])), u = t.filter((s) => l.has(s)), d = a.map((s) => s.id).filter((s) => !u.includes(s));
  return [...u, ...d].map((s) => {
    const p = l.get(s);
    return p.kind !== "group" ? p : { ...p, leaves: tr(p.leaves, n) };
  });
}
function rr(a, t) {
  return a.flatMap((n) => {
    var u;
    if (n.kind === "split") {
      const d = (u = n.leaves[0]) == null ? void 0 : u.field;
      return !d || t.includes(d) ? [] : [n];
    }
    const l = n.leaves.filter((d) => !t.includes(d.field));
    return l.length === 0 ? [] : [{ ...n, leaves: l }];
  });
}
function tr(a, t) {
  const n = new Map(a.map((d) => [d.field, d])), l = t.filter((d) => n.has(d)), u = a.map((d) => d.field).filter((d) => !l.includes(d));
  return [...l, ...u].map((d) => n.get(d));
}
function lr(a, t) {
  const n = a.filter((s) => s.source.actions), l = n.filter((s) => (s.source.actionsAt ?? t) === "start"), u = n.filter((s) => (s.source.actionsAt ?? t) === "end");
  return { dataLeaves: a.filter((s) => !s.source.actions), actionLeavesStart: l, actionLeavesEnd: u };
}
function An(a) {
  return a.flatMap((t) => {
    const n = t.leaves.filter((l) => !l.source.actions);
    return n.length === 0 ? [] : [{ ...t, leaves: n }];
  });
}
function ir(a) {
  return An(a).reduce((t, n) => t + rn(n), 0);
}
const Pn = 80;
function ur(a, t, n, l = Pn) {
  const u = a - l, d = t - l, s = Math.max(-u, Math.min(n, d));
  return {
    width: a + s,
    nextWidth: t - s
  };
}
const _n = "dmc-data-table-column";
function gn(a) {
  return null;
}
gn.displayName = _n;
function Mn(a) {
  const t = [];
  return Yn.forEach(a, (n) => {
    if (!Gn(n) || n.type.displayName !== _n && n.type !== gn) return;
    const u = n.props;
    t.push({ ...u, nested: Mn(u.children) });
  }), t;
}
function kn(a) {
  return /[",\n;]/.test(a) ? `"${a.replace(/"/g, '""')}"` : a;
}
function or(a, t) {
  const n = t.map((u) => kn(Ue(u.header, u.field))).join(","), l = a.map((u) => t.map((d) => kn(Ca(u, d.field))).join(","));
  return [n, ...l].join(`
`);
}
function an(a) {
  return a && Sn(a) ? { op: a.op, value: String(a.value) } : { op: "eq", value: "" };
}
function Sn(a) {
  return !a || Array.isArray(a) || typeof a != "object" || !("op" in a) ? !1 : a.op === "gt" || a.op === "lt" || a.op === "gte" || a.op === "lte" || a.op === "eq";
}
function sr(a) {
  return a == null ? !0 : typeof a == "string" ? a.trim() === "" : Array.isArray(a) ? a.length === 0 : "op" in a && "value" in a ? String(a.value).trim() === "" : Object.keys(a).length === 0;
}
function dr(a, t, n, l) {
  var d, s;
  if (n.onFilter) return n.onFilter(l, t);
  const u = ((d = n.filter) == null ? void 0 : d.type) ?? "search";
  if (u === "search" || typeof l == "string") {
    const p = typeof l == "string" ? l.trim() : "";
    return (((s = n.filter) == null ? void 0 : s.type) === "search" ? n.filter.operator ?? "contains" : "contains") === "equals" ? a === p : a.toLowerCase().includes(p.toLowerCase());
  }
  if (u === "compare" && Sn(l)) {
    const p = Number(a), k = Number(l.value);
    if (!Number.isFinite(p) || !Number.isFinite(k)) return !1;
    switch (l.op) {
      case "gt":
        return p > k;
      case "lt":
        return p < k;
      case "gte":
        return p >= k;
      case "lte":
        return p <= k;
      case "eq":
        return p === k;
      default:
        return l.op;
    }
  }
  if (u === "select" && Array.isArray(l)) {
    const p = t[n.field ?? ""];
    return l.some((k) => k === p || String(k) === a);
  }
  return !0;
}
function mr(a, t, n) {
  const l = t.filter((u) => {
    if (!u.field) return !1;
    const d = n[u.field];
    return d != null && !sr(d);
  });
  return l.length === 0 ? a : a.filter(
    (u) => l.every(
      (d) => dr(Ca(u.row, d.field), u.row, d, n[d.field])
    )
  );
}
function cn(a, t, n = 0) {
  if (t.length === 0)
    return a.map((s) => ({
      data: s.row,
      index: s.index,
      isParent: !1,
      isChildren: n > 0,
      nodes: [],
      groupLevel: n,
      expandKey: String(s.index)
    }));
  const [l, ...u] = t, d = /* @__PURE__ */ new Map();
  for (const s of a) {
    const p = Ca(s.row, l), k = d.get(p);
    k ? k.push(s) : d.set(p, [s]);
  }
  return [...d.entries()].map(([s, p]) => ({
    data: p[0].row,
    index: `g:${l}:${s}`,
    isParent: !0,
    isChildren: n > 0,
    nodes: cn(p, u, n + 1),
    groupLevel: n,
    expandKey: `${l}:${s}`,
    label: s
  }));
}
function xa(a) {
  return a.flatMap((t) => t.isParent ? xa(t.nodes) : [t]);
}
function pr(a, t, n = "default") {
  if (n === "unified") return "nested-table";
  if (!a) return "inline";
  const l = t.find((u) => u.field === a);
  return l != null && l.source.group && l.source.grouped ? "nested-table" : "inline";
}
const cr = 16;
function br(a) {
  return { level: Math.max(0, a) };
}
function gr(a, t) {
  return a <= 0 || t < 0 ? 0 : Math.max(0, a - t);
}
function yr(a, t) {
  const n = gr(a, t);
  return n > 0 ? 8 + n * cr : 0;
}
function vr(a, t, n) {
  const l = n > 0 ? n : a.length || 1, u = Math.max(0, t - 1) * l;
  return a.slice(u, u + l);
}
function fr(a, t, n, l) {
  const u = Math.max(0, Math.floor(t / l) - 2), d = Math.ceil(n / l) + 4, s = a.slice(u, u + d);
  return {
    items: s,
    padTop: u * l,
    padBottom: Math.max(0, (a.length - u - s.length) * l)
  };
}
function Tr(a, t) {
  const n = Number(a), l = Number(t);
  return a !== "" && t !== "" && Number.isFinite(n) && Number.isFinite(l) ? n - l : a.localeCompare(t, "ru");
}
function wr(a, t) {
  if (t.length === 0) return a;
  const n = [...a];
  return n.sort((l, u) => {
    for (const d of t) {
      const s = Tr(Ca(l.row, d.key), Ca(u.row, d.key));
      if (s !== 0) return d.descending ? -s : s;
    }
    return 0;
  }), n;
}
function kr(a, t, n) {
  const l = a.findIndex((d) => d.key === t);
  if (l < 0) {
    const d = { key: t, descending: !1 };
    return n ? [...a, d] : [d];
  }
  if (!a[l].descending) {
    const d = { key: t, descending: !0 };
    return n ? a.map((s, p) => p === l ? d : s) : [d];
  }
  return n ? a.filter((d, s) => s !== l) : [];
}
const En = {
  text: "text",
  number: "number",
  key: "number"
}, qr = {
  text: { minWidth: 132, maxWidth: 500 },
  number: { minWidth: 80, maxWidth: 120 },
  key: { minWidth: 80, maxWidth: 120 }
}, hr = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"]
];
function Dr(a) {
  return Object.hasOwn(En, a) ? a : "text";
}
function qn(a) {
  return {
    target: { value: a },
    currentTarget: { value: a }
  };
}
function hn(a, t = 0) {
  const n = typeof a == "number" ? a : Number(a);
  return Number.isFinite(n) ? n : t;
}
function Nr(a, t, n) {
  let l = a;
  return t != null && Number.isFinite(t) && (l = Math.max(t, l)), n != null && Number.isFinite(n) && (l = Math.min(n, l)), l;
}
function xr(a, t) {
  var l;
  if (!Number.isFinite(t) || t <= 0)
    return String(a);
  const n = String(t).includes(".") ? ((l = String(t).split(".")[1]) == null ? void 0 : l.length) ?? 0 : 0;
  return n > 0 ? a.toFixed(n) : String(Math.round(a));
}
function Dn({ digit: a, disabled: t, onPress: n, wide: l }) {
  const [u, d] = N(!1), s = () => d(!1);
  return /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: I("dmc-input__keypad-btn", l ? "dmc-input__keypad-btn--wide" : void 0),
      "data-pressed": u && !t ? "true" : "false",
      disabled: t,
      "aria-label": `Цифра ${a}`,
      onMouseDown: (p) => {
        t || p.preventDefault();
      },
      onPointerDown: (p) => {
        t || (p.preventDefault(), d(!0));
      },
      onPointerUp: s,
      onPointerLeave: s,
      onPointerCancel: s,
      onBlur: s,
      onClick: (p) => {
        t || n(a), p.currentTarget.blur();
      },
      children: a
    }
  );
}
const Cr = 4, Rr = 180;
function Ar({ disabled: a, onDigit: t, placement: n = "bottom" }) {
  return /* @__PURE__ */ f(
    "div",
    {
      className: I(
        "dmc-input__keypad",
        n === "top" ? "dmc-input__keypad--above" : void 0
      ),
      "data-placement": n,
      role: "group",
      "aria-label": "Цифровая клавиатура",
      children: [
        hr.flatMap(
          (l, u) => l.map((d) => /* @__PURE__ */ i(
            Dn,
            {
              digit: d,
              disabled: a,
              onPress: t
            },
            `${u}-${d}`
          ))
        ),
        /* @__PURE__ */ i(Dn, { digit: "0", disabled: a, onPress: t, wide: !0 })
      ]
    }
  );
}
function Pr(a) {
  const t = a.getBoundingClientRect(), n = a.querySelector(".dmc-input__keypad"), l = n instanceof HTMLElement && n.getBoundingClientRect().height > 0 ? n.getBoundingClientRect().height : Rr;
  return window.innerHeight - t.bottom >= l + Cr ? "bottom" : "top";
}
function bn({
  type: a = "text",
  label: t,
  value: n,
  defaultValue: l,
  onChange: u,
  placeholder: d = " ",
  disabled: s = !1,
  readOnly: p = !1,
  required: k = !1,
  name: _,
  id: _e,
  style: ce,
  inputStyle: Ye,
  className: x,
  size: Me,
  min: j = 0,
  max: F,
  step: ee = 1,
  wheel: ae = !1,
  error: ne = !1,
  msg: be,
  hint: ge,
  hideHint: se = !1,
  hideMessage: c = !1,
  leftSection: H,
  rightSection: Se,
  before: $,
  after: ye,
  color: z,
  outline: Ra = !1,
  filled: M = !1,
  underlined: ve = !1,
  square: V = !1,
  stackLabel: Ge = !1,
  dense: la = !1,
  "aria-label": fe
}) {
  const Ee = Xn(), re = _e ?? Ee, Y = Ba(null), ia = Ba(null), [W, Te] = N(!1), [Fe, je] = N("bottom"), ua = Qn(Me), L = Dr(a), Xe = En[L], te = qr[L], G = n !== void 0, [Le, y] = N(l ?? ""), le = G ? n ?? "" : Le, C = String(le), Ke = C.length > 0, S = !!t && (Ge || W || Ke), O = !!(ne && be), oa = !!ge && !se && !O, Aa = !c && (O || !!(ge && !se)), Je = `${re}-error`, K = `${re}-hint`, we = [oa ? K : null, O ? Je : null].filter(Boolean).join(" ") || void 0, X = s || p, sa = (E) => {
    G || y(E.target.value), u == null || u(E);
  }, de = (E) => {
    G || y(E), u == null || u(qn(E));
  }, Pa = (E) => {
    X || de(`${C}${E}`);
  }, Ve = j == null || j === "" ? void 0 : Number(j), da = F == null || F === "" ? void 0 : Number(F), ke = Number.isFinite(ee) && ee > 0 ? ee : 1, ma = ae && !X && (L === "number" || L === "key"), pa = Ba({
    enabled: ma,
    focused: W,
    currentValue: le,
    stepValue: ke,
    minBound: Ve,
    maxBound: da,
    isControlled: G,
    onChange: u
  });
  pa.current = {
    enabled: ma,
    focused: W,
    currentValue: le,
    stepValue: ke,
    minBound: Ve,
    maxBound: da,
    isControlled: G,
    onChange: u
  }, tn(() => {
    const E = Y.current;
    if (!E || !ae)
      return;
    const J = (qe) => {
      var pe;
      const A = pa.current;
      if (!A.enabled || !A.focused)
        return;
      qe.preventDefault();
      const he = qe.deltaY < 0 ? 1 : qe.deltaY > 0 ? -1 : 0;
      if (he === 0)
        return;
      const Be = hn(A.currentValue, hn(A.minBound ?? 0)), Ma = Nr(Be + he * A.stepValue, A.minBound, A.maxBound), ie = xr(Ma, A.stepValue);
      A.isControlled || y(ie), (pe = A.onChange) == null || pe.call(A, qn(ie));
    };
    return E.addEventListener("wheel", J, { passive: !1 }), () => {
      E.removeEventListener("wheel", J);
    };
  }, [ae]);
  const Ze = Xe === "number" ? {
    min: j,
    step: ke,
    ...F != null ? { max: F } : {}
  } : {}, ca = I(
    "dmc-input",
    z ? `dmc-input--${z}` : void 0,
    Ra ? "dmc-input--outline" : void 0,
    M ? "dmc-input--filled" : void 0,
    ve ? "dmc-input--underlined" : void 0,
    V ? "dmc-input--square" : void 0,
    Ge ? "dmc-input--stack-label" : void 0,
    la ? "dmc-input--dense" : void 0,
    s ? "dmc-input--disabled" : void 0,
    ne ? "dmc-input--error" : void 0,
    L === "key" ? "dmc-input--key" : void 0,
    x
  ), _a = /* @__PURE__ */ f(
    Zn,
    {
      className: I(
        "dmc-input__field",
        H ? "dmc-input__field--with-left" : void 0,
        Se ? "dmc-input__field--with-right" : void 0
      ),
      noWrap: !0,
      noPadding: !0,
      align: "center",
      justify: "start",
      bodyClass: "dmc-input__control",
      leftSection: H ? /* @__PURE__ */ i("span", { className: "dmc-input__section", children: H }) : void 0,
      rightSection: Se ? /* @__PURE__ */ i("span", { className: "dmc-input__section", children: Se }) : void 0,
      style: { padding: 0, borderRadius: "inherit", maxWidth: te.maxWidth, gap: 0 },
      children: [
        /* @__PURE__ */ i(
          ln,
          {
            as: "input",
            ref: Y,
            id: re,
            className: "dmc-input__native",
            type: Xe,
            name: _,
            ...Ze,
            value: le,
            disabled: s,
            readOnly: p,
            required: k || void 0,
            placeholder: d || " ",
            "aria-label": t ? void 0 : fe || void 0,
            "aria-invalid": ne || void 0,
            "aria-describedby": we,
            style: Ia(
              {
                minWidth: te.minWidth,
                maxWidth: te.maxWidth
              },
              Ye
            ),
            onChange: sa,
            onFocus: () => Te(!0),
            onBlur: () => Te(!1)
          }
        ),
        t ? /* @__PURE__ */ f(
          "label",
          {
            htmlFor: re,
            className: I("dmc-input__label", S ? "dmc-input__label--float" : void 0),
            children: [
              t,
              k ? /* @__PURE__ */ i("span", { className: "dmc-input__required", "aria-hidden": !0, children: " *" }) : null
            ]
          }
        ) : null
      ]
    }
  ), me = Aa ? /* @__PURE__ */ f(
    "div",
    {
      className: I(
        "dmc-input__messages",
        O ? "dmc-input__messages--error" : void 0,
        oa ? "dmc-input__messages--hint" : void 0
      ),
      role: O ? "alert" : void 0,
      "aria-live": "polite",
      children: [
        ge && !se ? /* @__PURE__ */ i("span", { id: K, className: "dmc-input__hint", children: ge }) : null,
        O ? /* @__PURE__ */ i("span", { id: Je, className: "dmc-input__error", children: be }) : null
      ]
    }
  ) : null, ba = /* @__PURE__ */ f(pn, { children: [
    $ ? /* @__PURE__ */ i("div", { className: "dmc-input__before", children: $ }) : null,
    _a,
    ye ? /* @__PURE__ */ i("div", { className: "dmc-input__after", children: ye }) : null,
    me
  ] }), Oe = /* @__PURE__ */ i(
    ln,
    {
      prefix: "input",
      d: "flex",
      wrap: "wrap",
      pos: "relative",
      className: ca,
      "data-dmc-size": ua,
      style: Ia({ maxWidth: te.maxWidth }, L === "key" ? void 0 : ce),
      children: ba
    }
  ), Qe = L === "key" && W && !X;
  return Nn(() => {
    if (!Qe) {
      je("bottom");
      return;
    }
    const E = ia.current;
    if (!E) return;
    let J = 0;
    const qe = () => {
      J = 0;
      const he = Pr(E);
      je((Be) => Be === he ? Be : he);
    }, A = () => {
      J || (J = window.requestAnimationFrame(qe));
    };
    return A(), window.addEventListener("resize", A), window.addEventListener("scroll", A, !0), () => {
      J && window.cancelAnimationFrame(J), window.removeEventListener("resize", A), window.removeEventListener("scroll", A, !0);
    };
  }, [Qe]), L === "key" ? /* @__PURE__ */ f(
    "div",
    {
      ref: ia,
      className: "dmc-input--key-shell",
      "data-dmc-size": ua,
      style: Ia(ce),
      children: [
        Oe,
        Qe ? /* @__PURE__ */ i(
          Ar,
          {
            disabled: X,
            onDigit: Pa,
            placement: Fe
          }
        ) : null
      ]
    }
  ) : Oe;
}
bn.__docgenInfo = { description: 'Поле ввода: секции, варианты оформления, floating/stack label; `type="key"` — с клавиатурой.', methods: [], displayName: "Input", props: { type: { required: !1, tsType: { name: "union", raw: "keyof typeof INPUT_NATIVE_TYPE", elements: [{ name: "literal", value: "text" }, { name: "literal", value: "number" }, { name: "literal", value: "key" }] }, description: "", defaultValue: { value: '"text"', computed: !1 } }, label: { required: !1, tsType: { name: "ReactNode" }, description: "" }, value: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "" }, defaultValue: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "" }, onChange: { required: !1, tsType: { name: "signature", type: "function", raw: "(event: ChangeEvent<HTMLInputElement>) => void", signature: { arguments: [{ type: { name: "ChangeEvent", elements: [{ name: "HTMLInputElement" }], raw: "ChangeEvent<HTMLInputElement>" }, name: "event" }], return: { name: "void" } } }, description: "" }, placeholder: { required: !1, tsType: { name: "string" }, description: "", defaultValue: { value: '" "', computed: !1 } }, disabled: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, readOnly: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, required: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, name: { required: !1, tsType: { name: "string" }, description: "" }, id: { required: !1, tsType: { name: "string" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, inputStyle: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" }, size: { required: !1, tsType: { name: "unknown[number]", raw: "(typeof SIZE_KEYS)[number]" }, description: "" }, min: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "", defaultValue: { value: "0", computed: !1 } }, max: { required: !1, tsType: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, description: "" }, step: { required: !1, tsType: { name: "number" }, description: "Шаг для нативного number и для колеса мыши. По умолчанию 1.", defaultValue: { value: "1", computed: !1 } }, wheel: { required: !1, tsType: { name: "boolean" }, description: "Колесо мыши меняет значение на `step` у `number` и `key` (только в фокусе).\r\nПо умолчанию выключено.", defaultValue: { value: "false", computed: !1 } }, error: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, msg: { required: !1, tsType: { name: "ReactNode" }, description: "" }, hint: { required: !1, tsType: { name: "ReactNode" }, description: "" }, hideHint: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, hideMessage: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, leftSection: { required: !1, tsType: { name: "ReactNode" }, description: "" }, rightSection: { required: !1, tsType: { name: "ReactNode" }, description: "" }, before: { required: !1, tsType: { name: "ReactNode" }, description: "" }, after: { required: !1, tsType: { name: "ReactNode" }, description: "" }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, outline: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, filled: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, underlined: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, square: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, stackLabel: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, dense: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, "aria-label": { required: !1, tsType: { name: "string" }, description: "" } } };
const _r = ["gt", "gte", "eq", "lte", "lt"];
function Mr({
  anchor: a,
  column: t,
  value: n,
  onApply: l,
  onClear: u,
  onClose: d
}) {
  const { colors: s } = xn(), p = t.source.filter ?? { type: "search" }, [k, _] = N(
    n ?? (p.type === "select" ? [] : p.type === "compare" ? { op: "eq", value: "" } : "")
  ), [_e, ce] = N({ top: 0, left: 0 });
  Nn(() => {
    if (!a) return;
    const x = a.getBoundingClientRect();
    ce({ top: x.bottom + 4, left: x.left });
  }, [a]);
  const Ye = {
    selectedKeys: k == null ? [] : [k],
    setSelectedKeys: (x) => _(x[0] ?? null),
    confirm: () => l(k),
    clearFilters: u,
    close: d
  };
  return er(
    /* @__PURE__ */ f(
      "div",
      {
        className: "dmc-data-table__filter",
        role: "dialog",
        "aria-label": `Фильтр ${Ue(t.header, t.field)}`,
        style: {
          top: _e.top,
          left: _e.left,
          background: s.surface,
          color: s.textPrimary,
          border: `1px solid ${s.border}`
        },
        children: [
          p.type === "search" ? /* @__PURE__ */ i(
            bn,
            {
              placeholder: p.placeholder ?? "Поиск",
              value: typeof k == "string" ? k : "",
              onChange: (x) => _(x.target.value)
            }
          ) : null,
          p.type === "compare" ? /* @__PURE__ */ f("div", { className: "dmc-data-table__compare", children: [
            /* @__PURE__ */ i(
              "select",
              {
                "aria-label": "Оператор",
                value: an(k).op,
                onChange: (x) => _({
                  op: x.target.value,
                  value: an(k).value
                }),
                children: (p.operators ?? _r).map((x) => /* @__PURE__ */ i("option", { value: x, children: x }, x))
              }
            ),
            /* @__PURE__ */ i(
              bn,
              {
                type: p.valueType === "date" ? "text" : "number",
                value: an(k).value,
                onChange: (x) => _({
                  op: an(k).op,
                  value: x.target.value
                })
              }
            )
          ] }) : null,
          p.type === "select" ? /* @__PURE__ */ i("div", { className: "dmc-data-table__select-list", children: p.filters.map((x) => {
            const Me = Array.isArray(k) ? k : [], j = Me.includes(x.value);
            return /* @__PURE__ */ f("label", { children: [
              /* @__PURE__ */ i(
                "input",
                {
                  type: p.multiple ? "checkbox" : "radio",
                  name: t.field,
                  checked: j,
                  onChange: () => {
                    if (p.multiple) {
                      _(j ? Me.filter((F) => F !== x.value) : [...Me, x.value]);
                      return;
                    }
                    _([x.value]);
                  }
                }
              ),
              x.text
            ] }, String(x.value));
          }) }) : null,
          p.type === "custom" ? p.filterDropdown(Ye) : null,
          p.type === "custom" ? null : /* @__PURE__ */ f("div", { className: "dmc-data-table__filter-actions", children: [
            /* @__PURE__ */ i(Pe, { type: "button", onClick: () => l(k), children: "Ок" }),
            /* @__PURE__ */ i(Pe, { type: "button", variant: "text", onClick: u, children: "Сброс" })
          ] })
        ]
      }
    ),
    document.body
  );
}
function nn(a, t) {
  return typeof a == "function" ? a(t) : !!a;
}
function Fn(a) {
  const {
    colors: t,
    style: n,
    noDataText: l,
    error: u,
    withPagination: d,
    withHeader: s,
    withHeaderToggling: p,
    withExcelExport: k,
    selectable: _,
    rowActions: _e,
    rowActionsPanel: ce,
    rowActionsAt: Ye,
    rowActionsOnHover: x,
    showHoverSlot: Me,
    hoverSlotStart: j,
    hoverSlotEnd: F,
    actionLeavesStart: ee,
    actionLeavesEnd: ae,
    dataSegments: ne,
    bulkActions: be,
    breakpoint: ge,
    layout: se,
    onRow: c,
    maxBodyHeight: H,
    limits: Se,
    groupLayout: $,
    groupAt: ye,
    editMode: z,
    multiSort: Ra,
    selected: M,
    setSelected: ve,
    edit: V,
    draft: Ge,
    setDraft: la,
    startEdit: fe,
    saveEdit: Ee,
    openArrays: re,
    setOpenArrays: Y,
    menuKey: ia,
    setMenuKey: W,
    toggleExpand: Te,
    filters: Fe,
    setFilters: je,
    openFilter: ua,
    setOpenFilter: L,
    filterAnchors: Xe,
    rules: te,
    commitRules: G,
    setPage: Le,
    widths: y,
    startResize: le,
    drag: C,
    setDrag: Ke,
    dragOver: S,
    setDragOver: O,
    dropSegment: oa,
    dropField: Aa,
    segments: Je,
    ordered: K,
    keys: we,
    pageNodes: X,
    bodyNodes: sa,
    windowed: de,
    busy: Pa,
    colSpan: Ve,
    source: da,
    leaves: ke,
    columnsOpen: ma,
    setColumnsOpen: pa,
    hideField: Ze,
    hidden: ca,
    downloadCsv: _a,
    safePage: me,
    isFetcher: ba,
    remotePages: Oe,
    pageCount: Qe,
    clientPageCount: E,
    pageSize: J,
    setLimitState: qe,
    setScrollTop: A,
    compact: he,
    expanded: Be,
    markup: Ma
  } = a, ie = xa(X).map((e) => e.index), pe = ie.length > 0 && ie.every((e) => M.includes(e)), Ha = Na(
    () => K.filter((e) => !e.source.actions).map((e) => e.field),
    [K]
  ), Sa = (e, r) => {
    if (!r) return !1;
    const o = Ha.indexOf(e);
    return o >= 0 && o < Ha.length - 1;
  }, ga = (e) => {
    ve(M.includes(e) ? M.filter((r) => r !== e) : [...M, e]);
  }, Ea = () => {
    if (pe) {
      ve(M.filter((e) => !ie.includes(e)));
      return;
    }
    ve([.../* @__PURE__ */ new Set([...M, ...ie])]);
  }, ya = (e) => /* @__PURE__ */ i(b.Td, { className: "dmc-data-table__select", children: /* @__PURE__ */ i(
    "input",
    {
      type: "checkbox",
      "aria-label": `Выбрать строку ${e}`,
      checked: M.includes(e),
      onChange: () => ga(e)
    }
  ) }), Ie = (e, r, o) => {
    if ((V == null ? void 0 : V.index) === o && (z === "row" || V.field === r.field) && Ge && r.source.editor)
      return r.source.editor(
        Ge,
        r.source,
        (w) => la((q) => q && { ...q, [r.field]: w }),
        Ee
      );
    if (r.source.body) return r.source.body(e, r.source);
    const g = e[r.field];
    if (r.source.group && Array.isArray(g)) {
      const w = `${o}:${r.field}`;
      return /* @__PURE__ */ f("button", { type: "button", className: "dmc-data-table__expand", onClick: () => Y((q) => q.includes(w) ? q.filter((h) => h !== w) : [...q, w]), children: [
        re.includes(w) ? "▾" : "▸",
        " ",
        g.length
      ] });
    }
    return Ca(e, r.field);
  }, $a = (e) => (_e ?? []).filter((r) => !nn(r.hidden, e)), un = K.some((e) => e.source.editor), Fa = (e) => z === "row" && un && !e.isParent, za = (e) => {
    Fa(e) && (V == null ? void 0 : V.index) !== e.index && fe(e.data, e.index);
  }, on = (e, r) => nn(e.disabled, r) || !!(e.edit && !Fa(r)), ja = (e, r, o) => {
    var v;
    if (o == null || o.stopPropagation(), e.edit) {
      za(r);
      return;
    }
    (v = e.onClick) == null || v.call(e, r.data, r);
  }, Wa = (e) => (V == null ? void 0 : V.index) === e.index && z === "row", Ua = (e, r) => {
    const o = $a(e), v = Wa(e), g = o.some((D) => D.edit);
    if (ce)
      return ce({
        node: e,
        actions: o,
        beginEdit: za,
        editingRow: v,
        saveEdit: v ? Ee : void 0
      });
    const w = /* @__PURE__ */ i(
      Pe,
      {
        type: "button",
        variant: "text",
        onClick: (D) => {
          D.stopPropagation(), Ee();
        },
        children: "Сохранить"
      },
      "__save__"
    ), q = v && o.length === 0 ? [w] : o.map((D) => v && D.edit ? w : /* @__PURE__ */ i(
      Pe,
      {
        type: "button",
        variant: "text",
        disabled: on(D, e),
        onClick: (U) => ja(D, e, U),
        children: D.label
      },
      D.id
    ));
    if (v && !g && o.length > 0 && q.push(w), !r) return q;
    const h = ia === e.expandKey;
    return /* @__PURE__ */ f("div", { className: "dmc-data-table__menu", children: [
      /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-label": "Действия", "aria-expanded": h, onClick: () => W(h ? null : e.expandKey), children: "⋯" }),
      h ? /* @__PURE__ */ i("div", { className: "dmc-data-table__menu-list", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: q }) : null
    ] });
  }, Ya = ($ === "unified" && we.length > 0 ? 1 : 0) + (_ === "start" ? 1 : 0) + ee.length + (j ? 1 : 0), La = (F ? 1 : 0) + ae.length + (_ === "end" ? 1 : 0), va = (e) => (e.source.actionsAt ?? Ye) === "start" ? "flex-start" : "flex-end", Ga = (e) => ({
    onClick: c != null && c.onClick ? (r) => c.onClick(r, e.data, e) : void 0,
    onDoubleClick: (r) => {
      var o;
      z === "row" && fe(e.data, e.index), (o = c == null ? void 0 : c.onDoubleClick) == null || o.call(c, r, e.data, e);
    },
    onMouseEnter: c != null && c.onMouseEnter ? (r) => c.onMouseEnter(r, e.data, e) : void 0,
    onMouseLeave: c != null && c.onMouseLeave ? (r) => c.onMouseLeave(r, e.data, e) : void 0,
    onContextMenu: c != null && c.onContextMenu ? (r) => c.onContextMenu(r, e.data, e) : void 0
  }), Xa = (e) => ({
    onClick: c != null && c.onClick ? (r) => c.onClick(r, e.data, e) : void 0,
    onDoubleClick: (r) => {
      var o;
      z === "row" && fe(e.data, e.index), (o = c == null ? void 0 : c.onDoubleClick) == null || o.call(c, r, e.data, e);
    },
    onMouseEnter: c != null && c.onMouseEnter ? (r) => c.onMouseEnter(r, e.data, e) : void 0,
    onMouseLeave: c != null && c.onMouseLeave ? (r) => c.onMouseLeave(r, e.data, e) : void 0,
    onContextMenu: c != null && c.onContextMenu ? (r) => c.onContextMenu(r, e.data, e) : void 0
  }), De = (e, r, o, v, g = 0) => {
    const w = v ? yr(v.level, g) : 0;
    return /* @__PURE__ */ i(
      b.Td,
      {
        className: I(
          r.source.align ? `dmc-data-table__align-${r.source.align}` : void 0,
          r.source.ellipsis ? "dmc-data-table__ellipsis" : void 0,
          w > 0 ? "dmc-data-table__grouped-indent" : void 0
        ),
        style: w > 0 ? { paddingLeft: `${w}px` } : void 0,
        onDoubleClick: () => {
          z === "cell" && r.source.editor && fe(e.data, e.index, r.field);
        },
        children: r.source.actions ? /* @__PURE__ */ i("span", { style: { display: "flex", justifyContent: va(r) }, children: Ua(e, !!r.source.actionsMenu) }) : (o == null ? void 0 : o.field) === r.field ? /* @__PURE__ */ f("span", { className: "dmc-data-table__group-cell", children: [
          ye === "end" ? null : /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": o.open, onClick: () => Te(e.expandKey), children: o.open ? "▾" : "▸" }),
          /* @__PURE__ */ i("strong", { style: { fontWeight: o.open ? 700 : 400 }, children: e.label ?? Ie(e.data, r, e.index) }),
          ye === "end" ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": o.open, onClick: () => Te(e.expandKey), children: o.open ? "▾" : "▸" }) : null
        ] }) : Ie(e.data, r, e.index)
      },
      r.field
    );
  }, Ka = (e, r, o, v) => {
    const g = v ? 0 : Ya, w = v ? 0 : La;
    return /* @__PURE__ */ f(b.Tr, { className: "dmc-data-table__nest-row", children: [
      g > 0 ? /* @__PURE__ */ i(b.Td, { colSpan: g, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null,
      /* @__PURE__ */ i(b.Td, { colSpan: Math.max(r.length, 1), className: "dmc-data-table__nest-cell", children: /* @__PURE__ */ f(b.Table, { className: "dmc-data-table__nested", children: [
        /* @__PURE__ */ i(b.Thead, { children: /* @__PURE__ */ i(b.Tr, { children: r.map((q) => /* @__PURE__ */ i(b.Th, { className: "dmc-data-table__th", children: Ue(q.header, q.field) }, q.field)) }) }),
        /* @__PURE__ */ i(b.Tbody, { children: o })
      ] }) }),
      w > 0 ? /* @__PURE__ */ i(b.Td, { colSpan: w, "aria-hidden": !0, className: "dmc-data-table__nest-pad" }) : null
    ] }, e);
  }, fa = (e, r, o, v = !1, g) => {
    const w = e.data, q = r.filter(
      (h) => h.source.group && !h.source.grouped && re.includes(`${e.index}:${h.field}`)
    );
    return /* @__PURE__ */ f(Jn, { children: [
      /* @__PURE__ */ f(
        b.Tr,
        {
          className: I(
            M.includes(e.index) ? "dmc-data-table__row--selected" : void 0,
            !v && (j || F) ? "dmc-data-table__row--actions-hover" : void 0
          ),
          "data-selected": M.includes(e.index) ? "true" : void 0,
          ...Ga(e),
          children: [
            !v && $ === "unified" && we.length > 0 ? /* @__PURE__ */ i(b.Td, {}) : null,
            !v && _ === "start" ? ya(e.index) : null,
            !v && r === K ? ee.map((h) => De(e, h, o, g, 0)) : null,
            !v && j ? He(e, "start") : null,
            $e(e, w, r, o, g),
            !v && F ? He(e, "end") : null,
            !v && r === K ? ae.map((h) => De(e, h, o, g, 0)) : null,
            !v && _ === "end" ? ya(e.index) : null
          ]
        }
      ),
      q.map((h) => {
        const D = w[h.field], U = Array.isArray(D) ? D : [];
        return Ka(
          `${e.expandKey}-${h.field}-group`,
          r,
          U.map((ue, Ce) => {
            const Re = `${e.index}:${h.field}:${Ce}`;
            return ue && typeof ue == "object" ? fa({
              data: ue,
              index: Re,
              isParent: !1,
              isChildren: !0,
              nodes: [],
              groupLevel: 0,
              expandKey: Re
            }, r, void 0, !0) : /* @__PURE__ */ i(b.Tr, { children: /* @__PURE__ */ i(b.Td, { colSpan: Math.max(r.length, 1), children: String(ue) }) }, Re);
          }),
          v
        );
      })
    ] }, e.expandKey);
  }, He = (e, r) => {
    const o = $a(e).length > 0 || Wa(e);
    return /* @__PURE__ */ i(b.Td, { className: "dmc-data-table__hover-slot", children: o ? /* @__PURE__ */ i("div", { className: "dmc-data-table__hover-overlay", "data-position": r, children: Ua(e, !1) }) : null }, `hover-${r}`);
  }, $e = (e, r, o, v, g) => {
    const w = (h) => {
      const D = o.findIndex((U) => U.field === h.field);
      return De(e, h, v, g, Math.max(0, D));
    };
    return o !== K ? o.map((h) => w(h)) : ((h) => h.flatMap(
      (D) => D.kind === "split" ? /* @__PURE__ */ i(
        b.Td,
        {
          colSpan: rn(D),
          className: I(D.source.align ? `dmc-data-table__align-${D.source.align}` : void 0, D.source.ellipsis ? "dmc-data-table__ellipsis" : void 0),
          onDoubleClick: () => {
            z === "cell" && D.source.editor && fe(r, e.index, D.leaves[0].field);
          },
          children: Ie(r, D.leaves[0], e.index)
        },
        D.id
      ) : D.leaves.map((U) => w(U))
    ))(ne);
  }, Va = (e, r, o = !1, v = 0) => e.flatMap((g) => {
    const w = br(v);
    if (!g.isParent)
      return [fa(g, r, void 0, o, w)];
    const q = Be.includes(g.expandKey), h = we[g.groupLevel], U = (h ? r.findIndex((Re) => Re.field === h) : -1) >= 0, ue = pr(h, r, $), Ce = U ? fa(g, r, { field: h, open: q }, o, w) : /* @__PURE__ */ f(b.Tr, { className: "dmc-data-table__group", children: [
      !o && $ === "unified" ? /* @__PURE__ */ i(b.Td, { children: /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": q, onClick: () => Te(g.expandKey), children: q ? "▾" : "▸" }) }) : null,
      /* @__PURE__ */ i(
        b.Td,
        {
          colSpan: Math.max(
            r.length + (o ? 0 : Ya + La) - (!o && $ === "unified" ? 1 : 0),
            1
          ),
          children: /* @__PURE__ */ f("span", { className: "dmc-data-table__group-cell", children: [
            ye === "end" ? /* @__PURE__ */ f("span", { children: [
              g.label,
              " (",
              xa(g.nodes).length,
              ")"
            ] }) : null,
            /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__expand", "aria-expanded": q, onClick: () => Te(g.expandKey), children: q ? "▾" : "▸" }),
            ye === "start" ? /* @__PURE__ */ f("span", { children: [
              g.label,
              " (",
              xa(g.nodes).length,
              ")"
            ] }) : null
          ] })
        }
      )
    ] }, g.expandKey);
    return q ? ue === "nested-table" ? [
      Ce,
      Ka(`${g.expandKey}-nest`, r, Va(g.nodes, r, !0, 0), o)
    ] : [Ce, ...Va(g.nodes, r, o, v + 1)] : [Ce];
  }), Ne = ne.some((e) => e.kind !== "leaf"), Oa = (e) => /* @__PURE__ */ i(b.Th, { className: "dmc-data-table__th", style: { width: y[e.field] ?? e.source.width }, children: ea(e) }, e.field), Ja = (e) => {
    const r = te.find((o) => o.key === e);
    return r ? r.descending ? "▼" : "▲" : "⇅";
  }, Ta = (e) => te.some((r) => r.key === e), ze = (e) => {
    G(kr(te, e, Ra)), Le(1);
  }, wa = (e, r) => /* @__PURE__ */ i(
    "span",
    {
      className: "dmc-data-table__drag-handle",
      role: "button",
      tabIndex: 0,
      draggable: !0,
      "aria-label": `Перетащить ${e}`,
      onDragStart: r,
      onDragEnd: () => {
        Ke(null), O(null);
      },
      children: "⠿"
    }
  ), ea = (e, r) => {
    const o = Ue(e.header, e.field), v = !!(r || e.source.sortable || e.source.filterable || e.source.toggleable);
    return /* @__PURE__ */ f(pn, { children: [
      /* @__PURE__ */ f("div", { className: "dmc-data-table__head", children: [
        /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: e.header ?? o }),
        v ? /* @__PURE__ */ f("span", { className: "dmc-data-table__head-actions", children: [
          r ? wa(o, r.onDragStart) : null,
          e.source.sortable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: I("dmc-data-table__sort", Ta(e.field) ? "dmc-data-table__sort--on" : void 0),
              "aria-label": `Сортировать ${o}`,
              onClick: () => ze(e.field),
              children: Ja(e.field)
            }
          ) : null,
          e.source.filterable ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              ref: (g) => {
                Xe.current[e.field] = g;
              },
              className: I("dmc-data-table__filter-btn", Fe[e.field] ? "dmc-data-table__filter-btn--on" : void 0),
              "aria-label": `Фильтр ${o}`,
              onClick: () => L((g) => g === e.field ? null : e.field),
              children: "▾"
            }
          ) : null,
          e.source.toggleable ? /* @__PURE__ */ i("button", { type: "button", className: "dmc-data-table__hide", "aria-label": `Скрыть ${o}`, onClick: () => Ze(e.field, !0), children: "×" }) : null
        ] }) : null
      ] }),
      Sa(e.field, e.source.resizable) ? /* @__PURE__ */ i(
        "span",
        {
          className: "dmc-data-table__resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": `Ширина ${o}`,
          onPointerDown: (g) => {
            const w = g.currentTarget;
            w.classList.add("dmc-data-table__resizer--active");
            const q = () => {
              w.classList.remove("dmc-data-table__resizer--active");
            };
            window.addEventListener("pointerup", q, { once: !0 }), window.addEventListener("pointercancel", q, { once: !0 }), le(e.field, g);
          }
        }
      ) : null,
      ua === e.field ? /* @__PURE__ */ i(
        Mr,
        {
          anchor: Xe.current[e.field] ?? null,
          column: e,
          value: Fe[e.field],
          onApply: (g) => {
            je({ ...Fe, [e.field]: g }), L(null);
          },
          onClear: () => {
            je({ ...Fe, [e.field]: void 0 }), L(null);
          },
          onClose: () => L(null)
        }
      ) : null
    ] });
  }, sn = ne.map((e) => {
    var w, q, h;
    const r = rn(e), o = (w = e.leaves[0]) == null ? void 0 : w.field, v = Ue(e.header, o ?? e.id), g = !!e.source.draggable;
    return /* @__PURE__ */ i(
      b.Th,
      {
        colSpan: r > 1 ? r : void 0,
        rowSpan: e.kind === "leaf" && Ne ? 2 : void 0,
        onDragOver: (D) => {
          var Ce;
          const U = !!(e.source.draggable || (Ce = e.leaves[0]) != null && Ce.source.draggable), ue = (C == null ? void 0 : C.kind) === "segment" && C.id === e.id;
          !U || (C == null ? void 0 : C.kind) !== "segment" || ue || (D.preventDefault(), O({ kind: "segment", id: e.id }));
        },
        onDragLeave: (D) => {
          D.currentTarget.contains(D.relatedTarget) || O(null);
        },
        onDrop: () => oa(e.id),
        className: I(
          "dmc-data-table__th",
          e.source.align ? `dmc-data-table__align-${e.source.align}` : void 0,
          (S == null ? void 0 : S.kind) === "segment" && S.id === e.id ? "dmc-data-table__th--drop" : void 0
        ),
        style: e.kind === "group" ? void 0 : { width: y[((q = e.leaves[0]) == null ? void 0 : q.field) ?? ""] ?? e.source.width },
        children: e.kind === "group" ? /* @__PURE__ */ f("div", { className: "dmc-data-table__head", children: [
          /* @__PURE__ */ i("span", { className: "dmc-data-table__head-title", children: e.header }),
          g || e.source.sortable && o ? /* @__PURE__ */ f("span", { className: "dmc-data-table__head-actions", children: [
            g ? wa(v, () => Ke({ kind: "segment", id: e.id })) : null,
            e.source.sortable && o ? /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: I("dmc-data-table__sort", Ta(o) ? "dmc-data-table__sort--on" : void 0),
                "aria-label": `Сортировать ${v}`,
                onClick: () => ze(o),
                children: Ja(o)
              }
            ) : null
          ] }) : null
        ] }) : ea(
          e.leaves[0],
          e.source.draggable || (h = e.leaves[0]) != null && h.source.draggable ? {
            onDragStart: () => Ke({ kind: "segment", id: e.id })
          } : void 0
        )
      },
      e.id
    );
  }), Za = ne.flatMap((e) => e.kind === "leaf" ? [] : e.kind === "split" ? e.subheaders.map((r, o) => /* @__PURE__ */ i(b.Th, { className: "dmc-data-table__th", children: r }, `${e.id}-${o}`)) : e.leaves.map((r) => /* @__PURE__ */ i(
    b.Th,
    {
      onDragOver: (o) => {
        const v = (C == null ? void 0 : C.kind) === "field" && C.segmentId === e.id && C.field === r.field;
        !r.source.draggable || (C == null ? void 0 : C.kind) !== "field" || C.segmentId !== e.id || v || (o.preventDefault(), O({ kind: "field", segmentId: e.id, field: r.field }));
      },
      onDragLeave: (o) => {
        o.currentTarget.contains(o.relatedTarget) || O(null);
      },
      onDrop: (o) => {
        o.stopPropagation(), Aa(e.id, r.field);
      },
      className: I(
        "dmc-data-table__th",
        r.source.align ? `dmc-data-table__align-${r.source.align}` : void 0,
        (S == null ? void 0 : S.kind) === "field" && S.segmentId === e.id && S.field === r.field ? "dmc-data-table__th--drop" : void 0
      ),
      style: { width: y[r.field] ?? r.source.width },
      children: ea(
        r,
        r.source.draggable ? {
          onDragStart: (o) => {
            o.stopPropagation(), Ke({ kind: "field", segmentId: e.id, field: r.field });
          }
        } : void 0
      )
    },
    r.field
  ))), ka = { items: da.filter((e, r) => M.includes(r)), indexes: M }, xe = /* @__PURE__ */ i("div", { className: "dmc-data-table__cards", children: xa(X).map((e) => /* @__PURE__ */ i(Cn, { style: { cursor: c ? "pointer" : void 0 }, ...Xa(e), children: K.map((r) => /* @__PURE__ */ f("div", { className: "dmc-data-table__card-row", children: [
    /* @__PURE__ */ i("span", { children: Ue(r.header, r.field) }),
    /* @__PURE__ */ i("strong", { children: Ie(e.data, r, e.index) })
  ] }, r.field)) }, e.expandKey)) }), aa = /* @__PURE__ */ i(
    "div",
    {
      className: "dmc-data-table__scroll",
      style: H ? { maxHeight: H } : void 0,
      onScroll: (e) => A(e.currentTarget.scrollTop),
      children: /* @__PURE__ */ i(b, { striped: !0, hover: !0, borders: "rows", layout: "fixed", ...Ma, children: /* @__PURE__ */ f(b.Table, { className: "dmc-data-table__table", children: [
        s ? /* @__PURE__ */ f(b.Thead, { children: [
          /* @__PURE__ */ f(b.Tr, { children: [
            $ === "unified" && we.length > 0 ? /* @__PURE__ */ i(b.Th, { className: "dmc-data-table__select" }) : null,
            _ === "start" ? /* @__PURE__ */ i(b.Th, { className: "dmc-data-table__select", rowSpan: Ne ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: pe, onChange: Ea }) }) : null,
            ee.map((e) => Oa(e)),
            j ? /* @__PURE__ */ i(b.Th, { className: "dmc-data-table__hover-slot", rowSpan: Ne ? 2 : void 0, "aria-hidden": !0 }) : null,
            sn,
            F ? /* @__PURE__ */ i(b.Th, { className: "dmc-data-table__hover-slot", rowSpan: Ne ? 2 : void 0, "aria-hidden": !0 }) : null,
            ae.map((e) => Oa(e)),
            _ === "end" ? /* @__PURE__ */ i(b.Th, { className: "dmc-data-table__select", rowSpan: Ne ? 2 : void 0, children: /* @__PURE__ */ i("input", { type: "checkbox", "aria-label": "Выбрать строки страницы", checked: pe, onChange: Ea }) }) : null
          ] }),
          Ne ? /* @__PURE__ */ i(b.Tr, { children: Za }) : null
        ] }) : null,
        /* @__PURE__ */ i(b.Tbody, { children: Pa ? /* @__PURE__ */ i(b.Tr, { children: /* @__PURE__ */ i(b.Td, { colSpan: Ve, className: "dmc-data-table__empty", children: "Загрузка" }) }) : u ? /* @__PURE__ */ i(b.Tr, { children: /* @__PURE__ */ i(b.Td, { colSpan: Ve, className: "dmc-data-table__empty", children: u }) }) : X.length === 0 ? /* @__PURE__ */ i(b.Tr, { children: /* @__PURE__ */ i(b.Td, { colSpan: Ve, className: "dmc-data-table__empty", children: l }) }) : /* @__PURE__ */ f(pn, { children: [
          de && de.padTop > 0 ? /* @__PURE__ */ i(b.Tr, { "aria-hidden": "true", style: { height: de.padTop } }) : null,
          we.length > 0 ? Va(sa, K) : sa.map((e) => fa(e, K)),
          de && de.padBottom > 0 ? /* @__PURE__ */ i(b.Tr, { "aria-hidden": "true", style: { height: de.padBottom } }) : null
        ] }) }),
        Je.some((e) => e.leaves.some((r) => r.source.footer) || e.source.footer) ? /* @__PURE__ */ i(b.Tfoot, { children: /* @__PURE__ */ i(b.Tr, { children: Je.flatMap(
          (e) => e.kind === "split" ? /* @__PURE__ */ i(b.Td, { colSpan: rn(e), children: e.source.footer }, e.id) : e.leaves.map((r) => /* @__PURE__ */ i(b.Td, { children: r.source.footer }, r.field))
        ) }) }) : null
      ] }) })
    }
  ), qa = !!ge && he;
  return /* @__PURE__ */ f("div", { className: "dmc-data-table", style: Ia({ color: t.textPrimary }, n), children: [
    /* @__PURE__ */ f("div", { className: "dmc-data-table__toolbar", children: [
      p && ke.some((e) => e.source.toggleable) ? /* @__PURE__ */ f("div", { className: "dmc-data-table__columns", children: [
        /* @__PURE__ */ i(Pe, { type: "button", variant: "outline", onClick: () => pa((e) => !e), children: "Колонки" }),
        ma ? /* @__PURE__ */ i("div", { className: "dmc-data-table__columns-menu", style: { background: t.surface, color: t.textPrimary, borderColor: t.border }, children: ke.filter((e) => e.source.toggleable).map((e) => /* @__PURE__ */ f("label", { children: [
          /* @__PURE__ */ i(
            "input",
            {
              type: "checkbox",
              checked: !ca.includes(e.field),
              onChange: () => Ze(e.field, !ca.includes(e.field))
            }
          ),
          Ue(e.header, e.field)
        ] }, e.field)) }) : null
      ] }) : null,
      k ? /* @__PURE__ */ i(Pe, { type: "button", variant: "outline", onClick: _a, children: "Скачать CSV" }) : null,
      be && M.length > 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__bulk", children: be.filter((e) => !nn(e.hidden, ka)).map((e) => /* @__PURE__ */ i(
        Pe,
        {
          type: "button",
          variant: "text",
          disabled: nn(e.disabled, ka),
          onClick: () => e.onClick(ka),
          children: e.label
        },
        e.id
      )) }) : null
    ] }),
    qa ? se ? se({ nodes: X, columns: K, onRow: c }) : X.length === 0 ? /* @__PURE__ */ i("div", { className: "dmc-data-table__empty", children: l }) : xe : aa,
    d ? /* @__PURE__ */ f("div", { className: "dmc-data-table__pager", children: [
      /* @__PURE__ */ i(Pe, { type: "button", variant: "outline", disabled: me <= 1, onClick: () => Le(me - 1), children: "Назад" }),
      /* @__PURE__ */ f("span", { children: [
        me,
        " / ",
        ba && Oe == null ? "…" : Qe
      ] }),
      /* @__PURE__ */ i(Pe, { type: "button", variant: "outline", disabled: ba ? Oe != null && me >= Oe : me >= E, onClick: () => Le(me + 1), children: "Дальше" }),
      /* @__PURE__ */ f("label", { className: "dmc-data-table__limit", children: [
        "На странице",
        /* @__PURE__ */ i(
          "select",
          {
            "aria-label": "Размер страницы",
            value: J,
            onChange: (e) => {
              qe(Number(e.target.value)), Le(1);
            },
            children: Se.map((e) => /* @__PURE__ */ i("option", { value: e, children: e }, e))
          }
        )
      ] })
    ] }) : null
  ] });
}
Fn.__docgenInfo = { description: "", methods: [], displayName: "DataTableView", props: { colors: { required: !0, tsType: { name: "signature", type: "object", raw: "{ textPrimary: string; surface: string; border: string }", signature: { properties: [{ key: "textPrimary", value: { name: "string", required: !0 } }, { key: "surface", value: { name: "string", required: !0 } }, { key: "border", value: { name: "string", required: !0 } }] } }, description: "" }, style: { required: !1, tsType: { name: "unknown" }, description: "" }, noDataText: { required: !0, tsType: { name: "string" }, description: "" }, error: { required: !1, tsType: { name: "ReactNode" }, description: "" }, withPagination: { required: !0, tsType: { name: "boolean" }, description: "" }, withHeader: { required: !0, tsType: { name: "boolean" }, description: "" }, withHeaderToggling: { required: !0, tsType: { name: "boolean" }, description: "" }, withExcelExport: { required: !0, tsType: { name: "boolean" }, description: "" }, selectable: { required: !1, tsType: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }] }, description: "" }, rowActions: { required: !1, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((node: DataTableNode<T>) => boolean);\r
  hidden?: boolean | ((node: DataTableNode<T>) => boolean);\r
  /** Встроенное редактирование строки — только при \`editMode="row"\` и колонках с \`editor\`. */\r
  edit?: boolean;\r
  /** Обработчик; не нужен при \`edit: true\`. */\r
  onClick?: (item: T, node: DataTableNode<T>) => void;\r
}`, signature: { properties: [{ key: "id", value: { name: "string", required: !0 } }, { key: "label", value: { name: "ReactNode", required: !0 } }, { key: "disabled", value: { name: "union", raw: "boolean | ((node: DataTableNode<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "hidden", value: { name: "union", raw: "boolean | ((node: DataTableNode<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "edit", value: { name: "boolean", required: !1 }, description: 'Встроенное редактирование строки — только при `editMode="row"` и колонках с `editor`.' }, { key: "onClick", value: { name: "signature", type: "function", raw: "(item: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "T" }, name: "item" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 }, description: "Обработчик; не нужен при `edit: true`." }] } }], raw: "DataTableRowAction<T>[]" }, description: "" }, rowActionsPanel: { required: !1, tsType: { name: "signature", type: "function", raw: "(props: DataTableRowActionsPanelProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  node: DataTableNode<T>;\r
  actions: DataTableRowAction<T>[];\r
  /** Запускает редактирование строки (те же правила, что у действия с \`edit: true\`). */\r
  beginEdit?: (node: DataTableNode<T>) => void;\r
  /** Строка в режиме \`editMode="row"\`. */\r
  editingRow?: boolean;\r
  /** Сохранить правку текущей строки. */\r
  saveEdit?: () => void;\r
}`, signature: { properties: [{ key: "node", value: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] }, required: !0 } }, { key: "actions", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((node: DataTableNode<T>) => boolean);\r
  hidden?: boolean | ((node: DataTableNode<T>) => boolean);\r
  /** Встроенное редактирование строки — только при \`editMode="row"\` и колонках с \`editor\`. */\r
  edit?: boolean;\r
  /** Обработчик; не нужен при \`edit: true\`. */\r
  onClick?: (item: T, node: DataTableNode<T>) => void;\r
}`, signature: { properties: [{ key: "id", value: { name: "string", required: !0 } }, { key: "label", value: { name: "ReactNode", required: !0 } }, { key: "disabled", value: { name: "union", raw: "boolean | ((node: DataTableNode<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "hidden", value: { name: "union", raw: "boolean | ((node: DataTableNode<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "edit", value: { name: "boolean", required: !1 }, description: 'Встроенное редактирование строки — только при `editMode="row"` и колонках с `editor`.' }, { key: "onClick", value: { name: "signature", type: "function", raw: "(item: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "T" }, name: "item" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] }, required: !0 }, name: "node" }], return: { name: "void" } }, required: !1 }, description: "Обработчик; не нужен при `edit: true`." }] } }], raw: "DataTableRowAction<T>[]", required: !0 } }, { key: "beginEdit", value: { name: "signature", type: "function", raw: "(node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] }, required: !0 }, name: "node" }], return: { name: "void" } }, required: !1 }, description: "Запускает редактирование строки (те же правила, что у действия с `edit: true`)." }, { key: "editingRow", value: { name: "boolean", required: !1 }, description: 'Строка в режиме `editMode="row"`.' }, { key: "saveEdit", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !1 }, description: "Сохранить правку текущей строки." }] } }, name: "props" }], return: { name: "ReactNode" } } }, description: "" }, rowActionsAt: { required: !0, tsType: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }] }, description: "" }, rowActionsOnHover: { required: !0, tsType: { name: "boolean" }, description: "" }, hasActionsColumn: { required: !0, tsType: { name: "boolean" }, description: "" }, showHoverSlot: { required: !0, tsType: { name: "boolean" }, description: "" }, hoverSlotStart: { required: !0, tsType: { name: "boolean" }, description: "" }, hoverSlotEnd: { required: !0, tsType: { name: "boolean" }, description: "" }, actionLeavesStart: { required: !0, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !0 } }, { key: "header", value: { name: "ReactNode", required: !0 } }, { key: "source", value: { name: "signature", type: "object", raw: `{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !1 } }, { key: "header", value: { name: "ReactNode", required: !1 } }, { key: "body", value: { name: "signature", type: "function", raw: "(row: T, column: DataTableColumnProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "editor", value: { name: "signature", type: "function", raw: `(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`, signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }, { type: { name: "signature", type: "function", raw: "(value: unknown) => void", signature: { arguments: [{ type: { name: "unknown" }, name: "value" }], return: { name: "void" } } }, name: "onChange" }, { type: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, name: "onSave" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "footer", value: { name: "ReactNode", required: !1 } }, { key: "align", value: { name: "union", raw: '"left" | "center" | "right"', elements: [{ name: "literal", value: '"left"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"right"' }], required: !1 } }, { key: "width", value: { name: "number", required: !1 } }, { key: "sortable", value: { name: "boolean", required: !1 } }, { key: "toggleable", value: { name: "boolean", required: !1 } }, { key: "filterable", value: { name: "boolean", required: !1 } }, { key: "filter", value: { name: "union", raw: `| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`, elements: [{ name: "signature", type: "object", raw: '{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"search"', required: !0 } }, { key: "operator", value: { name: "union", raw: '"contains" | "equals"', elements: [{ name: "literal", value: '"contains"' }, { name: "literal", value: '"equals"' }], required: !1 } }, { key: "placeholder", value: { name: "string", required: !1 } }] } }, { name: "signature", type: "object", raw: '{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"compare"', required: !0 } }, { key: "operators", value: { name: "Array", elements: [{ name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 }], raw: "DataTableCompareOp[]", required: !1 } }, { key: "valueType", value: { name: "union", raw: '"number" | "date"', elements: [{ name: "literal", value: '"number"' }, { name: "literal", value: '"date"' }], required: !1 } }] } }, { name: "signature", type: "object", raw: `{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`, signature: { properties: [{ key: "type", value: { name: "literal", value: '"select"', required: !0 } }, { key: "multiple", value: { name: "boolean", required: !1 } }, { key: "filters", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ text: ReactNode; value: string | number | boolean }", signature: { properties: [{ key: "text", value: { name: "ReactNode", required: !0 } }, { key: "value", value: { name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }], required: !0 } }] } }], raw: "Array<{ text: ReactNode; value: string | number | boolean }>", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"custom"', required: !0 } }, { key: "filterDropdown", value: { name: "signature", type: "function", raw: "(props: DataTableFilterDropdownProps) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`, signature: { properties: [{ key: "selectedKeys", value: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]", required: !0 } }, { key: "setSelectedKeys", value: { name: "signature", type: "function", raw: "(keys: DataTableFilterValue[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]" }, name: "keys" }], return: { name: "void" } }, required: !0 } }, { key: "confirm", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "clearFilters", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "close", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }] } }, name: "props" }], return: { name: "ReactNode" } }, required: !0 } }] } }], required: !1 } }, { key: "onFilter", value: { name: "signature", type: "function", raw: "(value: DataTableFilterValue, row: T) => boolean", signature: { arguments: [{ type: { name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, name: "value" }, { type: { name: "T" }, name: "row" }], return: { name: "boolean" } }, required: !1 } }, { key: "resizable", value: { name: "boolean", required: !1 } }, { key: "draggable", value: { name: "boolean", required: !1 } }, { key: "ellipsis", value: { name: "boolean", required: !1 } }, { key: "grouped", value: { name: "boolean", required: !1 } }, { key: "group", value: { name: "boolean", required: !1 } }, { key: "actions", value: { name: "boolean", required: !1 } }, { key: "actionsMenu", value: { name: "boolean", required: !1 } }, { key: "actionsAt", value: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }], required: !1 } }, { key: "children", value: { name: "ReactNode", required: !1 } }] }, required: !0 } }, { key: "segmentId", value: { name: "string", required: !0 } }] } }], raw: "DataTableLeaf<T>[]" }, description: "" }, actionLeavesEnd: { required: !0, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !0 } }, { key: "header", value: { name: "ReactNode", required: !0 } }, { key: "source", value: { name: "signature", type: "object", raw: `{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !1 } }, { key: "header", value: { name: "ReactNode", required: !1 } }, { key: "body", value: { name: "signature", type: "function", raw: "(row: T, column: DataTableColumnProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "editor", value: { name: "signature", type: "function", raw: `(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`, signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }, { type: { name: "signature", type: "function", raw: "(value: unknown) => void", signature: { arguments: [{ type: { name: "unknown" }, name: "value" }], return: { name: "void" } } }, name: "onChange" }, { type: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, name: "onSave" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "footer", value: { name: "ReactNode", required: !1 } }, { key: "align", value: { name: "union", raw: '"left" | "center" | "right"', elements: [{ name: "literal", value: '"left"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"right"' }], required: !1 } }, { key: "width", value: { name: "number", required: !1 } }, { key: "sortable", value: { name: "boolean", required: !1 } }, { key: "toggleable", value: { name: "boolean", required: !1 } }, { key: "filterable", value: { name: "boolean", required: !1 } }, { key: "filter", value: { name: "union", raw: `| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`, elements: [{ name: "signature", type: "object", raw: '{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"search"', required: !0 } }, { key: "operator", value: { name: "union", raw: '"contains" | "equals"', elements: [{ name: "literal", value: '"contains"' }, { name: "literal", value: '"equals"' }], required: !1 } }, { key: "placeholder", value: { name: "string", required: !1 } }] } }, { name: "signature", type: "object", raw: '{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"compare"', required: !0 } }, { key: "operators", value: { name: "Array", elements: [{ name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 }], raw: "DataTableCompareOp[]", required: !1 } }, { key: "valueType", value: { name: "union", raw: '"number" | "date"', elements: [{ name: "literal", value: '"number"' }, { name: "literal", value: '"date"' }], required: !1 } }] } }, { name: "signature", type: "object", raw: `{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`, signature: { properties: [{ key: "type", value: { name: "literal", value: '"select"', required: !0 } }, { key: "multiple", value: { name: "boolean", required: !1 } }, { key: "filters", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ text: ReactNode; value: string | number | boolean }", signature: { properties: [{ key: "text", value: { name: "ReactNode", required: !0 } }, { key: "value", value: { name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }], required: !0 } }] } }], raw: "Array<{ text: ReactNode; value: string | number | boolean }>", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"custom"', required: !0 } }, { key: "filterDropdown", value: { name: "signature", type: "function", raw: "(props: DataTableFilterDropdownProps) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`, signature: { properties: [{ key: "selectedKeys", value: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]", required: !0 } }, { key: "setSelectedKeys", value: { name: "signature", type: "function", raw: "(keys: DataTableFilterValue[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]" }, name: "keys" }], return: { name: "void" } }, required: !0 } }, { key: "confirm", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "clearFilters", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "close", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }] } }, name: "props" }], return: { name: "ReactNode" } }, required: !0 } }] } }], required: !1 } }, { key: "onFilter", value: { name: "signature", type: "function", raw: "(value: DataTableFilterValue, row: T) => boolean", signature: { arguments: [{ type: { name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, name: "value" }, { type: { name: "T" }, name: "row" }], return: { name: "boolean" } }, required: !1 } }, { key: "resizable", value: { name: "boolean", required: !1 } }, { key: "draggable", value: { name: "boolean", required: !1 } }, { key: "ellipsis", value: { name: "boolean", required: !1 } }, { key: "grouped", value: { name: "boolean", required: !1 } }, { key: "group", value: { name: "boolean", required: !1 } }, { key: "actions", value: { name: "boolean", required: !1 } }, { key: "actionsMenu", value: { name: "boolean", required: !1 } }, { key: "actionsAt", value: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }], required: !1 } }, { key: "children", value: { name: "ReactNode", required: !1 } }] }, required: !0 } }, { key: "segmentId", value: { name: "string", required: !0 } }] } }], raw: "DataTableLeaf<T>[]" }, description: "" }, dataSegments: { required: !0, tsType: { name: "Array", elements: [{ name: "unknown" }], raw: 'import("../types").DataTableSegment<T>[]' }, description: "" }, bulkActions: { required: !1, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((context: DataTableBulkContext<T>) => boolean);\r
  hidden?: boolean | ((context: DataTableBulkContext<T>) => boolean);\r
  onClick: (context: DataTableBulkContext<T>) => void;\r
}`, signature: { properties: [{ key: "id", value: { name: "string", required: !0 } }, { key: "label", value: { name: "ReactNode", required: !0 } }, { key: "disabled", value: { name: "union", raw: "boolean | ((context: DataTableBulkContext<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "hidden", value: { name: "union", raw: "boolean | ((context: DataTableBulkContext<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "onClick", value: { name: "signature", type: "function", raw: "(context: DataTableBulkContext<T>) => void", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  items: T[];\r
  indexes: Array<number | string>;\r
}`, signature: { properties: [{ key: "items", value: { name: "Array", elements: [{ name: "T" }], raw: "T[]", required: !0 } }, { key: "indexes", value: { name: "Array", elements: [{ name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }], raw: "Array<number | string>", required: !0 } }] } }, name: "context" }], return: { name: "void" } }, required: !0 } }] } }], raw: "DataTableBulkAction<T>[]" }, description: "" }, breakpoint: { required: !1, tsType: { name: "string" }, description: "" }, layout: { required: !1, tsType: { name: "signature", type: "function", raw: "(props: { nodes: DataTableNode<T>[]; columns: DataTableLeaf<T>[]; onRow?: DataTableRowEvents<T> }) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: "{ nodes: DataTableNode<T>[]; columns: DataTableLeaf<T>[]; onRow?: DataTableRowEvents<T> }", signature: { properties: [{ key: "nodes", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "columns", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !0 } }, { key: "header", value: { name: "ReactNode", required: !0 } }, { key: "source", value: { name: "signature", type: "object", raw: `{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !1 } }, { key: "header", value: { name: "ReactNode", required: !1 } }, { key: "body", value: { name: "signature", type: "function", raw: "(row: T, column: DataTableColumnProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "editor", value: { name: "signature", type: "function", raw: `(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`, signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }, { type: { name: "signature", type: "function", raw: "(value: unknown) => void", signature: { arguments: [{ type: { name: "unknown" }, name: "value" }], return: { name: "void" } } }, name: "onChange" }, { type: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, name: "onSave" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "footer", value: { name: "ReactNode", required: !1 } }, { key: "align", value: { name: "union", raw: '"left" | "center" | "right"', elements: [{ name: "literal", value: '"left"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"right"' }], required: !1 } }, { key: "width", value: { name: "number", required: !1 } }, { key: "sortable", value: { name: "boolean", required: !1 } }, { key: "toggleable", value: { name: "boolean", required: !1 } }, { key: "filterable", value: { name: "boolean", required: !1 } }, { key: "filter", value: { name: "union", raw: `| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`, elements: [{ name: "signature", type: "object", raw: '{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"search"', required: !0 } }, { key: "operator", value: { name: "union", raw: '"contains" | "equals"', elements: [{ name: "literal", value: '"contains"' }, { name: "literal", value: '"equals"' }], required: !1 } }, { key: "placeholder", value: { name: "string", required: !1 } }] } }, { name: "signature", type: "object", raw: '{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"compare"', required: !0 } }, { key: "operators", value: { name: "Array", elements: [{ name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 }], raw: "DataTableCompareOp[]", required: !1 } }, { key: "valueType", value: { name: "union", raw: '"number" | "date"', elements: [{ name: "literal", value: '"number"' }, { name: "literal", value: '"date"' }], required: !1 } }] } }, { name: "signature", type: "object", raw: `{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`, signature: { properties: [{ key: "type", value: { name: "literal", value: '"select"', required: !0 } }, { key: "multiple", value: { name: "boolean", required: !1 } }, { key: "filters", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ text: ReactNode; value: string | number | boolean }", signature: { properties: [{ key: "text", value: { name: "ReactNode", required: !0 } }, { key: "value", value: { name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }], required: !0 } }] } }], raw: "Array<{ text: ReactNode; value: string | number | boolean }>", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"custom"', required: !0 } }, { key: "filterDropdown", value: { name: "signature", type: "function", raw: "(props: DataTableFilterDropdownProps) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`, signature: { properties: [{ key: "selectedKeys", value: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]", required: !0 } }, { key: "setSelectedKeys", value: { name: "signature", type: "function", raw: "(keys: DataTableFilterValue[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]" }, name: "keys" }], return: { name: "void" } }, required: !0 } }, { key: "confirm", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "clearFilters", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "close", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }] } }, name: "props" }], return: { name: "ReactNode" } }, required: !0 } }] } }], required: !1 } }, { key: "onFilter", value: { name: "signature", type: "function", raw: "(value: DataTableFilterValue, row: T) => boolean", signature: { arguments: [{ type: { name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, name: "value" }, { type: { name: "T" }, name: "row" }], return: { name: "boolean" } }, required: !1 } }, { key: "resizable", value: { name: "boolean", required: !1 } }, { key: "draggable", value: { name: "boolean", required: !1 } }, { key: "ellipsis", value: { name: "boolean", required: !1 } }, { key: "grouped", value: { name: "boolean", required: !1 } }, { key: "group", value: { name: "boolean", required: !1 } }, { key: "actions", value: { name: "boolean", required: !1 } }, { key: "actionsMenu", value: { name: "boolean", required: !1 } }, { key: "actionsAt", value: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }], required: !1 } }, { key: "children", value: { name: "ReactNode", required: !1 } }] }, required: !0 } }, { key: "segmentId", value: { name: "string", required: !0 } }] } }], raw: "DataTableLeaf<T>[]", required: !0 } }, { key: "onRow", value: { name: "signature", type: "object", raw: `{\r
  onClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onDoubleClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseEnter?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseLeave?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onContextMenu?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
}`, signature: { properties: [{ key: "onClick", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onDoubleClick", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onMouseEnter", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onMouseLeave", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onContextMenu", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }] }, required: !1 } }] } }, name: "props" }], return: { name: "ReactNode" } } }, description: "" }, onRow: { required: !1, tsType: { name: "signature", type: "object", raw: `{\r
  onClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onDoubleClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseEnter?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseLeave?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onContextMenu?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
}`, signature: { properties: [{ key: "onClick", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onDoubleClick", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onMouseEnter", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onMouseLeave", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onContextMenu", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }] } }, description: "" }, maxBodyHeight: { required: !1, tsType: { name: "number" }, description: "" }, limits: { required: !0, tsType: { name: "Array", elements: [{ name: "number" }], raw: "number[]" }, description: "" }, groupLayout: { required: !0, tsType: { name: "union", raw: '"default" | "group-first" | "grouped-first" | "unified"', elements: [{ name: "literal", value: '"default"' }, { name: "literal", value: '"group-first"' }, { name: "literal", value: '"grouped-first"' }, { name: "literal", value: '"unified"' }] }, description: "" }, groupAt: { required: !0, tsType: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }] }, description: "" }, editMode: { required: !1, tsType: { name: "union", raw: '"cell" | "row"', elements: [{ name: "literal", value: '"cell"' }, { name: "literal", value: '"row"' }] }, description: "" }, multiSort: { required: !0, tsType: { name: "boolean" }, description: "" }, selected: { required: !0, tsType: { name: "Array", elements: [{ name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }], raw: "Array<number | string>" }, description: "" }, setSelected: { required: !0, tsType: { name: "signature", type: "function", raw: "(next: Array<number | string>) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }], raw: "Array<number | string>" }, name: "next" }], return: { name: "void" } } }, description: "" }, edit: { required: !0, tsType: { name: "union", raw: "{ index: number | string; field?: string } | null", elements: [{ name: "signature", type: "object", raw: "{ index: number | string; field?: string }", signature: { properties: [{ key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "field", value: { name: "string", required: !1 } }] } }, { name: "null" }] }, description: "" }, draft: { required: !0, tsType: { name: "union", raw: "T | null", elements: [{ name: "T" }, { name: "null" }] }, description: "" }, setDraft: { required: !0, tsType: { name: "signature", type: "function", raw: "(value: T | null | ((current: T | null) => T | null)) => void", signature: { arguments: [{ type: { name: "union", raw: "T | null | ((current: T | null) => T | null)", elements: [{ name: "T" }, { name: "null" }, { name: "unknown" }] }, name: "value" }], return: { name: "void" } } }, description: "" }, startEdit: { required: !0, tsType: { name: "signature", type: "function", raw: "(row: T, index: number | string, field?: string) => void", signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, name: "index" }, { type: { name: "string" }, name: "field" }], return: { name: "void" } } }, description: "" }, saveEdit: { required: !0, tsType: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, description: "" }, openArrays: { required: !0, tsType: { name: "Array", elements: [{ name: "string" }], raw: "string[]" }, description: "" }, setOpenArrays: { required: !0, tsType: { name: "signature", type: "function", raw: "(value: string[] | ((current: string[]) => string[])) => void", signature: { arguments: [{ type: { name: "union", raw: "string[] | ((current: string[]) => string[])", elements: [{ name: "Array", elements: [{ name: "string" }], raw: "string[]" }, { name: "unknown" }] }, name: "value" }], return: { name: "void" } } }, description: "" }, menuKey: { required: !0, tsType: { name: "union", raw: "string | null", elements: [{ name: "string" }, { name: "null" }] }, description: "" }, setMenuKey: { required: !0, tsType: { name: "signature", type: "function", raw: "(value: string | null) => void", signature: { arguments: [{ type: { name: "union", raw: "string | null", elements: [{ name: "string" }, { name: "null" }] }, name: "value" }], return: { name: "void" } } }, description: "" }, toggleExpand: { required: !0, tsType: { name: "signature", type: "function", raw: "(key: string) => void", signature: { arguments: [{ type: { name: "string" }, name: "key" }], return: { name: "void" } } }, description: "" }, filters: { required: !0, tsType: { name: "Record", elements: [{ name: "string" }, { name: "union", raw: 'import("../types").DataTableFilterValue | undefined', elements: [{ name: "unknown" }, { name: "undefined" }] }], raw: 'Record<string, import("../types").DataTableFilterValue | undefined>' }, description: "" }, setFilters: { required: !0, tsType: { name: "signature", type: "function", raw: '(next: Record<string, import("../types").DataTableFilterValue | undefined>) => void', signature: { arguments: [{ type: { name: "Record", elements: [{ name: "string" }, { name: "union", raw: 'import("../types").DataTableFilterValue | undefined', elements: [{ name: "unknown" }, { name: "undefined" }] }], raw: 'Record<string, import("../types").DataTableFilterValue | undefined>' }, name: "next" }], return: { name: "void" } } }, description: "" }, openFilter: { required: !0, tsType: { name: "union", raw: "string | null", elements: [{ name: "string" }, { name: "null" }] }, description: "" }, setOpenFilter: { required: !0, tsType: { name: "signature", type: "function", raw: "(value: string | null | ((current: string | null) => string | null)) => void", signature: { arguments: [{ type: { name: "union", raw: "string | null | ((current: string | null) => string | null)", elements: [{ name: "string" }, { name: "null" }, { name: "unknown" }] }, name: "value" }], return: { name: "void" } } }, description: "" }, filterAnchors: { required: !0, tsType: { name: "signature", type: "object", raw: "{ current: Record<string, HTMLButtonElement | null> }", signature: { properties: [{ key: "current", value: { name: "Record", elements: [{ name: "string" }, { name: "union", raw: "HTMLButtonElement | null", elements: [{ name: "HTMLButtonElement" }, { name: "null" }] }], raw: "Record<string, HTMLButtonElement | null>", required: !0 } }] } }, description: "" }, rules: { required: !0, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ key: string; descending: boolean }", signature: { properties: [{ key: "key", value: { name: "string", required: !0 } }, { key: "descending", value: { name: "boolean", required: !0 } }] } }], raw: "DataTableSortRule[]" }, description: "" }, commitRules: { required: !0, tsType: { name: "signature", type: "function", raw: "(next: DataTableSortRule[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ key: string; descending: boolean }", signature: { properties: [{ key: "key", value: { name: "string", required: !0 } }, { key: "descending", value: { name: "boolean", required: !0 } }] } }], raw: "DataTableSortRule[]" }, name: "next" }], return: { name: "void" } } }, description: "" }, setPage: { required: !0, tsType: { name: "signature", type: "function", raw: "(next: number) => void", signature: { arguments: [{ type: { name: "number" }, name: "next" }], return: { name: "void" } } }, description: "" }, widths: { required: !0, tsType: { name: "Record", elements: [{ name: "string" }, { name: "number" }], raw: "Record<string, number>" }, description: "" }, startResize: { required: !0, tsType: { name: "signature", type: "function", raw: '(field: string, event: import("react").PointerEvent<HTMLSpanElement>) => void', signature: { arguments: [{ type: { name: "string" }, name: "field" }, { type: { name: "unknown" }, name: "event" }], return: { name: "void" } } }, description: "" }, drag: { required: !0, tsType: { name: "union", raw: '{ kind: "segment"; id: string } | { kind: "field"; segmentId: string; field: string } | null', elements: [{ name: "signature", type: "object", raw: '{ kind: "segment"; id: string }', signature: { properties: [{ key: "kind", value: { name: "literal", value: '"segment"', required: !0 } }, { key: "id", value: { name: "string", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ kind: "field"; segmentId: string; field: string }', signature: { properties: [{ key: "kind", value: { name: "literal", value: '"field"', required: !0 } }, { key: "segmentId", value: { name: "string", required: !0 } }, { key: "field", value: { name: "string", required: !0 } }] } }, { name: "null" }] }, description: "" }, setDrag: { required: !0, tsType: { name: "signature", type: "function", raw: '(value: DataTableViewModel<T>["drag"]) => void', signature: { arguments: [{ type: { name: "union", raw: 'DataTableViewModel<T>["drag"]' }, name: "value" }], return: { name: "void" } } }, description: "" }, dragOver: { required: !0, tsType: { name: "union", raw: '{ kind: "segment"; id: string } | { kind: "field"; segmentId: string; field: string } | null', elements: [{ name: "signature", type: "object", raw: '{ kind: "segment"; id: string }', signature: { properties: [{ key: "kind", value: { name: "literal", value: '"segment"', required: !0 } }, { key: "id", value: { name: "string", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ kind: "field"; segmentId: string; field: string }', signature: { properties: [{ key: "kind", value: { name: "literal", value: '"field"', required: !0 } }, { key: "segmentId", value: { name: "string", required: !0 } }, { key: "field", value: { name: "string", required: !0 } }] } }, { name: "null" }] }, description: "" }, setDragOver: { required: !0, tsType: { name: "signature", type: "function", raw: '(value: DataTableViewModel<T>["dragOver"]) => void', signature: { arguments: [{ type: { name: "union", raw: 'DataTableViewModel<T>["dragOver"]' }, name: "value" }], return: { name: "void" } } }, description: "" }, dropSegment: { required: !0, tsType: { name: "signature", type: "function", raw: "(targetId: string) => void", signature: { arguments: [{ type: { name: "string" }, name: "targetId" }], return: { name: "void" } } }, description: "" }, dropField: { required: !0, tsType: { name: "signature", type: "function", raw: "(segmentId: string, targetField: string) => void", signature: { arguments: [{ type: { name: "string" }, name: "segmentId" }, { type: { name: "string" }, name: "targetField" }], return: { name: "void" } } }, description: "" }, segments: { required: !0, tsType: { name: "Array", elements: [{ name: "unknown" }], raw: 'import("../types").DataTableSegment<T>[]' }, description: "" }, ordered: { required: !0, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !0 } }, { key: "header", value: { name: "ReactNode", required: !0 } }, { key: "source", value: { name: "signature", type: "object", raw: `{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !1 } }, { key: "header", value: { name: "ReactNode", required: !1 } }, { key: "body", value: { name: "signature", type: "function", raw: "(row: T, column: DataTableColumnProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "editor", value: { name: "signature", type: "function", raw: `(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`, signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }, { type: { name: "signature", type: "function", raw: "(value: unknown) => void", signature: { arguments: [{ type: { name: "unknown" }, name: "value" }], return: { name: "void" } } }, name: "onChange" }, { type: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, name: "onSave" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "footer", value: { name: "ReactNode", required: !1 } }, { key: "align", value: { name: "union", raw: '"left" | "center" | "right"', elements: [{ name: "literal", value: '"left"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"right"' }], required: !1 } }, { key: "width", value: { name: "number", required: !1 } }, { key: "sortable", value: { name: "boolean", required: !1 } }, { key: "toggleable", value: { name: "boolean", required: !1 } }, { key: "filterable", value: { name: "boolean", required: !1 } }, { key: "filter", value: { name: "union", raw: `| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`, elements: [{ name: "signature", type: "object", raw: '{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"search"', required: !0 } }, { key: "operator", value: { name: "union", raw: '"contains" | "equals"', elements: [{ name: "literal", value: '"contains"' }, { name: "literal", value: '"equals"' }], required: !1 } }, { key: "placeholder", value: { name: "string", required: !1 } }] } }, { name: "signature", type: "object", raw: '{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"compare"', required: !0 } }, { key: "operators", value: { name: "Array", elements: [{ name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 }], raw: "DataTableCompareOp[]", required: !1 } }, { key: "valueType", value: { name: "union", raw: '"number" | "date"', elements: [{ name: "literal", value: '"number"' }, { name: "literal", value: '"date"' }], required: !1 } }] } }, { name: "signature", type: "object", raw: `{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`, signature: { properties: [{ key: "type", value: { name: "literal", value: '"select"', required: !0 } }, { key: "multiple", value: { name: "boolean", required: !1 } }, { key: "filters", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ text: ReactNode; value: string | number | boolean }", signature: { properties: [{ key: "text", value: { name: "ReactNode", required: !0 } }, { key: "value", value: { name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }], required: !0 } }] } }], raw: "Array<{ text: ReactNode; value: string | number | boolean }>", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"custom"', required: !0 } }, { key: "filterDropdown", value: { name: "signature", type: "function", raw: "(props: DataTableFilterDropdownProps) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`, signature: { properties: [{ key: "selectedKeys", value: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]", required: !0 } }, { key: "setSelectedKeys", value: { name: "signature", type: "function", raw: "(keys: DataTableFilterValue[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]" }, name: "keys" }], return: { name: "void" } }, required: !0 } }, { key: "confirm", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "clearFilters", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "close", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }] } }, name: "props" }], return: { name: "ReactNode" } }, required: !0 } }] } }], required: !1 } }, { key: "onFilter", value: { name: "signature", type: "function", raw: "(value: DataTableFilterValue, row: T) => boolean", signature: { arguments: [{ type: { name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, name: "value" }, { type: { name: "T" }, name: "row" }], return: { name: "boolean" } }, required: !1 } }, { key: "resizable", value: { name: "boolean", required: !1 } }, { key: "draggable", value: { name: "boolean", required: !1 } }, { key: "ellipsis", value: { name: "boolean", required: !1 } }, { key: "grouped", value: { name: "boolean", required: !1 } }, { key: "group", value: { name: "boolean", required: !1 } }, { key: "actions", value: { name: "boolean", required: !1 } }, { key: "actionsMenu", value: { name: "boolean", required: !1 } }, { key: "actionsAt", value: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }], required: !1 } }, { key: "children", value: { name: "ReactNode", required: !1 } }] }, required: !0 } }, { key: "segmentId", value: { name: "string", required: !0 } }] } }], raw: "DataTableLeaf<T>[]" }, description: "" }, keys: { required: !0, tsType: { name: "Array", elements: [{ name: "string" }], raw: "string[]" }, description: "" }, pageNodes: { required: !0, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }], raw: "DataTableNode<T>[]" }, description: "" }, bodyNodes: { required: !0, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }], raw: "DataTableNode<T>[]" }, description: "" }, windowed: { required: !0, tsType: { name: "union", raw: "{ items: DataTableNode<T>[]; padTop: number; padBottom: number } | null", elements: [{ name: "signature", type: "object", raw: "{ items: DataTableNode<T>[]; padTop: number; padBottom: number }", signature: { properties: [{ key: "items", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "padTop", value: { name: "number", required: !0 } }, { key: "padBottom", value: { name: "number", required: !0 } }] } }, { name: "null" }] }, description: "" }, busy: { required: !0, tsType: { name: "boolean" }, description: "" }, colSpan: { required: !0, tsType: { name: "number" }, description: "" }, source: { required: !0, tsType: { name: "Array", elements: [{ name: "T" }], raw: "T[]" }, description: "" }, leaves: { required: !0, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !0 } }, { key: "header", value: { name: "ReactNode", required: !0 } }, { key: "source", value: { name: "signature", type: "object", raw: `{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !1 } }, { key: "header", value: { name: "ReactNode", required: !1 } }, { key: "body", value: { name: "signature", type: "function", raw: "(row: T, column: DataTableColumnProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "editor", value: { name: "signature", type: "function", raw: `(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`, signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }, { type: { name: "signature", type: "function", raw: "(value: unknown) => void", signature: { arguments: [{ type: { name: "unknown" }, name: "value" }], return: { name: "void" } } }, name: "onChange" }, { type: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, name: "onSave" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "footer", value: { name: "ReactNode", required: !1 } }, { key: "align", value: { name: "union", raw: '"left" | "center" | "right"', elements: [{ name: "literal", value: '"left"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"right"' }], required: !1 } }, { key: "width", value: { name: "number", required: !1 } }, { key: "sortable", value: { name: "boolean", required: !1 } }, { key: "toggleable", value: { name: "boolean", required: !1 } }, { key: "filterable", value: { name: "boolean", required: !1 } }, { key: "filter", value: { name: "union", raw: `| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`, elements: [{ name: "signature", type: "object", raw: '{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"search"', required: !0 } }, { key: "operator", value: { name: "union", raw: '"contains" | "equals"', elements: [{ name: "literal", value: '"contains"' }, { name: "literal", value: '"equals"' }], required: !1 } }, { key: "placeholder", value: { name: "string", required: !1 } }] } }, { name: "signature", type: "object", raw: '{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"compare"', required: !0 } }, { key: "operators", value: { name: "Array", elements: [{ name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 }], raw: "DataTableCompareOp[]", required: !1 } }, { key: "valueType", value: { name: "union", raw: '"number" | "date"', elements: [{ name: "literal", value: '"number"' }, { name: "literal", value: '"date"' }], required: !1 } }] } }, { name: "signature", type: "object", raw: `{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`, signature: { properties: [{ key: "type", value: { name: "literal", value: '"select"', required: !0 } }, { key: "multiple", value: { name: "boolean", required: !1 } }, { key: "filters", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ text: ReactNode; value: string | number | boolean }", signature: { properties: [{ key: "text", value: { name: "ReactNode", required: !0 } }, { key: "value", value: { name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }], required: !0 } }] } }], raw: "Array<{ text: ReactNode; value: string | number | boolean }>", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"custom"', required: !0 } }, { key: "filterDropdown", value: { name: "signature", type: "function", raw: "(props: DataTableFilterDropdownProps) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`, signature: { properties: [{ key: "selectedKeys", value: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]", required: !0 } }, { key: "setSelectedKeys", value: { name: "signature", type: "function", raw: "(keys: DataTableFilterValue[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]" }, name: "keys" }], return: { name: "void" } }, required: !0 } }, { key: "confirm", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "clearFilters", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "close", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }] } }, name: "props" }], return: { name: "ReactNode" } }, required: !0 } }] } }], required: !1 } }, { key: "onFilter", value: { name: "signature", type: "function", raw: "(value: DataTableFilterValue, row: T) => boolean", signature: { arguments: [{ type: { name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, name: "value" }, { type: { name: "T" }, name: "row" }], return: { name: "boolean" } }, required: !1 } }, { key: "resizable", value: { name: "boolean", required: !1 } }, { key: "draggable", value: { name: "boolean", required: !1 } }, { key: "ellipsis", value: { name: "boolean", required: !1 } }, { key: "grouped", value: { name: "boolean", required: !1 } }, { key: "group", value: { name: "boolean", required: !1 } }, { key: "actions", value: { name: "boolean", required: !1 } }, { key: "actionsMenu", value: { name: "boolean", required: !1 } }, { key: "actionsAt", value: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }], required: !1 } }, { key: "children", value: { name: "ReactNode", required: !1 } }] }, required: !0 } }, { key: "segmentId", value: { name: "string", required: !0 } }] } }], raw: "DataTableLeaf<T>[]" }, description: "" }, columnsOpen: { required: !0, tsType: { name: "boolean" }, description: "" }, setColumnsOpen: { required: !0, tsType: { name: "signature", type: "function", raw: "(value: boolean | ((value: boolean) => boolean)) => void", signature: { arguments: [{ type: { name: "union", raw: "boolean | ((value: boolean) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }] }, name: "value" }], return: { name: "void" } } }, description: "" }, hideField: { required: !0, tsType: { name: "signature", type: "function", raw: "(field: string, nextHidden: boolean) => void", signature: { arguments: [{ type: { name: "string" }, name: "field" }, { type: { name: "boolean" }, name: "nextHidden" }], return: { name: "void" } } }, description: "" }, hidden: { required: !0, tsType: { name: "Array", elements: [{ name: "string" }], raw: "string[]" }, description: "" }, downloadCsv: { required: !0, tsType: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, description: "" }, safePage: { required: !0, tsType: { name: "number" }, description: "" }, isFetcher: { required: !0, tsType: { name: "boolean" }, description: "" }, remotePages: { required: !1, tsType: { name: "number" }, description: "" }, pageCount: { required: !0, tsType: { name: "number" }, description: "" }, clientPageCount: { required: !0, tsType: { name: "number" }, description: "" }, pageSize: { required: !0, tsType: { name: "number" }, description: "" }, setLimitState: { required: !0, tsType: { name: "signature", type: "function", raw: "(value: number) => void", signature: { arguments: [{ type: { name: "number" }, name: "value" }], return: { name: "void" } } }, description: "" }, setScrollTop: { required: !0, tsType: { name: "signature", type: "function", raw: "(value: number) => void", signature: { arguments: [{ type: { name: "number" }, name: "value" }], return: { name: "void" } } }, description: "" }, compact: { required: !0, tsType: { name: "boolean" }, description: "" }, expanded: { required: !0, tsType: { name: "Array", elements: [{ name: "string" }], raw: "string[]" }, description: "" }, markup: { required: !1, tsType: { name: "Pick", elements: [{ name: "intersection", raw: `HTMLAttributes<HTMLDivElement> & {\r
  children?: ReactNode;\r
  size?: SizeName;\r
  striped?: boolean;\r
  hover?: boolean;\r
  dense?: boolean;\r
  /** Краткая форма границ, если rowBorder / colBorder / border не заданы. */\r
  borders?: MarkupTableBorders;\r
  rowBorder?: boolean;\r
  colBorder?: boolean;\r
  border?: boolean;\r
  showTitle?: boolean;\r
  layout?: MarkupTableLayout;\r
  stickyHeader?: boolean | { top: number };\r
  style?: CSSProperties;\r
}`, elements: [{ name: "HTMLAttributes", elements: [{ name: "HTMLDivElement" }], raw: "HTMLAttributes<HTMLDivElement>" }, { name: "signature", type: "object", raw: `{\r
  children?: ReactNode;\r
  size?: SizeName;\r
  striped?: boolean;\r
  hover?: boolean;\r
  dense?: boolean;\r
  /** Краткая форма границ, если rowBorder / colBorder / border не заданы. */\r
  borders?: MarkupTableBorders;\r
  rowBorder?: boolean;\r
  colBorder?: boolean;\r
  border?: boolean;\r
  showTitle?: boolean;\r
  layout?: MarkupTableLayout;\r
  stickyHeader?: boolean | { top: number };\r
  style?: CSSProperties;\r
}`, signature: { properties: [{ key: "children", value: { name: "ReactNode", required: !1 } }, { key: "size", value: { name: "unknown[number]", raw: "(typeof SIZE_KEYS)[number]", required: !1 } }, { key: "striped", value: { name: "boolean", required: !1 } }, { key: "hover", value: { name: "boolean", required: !1 } }, { key: "dense", value: { name: "boolean", required: !1 } }, { key: "borders", value: { name: "union", raw: '"none" | "rows" | "columns" | "all"', elements: [{ name: "literal", value: '"none"' }, { name: "literal", value: '"rows"' }, { name: "literal", value: '"columns"' }, { name: "literal", value: '"all"' }], required: !1 }, description: "Краткая форма границ, если rowBorder / colBorder / border не заданы." }, { key: "rowBorder", value: { name: "boolean", required: !1 } }, { key: "colBorder", value: { name: "boolean", required: !1 } }, { key: "border", value: { name: "boolean", required: !1 } }, { key: "showTitle", value: { name: "boolean", required: !1 } }, { key: "layout", value: { name: "union", raw: '"auto" | "fixed"', elements: [{ name: "literal", value: '"auto"' }, { name: "literal", value: '"fixed"' }], required: !1 } }, { key: "stickyHeader", value: { name: "union", raw: "boolean | { top: number }", elements: [{ name: "boolean" }, { name: "signature", type: "object", raw: "{ top: number }", signature: { properties: [{ key: "top", value: { name: "number", required: !0 } }] } }], required: !1 } }, { key: "style", value: { name: "CSSProperties", required: !1 } }] } }] }, { name: "union", raw: `| "size"\r
| "striped"\r
| "hover"\r
| "dense"\r
| "borders"\r
| "rowBorder"\r
| "colBorder"\r
| "border"\r
| "showTitle"\r
| "layout"\r
| "stickyHeader"`, elements: [{ name: "literal", value: '"size"' }, { name: "literal", value: '"striped"' }, { name: "literal", value: '"hover"' }, { name: "literal", value: '"dense"' }, { name: "literal", value: '"borders"' }, { name: "literal", value: '"rowBorder"' }, { name: "literal", value: '"colBorder"' }, { name: "literal", value: '"border"' }, { name: "literal", value: '"showTitle"' }, { name: "literal", value: '"layout"' }, { name: "literal", value: '"stickyHeader"' }] }], raw: `Pick<\r
  MarkupTableProps,\r
  | "size"\r
  | "striped"\r
  | "hover"\r
  | "dense"\r
  | "borders"\r
  | "rowBorder"\r
  | "colBorder"\r
  | "border"\r
  | "showTitle"\r
  | "layout"\r
  | "stickyHeader"\r
>` }, description: "" } } };
function Sr(a) {
  const t = `${a}.`;
  return {
    clear() {
      const n = [];
      for (let l = 0; l < localStorage.length; l += 1) {
        const u = localStorage.key(l);
        u != null && u.startsWith(t) && n.push(u);
      }
      for (const l of n) localStorage.removeItem(l);
    },
    setItem(n, l) {
      localStorage.setItem(`${t}${n}`, JSON.stringify(l));
    },
    getItem(n) {
      const l = localStorage.getItem(`${t}${n}`);
      if (!l) return null;
      try {
        return JSON.parse(l);
      } catch {
        return null;
      }
    },
    removeItem(n) {
      localStorage.removeItem(`${t}${n}`);
    }
  };
}
function Da(a, t, n) {
  if (!a) return n;
  const l = a.getItem(t);
  return l ?? n;
}
const Er = 40;
function Fr(a) {
  const [t, n] = N(!1);
  return tn(() => {
    if (!a || typeof window.matchMedia != "function") {
      n(!1);
      return;
    }
    const l = window.matchMedia(ar(a)), u = () => n(l.matches);
    return u(), l.addEventListener("change", u), () => l.removeEventListener("change", u);
  }, [a]), t;
}
function jn({
  data: a,
  children: t,
  style: n,
  noDataText: l = "Нет данных",
  loading: u = !1,
  error: d,
  limit: s = 15,
  limits: p = [15, 30, 50, 75, 100],
  page: k,
  onPageChange: _,
  withPagination: _e = !0,
  withHeader: ce = !0,
  withHeaderToggling: Ye = !0,
  withExcelExport: x = !1,
  excelFileName: Me = "table",
  selectable: j,
  selectedRows: F,
  onSelectedRowsChange: ee,
  storage: ae,
  hiddenColumns: ne,
  onToggleColumn: be,
  columnOrder: ge,
  onColumnOrder: se,
  columnWidths: c,
  onColumnResize: H,
  columnFilters: Se,
  onColumnFiltersChange: $,
  filterMode: ye,
  sortKey: z,
  sortDesc: Ra = !1,
  sortRules: M,
  onSortRulesChange: ve,
  multiSort: V = !1,
  groupKeys: Ge,
  groupLayout: la = "default",
  groupAt: fe = "start",
  editMode: Ee,
  onRowEditComplete: re,
  rowActions: Y,
  rowActionsPanel: ia,
  rowActionsAt: W = "end",
  rowActionsOnHover: Te,
  bulkActions: Fe,
  breakpoint: je,
  layout: ua,
  onRow: L,
  markup: Xe,
  virtualizeThreshold: te,
  maxBodyHeight: G
}) {
  const { colors: Le } = xn(), y = Na(() => ae ? Sr(ae) : void 0, [ae]), le = Na(() => Mn(t), [t]), C = Na(() => nr(le), [le]), Ke = Fr(je), S = typeof a == "function", O = ye ?? (S ? "server" : "client"), [oa, Aa] = N(() => Da(y, "columns.hidden", [])), [Je, K] = N(() => Da(y, "columns.sorted", [])), [we, X] = N(() => Da(y, "columns.segments", [])), [sa, de] = N(
    () => Da(y, "columns.sort", M ?? (z ? [{ key: z, descending: Ra }] : []))
  ), [Pa, Ve] = N(
    () => Da(y, "columns.filters", {})
  ), [da, ke] = N({}), [ma, pa] = N(() => Da(y, "nodes.selected", [])), [Ze, ca] = N(s), [_a, me] = N(1), [ba, Oe] = N(null), [Qe, E] = N(!1), [J, qe] = N([]), [A, he] = N([]), [Be, Ma] = N(null), [ie, pe] = N(null), [Ha, Sa] = N(null), [ga, Ea] = N(null), [ya, Ie] = N(null), [$a, un] = N([]), [Fa, za] = N(), [on, ja] = N(!1), [Wa, Ua] = N(0), Ya = Ba({}), La = Ba(!1), va = ne ?? oa, Ga = ge ?? Je, Xa = M ?? sa, De = Se ?? Pa, Ka = { ...da, ...c }, fa = F ?? ma, He = k ?? _a, $e = Ze > 0 ? Ze : 15;
  tn(() => {
    if (!y || La.current) return;
    La.current = !0;
    const m = {};
    for (const T of C) {
      const R = y.getItem(`columns.${T.field}.width`);
      typeof R == "number" && (m[T.field] = R);
    }
    Object.keys(m).length > 0 && ke(m);
  }, [y, C]);
  const Va = JSON.stringify(De);
  tn(() => {
    if (typeof a != "function") return;
    let m = !1;
    return ja(!0), a({ limit: $e, page: He, filters: De }).then((T) => {
      m || (un(T.data), za(T.pages ?? (T.total != null ? Math.max(1, Math.ceil(T.total / $e)) : void 0)), ja(!1));
    }).catch(() => {
      m || ja(!1);
    }), () => {
      m = !0;
    };
  }, [a, He, $e, Va, De]);
  const Ne = S ? $a : a, Oa = Ne.map((m, T) => ({ row: m, index: T })), Ja = O === "client" ? mr(Oa, C.map((m) => m.source), De) : Oa, Ta = wr(Ja, Xa), ze = Ge ?? C.filter((m) => m.source.grouped).map((m) => m.field), wa = ze.length > 0 ? cn(Ta, ze) : cn(Ta, []), ea = Math.max(1, Math.ceil(wa.length / $e)), sn = S ? Fa ?? He : ea, Za = S ? He : Math.min(He, ea), Qa = S ? wa : vr(wa, Za, $e), ka = Na(() => Rn(le), [le]), xe = rr(wn(ka, we, Ga), va), aa = xe.flatMap((m) => m.leaves), qa = aa.some((m) => m.source.actions), e = Te ?? (!!(Y != null && Y.length) && !qa), r = e && !qa && !!(Y != null && Y.length), o = Ee === "row" && ga !== null && !qa && !r, v = r && W === "start" || o && W === "start", g = r && W === "end" || o && W === "end", { actionLeavesStart: w, actionLeavesEnd: q } = lr(aa, W), h = Na(() => An(xe), [xe]), U = ir(xe) + (j ? 1 : 0) + w.length + q.length + (v ? 1 : 0) + (g ? 1 : 0) + (la === "unified" && ze.length > 0 ? 1 : 0), ue = xa(Qa), Re = ze.length === 0 && te != null && G != null && ue.length >= te && G != null ? fr(ue, Wa, G, Er) : null, yn = Re ? Re.items : Qa, Ln = u || on, vn = (m) => {
    _ == null || _(m), k === void 0 && me(m);
  }, Kn = (m) => {
    ee == null || ee(m), F === void 0 && (pa(m), y == null || y.setItem("nodes.selected", m));
  }, Vn = (m) => {
    $ == null || $(m), Se === void 0 && (Ve(m), y == null || y.setItem("columns.filters", m)), vn(1);
  }, On = (m, T) => {
    const R = T ? [.../* @__PURE__ */ new Set([...va, m])] : va.filter((B) => B !== m);
    be == null || be(m, T), ne === void 0 && (Aa(R), y == null || y.setItem("columns.hidden", R));
  }, Bn = (m) => {
    ve == null || ve(m), M === void 0 && (de(m), y == null || y.setItem("columns.sort", m));
  }, In = (m) => {
    qe((T) => T.includes(m) ? T.filter((R) => R !== m) : [...T, m]);
  }, Hn = (m, T, R) => {
    Ea({ index: T, field: R }), Ie({ ...m });
  }, $n = () => {
    !ga || !ya || (re == null || re(ya, ga.index), Ea(null), Ie(null));
  }, zn = () => {
    const m = or(Ta.map((P) => P.row), aa), T = new Blob([m], { type: "text/csv;charset=utf-8" }), R = URL.createObjectURL(T), B = document.createElement("a");
    B.href = R, B.download = `${Me}.csv`, B.click(), URL.revokeObjectURL(R);
  }, Wn = (m, T) => {
    T.preventDefault(), T.stopPropagation();
    const R = aa.filter((Q) => !Q.source.actions).map((Q) => Q.field), B = R.indexOf(m), P = B >= 0 ? R[B + 1] : void 0;
    if (!P) return;
    const Z = T.clientX, na = (Q) => {
      var We;
      return Ka[Q] ?? ((We = C.find((ta) => ta.field === Q)) == null ? void 0 : We.source.width) ?? 160;
    }, ra = na(m), oe = na(P), ha = (Q) => {
      const { width: We, nextWidth: ta } = ur(ra, oe, Q, Pn);
      return ke((Un) => ({ ...Un, [m]: We, [P]: ta })), { width: We, nextWidth: ta };
    }, en = (Q) => {
      ha(Q.clientX - Z);
    }, Ae = (Q) => {
      const { width: We, nextWidth: ta } = ha(Q.clientX - Z);
      H == null || H(m, We), H == null || H(P, ta), y == null || y.setItem(`columns.${m}.width`, We), y == null || y.setItem(`columns.${P}.width`, ta), window.removeEventListener("pointermove", en), window.removeEventListener("pointerup", Ae);
    };
    window.addEventListener("pointermove", en), window.addEventListener("pointerup", Ae);
  }, fn = (m, T) => {
    se == null || se(T), ge === void 0 && (K(T), y == null || y.setItem("columns.sorted", T)), X(m), y == null || y.setItem("columns.segments", m);
  };
  return /* @__PURE__ */ i(
    Fn,
    {
      colors: Le,
      style: n,
      noDataText: l,
      error: d,
      withPagination: _e,
      withHeader: ce,
      withHeaderToggling: Ye,
      withExcelExport: x,
      selectable: j,
      rowActions: Y,
      rowActionsPanel: ia,
      rowActionsAt: W,
      rowActionsOnHover: e,
      hasActionsColumn: qa,
      showHoverSlot: r,
      hoverSlotStart: v,
      hoverSlotEnd: g,
      actionLeavesStart: w,
      actionLeavesEnd: q,
      dataSegments: h,
      bulkActions: Fe,
      breakpoint: je,
      layout: ua,
      onRow: L,
      maxBodyHeight: G,
      limits: p,
      groupLayout: la,
      groupAt: fe,
      editMode: Ee,
      multiSort: V,
      selected: fa,
      setSelected: Kn,
      edit: ga,
      draft: ya,
      setDraft: Ie,
      startEdit: Hn,
      saveEdit: $n,
      openArrays: A,
      setOpenArrays: he,
      menuKey: Be,
      setMenuKey: Ma,
      toggleExpand: In,
      filters: De,
      setFilters: Vn,
      openFilter: ba,
      setOpenFilter: Oe,
      filterAnchors: Ya,
      rules: Xa,
      commitRules: Bn,
      setPage: vn,
      widths: Ka,
      startResize: Wn,
      drag: ie,
      setDrag: pe,
      dragOver: Ha,
      setDragOver: Sa,
      dropSegment: (m) => {
        const T = ie;
        if (pe(null), Sa(null), !T || T.kind !== "segment" || T.id === m) return;
        const R = xe.map((oe) => oe.id), B = R.indexOf(T.id), P = R.indexOf(m);
        if (B < 0 || P < 0) return;
        const Z = [...R], [na] = Z.splice(B, 1);
        Z.splice(P, 0, na);
        const ra = wn(ka, Z, Ga);
        fn(
          ra.map((oe) => oe.id),
          ra.flatMap((oe) => oe.leaves.map((ha) => ha.field))
        );
      },
      dropField: (m, T) => {
        const R = ie;
        if (pe(null), Sa(null), !R || R.kind !== "field" || R.segmentId !== m || R.field === T) return;
        const B = xe.map((P) => {
          if (P.id !== m) return P;
          const Z = P.leaves.map((Ae) => Ae.field), na = Z.indexOf(R.field), ra = Z.indexOf(T);
          if (na < 0 || ra < 0) return P;
          const oe = [...Z], [ha] = oe.splice(na, 1);
          oe.splice(ra, 0, ha);
          const en = new Map(P.leaves.map((Ae) => [Ae.field, Ae]));
          return { ...P, leaves: oe.map((Ae) => en.get(Ae)) };
        });
        fn(
          B.map((P) => P.id),
          B.flatMap((P) => P.leaves.map((Z) => Z.field))
        );
      },
      segments: xe,
      ordered: aa,
      keys: ze,
      pageNodes: Qa,
      bodyNodes: yn,
      windowed: Re,
      busy: Ln,
      colSpan: U,
      source: Ne,
      leaves: C,
      columnsOpen: Qe,
      setColumnsOpen: E,
      hideField: On,
      hidden: va,
      downloadCsv: zn,
      safePage: Za,
      isFetcher: S,
      remotePages: Fa,
      pageCount: sn,
      clientPageCount: ea,
      pageSize: $e,
      setLimitState: ca,
      setScrollTop: Ua,
      compact: Ke,
      expanded: J,
      markup: Xe
    }
  );
}
jn.Column = gn;
jn.__docgenInfo = { description: "", methods: [{ name: "Column", docblock: null, modifiers: ["static"], params: [{ name: "_props", optional: !1, type: { name: "signature", type: "object", raw: `{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !1 } }, { key: "header", value: { name: "ReactNode", required: !1 } }, { key: "body", value: { name: "signature", type: "function", raw: "(row: T, column: DataTableColumnProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "editor", value: { name: "signature", type: "function", raw: `(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`, signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }, { type: { name: "signature", type: "function", raw: "(value: unknown) => void", signature: { arguments: [{ type: { name: "unknown" }, name: "value" }], return: { name: "void" } } }, name: "onChange" }, { type: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, name: "onSave" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "footer", value: { name: "ReactNode", required: !1 } }, { key: "align", value: { name: "union", raw: '"left" | "center" | "right"', elements: [{ name: "literal", value: '"left"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"right"' }], required: !1 } }, { key: "width", value: { name: "number", required: !1 } }, { key: "sortable", value: { name: "boolean", required: !1 } }, { key: "toggleable", value: { name: "boolean", required: !1 } }, { key: "filterable", value: { name: "boolean", required: !1 } }, { key: "filter", value: { name: "union", raw: `| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`, elements: [{ name: "signature", type: "object", raw: '{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"search"', required: !0 } }, { key: "operator", value: { name: "union", raw: '"contains" | "equals"', elements: [{ name: "literal", value: '"contains"' }, { name: "literal", value: '"equals"' }], required: !1 } }, { key: "placeholder", value: { name: "string", required: !1 } }] } }, { name: "signature", type: "object", raw: '{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"compare"', required: !0 } }, { key: "operators", value: { name: "Array", elements: [{ name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 }], raw: "DataTableCompareOp[]", required: !1 } }, { key: "valueType", value: { name: "union", raw: '"number" | "date"', elements: [{ name: "literal", value: '"number"' }, { name: "literal", value: '"date"' }], required: !1 } }] } }, { name: "signature", type: "object", raw: `{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`, signature: { properties: [{ key: "type", value: { name: "literal", value: '"select"', required: !0 } }, { key: "multiple", value: { name: "boolean", required: !1 } }, { key: "filters", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ text: ReactNode; value: string | number | boolean }", signature: { properties: [{ key: "text", value: { name: "ReactNode", required: !0 } }, { key: "value", value: { name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }], required: !0 } }] } }], raw: "Array<{ text: ReactNode; value: string | number | boolean }>", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"custom"', required: !0 } }, { key: "filterDropdown", value: { name: "signature", type: "function", raw: "(props: DataTableFilterDropdownProps) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`, signature: { properties: [{ key: "selectedKeys", value: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]", required: !0 } }, { key: "setSelectedKeys", value: { name: "signature", type: "function", raw: "(keys: DataTableFilterValue[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]" }, name: "keys" }], return: { name: "void" } }, required: !0 } }, { key: "confirm", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "clearFilters", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "close", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }] } }, name: "props" }], return: { name: "ReactNode" } }, required: !0 } }] } }], required: !1 } }, { key: "onFilter", value: { name: "signature", type: "function", raw: "(value: DataTableFilterValue, row: T) => boolean", signature: { arguments: [{ type: { name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, name: "value" }, { type: { name: "T" }, name: "row" }], return: { name: "boolean" } }, required: !1 } }, { key: "resizable", value: { name: "boolean", required: !1 } }, { key: "draggable", value: { name: "boolean", required: !1 } }, { key: "ellipsis", value: { name: "boolean", required: !1 } }, { key: "grouped", value: { name: "boolean", required: !1 } }, { key: "group", value: { name: "boolean", required: !1 } }, { key: "actions", value: { name: "boolean", required: !1 } }, { key: "actionsMenu", value: { name: "boolean", required: !1 } }, { key: "actionsAt", value: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }], required: !1 } }, { key: "children", value: { name: "ReactNode", required: !1 } }] }, alias: "DataTableColumnProps" } }], returns: null }], displayName: "DataTable", props: { data: { required: !0, tsType: { name: "union", raw: "T[] | DataTableFetcher<T>", elements: [{ name: "Array", elements: [{ name: "T" }], raw: "T[]" }, { name: "signature", type: "function", raw: `(input: {\r
  limit: number;\r
  page: number;\r
  filters?: Record<string, DataTableFilterValue | undefined>;\r
}) => Promise<DataTablePageResult<T>>`, signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  limit: number;\r
  page: number;\r
  filters?: Record<string, DataTableFilterValue | undefined>;\r
}`, signature: { properties: [{ key: "limit", value: { name: "number", required: !0 } }, { key: "page", value: { name: "number", required: !0 } }, { key: "filters", value: { name: "Record", elements: [{ name: "string" }, { name: "union", raw: "DataTableFilterValue | undefined", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, { name: "undefined" }] }], raw: "Record<string, DataTableFilterValue | undefined>", required: !1 } }] } }, name: "input" }], return: { name: "Promise", elements: [{ name: "signature", type: "object", raw: `{\r
  data: T[];\r
  next: number | string;\r
  total?: number;\r
  pages?: number;\r
}`, signature: { properties: [{ key: "data", value: { name: "Array", elements: [{ name: "T" }], raw: "T[]", required: !0 } }, { key: "next", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "total", value: { name: "number", required: !1 } }, { key: "pages", value: { name: "number", required: !1 } }] } }], raw: "Promise<DataTablePageResult<T>>" } } }] }, description: "" }, children: { required: !1, tsType: { name: "ReactNode" }, description: "" }, style: { required: !1, tsType: { name: "CSSProperties" }, description: "" }, noDataText: { required: !1, tsType: { name: "string" }, description: "", defaultValue: { value: '"Нет данных"', computed: !1 } }, loading: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, error: { required: !1, tsType: { name: "ReactNode" }, description: "" }, limit: { required: !1, tsType: { name: "number" }, description: "", defaultValue: { value: "15", computed: !1 } }, limits: { required: !1, tsType: { name: "Array", elements: [{ name: "number" }], raw: "number[]" }, description: "", defaultValue: { value: "[15, 30, 50, 75, 100]", computed: !1 } }, page: { required: !1, tsType: { name: "number" }, description: "" }, onPageChange: { required: !1, tsType: { name: "signature", type: "function", raw: "(page: number) => void", signature: { arguments: [{ type: { name: "number" }, name: "page" }], return: { name: "void" } } }, description: "" }, withPagination: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "true", computed: !1 } }, withHeader: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "true", computed: !1 } }, withHeaderToggling: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "true", computed: !1 } }, withExcelExport: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, excelFileName: { required: !1, tsType: { name: "string" }, description: "", defaultValue: { value: '"table"', computed: !1 } }, selectable: { required: !1, tsType: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }] }, description: "" }, selectedRows: { required: !1, tsType: { name: "Array", elements: [{ name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }], raw: "Array<number | string>" }, description: "" }, onSelectedRowsChange: { required: !1, tsType: { name: "signature", type: "function", raw: "(rows: Array<number | string>) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }], raw: "Array<number | string>" }, name: "rows" }], return: { name: "void" } } }, description: "" }, storage: { required: !1, tsType: { name: "string" }, description: "" }, hiddenColumns: { required: !1, tsType: { name: "Array", elements: [{ name: "string" }], raw: "string[]" }, description: "" }, onToggleColumn: { required: !1, tsType: { name: "signature", type: "function", raw: "(field: string, hidden: boolean) => void", signature: { arguments: [{ type: { name: "string" }, name: "field" }, { type: { name: "boolean" }, name: "hidden" }], return: { name: "void" } } }, description: "" }, columnOrder: { required: !1, tsType: { name: "Array", elements: [{ name: "string" }], raw: "string[]" }, description: "" }, onColumnOrder: { required: !1, tsType: { name: "signature", type: "function", raw: "(order: string[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "string" }], raw: "string[]" }, name: "order" }], return: { name: "void" } } }, description: "" }, columnWidths: { required: !1, tsType: { name: "Record", elements: [{ name: "string" }, { name: "number" }], raw: "Record<string, number>" }, description: "" }, onColumnResize: { required: !1, tsType: { name: "signature", type: "function", raw: "(field: string, width: number) => void", signature: { arguments: [{ type: { name: "string" }, name: "field" }, { type: { name: "number" }, name: "width" }], return: { name: "void" } } }, description: "" }, columnFilters: { required: !1, tsType: { name: "Record", elements: [{ name: "string" }, { name: "union", raw: "DataTableFilterValue | undefined", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, { name: "undefined" }] }], raw: "Record<string, DataTableFilterValue | undefined>" }, description: "" }, onColumnFiltersChange: { required: !1, tsType: { name: "signature", type: "function", raw: "(filters: Record<string, DataTableFilterValue | undefined>) => void", signature: { arguments: [{ type: { name: "Record", elements: [{ name: "string" }, { name: "union", raw: "DataTableFilterValue | undefined", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, { name: "undefined" }] }], raw: "Record<string, DataTableFilterValue | undefined>" }, name: "filters" }], return: { name: "void" } } }, description: "" }, filterMode: { required: !1, tsType: { name: "union", raw: '"client" | "server"', elements: [{ name: "literal", value: '"client"' }, { name: "literal", value: '"server"' }] }, description: "" }, sortKey: { required: !1, tsType: { name: "string" }, description: "" }, sortDesc: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, sortRules: { required: !1, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ key: string; descending: boolean }", signature: { properties: [{ key: "key", value: { name: "string", required: !0 } }, { key: "descending", value: { name: "boolean", required: !0 } }] } }], raw: "DataTableSortRule[]" }, description: "" }, onSortRulesChange: { required: !1, tsType: { name: "signature", type: "function", raw: "(rules: DataTableSortRule[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ key: string; descending: boolean }", signature: { properties: [{ key: "key", value: { name: "string", required: !0 } }, { key: "descending", value: { name: "boolean", required: !0 } }] } }], raw: "DataTableSortRule[]" }, name: "rules" }], return: { name: "void" } } }, description: "" }, multiSort: { required: !1, tsType: { name: "boolean" }, description: "", defaultValue: { value: "false", computed: !1 } }, groupKeys: { required: !1, tsType: { name: "Array", elements: [{ name: "string" }], raw: "string[]" }, description: "" }, groupLayout: { required: !1, tsType: { name: "union", raw: '"default" | "group-first" | "grouped-first" | "unified"', elements: [{ name: "literal", value: '"default"' }, { name: "literal", value: '"group-first"' }, { name: "literal", value: '"grouped-first"' }, { name: "literal", value: '"unified"' }] }, description: "", defaultValue: { value: '"default"', computed: !1 } }, groupAt: { required: !1, tsType: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }] }, description: "", defaultValue: { value: '"start"', computed: !1 } }, editMode: { required: !1, tsType: { name: "union", raw: '"cell" | "row"', elements: [{ name: "literal", value: '"cell"' }, { name: "literal", value: '"row"' }] }, description: "" }, onRowEditComplete: { required: !1, tsType: { name: "signature", type: "function", raw: "(item: T, index: number | string) => void", signature: { arguments: [{ type: { name: "T" }, name: "item" }, { type: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }, name: "index" }], return: { name: "void" } } }, description: "" }, rowActions: { required: !1, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((node: DataTableNode<T>) => boolean);\r
  hidden?: boolean | ((node: DataTableNode<T>) => boolean);\r
  /** Встроенное редактирование строки — только при \`editMode="row"\` и колонках с \`editor\`. */\r
  edit?: boolean;\r
  /** Обработчик; не нужен при \`edit: true\`. */\r
  onClick?: (item: T, node: DataTableNode<T>) => void;\r
}`, signature: { properties: [{ key: "id", value: { name: "string", required: !0 } }, { key: "label", value: { name: "ReactNode", required: !0 } }, { key: "disabled", value: { name: "union", raw: "boolean | ((node: DataTableNode<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "hidden", value: { name: "union", raw: "boolean | ((node: DataTableNode<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "edit", value: { name: "boolean", required: !1 }, description: 'Встроенное редактирование строки — только при `editMode="row"` и колонках с `editor`.' }, { key: "onClick", value: { name: "signature", type: "function", raw: "(item: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "T" }, name: "item" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 }, description: "Обработчик; не нужен при `edit: true`." }] } }], raw: "DataTableRowAction<T>[]" }, description: "" }, rowActionsPanel: { required: !1, tsType: { name: "signature", type: "function", raw: "(props: DataTableRowActionsPanelProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  node: DataTableNode<T>;\r
  actions: DataTableRowAction<T>[];\r
  /** Запускает редактирование строки (те же правила, что у действия с \`edit: true\`). */\r
  beginEdit?: (node: DataTableNode<T>) => void;\r
  /** Строка в режиме \`editMode="row"\`. */\r
  editingRow?: boolean;\r
  /** Сохранить правку текущей строки. */\r
  saveEdit?: () => void;\r
}`, signature: { properties: [{ key: "node", value: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] }, required: !0 } }, { key: "actions", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((node: DataTableNode<T>) => boolean);\r
  hidden?: boolean | ((node: DataTableNode<T>) => boolean);\r
  /** Встроенное редактирование строки — только при \`editMode="row"\` и колонках с \`editor\`. */\r
  edit?: boolean;\r
  /** Обработчик; не нужен при \`edit: true\`. */\r
  onClick?: (item: T, node: DataTableNode<T>) => void;\r
}`, signature: { properties: [{ key: "id", value: { name: "string", required: !0 } }, { key: "label", value: { name: "ReactNode", required: !0 } }, { key: "disabled", value: { name: "union", raw: "boolean | ((node: DataTableNode<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "hidden", value: { name: "union", raw: "boolean | ((node: DataTableNode<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "edit", value: { name: "boolean", required: !1 }, description: 'Встроенное редактирование строки — только при `editMode="row"` и колонках с `editor`.' }, { key: "onClick", value: { name: "signature", type: "function", raw: "(item: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "T" }, name: "item" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] }, required: !0 }, name: "node" }], return: { name: "void" } }, required: !1 }, description: "Обработчик; не нужен при `edit: true`." }] } }], raw: "DataTableRowAction<T>[]", required: !0 } }, { key: "beginEdit", value: { name: "signature", type: "function", raw: "(node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] }, required: !0 }, name: "node" }], return: { name: "void" } }, required: !1 }, description: "Запускает редактирование строки (те же правила, что у действия с `edit: true`)." }, { key: "editingRow", value: { name: "boolean", required: !1 }, description: 'Строка в режиме `editMode="row"`.' }, { key: "saveEdit", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !1 }, description: "Сохранить правку текущей строки." }] } }, name: "props" }], return: { name: "ReactNode" } } }, description: "" }, rowActionsAt: { required: !1, tsType: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }] }, description: "", defaultValue: { value: '"end"', computed: !1 } }, rowActionsOnHover: { required: !1, tsType: { name: "boolean" }, description: "" }, bulkActions: { required: !1, tsType: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  id: string;\r
  label: ReactNode;\r
  disabled?: boolean | ((context: DataTableBulkContext<T>) => boolean);\r
  hidden?: boolean | ((context: DataTableBulkContext<T>) => boolean);\r
  onClick: (context: DataTableBulkContext<T>) => void;\r
}`, signature: { properties: [{ key: "id", value: { name: "string", required: !0 } }, { key: "label", value: { name: "ReactNode", required: !0 } }, { key: "disabled", value: { name: "union", raw: "boolean | ((context: DataTableBulkContext<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "hidden", value: { name: "union", raw: "boolean | ((context: DataTableBulkContext<T>) => boolean)", elements: [{ name: "boolean" }, { name: "unknown" }], required: !1 } }, { key: "onClick", value: { name: "signature", type: "function", raw: "(context: DataTableBulkContext<T>) => void", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  items: T[];\r
  indexes: Array<number | string>;\r
}`, signature: { properties: [{ key: "items", value: { name: "Array", elements: [{ name: "T" }], raw: "T[]", required: !0 } }, { key: "indexes", value: { name: "Array", elements: [{ name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }] }], raw: "Array<number | string>", required: !0 } }] } }, name: "context" }], return: { name: "void" } }, required: !0 } }] } }], raw: "DataTableBulkAction<T>[]" }, description: "" }, breakpoint: { required: !1, tsType: { name: "string" }, description: "" }, layout: { required: !1, tsType: { name: "signature", type: "function", raw: `(props: {\r
  nodes: DataTableNode<T>[];\r
  columns: DataTableLeaf<T>[];\r
  onRow?: DataTableRowEvents<T>;\r
}) => ReactNode`, signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  nodes: DataTableNode<T>[];\r
  columns: DataTableLeaf<T>[];\r
  onRow?: DataTableRowEvents<T>;\r
}`, signature: { properties: [{ key: "nodes", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "columns", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: `{\r
  field: string;\r
  header: ReactNode;\r
  source: DataTableColumnProps<T>;\r
  segmentId: string;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !0 } }, { key: "header", value: { name: "ReactNode", required: !0 } }, { key: "source", value: { name: "signature", type: "object", raw: `{\r
  field?: string;\r
  header?: ReactNode;\r
  body?: (row: T, column: DataTableColumnProps<T>) => ReactNode;\r
  editor?: (\r
    row: T,\r
    column: DataTableColumnProps<T>,\r
    onChange: (value: unknown) => void,\r
    onSave: () => void,\r
  ) => ReactNode;\r
  footer?: ReactNode;\r
  align?: DataTableAlign;\r
  width?: number;\r
  sortable?: boolean;\r
  toggleable?: boolean;\r
  filterable?: boolean;\r
  filter?: DataTableFilter<T>;\r
  onFilter?: (value: DataTableFilterValue, row: T) => boolean;\r
  resizable?: boolean;\r
  draggable?: boolean;\r
  ellipsis?: boolean;\r
  grouped?: boolean;\r
  group?: boolean;\r
  actions?: boolean;\r
  actionsMenu?: boolean;\r
  actionsAt?: "start" | "end";\r
  children?: ReactNode;\r
}`, signature: { properties: [{ key: "field", value: { name: "string", required: !1 } }, { key: "header", value: { name: "ReactNode", required: !1 } }, { key: "body", value: { name: "signature", type: "function", raw: "(row: T, column: DataTableColumnProps<T>) => ReactNode", signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "editor", value: { name: "signature", type: "function", raw: `(\r
  row: T,\r
  column: DataTableColumnProps<T>,\r
  onChange: (value: unknown) => void,\r
  onSave: () => void,\r
) => ReactNode`, signature: { arguments: [{ type: { name: "T" }, name: "row" }, { type: { name: "DataTableColumnProps" }, name: "column" }, { type: { name: "signature", type: "function", raw: "(value: unknown) => void", signature: { arguments: [{ type: { name: "unknown" }, name: "value" }], return: { name: "void" } } }, name: "onChange" }, { type: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } } }, name: "onSave" }], return: { name: "ReactNode" } }, required: !1 } }, { key: "footer", value: { name: "ReactNode", required: !1 } }, { key: "align", value: { name: "union", raw: '"left" | "center" | "right"', elements: [{ name: "literal", value: '"left"' }, { name: "literal", value: '"center"' }, { name: "literal", value: '"right"' }], required: !1 } }, { key: "width", value: { name: "number", required: !1 } }, { key: "sortable", value: { name: "boolean", required: !1 } }, { key: "toggleable", value: { name: "boolean", required: !1 } }, { key: "filterable", value: { name: "boolean", required: !1 } }, { key: "filter", value: { name: "union", raw: `| { type: "search"; operator?: "contains" | "equals"; placeholder?: string }\r
| { type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }\r
| {\r
    type: "select";\r
    multiple?: boolean;\r
    filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
  }\r
| { type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }`, elements: [{ name: "signature", type: "object", raw: '{ type: "search"; operator?: "contains" | "equals"; placeholder?: string }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"search"', required: !0 } }, { key: "operator", value: { name: "union", raw: '"contains" | "equals"', elements: [{ name: "literal", value: '"contains"' }, { name: "literal", value: '"equals"' }], required: !1 } }, { key: "placeholder", value: { name: "string", required: !1 } }] } }, { name: "signature", type: "object", raw: '{ type: "compare"; operators?: DataTableCompareOp[]; valueType?: "number" | "date" }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"compare"', required: !0 } }, { key: "operators", value: { name: "Array", elements: [{ name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 }], raw: "DataTableCompareOp[]", required: !1 } }, { key: "valueType", value: { name: "union", raw: '"number" | "date"', elements: [{ name: "literal", value: '"number"' }, { name: "literal", value: '"date"' }], required: !1 } }] } }, { name: "signature", type: "object", raw: `{\r
  type: "select";\r
  multiple?: boolean;\r
  filters: Array<{ text: ReactNode; value: string | number | boolean }>;\r
}`, signature: { properties: [{ key: "type", value: { name: "literal", value: '"select"', required: !0 } }, { key: "multiple", value: { name: "boolean", required: !1 } }, { key: "filters", value: { name: "Array", elements: [{ name: "signature", type: "object", raw: "{ text: ReactNode; value: string | number | boolean }", signature: { properties: [{ key: "text", value: { name: "ReactNode", required: !0 } }, { key: "value", value: { name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }], required: !0 } }] } }], raw: "Array<{ text: ReactNode; value: string | number | boolean }>", required: !0 } }] } }, { name: "signature", type: "object", raw: '{ type: "custom"; filterDropdown: (props: DataTableFilterDropdownProps) => ReactNode }', signature: { properties: [{ key: "type", value: { name: "literal", value: '"custom"', required: !0 } }, { key: "filterDropdown", value: { name: "signature", type: "function", raw: "(props: DataTableFilterDropdownProps) => ReactNode", signature: { arguments: [{ type: { name: "signature", type: "object", raw: `{\r
  selectedKeys: DataTableFilterValue[];\r
  setSelectedKeys: (keys: DataTableFilterValue[]) => void;\r
  confirm: () => void;\r
  clearFilters: () => void;\r
  close: () => void;\r
}`, signature: { properties: [{ key: "selectedKeys", value: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]", required: !0 } }, { key: "setSelectedKeys", value: { name: "signature", type: "function", raw: "(keys: DataTableFilterValue[]) => void", signature: { arguments: [{ type: { name: "Array", elements: [{ name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }], raw: "DataTableFilterValue[]" }, name: "keys" }], return: { name: "void" } }, required: !0 } }, { key: "confirm", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "clearFilters", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }, { key: "close", value: { name: "signature", type: "function", raw: "() => void", signature: { arguments: [], return: { name: "void" } }, required: !0 } }] } }, name: "props" }], return: { name: "ReactNode" } }, required: !0 } }] } }], required: !1 } }, { key: "onFilter", value: { name: "signature", type: "function", raw: "(value: DataTableFilterValue, row: T) => boolean", signature: { arguments: [{ type: { name: "union", raw: `| string\r
| { op: DataTableCompareOp; value: string }\r
| Array<string | number | boolean>\r
| Record<string, unknown>\r
| null`, elements: [{ name: "string" }, { name: "signature", type: "object", raw: "{ op: DataTableCompareOp; value: string }", signature: { properties: [{ key: "op", value: { name: "union", raw: '"gt" | "lt" | "gte" | "lte" | "eq"', elements: [{ name: "literal", value: '"gt"' }, { name: "literal", value: '"lt"' }, { name: "literal", value: '"gte"' }, { name: "literal", value: '"lte"' }, { name: "literal", value: '"eq"' }], required: !0 } }, { key: "value", value: { name: "string", required: !0 } }] } }, { name: "Array", elements: [{ name: "union", raw: "string | number | boolean", elements: [{ name: "string" }, { name: "number" }, { name: "boolean" }] }], raw: "Array<string | number | boolean>" }, { name: "Record", elements: [{ name: "string" }, { name: "unknown" }], raw: "Record<string, unknown>" }, { name: "null" }] }, name: "value" }, { type: { name: "T" }, name: "row" }], return: { name: "boolean" } }, required: !1 } }, { key: "resizable", value: { name: "boolean", required: !1 } }, { key: "draggable", value: { name: "boolean", required: !1 } }, { key: "ellipsis", value: { name: "boolean", required: !1 } }, { key: "grouped", value: { name: "boolean", required: !1 } }, { key: "group", value: { name: "boolean", required: !1 } }, { key: "actions", value: { name: "boolean", required: !1 } }, { key: "actionsMenu", value: { name: "boolean", required: !1 } }, { key: "actionsAt", value: { name: "union", raw: '"start" | "end"', elements: [{ name: "literal", value: '"start"' }, { name: "literal", value: '"end"' }], required: !1 } }, { key: "children", value: { name: "ReactNode", required: !1 } }] }, required: !0 } }, { key: "segmentId", value: { name: "string", required: !0 } }] } }], raw: "DataTableLeaf<T>[]", required: !0 } }, { key: "onRow", value: { name: "signature", type: "object", raw: `{\r
  onClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onDoubleClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseEnter?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseLeave?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onContextMenu?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
}`, signature: { properties: [{ key: "onClick", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onDoubleClick", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onMouseEnter", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onMouseLeave", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onContextMenu", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }] }, required: !1 } }] } }, name: "props" }], return: { name: "ReactNode" } } }, description: "" }, onRow: { required: !1, tsType: { name: "signature", type: "object", raw: `{\r
  onClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onDoubleClick?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseEnter?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onMouseLeave?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
  onContextMenu?: (event: MouseEvent, row: T, node: DataTableNode<T>) => void;\r
}`, signature: { properties: [{ key: "onClick", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onDoubleClick", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onMouseEnter", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onMouseLeave", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }, { key: "onContextMenu", value: { name: "signature", type: "function", raw: "(event: MouseEvent, row: T, node: DataTableNode<T>) => void", signature: { arguments: [{ type: { name: "MouseEvent" }, name: "event" }, { type: { name: "T" }, name: "row" }, { type: { name: "signature", type: "object", raw: `{\r
  data: T;\r
  index: number | string;\r
  isParent: boolean;\r
  isChildren: boolean;\r
  nodes: DataTableNode<T>[];\r
  groupLevel: number;\r
  expandKey: string;\r
  label?: string;\r
}`, signature: { properties: [{ key: "data", value: { name: "T", required: !0 } }, { key: "index", value: { name: "union", raw: "number | string", elements: [{ name: "number" }, { name: "string" }], required: !0 } }, { key: "isParent", value: { name: "boolean", required: !0 } }, { key: "isChildren", value: { name: "boolean", required: !0 } }, { key: "nodes", value: { name: "Array", elements: [{ name: "DataTableNode" }], raw: "DataTableNode<T>[]", required: !0 } }, { key: "groupLevel", value: { name: "number", required: !0 } }, { key: "expandKey", value: { name: "string", required: !0 } }, { key: "label", value: { name: "string", required: !1 } }] } }, name: "node" }], return: { name: "void" } }, required: !1 } }] } }, description: "" }, markup: { required: !1, tsType: { name: "Pick", elements: [{ name: "intersection", raw: `HTMLAttributes<HTMLDivElement> & {\r
  children?: ReactNode;\r
  size?: SizeName;\r
  striped?: boolean;\r
  hover?: boolean;\r
  dense?: boolean;\r
  /** Краткая форма границ, если rowBorder / colBorder / border не заданы. */\r
  borders?: MarkupTableBorders;\r
  rowBorder?: boolean;\r
  colBorder?: boolean;\r
  border?: boolean;\r
  showTitle?: boolean;\r
  layout?: MarkupTableLayout;\r
  stickyHeader?: boolean | { top: number };\r
  style?: CSSProperties;\r
}`, elements: [{ name: "HTMLAttributes", elements: [{ name: "HTMLDivElement" }], raw: "HTMLAttributes<HTMLDivElement>" }, { name: "signature", type: "object", raw: `{\r
  children?: ReactNode;\r
  size?: SizeName;\r
  striped?: boolean;\r
  hover?: boolean;\r
  dense?: boolean;\r
  /** Краткая форма границ, если rowBorder / colBorder / border не заданы. */\r
  borders?: MarkupTableBorders;\r
  rowBorder?: boolean;\r
  colBorder?: boolean;\r
  border?: boolean;\r
  showTitle?: boolean;\r
  layout?: MarkupTableLayout;\r
  stickyHeader?: boolean | { top: number };\r
  style?: CSSProperties;\r
}`, signature: { properties: [{ key: "children", value: { name: "ReactNode", required: !1 } }, { key: "size", value: { name: "unknown[number]", raw: "(typeof SIZE_KEYS)[number]", required: !1 } }, { key: "striped", value: { name: "boolean", required: !1 } }, { key: "hover", value: { name: "boolean", required: !1 } }, { key: "dense", value: { name: "boolean", required: !1 } }, { key: "borders", value: { name: "union", raw: '"none" | "rows" | "columns" | "all"', elements: [{ name: "literal", value: '"none"' }, { name: "literal", value: '"rows"' }, { name: "literal", value: '"columns"' }, { name: "literal", value: '"all"' }], required: !1 }, description: "Краткая форма границ, если rowBorder / colBorder / border не заданы." }, { key: "rowBorder", value: { name: "boolean", required: !1 } }, { key: "colBorder", value: { name: "boolean", required: !1 } }, { key: "border", value: { name: "boolean", required: !1 } }, { key: "showTitle", value: { name: "boolean", required: !1 } }, { key: "layout", value: { name: "union", raw: '"auto" | "fixed"', elements: [{ name: "literal", value: '"auto"' }, { name: "literal", value: '"fixed"' }], required: !1 } }, { key: "stickyHeader", value: { name: "union", raw: "boolean | { top: number }", elements: [{ name: "boolean" }, { name: "signature", type: "object", raw: "{ top: number }", signature: { properties: [{ key: "top", value: { name: "number", required: !0 } }] } }], required: !1 } }, { key: "style", value: { name: "CSSProperties", required: !1 } }] } }] }, { name: "union", raw: `| "size"\r
| "striped"\r
| "hover"\r
| "dense"\r
| "borders"\r
| "rowBorder"\r
| "colBorder"\r
| "border"\r
| "showTitle"\r
| "layout"\r
| "stickyHeader"`, elements: [{ name: "literal", value: '"size"' }, { name: "literal", value: '"striped"' }, { name: "literal", value: '"hover"' }, { name: "literal", value: '"dense"' }, { name: "literal", value: '"borders"' }, { name: "literal", value: '"rowBorder"' }, { name: "literal", value: '"colBorder"' }, { name: "literal", value: '"border"' }, { name: "literal", value: '"showTitle"' }, { name: "literal", value: '"layout"' }, { name: "literal", value: '"stickyHeader"' }] }], raw: `Pick<\r
  MarkupTableProps,\r
  | "size"\r
  | "striped"\r
  | "hover"\r
  | "dense"\r
  | "borders"\r
  | "rowBorder"\r
  | "colBorder"\r
  | "border"\r
  | "showTitle"\r
  | "layout"\r
  | "stickyHeader"\r
>` }, description: "Оформление таблицы: размер, зебра, границы, dense, stickyHeader." }, virtualizeThreshold: { required: !1, tsType: { name: "number" }, description: "" }, maxBodyHeight: { required: !1, tsType: { name: "number" }, description: "" } } };
export {
  Cn as B,
  jn as D,
  bn as I
};
