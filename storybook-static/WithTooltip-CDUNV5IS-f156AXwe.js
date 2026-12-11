import { _ as te, c as kt, s as Re, l as pe, r as _t } from "./blocks-DSmH7E49.js";
import { b as We, c as ft } from "./iframe-BKayGo9D.js";
import * as S from "react";
import F, { useState as Bt, useCallback as Pt, useEffect as Mt } from "react";
import * as Ht from "react-dom";
import Nt from "react-dom";
var Vt = ft({
  "../../node_modules/react-fast-compare/index.js"(e, t) {
    var r = typeof Element < "u", o = typeof Map == "function", n = typeof Set == "function", u = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
    function l(s, i) {
      if (s === i) return !0;
      if (s && i && typeof s == "object" && typeof i == "object") {
        if (s.constructor !== i.constructor) return !1;
        var a, f, p;
        if (Array.isArray(s)) {
          if (a = s.length, a != i.length) return !1;
          for (f = a; f-- !== 0; )
            if (!l(s[f], i[f])) return !1;
          return !0;
        }
        var c;
        if (o && s instanceof Map && i instanceof Map) {
          if (s.size !== i.size) return !1;
          for (c = s.entries(); !(f = c.next()).done; )
            if (!i.has(f.value[0])) return !1;
          for (c = s.entries(); !(f = c.next()).done; )
            if (!l(f.value[1], i.get(f.value[0]))) return !1;
          return !0;
        }
        if (n && s instanceof Set && i instanceof Set) {
          if (s.size !== i.size) return !1;
          for (c = s.entries(); !(f = c.next()).done; )
            if (!i.has(f.value[0])) return !1;
          return !0;
        }
        if (u && ArrayBuffer.isView(s) && ArrayBuffer.isView(i)) {
          if (a = s.length, a != i.length) return !1;
          for (f = a; f-- !== 0; )
            if (s[f] !== i[f]) return !1;
          return !0;
        }
        if (s.constructor === RegExp) return s.source === i.source && s.flags === i.flags;
        if (s.valueOf !== Object.prototype.valueOf && typeof s.valueOf == "function" && typeof i.valueOf == "function") return s.valueOf() === i.valueOf();
        if (s.toString !== Object.prototype.toString && typeof s.toString == "function" && typeof i.toString == "function") return s.toString() === i.toString();
        if (p = Object.keys(s), a = p.length, a !== Object.keys(i).length) return !1;
        for (f = a; f-- !== 0; )
          if (!Object.prototype.hasOwnProperty.call(i, p[f])) return !1;
        if (r && s instanceof Element) return !1;
        for (f = a; f-- !== 0; )
          if (!((p[f] === "_owner" || p[f] === "__v" || p[f] === "__o") && s.$$typeof) && !l(s[p[f]], i[p[f]]))
            return !1;
        return !0;
      }
      return s !== s && i !== i;
    }
    t.exports = function(s, i) {
      try {
        return l(s, i);
      } catch (a) {
        if ((a.message || "").match(/stack|recursion/i))
          return console.warn("react-fast-compare cannot handle circular refs"), !1;
        throw a;
      }
    };
  }
}), qt = ft({
  "../../node_modules/warning/warning.js"(e, t) {
    var r = process.env.NODE_ENV !== "production", o = function() {
    };
    r && (n = function(u, l) {
      var s = arguments.length;
      l = new Array(s > 1 ? s - 1 : 0);
      for (var i = 1; i < s; i++)
        l[i - 1] = arguments[i];
      var a = 0, f = "Warning: " + u.replace(/%s/g, function() {
        return l[a++];
      });
      typeof console < "u" && console.error(f);
      try {
        throw new Error(f);
      } catch {
      }
    }, o = function(u, l, s) {
      var i = arguments.length;
      s = new Array(i > 2 ? i - 2 : 0);
      for (var a = 2; a < i; a++)
        s[a - 2] = arguments[a];
      if (l === void 0)
        throw new Error(
          "`warning(condition, format, ...args)` requires a warning message argument"
        );
      u || n.apply(null, [l].concat(s));
    });
    var n;
    t.exports = o;
  }
}), It = We(_t(), 1);
const { deprecate: Ut } = __STORYBOOK_MODULE_CLIENT_LOGGER__, { global: zt } = __STORYBOOK_MODULE_GLOBAL__;
S.createContext();
S.createContext();
var Ke = function(e) {
  return e.reduce(function(t, r) {
    var o = r[0], n = r[1];
    return t[o] = n, t;
  }, {});
}, Je = typeof window < "u" && window.document && window.document.createElement ? S.useLayoutEffect : S.useEffect, k = "top", H = "bottom", N = "right", _ = "left", je = "auto", ye = [k, H, N, _], ie = "start", ge = "end", Yt = "clippingParents", lt = "viewport", ce = "popper", Ft = "reference", Qe = ye.reduce(function(e, t) {
  return e.concat([t + "-" + ie, t + "-" + ge]);
}, []), ct = [].concat(ye, [je]).reduce(function(e, t) {
  return e.concat([t, t + "-" + ie, t + "-" + ge]);
}, []), Xt = "beforeRead", Gt = "read", Kt = "afterRead", Jt = "beforeMain", Qt = "main", Zt = "afterMain", er = "beforeWrite", tr = "write", rr = "afterWrite", nr = [Xt, Gt, Kt, Jt, Qt, Zt, er, tr, rr];
function U(e) {
  return e ? (e.nodeName || "").toLowerCase() : null;
}
function B(e) {
  if (e == null)
    return window;
  if (e.toString() !== "[object Window]") {
    var t = e.ownerDocument;
    return t && t.defaultView || window;
  }
  return e;
}
function ne(e) {
  var t = B(e).Element;
  return e instanceof t || e instanceof Element;
}
function M(e) {
  var t = B(e).HTMLElement;
  return e instanceof t || e instanceof HTMLElement;
}
function ke(e) {
  if (typeof ShadowRoot > "u")
    return !1;
  var t = B(e).ShadowRoot;
  return e instanceof t || e instanceof ShadowRoot;
}
function or(e) {
  var t = e.state;
  Object.keys(t.elements).forEach(function(r) {
    var o = t.styles[r] || {}, n = t.attributes[r] || {}, u = t.elements[r];
    !M(u) || !U(u) || (Object.assign(u.style, o), Object.keys(n).forEach(function(l) {
      var s = n[l];
      s === !1 ? u.removeAttribute(l) : u.setAttribute(l, s === !0 ? "" : s);
    }));
  });
}
function ir(e) {
  var t = e.state, r = {
    popper: {
      position: t.options.strategy,
      left: "0",
      top: "0",
      margin: "0"
    },
    arrow: {
      position: "absolute"
    },
    reference: {}
  };
  return Object.assign(t.elements.popper.style, r.popper), t.styles = r, t.elements.arrow && Object.assign(t.elements.arrow.style, r.arrow), function() {
    Object.keys(t.elements).forEach(function(o) {
      var n = t.elements[o], u = t.attributes[o] || {}, l = Object.keys(t.styles.hasOwnProperty(o) ? t.styles[o] : r[o]), s = l.reduce(function(i, a) {
        return i[a] = "", i;
      }, {});
      !M(n) || !U(n) || (Object.assign(n.style, s), Object.keys(u).forEach(function(i) {
        n.removeAttribute(i);
      }));
    });
  };
}
var pt = {
  name: "applyStyles",
  enabled: !0,
  phase: "write",
  fn: or,
  effect: ir,
  requires: ["computeStyles"]
};
function I(e) {
  return e.split("-")[0];
}
var re = Math.max, Le = Math.min, ae = Math.round;
function $e() {
  var e = navigator.userAgentData;
  return e != null && e.brands && Array.isArray(e.brands) ? e.brands.map(function(t) {
    return t.brand + "/" + t.version;
  }).join(" ") : navigator.userAgent;
}
function dt() {
  return !/^((?!chrome|android).)*safari/i.test($e());
}
function se(e, t, r) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  var o = e.getBoundingClientRect(), n = 1, u = 1;
  t && M(e) && (n = e.offsetWidth > 0 && ae(o.width) / e.offsetWidth || 1, u = e.offsetHeight > 0 && ae(o.height) / e.offsetHeight || 1);
  var l = ne(e) ? B(e) : window, s = l.visualViewport, i = !dt() && r, a = (o.left + (i && s ? s.offsetLeft : 0)) / n, f = (o.top + (i && s ? s.offsetTop : 0)) / u, p = o.width / n, c = o.height / u;
  return {
    width: p,
    height: c,
    top: f,
    right: a + p,
    bottom: f + c,
    left: a,
    x: a,
    y: f
  };
}
function _e(e) {
  var t = se(e), r = e.offsetWidth, o = e.offsetHeight;
  return Math.abs(t.width - r) <= 1 && (r = t.width), Math.abs(t.height - o) <= 1 && (o = t.height), {
    x: e.offsetLeft,
    y: e.offsetTop,
    width: r,
    height: o
  };
}
function vt(e, t) {
  var r = t.getRootNode && t.getRootNode();
  if (e.contains(t))
    return !0;
  if (r && ke(r)) {
    var o = t;
    do {
      if (o && e.isSameNode(o))
        return !0;
      o = o.parentNode || o.host;
    } while (o);
  }
  return !1;
}
function X(e) {
  return B(e).getComputedStyle(e);
}
function ar(e) {
  return ["table", "td", "th"].indexOf(U(e)) >= 0;
}
function K(e) {
  return ((ne(e) ? e.ownerDocument : (
    // $FlowFixMe[prop-missing]
    e.document
  )) || window.document).documentElement;
}
function Ce(e) {
  return U(e) === "html" ? e : (
    // this is a quicker (but less type safe) way to save quite some bytes from the bundle
    // $FlowFixMe[incompatible-return]
    // $FlowFixMe[prop-missing]
    e.assignedSlot || // step into the shadow DOM of the parent of a slotted node
    e.parentNode || // DOM Element detected
    (ke(e) ? e.host : null) || // ShadowRoot detected
    // $FlowFixMe[incompatible-call]: HTMLElement is a Node
    K(e)
  );
}
function Ze(e) {
  return !M(e) || // https://github.com/popperjs/popper-core/issues/837
  X(e).position === "fixed" ? null : e.offsetParent;
}
function sr(e) {
  var t = /firefox/i.test($e()), r = /Trident/i.test($e());
  if (r && M(e)) {
    var o = X(e);
    if (o.position === "fixed")
      return null;
  }
  var n = Ce(e);
  for (ke(n) && (n = n.host); M(n) && ["html", "body"].indexOf(U(n)) < 0; ) {
    var u = X(n);
    if (u.transform !== "none" || u.perspective !== "none" || u.contain === "paint" || ["transform", "perspective"].indexOf(u.willChange) !== -1 || t && u.willChange === "filter" || t && u.filter && u.filter !== "none")
      return n;
    n = n.parentNode;
  }
  return null;
}
function be(e) {
  for (var t = B(e), r = Ze(e); r && ar(r) && X(r).position === "static"; )
    r = Ze(r);
  return r && (U(r) === "html" || U(r) === "body" && X(r).position === "static") ? t : r || sr(e) || t;
}
function Be(e) {
  return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
function de(e, t, r) {
  return re(e, Le(t, r));
}
function ur(e, t, r) {
  var o = de(e, t, r);
  return o > r ? r : o;
}
function mt() {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
}
function gt(e) {
  return Object.assign({}, mt(), e);
}
function ht(e, t) {
  return t.reduce(function(r, o) {
    return r[o] = e, r;
  }, {});
}
var fr = function(e, t) {
  return e = typeof e == "function" ? e(Object.assign({}, t.rects, {
    placement: t.placement
  })) : e, gt(typeof e != "number" ? e : ht(e, ye));
};
function lr(e) {
  var t, r = e.state, o = e.name, n = e.options, u = r.elements.arrow, l = r.modifiersData.popperOffsets, s = I(r.placement), i = Be(s), a = [_, N].indexOf(s) >= 0, f = a ? "height" : "width";
  if (!(!u || !l)) {
    var p = fr(n.padding, r), c = _e(u), v = i === "y" ? k : _, g = i === "y" ? H : N, d = r.rects.reference[f] + r.rects.reference[i] - l[i] - r.rects.popper[f], O = l[i] - r.rects.reference[i], x = be(u), T = x ? i === "y" ? x.clientHeight || 0 : x.clientWidth || 0 : 0, $ = d / 2 - O / 2, m = p[v], b = T - c[f] - p[g], y = T / 2 - c[f] / 2 + $, L = de(m, y, b), E = i;
    r.modifiersData[o] = (t = {}, t[E] = L, t.centerOffset = L - y, t);
  }
}
function cr(e) {
  var t = e.state, r = e.options, o = r.element, n = o === void 0 ? "[data-popper-arrow]" : o;
  n != null && (typeof n == "string" && (n = t.elements.popper.querySelector(n), !n) || vt(t.elements.popper, n) && (t.elements.arrow = n));
}
var pr = {
  name: "arrow",
  enabled: !0,
  phase: "main",
  fn: lr,
  effect: cr,
  requires: ["popperOffsets"],
  requiresIfExists: ["preventOverflow"]
};
function ue(e) {
  return e.split("-")[1];
}
var dr = {
  top: "auto",
  right: "auto",
  bottom: "auto",
  left: "auto"
};
function vr(e, t) {
  var r = e.x, o = e.y, n = t.devicePixelRatio || 1;
  return {
    x: ae(r * n) / n || 0,
    y: ae(o * n) / n || 0
  };
}
function et(e) {
  var t, r = e.popper, o = e.popperRect, n = e.placement, u = e.variation, l = e.offsets, s = e.position, i = e.gpuAcceleration, a = e.adaptive, f = e.roundOffsets, p = e.isFixed, c = l.x, v = c === void 0 ? 0 : c, g = l.y, d = g === void 0 ? 0 : g, O = typeof f == "function" ? f({
    x: v,
    y: d
  }) : {
    x: v,
    y: d
  };
  v = O.x, d = O.y;
  var x = l.hasOwnProperty("x"), T = l.hasOwnProperty("y"), $ = _, m = k, b = window;
  if (a) {
    var y = be(r), L = "clientHeight", E = "clientWidth";
    if (y === B(r) && (y = K(r), X(y).position !== "static" && s === "absolute" && (L = "scrollHeight", E = "scrollWidth")), y = y, n === k || (n === _ || n === N) && u === ge) {
      m = H;
      var w = p && y === b && b.visualViewport ? b.visualViewport.height : (
        // $FlowFixMe[prop-missing]
        y[L]
      );
      d -= w - o.height, d *= i ? 1 : -1;
    }
    if (n === _ || (n === k || n === H) && u === ge) {
      $ = N;
      var R = p && y === b && b.visualViewport ? b.visualViewport.width : (
        // $FlowFixMe[prop-missing]
        y[E]
      );
      v -= R - o.width, v *= i ? 1 : -1;
    }
  }
  var C = Object.assign({
    position: s
  }, a && dr), j = f === !0 ? vr({
    x: v,
    y: d
  }, B(r)) : {
    x: v,
    y: d
  };
  if (v = j.x, d = j.y, i) {
    var W;
    return Object.assign({}, C, (W = {}, W[m] = T ? "0" : "", W[$] = x ? "0" : "", W.transform = (b.devicePixelRatio || 1) <= 1 ? "translate(" + v + "px, " + d + "px)" : "translate3d(" + v + "px, " + d + "px, 0)", W));
  }
  return Object.assign({}, C, (t = {}, t[m] = T ? d + "px" : "", t[$] = x ? v + "px" : "", t.transform = "", t));
}
function mr(e) {
  var t = e.state, r = e.options, o = r.gpuAcceleration, n = o === void 0 ? !0 : o, u = r.adaptive, l = u === void 0 ? !0 : u, s = r.roundOffsets, i = s === void 0 ? !0 : s, a = {
    placement: I(t.placement),
    variation: ue(t.placement),
    popper: t.elements.popper,
    popperRect: t.rects.popper,
    gpuAcceleration: n,
    isFixed: t.options.strategy === "fixed"
  };
  t.modifiersData.popperOffsets != null && (t.styles.popper = Object.assign({}, t.styles.popper, et(Object.assign({}, a, {
    offsets: t.modifiersData.popperOffsets,
    position: t.options.strategy,
    adaptive: l,
    roundOffsets: i
  })))), t.modifiersData.arrow != null && (t.styles.arrow = Object.assign({}, t.styles.arrow, et(Object.assign({}, a, {
    offsets: t.modifiersData.arrow,
    position: "absolute",
    adaptive: !1,
    roundOffsets: i
  })))), t.attributes.popper = Object.assign({}, t.attributes.popper, {
    "data-popper-placement": t.placement
  });
}
var yt = {
  name: "computeStyles",
  enabled: !0,
  phase: "beforeWrite",
  fn: mr,
  data: {}
}, Ee = {
  passive: !0
};
function gr(e) {
  var t = e.state, r = e.instance, o = e.options, n = o.scroll, u = n === void 0 ? !0 : n, l = o.resize, s = l === void 0 ? !0 : l, i = B(t.elements.popper), a = [].concat(t.scrollParents.reference, t.scrollParents.popper);
  return u && a.forEach(function(f) {
    f.addEventListener("scroll", r.update, Ee);
  }), s && i.addEventListener("resize", r.update, Ee), function() {
    u && a.forEach(function(f) {
      f.removeEventListener("scroll", r.update, Ee);
    }), s && i.removeEventListener("resize", r.update, Ee);
  };
}
var bt = {
  name: "eventListeners",
  enabled: !0,
  phase: "write",
  fn: function() {
  },
  effect: gr,
  data: {}
}, hr = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Se(e) {
  return e.replace(/left|right|bottom|top/g, function(t) {
    return hr[t];
  });
}
var yr = {
  start: "end",
  end: "start"
};
function tt(e) {
  return e.replace(/start|end/g, function(t) {
    return yr[t];
  });
}
function Pe(e) {
  var t = B(e), r = t.pageXOffset, o = t.pageYOffset;
  return {
    scrollLeft: r,
    scrollTop: o
  };
}
function Me(e) {
  return se(K(e)).left + Pe(e).scrollLeft;
}
function br(e, t) {
  var r = B(e), o = K(e), n = r.visualViewport, u = o.clientWidth, l = o.clientHeight, s = 0, i = 0;
  if (n) {
    u = n.width, l = n.height;
    var a = dt();
    (a || !a && t === "fixed") && (s = n.offsetLeft, i = n.offsetTop);
  }
  return {
    width: u,
    height: l,
    x: s + Me(e),
    y: i
  };
}
function wr(e) {
  var t, r = K(e), o = Pe(e), n = (t = e.ownerDocument) == null ? void 0 : t.body, u = re(r.scrollWidth, r.clientWidth, n ? n.scrollWidth : 0, n ? n.clientWidth : 0), l = re(r.scrollHeight, r.clientHeight, n ? n.scrollHeight : 0, n ? n.clientHeight : 0), s = -o.scrollLeft + Me(e), i = -o.scrollTop;
  return X(n || r).direction === "rtl" && (s += re(r.clientWidth, n ? n.clientWidth : 0) - u), {
    width: u,
    height: l,
    x: s,
    y: i
  };
}
function He(e) {
  var t = X(e), r = t.overflow, o = t.overflowX, n = t.overflowY;
  return /auto|scroll|overlay|hidden/.test(r + n + o);
}
function wt(e) {
  return ["html", "body", "#document"].indexOf(U(e)) >= 0 ? e.ownerDocument.body : M(e) && He(e) ? e : wt(Ce(e));
}
function ve(e, t) {
  var r;
  t === void 0 && (t = []);
  var o = wt(e), n = o === ((r = e.ownerDocument) == null ? void 0 : r.body), u = B(o), l = n ? [u].concat(u.visualViewport || [], He(o) ? o : []) : o, s = t.concat(l);
  return n ? s : (
    // $FlowFixMe[incompatible-call]: isBody tells us target will be an HTMLElement here
    s.concat(ve(Ce(l)))
  );
}
function De(e) {
  return Object.assign({}, e, {
    left: e.x,
    top: e.y,
    right: e.x + e.width,
    bottom: e.y + e.height
  });
}
function Or(e, t) {
  var r = se(e, !1, t === "fixed");
  return r.top = r.top + e.clientTop, r.left = r.left + e.clientLeft, r.bottom = r.top + e.clientHeight, r.right = r.left + e.clientWidth, r.width = e.clientWidth, r.height = e.clientHeight, r.x = r.left, r.y = r.top, r;
}
function rt(e, t, r) {
  return t === lt ? De(br(e, r)) : ne(t) ? Or(t, r) : De(wr(K(e)));
}
function xr(e) {
  var t = ve(Ce(e)), r = ["absolute", "fixed"].indexOf(X(e).position) >= 0, o = r && M(e) ? be(e) : e;
  return ne(o) ? t.filter(function(n) {
    return ne(n) && vt(n, o) && U(n) !== "body";
  }) : [];
}
function Er(e, t, r, o) {
  var n = t === "clippingParents" ? xr(e) : [].concat(t), u = [].concat(n, [r]), l = u[0], s = u.reduce(function(i, a) {
    var f = rt(e, a, o);
    return i.top = re(f.top, i.top), i.right = Le(f.right, i.right), i.bottom = Le(f.bottom, i.bottom), i.left = re(f.left, i.left), i;
  }, rt(e, l, o));
  return s.width = s.right - s.left, s.height = s.bottom - s.top, s.x = s.left, s.y = s.top, s;
}
function Ot(e) {
  var t = e.reference, r = e.element, o = e.placement, n = o ? I(o) : null, u = o ? ue(o) : null, l = t.x + t.width / 2 - r.width / 2, s = t.y + t.height / 2 - r.height / 2, i;
  switch (n) {
    case k:
      i = {
        x: l,
        y: t.y - r.height
      };
      break;
    case H:
      i = {
        x: l,
        y: t.y + t.height
      };
      break;
    case N:
      i = {
        x: t.x + t.width,
        y: s
      };
      break;
    case _:
      i = {
        x: t.x - r.width,
        y: s
      };
      break;
    default:
      i = {
        x: t.x,
        y: t.y
      };
  }
  var a = n ? Be(n) : null;
  if (a != null) {
    var f = a === "y" ? "height" : "width";
    switch (u) {
      case ie:
        i[a] = i[a] - (t[f] / 2 - r[f] / 2);
        break;
      case ge:
        i[a] = i[a] + (t[f] / 2 - r[f] / 2);
        break;
    }
  }
  return i;
}
function he(e, t) {
  t === void 0 && (t = {});
  var r = t, o = r.placement, n = o === void 0 ? e.placement : o, u = r.strategy, l = u === void 0 ? e.strategy : u, s = r.boundary, i = s === void 0 ? Yt : s, a = r.rootBoundary, f = a === void 0 ? lt : a, p = r.elementContext, c = p === void 0 ? ce : p, v = r.altBoundary, g = v === void 0 ? !1 : v, d = r.padding, O = d === void 0 ? 0 : d, x = gt(typeof O != "number" ? O : ht(O, ye)), T = c === ce ? Ft : ce, $ = e.rects.popper, m = e.elements[g ? T : c], b = Er(ne(m) ? m : m.contextElement || K(e.elements.popper), i, f, l), y = se(e.elements.reference), L = Ot({
    reference: y,
    element: $,
    placement: n
  }), E = De(Object.assign({}, $, L)), w = c === ce ? E : y, R = {
    top: b.top - w.top + x.top,
    bottom: w.bottom - b.bottom + x.bottom,
    left: b.left - w.left + x.left,
    right: w.right - b.right + x.right
  }, C = e.modifiersData.offset;
  if (c === ce && C) {
    var j = C[n];
    Object.keys(R).forEach(function(W) {
      var V = [N, H].indexOf(W) >= 0 ? 1 : -1, h = [k, H].indexOf(W) >= 0 ? "y" : "x";
      R[W] += j[h] * V;
    });
  }
  return R;
}
function Sr(e, t) {
  t === void 0 && (t = {});
  var r = t, o = r.placement, n = r.boundary, u = r.rootBoundary, l = r.padding, s = r.flipVariations, i = r.allowedAutoPlacements, a = i === void 0 ? ct : i, f = ue(o), p = f ? s ? Qe : Qe.filter(function(g) {
    return ue(g) === f;
  }) : ye, c = p.filter(function(g) {
    return a.indexOf(g) >= 0;
  });
  c.length === 0 && (c = p);
  var v = c.reduce(function(g, d) {
    return g[d] = he(e, {
      placement: d,
      boundary: n,
      rootBoundary: u,
      padding: l
    })[I(d)], g;
  }, {});
  return Object.keys(v).sort(function(g, d) {
    return v[g] - v[d];
  });
}
function Lr(e) {
  if (I(e) === je)
    return [];
  var t = Se(e);
  return [tt(e), t, tt(t)];
}
function Rr(e) {
  var t = e.state, r = e.options, o = e.name;
  if (!t.modifiersData[o]._skip) {
    for (var n = r.mainAxis, u = n === void 0 ? !0 : n, l = r.altAxis, s = l === void 0 ? !0 : l, i = r.fallbackPlacements, a = r.padding, f = r.boundary, p = r.rootBoundary, c = r.altBoundary, v = r.flipVariations, g = v === void 0 ? !0 : v, d = r.allowedAutoPlacements, O = t.options.placement, x = I(O), T = x === O, $ = i || (T || !g ? [Se(O)] : Lr(O)), m = [O].concat($).reduce(function(Z, Y) {
      return Z.concat(I(Y) === je ? Sr(t, {
        placement: Y,
        boundary: f,
        rootBoundary: p,
        padding: a,
        flipVariations: g,
        allowedAutoPlacements: d
      }) : Y);
    }, []), b = t.rects.reference, y = t.rects.popper, L = /* @__PURE__ */ new Map(), E = !0, w = m[0], R = 0; R < m.length; R++) {
      var C = m[R], j = I(C), W = ue(C) === ie, V = [k, H].indexOf(j) >= 0, h = V ? "width" : "height", A = he(t, {
        placement: C,
        boundary: f,
        rootBoundary: p,
        altBoundary: c,
        padding: a
      }), D = V ? W ? N : _ : W ? H : k;
      b[h] > y[h] && (D = Se(D));
      var z = Se(D), q = [];
      if (u && q.push(A[j] <= 0), s && q.push(A[D] <= 0, A[z] <= 0), q.every(function(Z) {
        return Z;
      })) {
        w = C, E = !1;
        break;
      }
      L.set(C, q);
    }
    if (E)
      for (var J = g ? 3 : 1, Q = function(Z) {
        var Y = m.find(function(Oe) {
          var le = L.get(Oe);
          if (le)
            return le.slice(0, Z).every(function(oe) {
              return oe;
            });
        });
        if (Y)
          return w = Y, "break";
      }, fe = J; fe > 0; fe--) {
        var we = Q(fe);
        if (we === "break") break;
      }
    t.placement !== w && (t.modifiersData[o]._skip = !0, t.placement = w, t.reset = !0);
  }
}
var Cr = {
  name: "flip",
  enabled: !0,
  phase: "main",
  fn: Rr,
  requiresIfExists: ["offset"],
  data: {
    _skip: !1
  }
};
function nt(e, t, r) {
  return r === void 0 && (r = {
    x: 0,
    y: 0
  }), {
    top: e.top - t.height - r.y,
    right: e.right - t.width + r.x,
    bottom: e.bottom - t.height + r.y,
    left: e.left - t.width - r.x
  };
}
function ot(e) {
  return [k, N, H, _].some(function(t) {
    return e[t] >= 0;
  });
}
function Tr(e) {
  var t = e.state, r = e.name, o = t.rects.reference, n = t.rects.popper, u = t.modifiersData.preventOverflow, l = he(t, {
    elementContext: "reference"
  }), s = he(t, {
    altBoundary: !0
  }), i = nt(l, o), a = nt(s, n, u), f = ot(i), p = ot(a);
  t.modifiersData[r] = {
    referenceClippingOffsets: i,
    popperEscapeOffsets: a,
    isReferenceHidden: f,
    hasPopperEscaped: p
  }, t.attributes.popper = Object.assign({}, t.attributes.popper, {
    "data-popper-reference-hidden": f,
    "data-popper-escaped": p
  });
}
var Ar = {
  name: "hide",
  enabled: !0,
  phase: "main",
  requiresIfExists: ["preventOverflow"],
  fn: Tr
};
function $r(e, t, r) {
  var o = I(e), n = [_, k].indexOf(o) >= 0 ? -1 : 1, u = typeof r == "function" ? r(Object.assign({}, t, {
    placement: e
  })) : r, l = u[0], s = u[1];
  return l = l || 0, s = (s || 0) * n, [_, N].indexOf(o) >= 0 ? {
    x: s,
    y: l
  } : {
    x: l,
    y: s
  };
}
function Dr(e) {
  var t = e.state, r = e.options, o = e.name, n = r.offset, u = n === void 0 ? [0, 0] : n, l = ct.reduce(function(f, p) {
    return f[p] = $r(p, t.rects, u), f;
  }, {}), s = l[t.placement], i = s.x, a = s.y;
  t.modifiersData.popperOffsets != null && (t.modifiersData.popperOffsets.x += i, t.modifiersData.popperOffsets.y += a), t.modifiersData[o] = l;
}
var Wr = {
  name: "offset",
  enabled: !0,
  phase: "main",
  requires: ["popperOffsets"],
  fn: Dr
};
function jr(e) {
  var t = e.state, r = e.name;
  t.modifiersData[r] = Ot({
    reference: t.rects.reference,
    element: t.rects.popper,
    placement: t.placement
  });
}
var xt = {
  name: "popperOffsets",
  enabled: !0,
  phase: "read",
  fn: jr,
  data: {}
};
function kr(e) {
  return e === "x" ? "y" : "x";
}
function _r(e) {
  var t = e.state, r = e.options, o = e.name, n = r.mainAxis, u = n === void 0 ? !0 : n, l = r.altAxis, s = l === void 0 ? !1 : l, i = r.boundary, a = r.rootBoundary, f = r.altBoundary, p = r.padding, c = r.tether, v = c === void 0 ? !0 : c, g = r.tetherOffset, d = g === void 0 ? 0 : g, O = he(t, {
    boundary: i,
    rootBoundary: a,
    padding: p,
    altBoundary: f
  }), x = I(t.placement), T = ue(t.placement), $ = !T, m = Be(x), b = kr(m), y = t.modifiersData.popperOffsets, L = t.rects.reference, E = t.rects.popper, w = typeof d == "function" ? d(Object.assign({}, t.rects, {
    placement: t.placement
  })) : d, R = typeof w == "number" ? {
    mainAxis: w,
    altAxis: w
  } : Object.assign({
    mainAxis: 0,
    altAxis: 0
  }, w), C = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null, j = {
    x: 0,
    y: 0
  };
  if (y) {
    if (u) {
      var W, V = m === "y" ? k : _, h = m === "y" ? H : N, A = m === "y" ? "height" : "width", D = y[m], z = D + O[V], q = D - O[h], J = v ? -E[A] / 2 : 0, Q = T === ie ? L[A] : E[A], fe = T === ie ? -E[A] : -L[A], we = t.elements.arrow, Z = v && we ? _e(we) : {
        width: 0,
        height: 0
      }, Y = t.modifiersData["arrow#persistent"] ? t.modifiersData["arrow#persistent"].padding : mt(), Oe = Y[V], le = Y[h], oe = de(0, L[A], Z[A]), Ct = $ ? L[A] / 2 - J - oe - Oe - R.mainAxis : Q - oe - Oe - R.mainAxis, Tt = $ ? -L[A] / 2 + J + oe + le + R.mainAxis : fe + oe + le + R.mainAxis, Te = t.elements.arrow && be(t.elements.arrow), At = Te ? m === "y" ? Te.clientTop || 0 : Te.clientLeft || 0 : 0, Ve = (W = C == null ? void 0 : C[m]) != null ? W : 0, $t = D + Ct - Ve - At, Dt = D + Tt - Ve, qe = de(v ? Le(z, $t) : z, D, v ? re(q, Dt) : q);
      y[m] = qe, j[m] = qe - D;
    }
    if (s) {
      var Ie, Wt = m === "x" ? k : _, jt = m === "x" ? H : N, ee = y[b], xe = b === "y" ? "height" : "width", Ue = ee + O[Wt], ze = ee - O[jt], Ae = [k, _].indexOf(x) !== -1, Ye = (Ie = C == null ? void 0 : C[b]) != null ? Ie : 0, Fe = Ae ? Ue : ee - L[xe] - E[xe] - Ye + R.altAxis, Xe = Ae ? ee + L[xe] + E[xe] - Ye - R.altAxis : ze, Ge = v && Ae ? ur(Fe, ee, Xe) : de(v ? Fe : Ue, ee, v ? Xe : ze);
      y[b] = Ge, j[b] = Ge - ee;
    }
    t.modifiersData[o] = j;
  }
}
var Br = {
  name: "preventOverflow",
  enabled: !0,
  phase: "main",
  fn: _r,
  requiresIfExists: ["offset"]
};
function Pr(e) {
  return {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  };
}
function Mr(e) {
  return e === B(e) || !M(e) ? Pe(e) : Pr(e);
}
function Hr(e) {
  var t = e.getBoundingClientRect(), r = ae(t.width) / e.offsetWidth || 1, o = ae(t.height) / e.offsetHeight || 1;
  return r !== 1 || o !== 1;
}
function Nr(e, t, r) {
  r === void 0 && (r = !1);
  var o = M(t), n = M(t) && Hr(t), u = K(t), l = se(e, n, r), s = {
    scrollLeft: 0,
    scrollTop: 0
  }, i = {
    x: 0,
    y: 0
  };
  return (o || !o && !r) && ((U(t) !== "body" || // https://github.com/popperjs/popper-core/issues/1078
  He(u)) && (s = Mr(t)), M(t) ? (i = se(t, !0), i.x += t.clientLeft, i.y += t.clientTop) : u && (i.x = Me(u))), {
    x: l.left + s.scrollLeft - i.x,
    y: l.top + s.scrollTop - i.y,
    width: l.width,
    height: l.height
  };
}
function Vr(e) {
  var t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), o = [];
  e.forEach(function(u) {
    t.set(u.name, u);
  });
  function n(u) {
    r.add(u.name);
    var l = [].concat(u.requires || [], u.requiresIfExists || []);
    l.forEach(function(s) {
      if (!r.has(s)) {
        var i = t.get(s);
        i && n(i);
      }
    }), o.push(u);
  }
  return e.forEach(function(u) {
    r.has(u.name) || n(u);
  }), o;
}
function qr(e) {
  var t = Vr(e);
  return nr.reduce(function(r, o) {
    return r.concat(t.filter(function(n) {
      return n.phase === o;
    }));
  }, []);
}
function Ir(e) {
  var t;
  return function() {
    return t || (t = new Promise(function(r) {
      Promise.resolve().then(function() {
        t = void 0, r(e());
      });
    })), t;
  };
}
function Ur(e) {
  var t = e.reduce(function(r, o) {
    var n = r[o.name];
    return r[o.name] = n ? Object.assign({}, n, o, {
      options: Object.assign({}, n.options, o.options),
      data: Object.assign({}, n.data, o.data)
    }) : o, r;
  }, {});
  return Object.keys(t).map(function(r) {
    return t[r];
  });
}
var it = {
  placement: "bottom",
  modifiers: [],
  strategy: "absolute"
};
function at() {
  for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
    t[r] = arguments[r];
  return !t.some(function(o) {
    return !(o && typeof o.getBoundingClientRect == "function");
  });
}
function Ne(e) {
  e === void 0 && (e = {});
  var t = e, r = t.defaultModifiers, o = r === void 0 ? [] : r, n = t.defaultOptions, u = n === void 0 ? it : n;
  return function(l, s, i) {
    i === void 0 && (i = u);
    var a = {
      placement: "bottom",
      orderedModifiers: [],
      options: Object.assign({}, it, u),
      modifiersData: {},
      elements: {
        reference: l,
        popper: s
      },
      attributes: {},
      styles: {}
    }, f = [], p = !1, c = {
      state: a,
      setOptions: function(d) {
        var O = typeof d == "function" ? d(a.options) : d;
        g(), a.options = Object.assign({}, u, a.options, O), a.scrollParents = {
          reference: ne(l) ? ve(l) : l.contextElement ? ve(l.contextElement) : [],
          popper: ve(s)
        };
        var x = qr(Ur([].concat(o, a.options.modifiers)));
        return a.orderedModifiers = x.filter(function(T) {
          return T.enabled;
        }), v(), c.update();
      },
      // Sync update – it will always be executed, even if not necessary. This
      // is useful for low frequency updates where sync behavior simplifies the
      // logic.
      // For high frequency updates (e.g. `resize` and `scroll` events), always
      // prefer the async Popper#update method
      forceUpdate: function() {
        if (!p) {
          var d = a.elements, O = d.reference, x = d.popper;
          if (at(O, x)) {
            a.rects = {
              reference: Nr(O, be(x), a.options.strategy === "fixed"),
              popper: _e(x)
            }, a.reset = !1, a.placement = a.options.placement, a.orderedModifiers.forEach(function(E) {
              return a.modifiersData[E.name] = Object.assign({}, E.data);
            });
            for (var T = 0; T < a.orderedModifiers.length; T++) {
              if (a.reset === !0) {
                a.reset = !1, T = -1;
                continue;
              }
              var $ = a.orderedModifiers[T], m = $.fn, b = $.options, y = b === void 0 ? {} : b, L = $.name;
              typeof m == "function" && (a = m({
                state: a,
                options: y,
                name: L,
                instance: c
              }) || a);
            }
          }
        }
      },
      // Async and optimistically optimized update – it will not be executed if
      // not necessary (debounced to run at most once-per-tick)
      update: Ir(function() {
        return new Promise(function(d) {
          c.forceUpdate(), d(a);
        });
      }),
      destroy: function() {
        g(), p = !0;
      }
    };
    if (!at(l, s))
      return c;
    c.setOptions(i).then(function(d) {
      !p && i.onFirstUpdate && i.onFirstUpdate(d);
    });
    function v() {
      a.orderedModifiers.forEach(function(d) {
        var O = d.name, x = d.options, T = x === void 0 ? {} : x, $ = d.effect;
        if (typeof $ == "function") {
          var m = $({
            state: a,
            name: O,
            instance: c,
            options: T
          }), b = function() {
          };
          f.push(m || b);
        }
      });
    }
    function g() {
      f.forEach(function(d) {
        return d();
      }), f = [];
    }
    return c;
  };
}
Ne();
var zr = [bt, xt, yt, pt];
Ne({
  defaultModifiers: zr
});
var Yr = [bt, xt, yt, pt, Wr, Cr, Br, pr, Ar], Fr = Ne({
  defaultModifiers: Yr
}), Xr = We(Vt()), Gr = [], Kr = function(e, t, r) {
  r === void 0 && (r = {});
  var o = S.useRef(null), n = {
    onFirstUpdate: r.onFirstUpdate,
    placement: r.placement || "bottom",
    strategy: r.strategy || "absolute",
    modifiers: r.modifiers || Gr
  }, u = S.useState({
    styles: {
      popper: {
        position: n.strategy,
        left: "0",
        top: "0"
      },
      arrow: {
        position: "absolute"
      }
    },
    attributes: {}
  }), l = u[0], s = u[1], i = S.useMemo(function() {
    return {
      name: "updateState",
      enabled: !0,
      phase: "write",
      fn: function(p) {
        var c = p.state, v = Object.keys(c.elements);
        Ht.flushSync(function() {
          s({
            styles: Ke(v.map(function(g) {
              return [g, c.styles[g] || {}];
            })),
            attributes: Ke(v.map(function(g) {
              return [g, c.attributes[g]];
            }))
          });
        });
      },
      requires: ["computeStyles"]
    };
  }, []), a = S.useMemo(function() {
    var p = {
      onFirstUpdate: n.onFirstUpdate,
      placement: n.placement,
      strategy: n.strategy,
      modifiers: [].concat(n.modifiers, [i, {
        name: "applyStyles",
        enabled: !1
      }])
    };
    return (0, Xr.default)(o.current, p) ? o.current || p : (o.current = p, p);
  }, [n.onFirstUpdate, n.placement, n.strategy, n.modifiers, i]), f = S.useRef();
  return Je(function() {
    f.current && f.current.setOptions(a);
  }, [a]), Je(function() {
    if (!(e == null || t == null)) {
      var p = r.createPopper || Fr, c = p(e, t, a);
      return f.current = c, function() {
        c.destroy(), f.current = null;
      };
    }
  }, [e, t, r.createPopper]), {
    state: f.current ? f.current.state : null,
    styles: l.styles,
    attributes: l.attributes,
    update: f.current ? f.current.update : null,
    forceUpdate: f.current ? f.current.forceUpdate : null
  };
};
We(qt());
function Et(e) {
  var t = S.useRef(e);
  return t.current = e, S.useCallback(function() {
    return t.current;
  }, []);
}
var Jr = function() {
};
function Qr(e) {
  var t = e.initial, r = e.value, o = e.onChange, n = o === void 0 ? Jr : o;
  if (t === void 0 && r === void 0)
    throw new TypeError('Either "value" or "initial" variable must be set. Now both are undefined');
  var u = S.useState(t), l = u[0], s = u[1], i = Et(l), a = S.useCallback(function(p) {
    var c = i(), v = typeof p == "function" ? p(c) : p;
    typeof v.persist == "function" && v.persist(), s(v), typeof n == "function" && n(v);
  }, [i, n]), f = r !== void 0;
  return [f ? r : l, f ? n : a];
}
function St(e, t) {
  return e === void 0 && (e = 0), t === void 0 && (t = 0), function() {
    return {
      width: 0,
      height: 0,
      top: t,
      right: e,
      bottom: t,
      left: e,
      x: 0,
      y: 0,
      toJSON: function() {
        return null;
      }
    };
  };
}
var Zr = ["styles", "attributes"], st = {
  getBoundingClientRect: St()
}, ut = {
  closeOnOutsideClick: !0,
  closeOnTriggerHidden: !1,
  defaultVisible: !1,
  delayHide: 0,
  delayShow: 0,
  followCursor: !1,
  interactive: !1,
  mutationObserverOptions: {
    attributes: !0,
    childList: !0,
    subtree: !0
  },
  offset: [0, 6],
  trigger: "hover"
};
function en(e, t) {
  var r, o, n;
  e === void 0 && (e = {}), t === void 0 && (t = {});
  var u = Object.keys(ut).reduce(function(h, A) {
    var D;
    return te({}, h, (D = {}, D[A] = h[A] !== void 0 ? h[A] : ut[A], D));
  }, e), l = S.useMemo(
    function() {
      return [{
        name: "offset",
        options: {
          offset: u.offset
        }
      }];
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    Array.isArray(u.offset) ? u.offset : []
  ), s = te({}, t, {
    placement: t.placement || u.placement,
    modifiers: t.modifiers || l
  }), i = S.useState(null), a = i[0], f = i[1], p = S.useState(null), c = p[0], v = p[1], g = Qr({
    initial: u.defaultVisible,
    value: u.visible,
    onChange: u.onVisibleChange
  }), d = g[0], O = g[1], x = S.useRef();
  S.useEffect(function() {
    return function() {
      return clearTimeout(x.current);
    };
  }, []);
  var T = Kr(u.followCursor ? st : a, c, s), $ = T.styles, m = T.attributes, b = kt(T, Zr), y = b.update, L = Et({
    visible: d,
    triggerRef: a,
    tooltipRef: c,
    finalConfig: u
  }), E = S.useCallback(
    function(h) {
      return Array.isArray(u.trigger) ? u.trigger.includes(h) : u.trigger === h;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    Array.isArray(u.trigger) ? u.trigger : [u.trigger]
  ), w = S.useCallback(function() {
    clearTimeout(x.current), x.current = window.setTimeout(function() {
      return O(!1);
    }, u.delayHide);
  }, [u.delayHide, O]), R = S.useCallback(function() {
    clearTimeout(x.current), x.current = window.setTimeout(function() {
      return O(!0);
    }, u.delayShow);
  }, [u.delayShow, O]), C = S.useCallback(function() {
    L().visible ? w() : R();
  }, [L, w, R]);
  S.useEffect(function() {
    if (L().finalConfig.closeOnOutsideClick) {
      var h = function(A) {
        var D, z = L(), q = z.tooltipRef, J = z.triggerRef, Q = (A.composedPath == null || (D = A.composedPath()) == null ? void 0 : D[0]) || A.target;
        Q instanceof Node && q != null && J != null && !q.contains(Q) && !J.contains(Q) && w();
      };
      return document.addEventListener("mousedown", h), function() {
        return document.removeEventListener("mousedown", h);
      };
    }
  }, [L, w]), S.useEffect(function() {
    if (!(a == null || !E("click")))
      return a.addEventListener("click", C), function() {
        return a.removeEventListener("click", C);
      };
  }, [a, E, C]), S.useEffect(function() {
    if (!(a == null || !E("double-click")))
      return a.addEventListener("dblclick", C), function() {
        return a.removeEventListener("dblclick", C);
      };
  }, [a, E, C]), S.useEffect(function() {
    if (!(a == null || !E("right-click"))) {
      var h = function(A) {
        A.preventDefault(), C();
      };
      return a.addEventListener("contextmenu", h), function() {
        return a.removeEventListener("contextmenu", h);
      };
    }
  }, [a, E, C]), S.useEffect(function() {
    if (!(a == null || !E("focus")))
      return a.addEventListener("focus", R), a.addEventListener("blur", w), function() {
        a.removeEventListener("focus", R), a.removeEventListener("blur", w);
      };
  }, [a, E, R, w]), S.useEffect(function() {
    if (!(a == null || !E("hover")))
      return a.addEventListener("mouseenter", R), a.addEventListener("mouseleave", w), function() {
        a.removeEventListener("mouseenter", R), a.removeEventListener("mouseleave", w);
      };
  }, [a, E, R, w]), S.useEffect(function() {
    if (!(c == null || !E("hover") || !L().finalConfig.interactive))
      return c.addEventListener("mouseenter", R), c.addEventListener("mouseleave", w), function() {
        c.removeEventListener("mouseenter", R), c.removeEventListener("mouseleave", w);
      };
  }, [c, E, R, w, L]);
  var j = b == null || (r = b.state) == null || (o = r.modifiersData) == null || (n = o.hide) == null ? void 0 : n.isReferenceHidden;
  S.useEffect(function() {
    u.closeOnTriggerHidden && j && w();
  }, [u.closeOnTriggerHidden, w, j]), S.useEffect(function() {
    if (!u.followCursor || a == null) return;
    function h(A) {
      var D = A.clientX, z = A.clientY;
      st.getBoundingClientRect = St(D, z), y == null || y();
    }
    return a.addEventListener("mousemove", h), function() {
      return a.removeEventListener("mousemove", h);
    };
  }, [u.followCursor, a, y]), S.useEffect(function() {
    if (!(c == null || y == null || u.mutationObserverOptions == null)) {
      var h = new MutationObserver(y);
      return h.observe(c, u.mutationObserverOptions), function() {
        return h.disconnect();
      };
    }
  }, [u.mutationObserverOptions, c, y]);
  var W = function(h) {
    return h === void 0 && (h = {}), te({}, h, {
      style: te({}, h.style, $.popper)
    }, m.popper, {
      "data-popper-interactive": u.interactive
    });
  }, V = function(h) {
    return h === void 0 && (h = {}), te({}, h, m.arrow, {
      style: te({}, h.style, $.arrow),
      "data-popper-arrow": !0
    });
  };
  return te({
    getArrowProps: V,
    getTooltipProps: W,
    setTooltipRef: v,
    setTriggerRef: f,
    tooltipRef: c,
    triggerRef: a,
    visible: d
  }, b);
}
var { document: me } = zt, P = (0, It.default)(1e3)(
  (e, t, r, o = 0) => t.split("-")[0] === e ? r : o
), G = 8, tn = Re.div(
  {
    position: "absolute",
    borderStyle: "solid"
  },
  ({ placement: e }) => {
    let t = 0, r = 0;
    switch (!0) {
      case (e.startsWith("left") || e.startsWith("right")): {
        r = 8;
        break;
      }
      case (e.startsWith("top") || e.startsWith("bottom")): {
        t = 8;
        break;
      }
    }
    return { transform: `translate3d(${t}px, ${r}px, 0px)` };
  },
  ({ theme: e, color: t, placement: r }) => ({
    bottom: `${P("top", r, `${G * -1}px`, "auto")}`,
    top: `${P("bottom", r, `${G * -1}px`, "auto")}`,
    right: `${P("left", r, `${G * -1}px`, "auto")}`,
    left: `${P("right", r, `${G * -1}px`, "auto")}`,
    borderBottomWidth: `${P("top", r, "0", G)}px`,
    borderTopWidth: `${P("bottom", r, "0", G)}px`,
    borderRightWidth: `${P("left", r, "0", G)}px`,
    borderLeftWidth: `${P("right", r, "0", G)}px`,
    borderTopColor: P(
      "top",
      r,
      e.color[t] || t || e.base === "light" ? pe(e.background.app) : e.background.app,
      "transparent"
    ),
    borderBottomColor: P(
      "bottom",
      r,
      e.color[t] || t || e.base === "light" ? pe(e.background.app) : e.background.app,
      "transparent"
    ),
    borderLeftColor: P(
      "left",
      r,
      e.color[t] || t || e.base === "light" ? pe(e.background.app) : e.background.app,
      "transparent"
    ),
    borderRightColor: P(
      "right",
      r,
      e.color[t] || t || e.base === "light" ? pe(e.background.app) : e.background.app,
      "transparent"
    )
  })
), rn = Re.div(
  ({ hidden: e }) => ({
    display: e ? "none" : "inline-block",
    zIndex: 2147483647,
    colorScheme: "light dark"
  }),
  ({ theme: e, color: t, hasChrome: r }) => r ? {
    background: t && e.color[t] || t || e.base === "light" ? pe(e.background.app) : e.background.app,
    filter: `
            drop-shadow(0px 5px 5px rgba(0,0,0,0.05))
            drop-shadow(0 1px 3px rgba(0,0,0,0.1))
          `,
    borderRadius: e.appBorderRadius + 2,
    fontFamily: e.typography.fonts.base,
    fontSize: e.typography.size.s1
  } : {}
), Lt = F.forwardRef(
  ({
    placement: e = "top",
    hasChrome: t = !0,
    children: r,
    arrowProps: o = {},
    tooltipRef: n,
    color: u,
    withArrows: l,
    ...s
  }, i) => F.createElement(rn, { "data-testid": "tooltip", hasChrome: t, ref: i, ...s, color: u }, t && l && F.createElement(tn, { placement: e, ...o, color: u }), r)
);
Lt.displayName = "Tooltip";
var nn = Re.div`
  display: inline-block;
  cursor: ${(e) => {
  var t;
  return e.trigger === "hover" || (t = e.trigger) != null && t.includes("hover") ? "default" : "pointer";
}};
`, on = Re.g`
  cursor: ${(e) => {
  var t;
  return e.trigger === "hover" || (t = e.trigger) != null && t.includes("hover") ? "default" : "pointer";
}};
`, Rt = ({
  svg: e = !1,
  trigger: t = "click",
  closeOnOutsideClick: r = !1,
  placement: o = "top",
  modifiers: n = [
    {
      name: "preventOverflow",
      options: {
        padding: 8
      }
    },
    {
      name: "offset",
      options: {
        offset: [8, 8]
      }
    },
    {
      name: "arrow",
      options: {
        padding: 8
      }
    }
  ],
  hasChrome: u = !0,
  defaultVisible: l = !1,
  withArrows: s,
  offset: i,
  tooltip: a,
  children: f,
  closeOnTriggerHidden: p,
  mutationObserverOptions: c,
  delayHide: v = t === "hover" ? 200 : 0,
  visible: g,
  interactive: d,
  delayShow: O = t === "hover" ? 400 : 0,
  strategy: x,
  followCursor: T,
  onVisibleChange: $,
  portalContainer: m,
  ...b
}) => {
  let y = e ? on : nn, {
    getArrowProps: L,
    getTooltipProps: E,
    setTooltipRef: w,
    setTriggerRef: R,
    visible: C,
    state: j
  } = en(
    {
      trigger: t,
      placement: o,
      defaultVisible: l,
      delayHide: v,
      interactive: d,
      closeOnOutsideClick: r,
      closeOnTriggerHidden: p,
      onVisibleChange: $,
      delayShow: O,
      followCursor: T,
      mutationObserverOptions: c,
      visible: g,
      offset: i
    },
    {
      modifiers: n,
      strategy: x
    }
  ), W = (typeof m == "string" ? me.querySelector(m) : m) || me.body, V = C ? F.createElement(
    Lt,
    {
      placement: j == null ? void 0 : j.placement,
      ref: w,
      hasChrome: u,
      arrowProps: L(),
      withArrows: s,
      ...E()
    },
    typeof a == "function" ? a({ onHide: () => $(!1) }) : a
  ) : null;
  return F.createElement(F.Fragment, null, F.createElement(y, { trigger: t, ref: R, ...b }, f), C && Nt.createPortal(V, W));
}, ln = ({
  startOpen: e = !1,
  onVisibleChange: t,
  ...r
}) => {
  let [o, n] = Bt(e), u = Pt(
    (l) => {
      t && t(l) === !1 || n(l);
    },
    [t]
  );
  return Mt(() => {
    let l = () => u(!1), s = (f) => {
      f.key === "Escape" && l();
    };
    me.addEventListener("keydown", s, !1);
    let i = Array.from(me.getElementsByTagName("iframe")), a = [];
    return i.forEach((f) => {
      let p = () => {
        try {
          f.contentWindow.document && (f.contentWindow.document.addEventListener("click", l), a.push(() => {
            try {
              f.contentWindow.document.removeEventListener("click", l);
            } catch {
            }
          }));
        } catch {
        }
      };
      p(), f.addEventListener("load", p), a.push(() => {
        f.removeEventListener("load", p);
      });
    }), () => {
      me.removeEventListener("keydown", s), a.forEach((f) => {
        f();
      });
    };
  }), F.createElement(Rt, { ...r, visible: o, onVisibleChange: u });
}, cn = (e) => (Ut(
  "WithTooltipPure is deprecated and will be removed in Storybook 11. Please use WithTooltip instead."
), F.createElement(Rt, { "data-deprecated": "WithTooltipPure", ...e }));
export {
  Lt as Tooltip,
  ln as WithTooltip,
  cn as WithTooltipPure
};
