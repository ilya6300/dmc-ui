var _e = (e = 0) => (t) => `\x1B[${t + e}m`, Ee = (e = 0) => (t) => `\x1B[${38 + e};5;${t}m`, he = (e = 0) => (t, n, i) => `\x1B[${38 + e};2;${t};${n};${i}m`, P = {
  modifier: {
    reset: [0, 0],
    // 21 isn't widely supported and 22 does the same thing
    bold: [1, 22],
    dim: [2, 22],
    italic: [3, 23],
    underline: [4, 24],
    overline: [53, 55],
    inverse: [7, 27],
    hidden: [8, 28],
    strikethrough: [9, 29]
  },
  color: {
    black: [30, 39],
    red: [31, 39],
    green: [32, 39],
    yellow: [33, 39],
    blue: [34, 39],
    magenta: [35, 39],
    cyan: [36, 39],
    white: [37, 39],
    // Bright color
    blackBright: [90, 39],
    gray: [90, 39],
    // Alias of `blackBright`
    grey: [90, 39],
    // Alias of `blackBright`
    redBright: [91, 39],
    greenBright: [92, 39],
    yellowBright: [93, 39],
    blueBright: [94, 39],
    magentaBright: [95, 39],
    cyanBright: [96, 39],
    whiteBright: [97, 39]
  },
  bgColor: {
    bgBlack: [40, 49],
    bgRed: [41, 49],
    bgGreen: [42, 49],
    bgYellow: [43, 49],
    bgBlue: [44, 49],
    bgMagenta: [45, 49],
    bgCyan: [46, 49],
    bgWhite: [47, 49],
    // Bright color
    bgBlackBright: [100, 49],
    bgGray: [100, 49],
    // Alias of `bgBlackBright`
    bgGrey: [100, 49],
    // Alias of `bgBlackBright`
    bgRedBright: [101, 49],
    bgGreenBright: [102, 49],
    bgYellowBright: [103, 49],
    bgBlueBright: [104, 49],
    bgMagentaBright: [105, 49],
    bgCyanBright: [106, 49],
    bgWhiteBright: [107, 49]
  }
};
Object.keys(P.modifier);
var we = Object.keys(P.color), Ie = Object.keys(P.bgColor);
[...we, ...Ie];
function je() {
  let e = /* @__PURE__ */ new Map();
  for (let [t, n] of Object.entries(P)) {
    for (let [i, m] of Object.entries(n))
      P[i] = {
        open: `\x1B[${m[0]}m`,
        close: `\x1B[${m[1]}m`
      }, n[i] = P[i], e.set(m[0], m[1]);
    Object.defineProperty(P, t, {
      value: n,
      enumerable: !1
    });
  }
  return Object.defineProperty(P, "codes", {
    value: e,
    enumerable: !1
  }), P.color.close = "\x1B[39m", P.bgColor.close = "\x1B[49m", P.color.ansi = _e(), P.color.ansi256 = Ee(), P.color.ansi16m = he(), P.bgColor.ansi = _e(10), P.bgColor.ansi256 = Ee(10), P.bgColor.ansi16m = he(10), Object.defineProperties(P, {
    rgbToAnsi256: {
      value(t, n, i) {
        return t === n && n === i ? t < 8 ? 16 : t > 248 ? 231 : Math.round((t - 8) / 247 * 24) + 232 : 16 + 36 * Math.round(t / 255 * 5) + 6 * Math.round(n / 255 * 5) + Math.round(i / 255 * 5);
      },
      enumerable: !1
    },
    hexToRgb: {
      value(t) {
        let n = /[a-f\d]{6}|[a-f\d]{3}/i.exec(t.toString(16));
        if (!n)
          return [0, 0, 0];
        let [i] = n;
        i.length === 3 && (i = [...i].map((h) => h + h).join(""));
        let m = Number.parseInt(i, 16);
        return [
          /* eslint-disable no-bitwise */
          m >> 16 & 255,
          m >> 8 & 255,
          m & 255
          /* eslint-enable no-bitwise */
        ];
      },
      enumerable: !1
    },
    hexToAnsi256: {
      value: (t) => P.rgbToAnsi256(...P.hexToRgb(t)),
      enumerable: !1
    },
    ansi256ToAnsi: {
      value(t) {
        if (t < 8)
          return 30 + t;
        if (t < 16)
          return 90 + (t - 8);
        let n, i, m;
        if (t >= 232)
          n = ((t - 232) * 10 + 8) / 255, i = n, m = n;
        else {
          t -= 16;
          let o = t % 36;
          n = Math.floor(t / 36) / 5, i = Math.floor(o / 6) / 5, m = o % 6 / 5;
        }
        let h = Math.max(n, i, m) * 2;
        if (h === 0)
          return 30;
        let y = 30 + (Math.round(m) << 2 | Math.round(i) << 1 | Math.round(n));
        return h === 2 && (y += 60), y;
      },
      enumerable: !1
    },
    rgbToAnsi: {
      value: (t, n, i) => P.ansi256ToAnsi(P.rgbToAnsi256(t, n, i)),
      enumerable: !1
    },
    hexToAnsi: {
      value: (t) => P.ansi256ToAnsi(P.hexToAnsi256(t)),
      enumerable: !1
    }
  }), P;
}
var Be = je(), q = Be, Oe = (() => {
  if (!("navigator" in globalThis))
    return 0;
  if (globalThis.navigator.userAgentData) {
    let e = navigator.userAgentData.brands.find(({ brand: t }) => t === "Chromium");
    if (e && e.version > 93)
      return 3;
  }
  return /\b(Chrome|Chromium)\//.test(globalThis.navigator.userAgent) ? 1 : 0;
})(), Se = Oe !== 0 && {
  level: Oe
}, Le = {
  stdout: Se,
  stderr: Se
}, De = Le;
function Fe(e, t, n) {
  let i = e.indexOf(t);
  if (i === -1)
    return e;
  let m = t.length, h = 0, y = "";
  do
    y += e.slice(h, i) + t + n, h = i + m, i = e.indexOf(t, h);
  while (i !== -1);
  return y += e.slice(h), y;
}
function ke(e, t, n, i) {
  let m = 0, h = "";
  do {
    let y = e[i - 1] === "\r";
    h += e.slice(m, y ? i - 1 : i) + t + (y ? `\r
` : `
`) + n, m = i + 1, i = e.indexOf(`
`, m);
  } while (i !== -1);
  return h += e.slice(m), h;
}
var { stdout: Te, stderr: $e } = De, fe = /* @__PURE__ */ Symbol("GENERATOR"), H = /* @__PURE__ */ Symbol("STYLER"), X = /* @__PURE__ */ Symbol("IS_EMPTY"), Me = [
  "ansi",
  "ansi",
  "ansi256",
  "ansi16m"
], K = /* @__PURE__ */ Object.create(null), ze = (e, t = {}) => {
  if (t.level && !(Number.isInteger(t.level) && t.level >= 0 && t.level <= 3))
    throw new Error("The `level` option should be an integer from 0 to 3");
  let n = Te ? Te.level : 0;
  e.level = t.level === void 0 ? n : t.level;
}, Ye = (e) => {
  let t = (...n) => n.join(" ");
  return ze(t, e), Object.setPrototypeOf(t, x.prototype), t;
};
function x(e) {
  return Ye(e);
}
Object.setPrototypeOf(x.prototype, Function.prototype);
for (let [e, t] of Object.entries(q))
  K[e] = {
    get() {
      let n = ie(this, ye(t.open, t.close, this[H]), this[X]);
      return Object.defineProperty(this, e, { value: n }), n;
    }
  };
