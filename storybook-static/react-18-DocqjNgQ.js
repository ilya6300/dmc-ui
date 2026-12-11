import * as s from "react";
import R from "react-dom";
var o = {}, a;
function c() {
  if (a) return o;
  a = 1;
  var e = R;
  if (process.env.NODE_ENV === "production")
    o.createRoot = e.createRoot, o.hydrateRoot = e.hydrateRoot;
  else {
    var r = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    o.createRoot = function(t, n) {
      r.usingClientEntryPoint = !0;
      try {
        return e.createRoot(t, n);
      } finally {
        r.usingClientEntryPoint = !1;
      }
    }, o.hydrateRoot = function(t, n, u) {
      r.usingClientEntryPoint = !0;
      try {
        return e.hydrateRoot(t, n, u);
      } finally {
        r.usingClientEntryPoint = !1;
      }
    };
  }
  return o;
}
var E = c(), i = /* @__PURE__ */ new Map();
function f() {
  return globalThis.IS_REACT_ACT_ENVIRONMENT;
}
var m = ({
  callback: e,
  children: r
}) => {
  let t = s.useRef();
  return s.useLayoutEffect(() => {
    t.current !== e && (t.current = e, e());
  }, [e]), r;
};
typeof Promise.withResolvers > "u" && (Promise.withResolvers = () => {
  let e = null, r = null;
  return { promise: new Promise((t, n) => {
    e = t, r = n;
  }), resolve: e, reject: r };
});
var v = async (e, r, t) => {
  let n = await _(r, t);
  if (f()) {
    n.render(e);
    return;
  }
  let { promise: u, resolve: l } = Promise.withResolvers();
  return n.render(s.createElement(m, { callback: l }, e)), u;
}, d = (e, r) => {
  let t = i.get(e);
  t && (t.unmount(), i.delete(e));
}, _ = async (e, r) => {
  let t = i.get(e);
  return t || (t = E.createRoot(e, r), i.set(e, t)), t;
};
export {
  v as renderElement,
  d as unmountElement
};
