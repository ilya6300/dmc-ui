import r, { Component as l } from "react";
import { renderElement as u, unmountElement as h } from "./react-18-DocqjNgQ.js";
import { H as i, A as p, C as d, D as E } from "./blocks-DSmH7E49.js";
var x = {
  code: d,
  a: p,
  ...i
}, f = class extends l {
  constructor() {
    super(...arguments), this.state = { hasError: !1 };
  }
  static getDerivedStateFromError() {
    return { hasError: !0 };
  }
  componentDidCatch(t) {
    let { showException: e } = this.props;
    e(t);
  }
  render() {
    let { hasError: t } = this.state, { children: e } = this.props;
    return t ? null : r.createElement(r.Fragment, null, e);
  }
}, g = class {
  constructor() {
    this.render = async (t, e, n) => {
      let o = {
        ...x,
        ...e == null ? void 0 : e.components
      }, s = E;
      return new Promise((a, c) => {
        import("./index-BGaIvZQZ.js").then(
          ({ MDXProvider: m }) => (
            // We use a `key={}` here to reset the `hasError` state each time we render ErrorBoundary
            u(
              r.createElement(f, { showException: c, key: Math.random() }, r.createElement(m, { components: o }, r.createElement(s, { context: t, docsParameter: e }))),
              n
            )
          )
        ).then(() => a());
      });
    }, this.unmount = (t) => {
      h(t);
    };
  }
};
export {
  g as DocsRenderer,
  x as defaultComponents
};
