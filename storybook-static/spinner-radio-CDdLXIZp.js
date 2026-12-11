import { jsxs as l, jsx as e } from "react/jsx-runtime";
import { j as s } from "./iframe-BKayGo9D.js";
import { useId as c } from "react";
function d({ size: r = "1em", color: i, className: a }) {
  return /* @__PURE__ */ l(
    s,
    {
      size: r,
      color: i,
      className: a,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ e(
          "circle",
          {
            cx: "50",
            cy: "50",
            r: "48",
            fill: "none",
            strokeWidth: "4",
            strokeMiterlimit: 10,
            stroke: "currentColor"
          }
        ),
        /* @__PURE__ */ e(
          "line",
          {
            strokeLinecap: "round",
            strokeWidth: "4",
            strokeMiterlimit: 10,
            stroke: "currentColor",
            x1: "50",
            y1: "50",
            x2: "85",
            y2: "50.5",
            children: /* @__PURE__ */ e(
              "animateTransform",
              {
                attributeName: "transform",
                type: "rotate",
                from: "0 50 50",
                to: "360 50 50",
                dur: "2s",
                repeatCount: "indefinite"
              }
            )
          }
        ),
        /* @__PURE__ */ e(
          "line",
          {
            strokeLinecap: "round",
            strokeWidth: "4",
            strokeMiterlimit: 10,
            stroke: "currentColor",
            x1: "50",
            y1: "50",
            x2: "49.5",
            y2: "74",
            children: /* @__PURE__ */ e(
              "animateTransform",
              {
                attributeName: "transform",
                type: "rotate",
                from: "0 50 50",
                to: "360 50 50",
                dur: "15s",
                repeatCount: "indefinite"
              }
            )
          }
        )
      ]
    }
  );
}
d.__docgenInfo = { description: "", methods: [], displayName: "SpinnerClock", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
function p({ size: r = "1em", color: i, className: a }) {
  return /* @__PURE__ */ l(
    s,
    {
      color: i,
      size: r,
      className: a,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ e("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M78,19H22c-6.6,0-12,5.4-12,12v31c0,6.6,5.4,12,12,12h37.2c0.4,3,1.8,5.6,3.7,7.6c2.4,2.5,5.1,4.1,9.1,4 c-1.4-2.1-2-7.2-2-10.3c0-0.4,0-0.8,0-1.3h8c6.6,0,12-5.4,12-12V31C90,24.4,84.6,19,78,19z",
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ e("circle", { cx: "30", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ e(
          "animate",
          {
            attributeName: "opacity",
            from: "0",
            to: "1",
            values: "0;1;1",
            keyTimes: "0;0.2;1",
            dur: "1s",
            repeatCount: "indefinite"
          }
        ) }),
        /* @__PURE__ */ e("circle", { cx: "50", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ e(
          "animate",
          {
            attributeName: "opacity",
            from: "0",
            to: "1",
            values: "0;0;1;1",
            keyTimes: "0;0.2;0.4;1",
            dur: "1s",
            repeatCount: "indefinite"
          }
        ) }),
        /* @__PURE__ */ e("circle", { cx: "70", cy: "47", r: "5", fill: "#fff", children: /* @__PURE__ */ e(
          "animate",
          {
            attributeName: "opacity",
            from: "0",
            to: "1",
            values: "0;0;1;1",
            keyTimes: "0;0.4;0.6;1",
            dur: "1s",
            repeatCount: "indefinite"
          }
        ) })
      ]
    }
  );
}
p.__docgenInfo = { description: "", methods: [], displayName: "SpinnerComment", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
function m({
  x: r,
  y: i,
  opacity: a,
  begin: n
}) {
  return /* @__PURE__ */ e("g", { transform: `translate(${r} ${i})`, children: /* @__PURE__ */ e("rect", { x: "-20", y: "-20", width: "40", height: "40", fill: "currentColor", opacity: a, children: /* @__PURE__ */ e(
    "animateTransform",
    {
      attributeName: "transform",
      type: "scale",
      from: "1.5",
      to: "1",
      repeatCount: "indefinite",
      begin: n,
      dur: "1s",
      calcMode: "spline",
      keySplines: "0.2 0.8 0.2 0.8",
      keyTimes: "0;1"
    }
  ) }) });
}
function f({ size: r = "1em", color: i, className: a }) {
  return /* @__PURE__ */ l(
    s,
    {
      color: i,
      size: r,
      className: a,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: [
        /* @__PURE__ */ e("rect", { x: "0", y: "0", width: "100", height: "100", fill: "none" }),
        /* @__PURE__ */ e(m, { x: 25, y: 25, opacity: "0.9", begin: "0s" }),
        /* @__PURE__ */ e(m, { x: 75, y: 25, opacity: "0.8", begin: "0.1s" }),
        /* @__PURE__ */ e(m, { x: 25, y: 75, opacity: "0.7", begin: "0.3s" }),
        /* @__PURE__ */ e(m, { x: 75, y: 75, opacity: "0.6", begin: "0.2s" })
      ]
    }
  );
}
f.__docgenInfo = { description: "", methods: [], displayName: "SpinnerCube", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
const y = [
  [12.5, 12.5, "0s", void 0],
  [12.5, 52.5, "100ms", ".5"],
  [52.5, 12.5, "300ms", void 0],
  [52.5, 52.5, "600ms", void 0],
  [92.5, 12.5, "800ms", void 0],
  [92.5, 52.5, "400ms", void 0],
  [12.5, 92.5, "700ms", void 0],
  [52.5, 92.5, "500ms", void 0],
  [92.5, 92.5, "200ms", void 0]
];
function v({ size: r = "1em", color: i, className: a }) {
  return /* @__PURE__ */ e(
    s,
    {
      color: i,
      size: r,
      className: a,
      viewBox: "0 0 105 105",
      fill: "currentColor",
      children: y.map(([n, t, o, u]) => /* @__PURE__ */ e("circle", { cx: n, cy: t, r: "12.5", fillOpacity: u, children: /* @__PURE__ */ e(
        "animate",
        {
          attributeName: "fill-opacity",
          begin: o,
          dur: "1s",
          values: "1;.2;1",
          calcMode: "linear",
          repeatCount: "indefinite"
        }
      ) }, `${n}-${t}`))
    }
  );
}
v.__docgenInfo = { description: "", methods: [], displayName: "SpinnerGrid", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
function h({ size: r = "1em", color: i, className: a }) {
  const n = c().replace(/:/g, ""), t = `${n}-hourglass-clip1`, o = `${n}-hourglass-clip2`;
  return /* @__PURE__ */ e(
    s,
    {
      size: r,
      color: i,
      className: a,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      children: /* @__PURE__ */ l("g", { children: [
        /* @__PURE__ */ e(
          "path",
          {
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "5",
            strokeMiterlimit: 10,
            d: "M58.4,51.7c-0.9-0.9-1.4-2-1.4-2.3s0.5-0.4,1.4-1.4 C70.8,43.8,79.8,30.5,80,15.5H70H30H20c0.2,15,9.2,28.1,21.6,32.3c0.9,0.9,1.4,1.2,1.4,1.5s-0.5,1.6-1.4,2.5 C29.2,56.1,20.2,69.5,20,85.5h10h40h10C79.8,69.5,70.8,55.9,58.4,51.7z"
          }
        ),
        /* @__PURE__ */ e("clipPath", { id: t, children: /* @__PURE__ */ l("rect", { x: "15", y: "20", width: "70", height: "25", children: [
          /* @__PURE__ */ e(
            "animate",
            {
              attributeName: "height",
              from: "25",
              to: "0",
              dur: "1s",
              repeatCount: "indefinite",
              values: "25;0;0",
              keyTimes: "0;0.5;1"
            }
          ),
          /* @__PURE__ */ e(
            "animate",
            {
              attributeName: "y",
              from: "20",
              to: "45",
              dur: "1s",
              repeatCount: "indefinite",
              values: "20;45;45",
              keyTimes: "0;0.5;1"
            }
          )
        ] }) }),
        /* @__PURE__ */ e("clipPath", { id: o, children: /* @__PURE__ */ l("rect", { x: "15", y: "55", width: "70", height: "25", children: [
          /* @__PURE__ */ e(
            "animate",
            {
              attributeName: "height",
              from: "0",
              to: "25",
              dur: "1s",
              repeatCount: "indefinite",
              values: "0;25;25",
              keyTimes: "0;0.5;1"
            }
          ),
          /* @__PURE__ */ e(
            "animate",
            {
              attributeName: "y",
              from: "80",
              to: "55",
              dur: "1s",
              repeatCount: "indefinite",
              values: "80;55;55",
              keyTimes: "0;0.5;1"
            }
          )
        ] }) }),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M29,23c3.1,11.4,11.3,19.5,21,19.5S67.9,34.4,71,23H29z",
            clipPath: `url(#${t})`,
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M71.6,78c-3-11.6-11.5-20-21.5-20s-18.5,8.4-21.5,20H71.6z",
            clipPath: `url(#${o})`,
            fill: "currentColor"
          }
        ),
        /* @__PURE__ */ e(
          "animateTransform",
          {
            attributeName: "transform",
            type: "rotate",
            from: "0 50 50",
            to: "180 50 50",
            repeatCount: "indefinite",
            dur: "1s",
            values: "0 50 50;0 50 50;180 50 50",
            keyTimes: "0;0.7;1"
          }
        )
      ] })
    }
  );
}
h.__docgenInfo = { description: "", methods: [], displayName: "SpinnerHourglass", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
function g({ size: r = "1em", color: i, className: a }) {
  return /* @__PURE__ */ e(
    s,
    {
      size: r,
      color: i,
      className: a,
      viewBox: "0 0 64 64",
      fill: "currentColor",
      stroke: "currentColor",
      children: /* @__PURE__ */ e("g", { strokeWidth: "4", strokeLinecap: "round", children: [
        ["180", "1;.85;.7;.65;.55;.45;.35;.25;.15;.1;0;1"],
        ["210", "0;1;.85;.7;.65;.55;.45;.35;.25;.15;.1;0"],
        ["240", ".1;0;1;.85;.7;.65;.55;.45;.35;.25;.15;.1"],
        ["270", ".15;.1;0;1;.85;.7;.65;.55;.45;.35;.25;.15"],
        ["300", ".25;.15;.1;0;1;.85;.7;.65;.55;.45;.35;.25"],
        ["330", ".35;.25;.15;.1;0;1;.85;.7;.65;.55;.45;.35"],
        ["0", ".45;.35;.25;.15;.1;0;1;.85;.7;.65;.55;.45"],
        ["30", ".55;.45;.35;.25;.15;.1;0;1;.85;.7;.65;.55"],
        ["60", ".65;.55;.45;.35;.25;.15;.1;0;1;.85;.7;.65"],
        ["90", ".7;.65;.55;.45;.35;.25;.15;.1;0;1;.85;.7"],
        ["120", ".85;.7;.65;.55;.45;.35;.25;.15;.1;0;1;.85"],
        ["150", "1;.85;.7;.65;.55;.45;.35;.25;.15;.1;0;1"]
      ].map(([n, t]) => /* @__PURE__ */ e("line", { y1: "17", y2: "29", transform: `translate(32,32) rotate(${n})`, children: /* @__PURE__ */ e(
        "animate",
        {
          attributeName: "stroke-opacity",
          dur: "750ms",
          values: t,
          repeatCount: "indefinite"
        }
      ) }, n)) })
    }
  );
}
g.__docgenInfo = { description: "", methods: [], displayName: "SpinnerIos", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
function C({ size: r = "1em", color: i, className: a }) {
  return /* @__PURE__ */ e(
    s,
    {
      size: r,
      color: i,
      className: a,
      viewBox: "0 0 38 38",
      stroke: "currentColor",
      children: /* @__PURE__ */ l("g", { transform: "translate(1 1)", strokeWidth: "2", fill: "none", fillRule: "evenodd", children: [
        /* @__PURE__ */ e("circle", { strokeOpacity: ".5", cx: "18", cy: "18", r: "18" }),
        /* @__PURE__ */ e("path", { d: "M36 18c0-9.94-8.06-18-18-18", children: /* @__PURE__ */ e(
          "animateTransform",
          {
            attributeName: "transform",
            type: "rotate",
            from: "0 18 18",
            to: "360 18 18",
            dur: "1s",
            repeatCount: "indefinite"
          }
        ) })
      ] })
    }
  );
}
C.__docgenInfo = { description: "", methods: [], displayName: "SpinnerOval", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
function w({ size: r = "1em", color: i, className: a }) {
  return /* @__PURE__ */ e(
    s,
    {
      size: r,
      color: i,
      className: a,
      viewBox: "0 0 100 100",
      fill: "currentColor",
      preserveAspectRatio: "xMidYMid",
      children: [
        ["M0 50A50 50 0 0 1 50 0L50 50L0 50", "0.8s"],
        ["M50 0A50 50 0 0 1 100 50L50 50L50 0", "1.6s"],
        ["M100 50A50 50 0 0 1 50 100L50 50L100 50", "2.4s"],
        ["M50 100A50 50 0 0 1 0 50L50 50L50 100", "3.2s"]
      ].map(([n, t]) => /* @__PURE__ */ e("path", { d: n, fill: "currentColor", opacity: "0.5", children: /* @__PURE__ */ e(
        "animateTransform",
        {
          attributeName: "transform",
          type: "rotate",
          from: "0 50 50",
          to: "360 50 50",
          dur: t,
          repeatCount: "indefinite"
        }
      ) }, t))
    }
  );
}
w.__docgenInfo = { description: "", methods: [], displayName: "SpinnerPie", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
function b({ size: r = "1em", color: i, className: a }) {
  return /* @__PURE__ */ e(
    s,
    {
      size: r,
      color: i,
      className: a,
      viewBox: "0 0 100 100",
      preserveAspectRatio: "xMidYMid",
      fill: "currentColor",
      children: /* @__PURE__ */ l("g", { transform: "scale(0.55)", children: [
        /* @__PURE__ */ e("circle", { cx: "30", cy: "150", r: "30", fill: "currentColor", children: /* @__PURE__ */ e(
          "animate",
          {
            attributeName: "opacity",
            from: "0",
            to: "1",
            dur: "1s",
            begin: "0",
            repeatCount: "indefinite",
            keyTimes: "0;0.5;1",
            values: "0;1;1"
          }
        ) }),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M90,150h30c0-49.7-40.3-90-90-90v30C63.1,90,90,116.9,90,150z",
            fill: "currentColor",
            children: /* @__PURE__ */ e(
              "animate",
              {
                attributeName: "opacity",
                from: "0",
                to: "1",
                dur: "1s",
                begin: "0.1",
                repeatCount: "indefinite",
                keyTimes: "0;0.5;1",
                values: "0;1;1"
              }
            )
          }
        ),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M150,150h30C180,67.2,112.8,0,30,0v30C96.3,30,150,83.7,150,150z",
            fill: "currentColor",
            children: /* @__PURE__ */ e(
              "animate",
              {
                attributeName: "opacity",
                from: "0",
                to: "1",
                dur: "1s",
                begin: "0.2",
                repeatCount: "indefinite",
                keyTimes: "0;0.5;1",
                values: "0;1;1"
              }
            )
          }
        )
      ] })
    }
  );
}
b.__docgenInfo = { description: "", methods: [], displayName: "SpinnerRadio", props: { size: { required: !1, tsType: { name: "union", raw: "string | number", elements: [{ name: "string" }, { name: "number" }] }, description: "", defaultValue: { value: '"1em"', computed: !1 } }, color: { required: !1, tsType: { name: "union", raw: '"primary" | "secondary" | "success" | "error" | "warning"', elements: [{ name: "literal", value: '"primary"' }, { name: "literal", value: '"secondary"' }, { name: "literal", value: '"success"' }, { name: "literal", value: '"error"' }, { name: "literal", value: '"warning"' }] }, description: "" }, className: { required: !1, tsType: { name: "string" }, description: "" } } };
export {
  w as S,
  g as a,
  f as b,
  v as c,
  C as d,
  b as e,
  d as f,
  p as g,
  h
};