K.visible = {
  get() {
    let e = ie(this, this[H], !0);
    return Object.defineProperty(this, "visible", { value: e }), e;
  }
};
var de = (e, t, n, ...i) => e === "rgb" ? t === "ansi16m" ? q[n].ansi16m(...i) : t === "ansi256" ? q[n].ansi256(q.rgbToAnsi256(...i)) : q[n].ansi(q.rgbToAnsi(...i)) : e === "hex" ? de("rgb", t, n, ...q.hexToRgb(...i)) : q[n][e](...i), Ue = ["rgb", "hex", "ansi256"];
for (let e of Ue) {
  K[e] = {
    get() {
      let { level: n } = this;
      return function(...i) {
        let m = ye(de(e, Me[n], "color", ...i), q.color.close, this[H]);
        return ie(this, m, this[X]);
      };
    }
  };
  let t = "bg" + e[0].toUpperCase() + e.slice(1);
  K[t] = {
    get() {
      let { level: n } = this;
      return function(...i) {
        let m = ye(de(e, Me[n], "bgColor", ...i), q.bgColor.close, this[H]);
        return ie(this, m, this[X]);
      };
    }
  };
}
var qe = Object.defineProperties(() => {
}, {
  ...K,
  level: {
    enumerable: !0,
    get() {
      return this[fe].level;
    },
    set(e) {
      this[fe].level = e;
    }
  }
}), ye = (e, t, n) => {
  let i, m;
  return n === void 0 ? (i = e, m = t) : (i = n.openAll + e, m = t + n.closeAll), {
    open: e,
    close: t,
    openAll: i,
    closeAll: m,
    parent: n
  };
}, ie = (e, t, n) => {
  let i = (...m) => Ve(i, m.length === 1 ? "" + m[0] : m.join(" "));
  return Object.setPrototypeOf(i, qe), i[fe] = e, i[H] = t, i[X] = n, i;
}, Ve = (e, t) => {
  if (e.level <= 0 || !t)
    return e[X] ? "" : t;
  let n = e[H];
  if (n === void 0)
    return t;
  let { openAll: i, closeAll: m } = n;
  if (t.includes("\x1B"))
    for (; n !== void 0; )
      t = Fe(t, n.close, n.open), n = n.parent;
  let h = t.indexOf(`
`);
  return h !== -1 && (t = ke(t, m, i, h)), i + t + m;
};
Object.defineProperties(x.prototype, K);
var Ge = x();
x({ level: $e ? $e.level : 0 });
var W = Ge, We = Object.create, Pe = Object.defineProperty, He = Object.getOwnPropertyDescriptor, Re = Object.getOwnPropertyNames, Ke = Object.getPrototypeOf, Je = Object.prototype.hasOwnProperty, F = (e, t) => function() {
  return t || (0, e[Re(e)[0]])((t = { exports: {} }).exports, t), t.exports;
}, Xe = (e, t, n, i) => {
  if (t && typeof t == "object" || typeof t == "function")
    for (let m of Re(t))
      !Je.call(e, m) && m !== n && Pe(e, m, { get: () => t[m], enumerable: !(i = He(t, m)) || i.enumerable });
  return e;
}, xe = (e, t, n) => (n = e != null ? We(Ke(e)) : {}, Xe(Pe(n, "default", { value: e, enumerable: !0 }), e)), ve = F({
  "node_modules/pretty-format/node_modules/ansi-styles/index.js"(e, t) {
    var n = 10, i = (y = 0) => (o) => `\x1B[${38 + y};5;${o}m`, m = (y = 0) => (o, E, u) => `\x1B[${38 + y};2;${o};${E};${u}m`;
    function h() {
      let y = /* @__PURE__ */ new Map(), o = {
        modifier: {
          reset: [0, 0],
          bold: [1, 22],
          dim: [2, 22],
          italic: [3, 23],
          underline: [4, 24],
          overline: [53, 55],
          inverse: [7, 27],
          hidden: [8, 28],
          strikethrough: [9, 29]
        },
        color: {
          black: [30, 39],
          red: [31, 39],
          green: [32, 39],
          yellow: [33, 39],
          blue: [34, 39],
          magenta: [35, 39],
          cyan: [36, 39],
          white: [37, 39],
          blackBright: [90, 39],
          redBright: [91, 39],
          greenBright: [92, 39],
          yellowBright: [93, 39],
          blueBright: [94, 39],
          magentaBright: [95, 39],
          cyanBright: [96, 39],
          whiteBright: [97, 39]
        },
        bgColor: {
          bgBlack: [40, 49],
          bgRed: [41, 49],
          bgGreen: [42, 49],
          bgYellow: [43, 49],
          bgBlue: [44, 49],
          bgMagenta: [45, 49],
          bgCyan: [46, 49],
          bgWhite: [47, 49],
          bgBlackBright: [100, 49],
          bgRedBright: [101, 49],
          bgGreenBright: [102, 49],
          bgYellowBright: [103, 49],
          bgBlueBright: [104, 49],
          bgMagentaBright: [105, 49],
          bgCyanBright: [106, 49],
          bgWhiteBright: [107, 49]
        }
      };
      o.color.gray = o.color.blackBright, o.bgColor.bgGray = o.bgColor.bgBlackBright, o.color.grey = o.color.blackBright, o.bgColor.bgGrey = o.bgColor.bgBlackBright;
      for (let [E, u] of Object.entries(o)) {
        for (let [f, c] of Object.entries(u))
          o[f] = {
            open: `\x1B[${c[0]}m`,
            close: `\x1B[${c[1]}m`
          }, u[f] = o[f], y.set(c[0], c[1]);
        Object.defineProperty(o, E, {
          value: u,
          enumerable: !1
        });
      }
      return Object.defineProperty(o, "codes", {
        value: y,
        enumerable: !1
      }), o.color.close = "\x1B[39m", o.bgColor.close = "\x1B[49m", o.color.ansi256 = i(), o.color.ansi16m = m(), o.bgColor.ansi256 = i(n), o.bgColor.ansi16m = m(n), Object.defineProperties(o, {
        rgbToAnsi256: {
          value: (E, u, f) => E === u && u === f ? E < 8 ? 16 : E > 248 ? 231 : Math.round((E - 8) / 247 * 24) + 232 : 16 + 36 * Math.round(E / 255 * 5) + 6 * Math.round(u / 255 * 5) + Math.round(f / 255 * 5),
          enumerable: !1
        },
        hexToRgb: {
          value: (E) => {
            let u = /(?<colorString>[a-f\d]{6}|[a-f\d]{3})/i.exec(E.toString(16));
            if (!u)
              return [0, 0, 0];
            let { colorString: f } = u.groups;
            f.length === 3 && (f = f.split("").map((l) => l + l).join(""));
            let c = Number.parseInt(f, 16);
            return [
              c >> 16 & 255,
              c >> 8 & 255,
              c & 255
            ];
          },
          enumerable: !1
        },
        hexToAnsi256: {
          value: (E) => o.rgbToAnsi256(...o.hexToRgb(E)),
          enumerable: !1
        }
      }), o;
    }
    Object.defineProperty(t, "exports", {
      enumerable: !0,
      get: h
    });
  }
}), ue = F({
  "node_modules/pretty-format/build/collections.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.printIteratorEntries = n, e.printIteratorValues = i, e.printListItems = m, e.printObjectProperties = h;
    var t = (y, o) => {
      let E = Object.keys(y).sort(o);
      return Object.getOwnPropertySymbols && Object.getOwnPropertySymbols(y).forEach((u) => {
        Object.getOwnPropertyDescriptor(y, u).enumerable && E.push(u);
      }), E;
    };
    function n(y, o, E, u, f, c, l = ": ") {
      let a = "", d = 0, _ = y.next();
      if (!_.done) {
        a += o.spacingOuter;
        let p = E + o.indent;
        for (; !_.done; ) {
          if (a += p, d++ === o.maxWidth) {
            a += "…";
            break;
          }
          let s = c(_.value[0], o, p, u, f), T = c(_.value[1], o, p, u, f);
          a += s + l + T, _ = y.next(), _.done ? o.min || (a += ",") : a += `,${o.spacingInner}`;
        }
        a += o.spacingOuter + E;
      }
      return a;
    }
    function i(y, o, E, u, f, c) {
      let l = "", a = 0, d = y.next();
      if (!d.done) {
        l += o.spacingOuter;
        let _ = E + o.indent;
        for (; !d.done; ) {
          if (l += _, a++ === o.maxWidth) {
            l += "…";
            break;
          }
          l += c(d.value, o, _, u, f), d = y.next(), d.done ? o.min || (l += ",") : l += `,${o.spacingInner}`;
        }
        l += o.spacingOuter + E;
      }
      return l;
    }
    function m(y, o, E, u, f, c) {
      let l = "";
      if (y.length) {
        l += o.spacingOuter;
        let a = E + o.indent;
        for (let d = 0; d < y.length; d++) {
          if (l += a, d === o.maxWidth) {
            l += "…";
            break;
          }
          d in y && (l += c(y[d], o, a, u, f)), d < y.length - 1 ? l += `,${o.spacingInner}` : o.min || (l += ",");
        }
        l += o.spacingOuter + E;
      }
      return l;
    }
    function h(y, o, E, u, f, c) {
      let l = "", a = t(y, o.compareKeys);
      if (a.length) {
        l += o.spacingOuter;
        let d = E + o.indent;
        for (let _ = 0; _ < a.length; _++) {
          let p = a[_], s = c(p, o, d, u, f), T = c(y[p], o, d, u, f);
          l += `${d + s}: ${T}`, _ < a.length - 1 ? l += `,${o.spacingInner}` : o.min || (l += ",");
        }
        l += o.spacingOuter + E;
      }
      return l;
    }
  }
}), Ze = F({
  "node_modules/pretty-format/build/plugins/AsymmetricMatcher.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.test = e.serialize = e.default = void 0;
    var t = ue(), n = globalThis["jest-symbol-do-not-touch"] || globalThis.Symbol, i = typeof n == "function" && n.for ? n.for("jest.asymmetricMatcher") : 1267621, m = " ", h = (u, f, c, l, a, d) => {
      let _ = u.toString();
      if (_ === "ArrayContaining" || _ === "ArrayNotContaining")
        return ++l > f.maxDepth ? `[${_}]` : `${_ + m}[${(0, t.printListItems)(u.sample, f, c, l, a, d)}]`;
      if (_ === "ObjectContaining" || _ === "ObjectNotContaining")
        return ++l > f.maxDepth ? `[${_}]` : `${_ + m}{${(0, t.printObjectProperties)(u.sample, f, c, l, a, d)}}`;
      if (_ === "StringMatching" || _ === "StringNotMatching" || _ === "StringContaining" || _ === "StringNotContaining")
        return _ + m + d(u.sample, f, c, l, a);
      if (typeof u.toAsymmetricMatcher != "function")
        throw new Error(`Asymmetric matcher ${u.constructor.name} does not implement toAsymmetricMatcher()`);
      return u.toAsymmetricMatcher();
    };
    e.serialize = h;
    var y = (u) => u && u.$$typeof === i;
    e.test = y;
    var o = {
      serialize: h,
      test: y
    }, E = o;
    e.default = E;
  }
}), Qe = F({
  "node_modules/ansi-regex/index.js"(e, t) {
    t.exports = ({ onlyFirst: n = !1 } = {}) => {
      let i = [
        "[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)",
        "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))"
      ].join("|");
      return new RegExp(i, n ? void 0 : "g");
    };
  }
}), et = F({
  "node_modules/pretty-format/build/plugins/ConvertAnsi.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.test = e.serialize = e.default = void 0;
    var t = i(Qe()), n = i(ve());
    function i(u) {
      return u && u.__esModule ? u : { default: u };
    }
    var m = (u) => u.replace((0, t.default)(), (f) => {
      switch (f) {
        case n.default.red.close:
        case n.default.green.close:
        case n.default.cyan.close:
        case n.default.gray.close:
        case n.default.white.close:
        case n.default.yellow.close:
        case n.default.bgRed.close:
        case n.default.bgGreen.close:
        case n.default.bgYellow.close:
        case n.default.inverse.close:
        case n.default.dim.close:
        case n.default.bold.close:
        case n.default.reset.open:
        case n.default.reset.close:
          return "</>";
        case n.default.red.open:
          return "<red>";
        case n.default.green.open:
          return "<green>";
        case n.default.cyan.open:
          return "<cyan>";
        case n.default.gray.open:
          return "<gray>";
        case n.default.white.open:
          return "<white>";
        case n.default.yellow.open:
          return "<yellow>";
        case n.default.bgRed.open:
          return "<bgRed>";
        case n.default.bgGreen.open:
          return "<bgGreen>";
        case n.default.bgYellow.open:
          return "<bgYellow>";
        case n.default.inverse.open:
          return "<inverse>";
        case n.default.dim.open:
          return "<dim>";
        case n.default.bold.open:
          return "<bold>";
        default:
          return "";
      }
    }), h = (u) => typeof u == "string" && !!u.match((0, t.default)());
    e.test = h;
    var y = (u, f, c, l, a, d) => d(m(u), f, c, l, a);
    e.serialize = y;
    var o = {
      serialize: y,
      test: h
    }, E = o;
    e.default = E;
  }
}), tt = F({
  "node_modules/pretty-format/build/plugins/DOMCollection.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.test = e.serialize = e.default = void 0;
    var t = ue(), n = " ", i = ["DOMStringMap", "NamedNodeMap"], m = /^(HTML\w*Collection|NodeList)$/, h = (c) => i.indexOf(c) !== -1 || m.test(c), y = (c) => c && c.constructor && !!c.constructor.name && h(c.constructor.name);
    e.test = y;
    var o = (c) => c.constructor.name === "NamedNodeMap", E = (c, l, a, d, _, p) => {
      let s = c.constructor.name;
      return ++d > l.maxDepth ? `[${s}]` : (l.min ? "" : s + n) + (i.indexOf(s) !== -1 ? `{${(0, t.printObjectProperties)(o(c) ? Array.from(c).reduce((T, w) => (T[w.name] = w.value, T), {}) : { ...c }, l, a, d, _, p)}}` : `[${(0, t.printListItems)(Array.from(c), l, a, d, _, p)}]`);
    };
    e.serialize = E;
    var u = {
      serialize: E,
      test: y
    }, f = u;
    e.default = f;
  }
}), rt = F({
  "node_modules/pretty-format/build/plugins/lib/escapeHTML.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.default = t;
    function t(n) {
      return n.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
  }
}), ge = F({
  "node_modules/pretty-format/build/plugins/lib/markup.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.printText = e.printProps = e.printElementAsLeaf = e.printElement = e.printComment = e.printChildren = void 0;
    var t = n(rt());
    function n(u) {
      return u && u.__esModule ? u : { default: u };
    }
    var i = (u, f, c, l, a, d, _) => {
      let p = l + c.indent, s = c.colors;
      return u.map((T) => {
        let w = f[T], j = _(w, c, p, a, d);
        return typeof w != "string" && (j.indexOf(`
`) !== -1 && (j = c.spacingOuter + p + j + c.spacingOuter + l), j = `{${j}}`), `${c.spacingInner + l + s.prop.open + T + s.prop.close}=${s.value.open}${j}${s.value.close}`;
      }).join("");
    };
    e.printProps = i;
    var m = (u, f, c, l, a, d) => u.map((_) => f.spacingOuter + c + (typeof _ == "string" ? h(_, f) : d(_, f, c, l, a))).join("");
    e.printChildren = m;
    var h = (u, f) => {
      let c = f.colors.content;
      return c.open + (0, t.default)(u) + c.close;
    };
    e.printText = h;
    var y = (u, f) => {
      let c = f.colors.comment;
      return `${c.open}<!--${(0, t.default)(u)}-->${c.close}`;
    };
    e.printComment = y;
    var o = (u, f, c, l, a) => {
      let d = l.colors.tag;
      return `${d.open}<${u}${f && d.close + f + l.spacingOuter + a + d.open}${c ? `>${d.close}${c}${l.spacingOuter}${a}${d.open}</${u}` : `${f && !l.min ? "" : " "}/`}>${d.close}`;
    };
    e.printElement = o;
    var E = (u, f) => {
      let c = f.colors.tag;
      return `${c.open}<${u}${c.close} …${c.open} />${c.close}`;
    };
    e.printElementAsLeaf = E;
  }
}), nt = F({
  "node_modules/pretty-format/build/plugins/DOMElement.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.test = e.serialize = e.default = void 0;
    var t = ge(), n = 1, i = 3, m = 8, h = 11, y = /^((HTML|SVG)\w*)?Element$/, o = (p) => {
      try {
        return typeof p.hasAttribute == "function" && p.hasAttribute("is");
      } catch {
        return !1;
      }
    }, E = (p) => {
      let s = p.constructor.name, { nodeType: T, tagName: w } = p, j = typeof w == "string" && w.includes("-") || o(p);
      return T === n && (y.test(s) || j) || T === i && s === "Text" || T === m && s === "Comment" || T === h && s === "DocumentFragment";
    }, u = (p) => {
      var s;
      return (p == null || (s = p.constructor) === null || s === void 0 ? void 0 : s.name) && E(p);
    };
    e.test = u;
    function f(p) {
      return p.nodeType === i;
    }
    function c(p) {
      return p.nodeType === m;
    }
    function l(p) {
      return p.nodeType === h;
    }
    var a = (p, s, T, w, j, V) => {
      if (f(p))
        return (0, t.printText)(p.data, s);
      if (c(p))
        return (0, t.printComment)(p.data, s);
      let B = l(p) ? "DocumentFragment" : p.tagName.toLowerCase();
      return ++w > s.maxDepth ? (0, t.printElementAsLeaf)(B, s) : (0, t.printElement)(B, (0, t.printProps)(l(p) ? [] : Array.from(p.attributes).map((z) => z.name).sort(), l(p) ? {} : Array.from(p.attributes).reduce((z, O) => (z[O.name] = O.value, z), {}), s, T + s.indent, w, j, V), (0, t.printChildren)(Array.prototype.slice.call(p.childNodes || p.children), s, T + s.indent, w, j, V), s, T);
    };
    e.serialize = a;
    var d = {
      serialize: a,
      test: u
    }, _ = d;
    e.default = _;
  }
}), lt = F({
  "node_modules/pretty-format/build/plugins/Immutable.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.test = e.serialize = e.default = void 0;
    var t = ue(), n = "@@__IMMUTABLE_ITERABLE__@@", i = "@@__IMMUTABLE_LIST__@@", m = "@@__IMMUTABLE_KEYED__@@", h = "@@__IMMUTABLE_MAP__@@", y = "@@__IMMUTABLE_ORDERED__@@", o = "@@__IMMUTABLE_RECORD__@@", E = "@@__IMMUTABLE_SEQ__@@", u = "@@__IMMUTABLE_SET__@@", f = "@@__IMMUTABLE_STACK__@@", c = (O) => `Immutable.${O}`, l = (O) => `[${O}]`, a = " ", d = "…", _ = (O, C, R, A, L, I, D) => ++A > C.maxDepth ? l(c(D)) : `${c(D) + a}{${(0, t.printIteratorEntries)(O.entries(), C, R, A, L, I)}}`;
    function p(O) {
      let C = 0;
      return {
        next() {
          if (C < O._keys.length) {
            let R = O._keys[C++];
            return {
              done: !1,
              value: [R, O.get(R)]
            };
          }
          return {
            done: !0,
            value: void 0
          };
        }
      };
    }
    var s = (O, C, R, A, L, I) => {
      let D = c(O._name || "Record");
      return ++A > C.maxDepth ? l(D) : `${D + a}{${(0, t.printIteratorEntries)(p(O), C, R, A, L, I)}}`;
    }, T = (O, C, R, A, L, I) => {
      let D = c("Seq");
      return ++A > C.maxDepth ? l(D) : O[m] ? `${D + a}{${O._iter || O._object ? (0, t.printIteratorEntries)(O.entries(), C, R, A, L, I) : d}}` : `${D + a}[${O._iter || O._array || O._collection || O._iterable ? (0, t.printIteratorValues)(O.values(), C, R, A, L, I) : d}]`;
    }, w = (O, C, R, A, L, I, D) => ++A > C.maxDepth ? l(c(D)) : `${c(D) + a}[${(0, t.printIteratorValues)(O.values(), C, R, A, L, I)}]`, j = (O, C, R, A, L, I) => O[h] ? _(O, C, R, A, L, I, O[y] ? "OrderedMap" : "Map") : O[i] ? w(O, C, R, A, L, I, "List") : O[u] ? w(O, C, R, A, L, I, O[y] ? "OrderedSet" : "Set") : O[f] ? w(O, C, R, A, L, I, "Stack") : O[E] ? T(O, C, R, A, L, I) : s(O, C, R, A, L, I);
    e.serialize = j;
    var V = (O) => O && (O[n] === !0 || O[o] === !0);
    e.test = V;
    var B = {
      serialize: j,
      test: V
    }, z = B;
    e.default = z;
  }
}), at = F({
  "node_modules/react-is/cjs/react-is.production.min.js"(e) {
    var t = /* @__PURE__ */ Symbol.for("react.element"), n = /* @__PURE__ */ Symbol.for("react.portal"), i = /* @__PURE__ */ Symbol.for("react.fragment"), m = /* @__PURE__ */ Symbol.for("react.strict_mode"), h = /* @__PURE__ */ Symbol.for("react.profiler"), y = /* @__PURE__ */ Symbol.for("react.provider"), o = /* @__PURE__ */ Symbol.for("react.context"), E = /* @__PURE__ */ Symbol.for("react.server_context"), u = /* @__PURE__ */ Symbol.for("react.forward_ref"), f = /* @__PURE__ */ Symbol.for("react.suspense"), c = /* @__PURE__ */ Symbol.for("react.suspense_list"), l = /* @__PURE__ */ Symbol.for("react.memo"), a = /* @__PURE__ */ Symbol.for("react.lazy"), d = /* @__PURE__ */ Symbol.for("react.offscreen"), _;
    _ = /* @__PURE__ */ Symbol.for("react.module.reference");
    function p(s) {
      if (typeof s == "object" && s !== null) {
        var T = s.$$typeof;
        switch (T) {
          case t:
            switch (s = s.type, s) {
              case i:
              case h:
              case m:
              case f:
              case c:
                return s;
              default:
                switch (s = s && s.$$typeof, s) {
                  case E:
                  case o:
                  case u:
                  case a:
                  case l:
                  case y:
                    return s;
                  default:
                    return T;
                }
            }
          case n:
            return T;
        }
      }
    }
    e.ContextConsumer = o, e.ContextProvider = y, e.Element = t, e.ForwardRef = u, e.Fragment = i, e.Lazy = a, e.Memo = l, e.Portal = n, e.Profiler = h, e.StrictMode = m, e.Suspense = f, e.SuspenseList = c, e.isAsyncMode = function() {
      return !1;
    }, e.isConcurrentMode = function() {
      return !1;
    }, e.isContextConsumer = function(s) {
      return p(s) === o;
    }, e.isContextProvider = function(s) {
      return p(s) === y;
    }, e.isElement = function(s) {
      return typeof s == "object" && s !== null && s.$$typeof === t;
    }, e.isForwardRef = function(s) {
      return p(s) === u;
    }, e.isFragment = function(s) {
      return p(s) === i;
    }, e.isLazy = function(s) {
      return p(s) === a;
    }, e.isMemo = function(s) {
      return p(s) === l;
    }, e.isPortal = function(s) {
      return p(s) === n;
    }, e.isProfiler = function(s) {
      return p(s) === h;
    }, e.isStrictMode = function(s) {
      return p(s) === m;
    }, e.isSuspense = function(s) {
      return p(s) === f;
    }, e.isSuspenseList = function(s) {
      return p(s) === c;
    }, e.isValidElementType = function(s) {
      return typeof s == "string" || typeof s == "function" || s === i || s === h || s === m || s === f || s === c || s === d || typeof s == "object" && s !== null && (s.$$typeof === a || s.$$typeof === l || s.$$typeof === y || s.$$typeof === o || s.$$typeof === u || s.$$typeof === _ || s.getModuleId !== void 0);
    }, e.typeOf = p;
  }
}), it = F({
  "node_modules/react-is/cjs/react-is.development.js"(e) {
    process.env.NODE_ENV !== "production" && (function() {
      var t = /* @__PURE__ */ Symbol.for("react.element"), n = /* @__PURE__ */ Symbol.for("react.portal"), i = /* @__PURE__ */ Symbol.for("react.fragment"), m = /* @__PURE__ */ Symbol.for("react.strict_mode"), h = /* @__PURE__ */ Symbol.for("react.profiler"), y = /* @__PURE__ */ Symbol.for("react.provider"), o = /* @__PURE__ */ Symbol.for("react.context"), E = /* @__PURE__ */ Symbol.for("react.server_context"), u = /* @__PURE__ */ Symbol.for("react.forward_ref"), f = /* @__PURE__ */ Symbol.for("react.suspense"), c = /* @__PURE__ */ Symbol.for("react.suspense_list"), l = /* @__PURE__ */ Symbol.for("react.memo"), a = /* @__PURE__ */ Symbol.for("react.lazy"), d = /* @__PURE__ */ Symbol.for("react.offscreen"), _ = !1, p = !1, s = !1, T = !1, w = !1, j;
      j = /* @__PURE__ */ Symbol.for("react.module.reference");
      function V(b) {
        return !!(typeof b == "string" || typeof b == "function" || b === i || b === h || w || b === m || b === f || b === c || T || b === d || _ || p || s || typeof b == "object" && b !== null && (b.$$typeof === a || b.$$typeof === l || b.$$typeof === y || b.$$typeof === o || b.$$typeof === u || b.$$typeof === j || b.getModuleId !== void 0));
      }
      function B(b) {
        if (typeof b == "object" && b !== null) {
          var v = b.$$typeof;
          switch (v) {
            case t:
              var N = b.type;
              switch (N) {
                case i:
                case h:
                case m:
                case f:
                case c:
                  return N;
                default:
                  var U = N && N.$$typeof;
                  switch (U) {
                    case E:
                    case o:
                    case u:
                    case a:
                    case l:
                    case y:
                      return U;
                    default:
                      return v;
                  }
              }
            case n:
              return v;
          }
        }
      }
      var z = o, O = y, C = t, R = u, A = i, L = a, I = l, D = n, Y = h, J = m, Z = f, k = c, Q = !1, ee = !1;
      function oe(b) {
        return Q || (Q = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")), !1;
      }
      function te(b) {
        return ee || (ee = !0, console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")), !1;
      }
      function re(b) {
        return B(b) === o;
      }
      function ne(b) {
        return B(b) === y;
      }
      function le(b) {
        return typeof b == "object" && b !== null && b.$$typeof === t;
      }
      function se(b) {
        return B(b) === u;
      }
      function ae(b) {
        return B(b) === i;
      }
      function ce(b) {
        return B(b) === a;
      }
      function me(b) {
        return B(b) === l;
      }
      function r(b) {
        return B(b) === n;
      }
      function g(b) {
        return B(b) === h;
      }
      function S(b) {
        return B(b) === m;
      }
      function M(b) {
        return B(b) === f;
      }
      function $(b) {
        return B(b) === c;
      }
      e.ContextConsumer = z, e.ContextProvider = O, e.Element = C, e.ForwardRef = R, e.Fragment = A, e.Lazy = L, e.Memo = I, e.Portal = D, e.Profiler = Y, e.StrictMode = J, e.Suspense = Z, e.SuspenseList = k, e.isAsyncMode = oe, e.isConcurrentMode = te, e.isContextConsumer = re, e.isContextProvider = ne, e.isElement = le, e.isForwardRef = se, e.isFragment = ae, e.isLazy = ce, e.isMemo = me, e.isPortal = r, e.isProfiler = g, e.isStrictMode = S, e.isSuspense = M, e.isSuspenseList = $, e.isValidElementType = V, e.typeOf = B;
    })();
  }
}), ut = F({
  "node_modules/react-is/index.js"(e, t) {
    process.env.NODE_ENV === "production" ? t.exports = at() : t.exports = it();
  }
}), ot = F({
  "node_modules/pretty-format/build/plugins/ReactElement.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.test = e.serialize = e.default = void 0;
    var t = m(ut()), n = ge();
    function i(l) {
      if (typeof WeakMap != "function")
        return null;
      var a = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new WeakMap();
      return (i = function(_) {
        return _ ? d : a;
      })(l);
    }
    function m(l, a) {
      if (l && l.__esModule)
        return l;
      if (l === null || typeof l != "object" && typeof l != "function")
        return { default: l };
      var d = i(a);
      if (d && d.has(l))
        return d.get(l);
      var _ = {}, p = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var s in l)
        if (s !== "default" && Object.prototype.hasOwnProperty.call(l, s)) {
          var T = p ? Object.getOwnPropertyDescriptor(l, s) : null;
          T && (T.get || T.set) ? Object.defineProperty(_, s, T) : _[s] = l[s];
        }
      return _.default = l, d && d.set(l, _), _;
    }
    var h = (l, a = []) => (Array.isArray(l) ? l.forEach((d) => {
      h(d, a);
    }) : l != null && l !== !1 && a.push(l), a), y = (l) => {
      let a = l.type;
      if (typeof a == "string")
        return a;
      if (typeof a == "function")
        return a.displayName || a.name || "Unknown";
      if (t.isFragment(l))
        return "React.Fragment";
      if (t.isSuspense(l))
        return "React.Suspense";
      if (typeof a == "object" && a !== null) {
        if (t.isContextProvider(l))
          return "Context.Provider";
        if (t.isContextConsumer(l))
          return "Context.Consumer";
        if (t.isForwardRef(l)) {
          if (a.displayName)
            return a.displayName;
          let d = a.render.displayName || a.render.name || "";
          return d !== "" ? `ForwardRef(${d})` : "ForwardRef";
        }
        if (t.isMemo(l)) {
          let d = a.displayName || a.type.displayName || a.type.name || "";
          return d !== "" ? `Memo(${d})` : "Memo";
        }
      }
      return "UNDEFINED";
    }, o = (l) => {
      let { props: a } = l;
      return Object.keys(a).filter((d) => d !== "children" && a[d] !== void 0).sort();
    }, E = (l, a, d, _, p, s) => ++_ > a.maxDepth ? (0, n.printElementAsLeaf)(y(l), a) : (0, n.printElement)(y(l), (0, n.printProps)(o(l), l.props, a, d + a.indent, _, p, s), (0, n.printChildren)(h(l.props.children), a, d + a.indent, _, p, s), a, d);
    e.serialize = E;
    var u = (l) => l != null && t.isElement(l);
    e.test = u;
    var f = {
      serialize: E,
      test: u
    }, c = f;
    e.default = c;
  }
}), st = F({
  "node_modules/pretty-format/build/plugins/ReactTestComponent.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.test = e.serialize = e.default = void 0;
    var t = ge(), n = globalThis["jest-symbol-do-not-touch"] || globalThis.Symbol, i = typeof n == "function" && n.for ? n.for("react.test.json") : 245830487, m = (u) => {
      let { props: f } = u;
      return f ? Object.keys(f).filter((c) => f[c] !== void 0).sort() : [];
    }, h = (u, f, c, l, a, d) => ++l > f.maxDepth ? (0, t.printElementAsLeaf)(u.type, f) : (0, t.printElement)(u.type, u.props ? (0, t.printProps)(m(u), u.props, f, c + f.indent, l, a, d) : "", u.children ? (0, t.printChildren)(u.children, f, c + f.indent, l, a, d) : "", f, c);
    e.serialize = h;
    var y = (u) => u && u.$$typeof === i;
    e.test = y;
    var o = {
      serialize: h,
      test: y
    }, E = o;
    e.default = E;
  }
}), ct = F({
  "node_modules/pretty-format/build/index.js"(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), e.default = e.DEFAULT_OPTIONS = void 0, e.format = ae, e.plugins = void 0;
    var t = f(ve()), n = ue(), i = f(Ze()), m = f(et()), h = f(tt()), y = f(nt()), o = f(lt()), E = f(ot()), u = f(st());
    function f(r) {
      return r && r.__esModule ? r : { default: r };
    }
    var c = Object.prototype.toString, l = Date.prototype.toISOString, a = Error.prototype.toString, d = RegExp.prototype.toString, _ = (r) => typeof r.constructor == "function" && r.constructor.name || "Object", p = (r) => typeof window < "u" && r === window, s = /^Symbol\((.*)\)(.*)$/, T = /\n/gi, w = class extends Error {
      constructor(r, g) {
        super(r), this.stack = g, this.name = this.constructor.name;
      }
    };
    function j(r) {
      return r === "[object Array]" || r === "[object ArrayBuffer]" || r === "[object DataView]" || r === "[object Float32Array]" || r === "[object Float64Array]" || r === "[object Int8Array]" || r === "[object Int16Array]" || r === "[object Int32Array]" || r === "[object Uint8Array]" || r === "[object Uint8ClampedArray]" || r === "[object Uint16Array]" || r === "[object Uint32Array]";
    }
    function V(r) {
      return Object.is(r, -0) ? "-0" : String(r);
    }
    function B(r) {
      return `${r}n`;
    }
    function z(r, g) {
      return g ? `[Function ${r.name || "anonymous"}]` : "[Function]";
    }
    function O(r) {
      return String(r).replace(s, "Symbol($1)");
    }
    function C(r) {
      return `[${a.call(r)}]`;
    }
    function R(r, g, S, M) {
      if (r === !0 || r === !1)
        return `${r}`;
      if (r === void 0)
        return "undefined";
      if (r === null)
        return "null";
      let $ = typeof r;
      if ($ === "number")
        return V(r);
      if ($ === "bigint")
        return B(r);
      if ($ === "string")
        return M ? `"${r.replace(/"|\\/g, "\\$&")}"` : `"${r}"`;
      if ($ === "function")
        return z(r, g);
      if ($ === "symbol")
        return O(r);
      let b = c.call(r);
      return b === "[object WeakMap]" ? "WeakMap {}" : b === "[object WeakSet]" ? "WeakSet {}" : b === "[object Function]" || b === "[object GeneratorFunction]" ? z(r, g) : b === "[object Symbol]" ? O(r) : b === "[object Date]" ? isNaN(+r) ? "Date { NaN }" : l.call(r) : b === "[object Error]" ? C(r) : b === "[object RegExp]" ? S ? d.call(r).replace(/[\\^$*+?.()|[\]{}]/g, "\\$&") : d.call(r) : r instanceof Error ? C(r) : null;
    }
    function A(r, g, S, M, $, b) {
      if ($.indexOf(r) !== -1)
        return "[Circular]";
      $ = $.slice(), $.push(r);
      let v = ++M > g.maxDepth, N = g.min;
      if (g.callToJSON && !v && r.toJSON && typeof r.toJSON == "function" && !b)
        return Y(r.toJSON(), g, S, M, $, !0);
      let U = c.call(r);
      return U === "[object Arguments]" ? v ? "[Arguments]" : `${N ? "" : "Arguments "}[${(0, n.printListItems)(r, g, S, M, $, Y)}]` : j(U) ? v ? `[${r.constructor.name}]` : `${N || !g.printBasicPrototype && r.constructor.name === "Array" ? "" : `${r.constructor.name} `}[${(0, n.printListItems)(r, g, S, M, $, Y)}]` : U === "[object Map]" ? v ? "[Map]" : `Map {${(0, n.printIteratorEntries)(r.entries(), g, S, M, $, Y, " => ")}}` : U === "[object Set]" ? v ? "[Set]" : `Set {${(0, n.printIteratorValues)(r.values(), g, S, M, $, Y)}}` : v || p(r) ? `[${_(r)}]` : `${N || !g.printBasicPrototype && _(r) === "Object" ? "" : `${_(r)} `}{${(0, n.printObjectProperties)(r, g, S, M, $, Y)}}`;
    }
    function L(r) {
      return r.serialize != null;
    }
    function I(r, g, S, M, $, b) {
      let v;
      try {
        v = L(r) ? r.serialize(g, S, M, $, b, Y) : r.print(g, (N) => Y(N, S, M, $, b), (N) => {
          let U = M + S.indent;
          return U + N.replace(T, `
${U}`);
        }, {
          edgeSpacing: S.spacingOuter,
          min: S.min,
          spacing: S.spacingInner
        }, S.colors);
      } catch (N) {
        throw new w(N.message, N.stack);
      }
      if (typeof v != "string")
        throw new Error(`pretty-format: Plugin must return type "string" but instead returned "${typeof v}".`);
      return v;
    }
    function D(r, g) {
      for (let S = 0; S < r.length; S++)
        try {
          if (r[S].test(g))
            return r[S];
        } catch (M) {
          throw new w(M.message, M.stack);
        }
      return null;
    }
    function Y(r, g, S, M, $, b) {
      let v = D(g.plugins, r);
      if (v !== null)
        return I(v, r, g, S, M, $);
      let N = R(r, g.printFunctionName, g.escapeRegex, g.escapeString);
      return N !== null ? N : A(r, g, S, M, $, b);
    }
    var J = {
      comment: "gray",
      content: "reset",
      prop: "yellow",
      tag: "cyan",
      value: "green"
    }, Z = Object.keys(J), k = {
      callToJSON: !0,
      compareKeys: void 0,
      escapeRegex: !1,
      escapeString: !0,
      highlight: !1,
      indent: 2,
      maxDepth: 1 / 0,
      maxWidth: 1 / 0,
      min: !1,
      plugins: [],
      printBasicPrototype: !0,
      printFunctionName: !0,
      theme: J
    };
    e.DEFAULT_OPTIONS = k;
    function Q(r) {
      if (Object.keys(r).forEach((g) => {
        if (!Object.prototype.hasOwnProperty.call(k, g))
          throw new Error(`pretty-format: Unknown option "${g}".`);
      }), r.min && r.indent !== void 0 && r.indent !== 0)
        throw new Error('pretty-format: Options "min" and "indent" cannot be used together.');
      if (r.theme !== void 0) {
        if (r.theme === null)
          throw new Error('pretty-format: Option "theme" must not be null.');
        if (typeof r.theme != "object")
          throw new Error(`pretty-format: Option "theme" must be of type "object" but instead received "${typeof r.theme}".`);
      }
    }
    var ee = (r) => Z.reduce((g, S) => {
      let M = r.theme && r.theme[S] !== void 0 ? r.theme[S] : J[S], $ = M && t.default[M];
      if ($ && typeof $.close == "string" && typeof $.open == "string")
        g[S] = $;
      else
        throw new Error(`pretty-format: Option "theme" has a key "${S}" whose value "${M}" is undefined in ansi-styles.`);
      return g;
    }, /* @__PURE__ */ Object.create(null)), oe = () => Z.reduce((r, g) => (r[g] = {
      close: "",
      open: ""
    }, r), /* @__PURE__ */ Object.create(null)), te = (r) => {
      var g;
      return (g = r == null ? void 0 : r.printFunctionName) !== null && g !== void 0 ? g : k.printFunctionName;
    }, re = (r) => {
      var g;
      return (g = r == null ? void 0 : r.escapeRegex) !== null && g !== void 0 ? g : k.escapeRegex;
    }, ne = (r) => {
      var g;
      return (g = r == null ? void 0 : r.escapeString) !== null && g !== void 0 ? g : k.escapeString;
    }, le = (r) => {
      var g, S, M, $, b, v, N;
      return {
        callToJSON: (g = r == null ? void 0 : r.callToJSON) !== null && g !== void 0 ? g : k.callToJSON,
        colors: r != null && r.highlight ? ee(r) : oe(),
        compareKeys: typeof (r == null ? void 0 : r.compareKeys) == "function" ? r.compareKeys : k.compareKeys,
        escapeRegex: re(r),
        escapeString: ne(r),
        indent: r != null && r.min ? "" : se((S = r == null ? void 0 : r.indent) !== null && S !== void 0 ? S : k.indent),
        maxDepth: (M = r == null ? void 0 : r.maxDepth) !== null && M !== void 0 ? M : k.maxDepth,
        maxWidth: ($ = r == null ? void 0 : r.maxWidth) !== null && $ !== void 0 ? $ : k.maxWidth,
        min: (b = r == null ? void 0 : r.min) !== null && b !== void 0 ? b : k.min,
        plugins: (v = r == null ? void 0 : r.plugins) !== null && v !== void 0 ? v : k.plugins,
        printBasicPrototype: (N = r == null ? void 0 : r.printBasicPrototype) !== null && N !== void 0 ? N : !0,
        printFunctionName: te(r),
        spacingInner: r != null && r.min ? " " : `
`,
        spacingOuter: r != null && r.min ? "" : `
`
      };
    };
    function se(r) {
      return new Array(r + 1).join(" ");
    }
    function ae(r, g) {
      if (g && (Q(g), g.plugins)) {
        let M = D(g.plugins, r);
        if (M !== null)
          return I(M, r, le(g), "", 0, []);
      }
      let S = R(r, te(g), re(g), ne(g));
      return S !== null ? S : A(r, le(g), "", 0, []);
    }
    var ce = {
      AsymmetricMatcher: i.default,
      ConvertAnsi: m.default,
      DOMCollection: h.default,
      DOMElement: y.default,
      Immutable: o.default,
      ReactElement: E.default,
      ReactTestComponent: u.default
    };
    e.plugins = ce;
    var me = ae;
    e.default = me;
  }
}), be = xe(ct()), {
  AsymmetricMatcher: mt,
  DOMCollection: ft,
  DOMElement: dt,
  Immutable: yt,
  ReactElement: bt,
  ReactTestComponent: pt
} = be.plugins, Ce = [
  pt,
  bt,
  dt,
  ft,
  yt,
  mt
], G = W.dim, Ae = W.green, Ne = W.red, gt = "·";
function pe(e, t = 10, n = 10) {
  let i = 1e4, m;
  try {
    m = (0, be.format)(e, {
      maxDepth: t,
      maxWidth: n,
      min: !0,
      plugins: Ce
    });
  } catch {
    m = (0, be.format)(e, {
      callToJSON: !1,
      maxDepth: t,
      maxWidth: n,
      min: !0,
      plugins: Ce
    });
  }
  return m.length >= i && t > 1 ? pe(e, Math.floor(t / 2), n) : m.length >= i && n > 1 ? pe(e, t, Math.floor(n / 2)) : m;
}
function _t(e) {
  return e.replace(/\s+$/gm, (t) => gt.repeat(t.length));
}
function Et(e) {
  return Ne(_t(pe(e)));
}
function ht(e, t = "received", n = "expected", i = {}) {
  let {
    comment: m = "",
    expectedColor: h = Ae,
    isDirectExpectCall: y = !1,
    isNot: o = !1,
    promise: E = "",
    receivedColor: u = Ne,
    secondArgument: f = "",
    secondArgumentColor: c = Ae
  } = i, l = "", a = "expect";
  return !y && t !== "" && (l += G(`${a}(`) + u(t), a = ")"), E !== "" && (l += G(`${a}.`) + E, a = ""), o && (l += `${G(`${a}.`)}not`, a = ""), e.includes(".") ? a += e : (l += G(`${a}.`) + e, a = ""), n === "" ? a += "()" : (l += G(`${a}(`) + h(n), f && (l += G(", ") + c(f)), a = ")"), m !== "" && (a += ` // ${m}`), a !== "" && (l += G(a)), l;
}
function St(e) {
  if (typeof e.violations > "u")
    throw new Error("No violations found in aXe results object");
  let t = Ot(e.violations, e.toolOptions ? e.toolOptions.impactLevels : []);
  function n(y) {
    if (y.length === 0)
      return [];
    let o = `

`;
    return y.map((E) => E.nodes.map((u) => `Expected the HTML found at $('${u.target.join(", ")}') to have no violations:` + o + W.grey(u.html) + o + "Received:" + o + Et(`${E.help} (${E.id})`) + o + W.yellow(u.failureSummary) + o + (E.helpUrl ? `You can find more information on this issue here: 
${W.blue(E.helpUrl)}` : "")).join(o)).join(o + "────────" + o);
  }
  let i = n(t), m = i.length === 0;
  function h() {
    if (!m)
      return ht(".toHaveNoViolations") + `

${i}`;
  }
  return { actual: t, message: h, pass: m };
}
function Ot(e, t) {
  return t && t.length > 0 ? e.filter((n) => t.includes(n.impact)) : e;
}
export {
  St as toHaveNoViolations
};
