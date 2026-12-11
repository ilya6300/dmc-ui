import { f as e } from "./iframe-BKayGo9D.js";
function a(o) {
  switch (o) {
    case "success":
      return "success";
    case "error":
      return "error";
    case "warning":
      return "warning";
    case "info":
    case "loading":
    default:
      return "primary";
  }
}
const t = 4.5, i = 3;
function c(o, s, n) {
  if (n)
    return;
  const r = o ?? s;
  if (!(r <= 0))
    return Math.round(r * 1e3);
}
function l(o) {
  const s = o.type ?? "info", { notification: n } = e.getConfigSnapshot();
  return {
    title: o.title,
    children: o.message,
    color: a(s),
    closable: !0,
    icon: o.icon,
    action: o.actions,
    onClose: o.onClose,
    onClick: o.onClick,
    showIcon: o.icon == null ? !0 : void 0,
    life: c(
      o.duration ?? n.duration,
      t,
      !1
    ),
    pauseOnHover: o.pauseOnHover ?? n.pauseOnHover ?? !0,
    showProgress: o.showProgress ?? n.showProgress ?? !1
  };
}
function f(o) {
  const s = o.type ?? "info", n = s === "loading", { message: r } = e.getConfigSnapshot();
  return {
    children: o.content,
    color: a(s),
    loading: n,
    sticky: n,
    icon: o.icon,
    onClose: o.onClose,
    onClick: o.onClick,
    showIcon: o.icon == null && !n ? !0 : void 0,
    life: c(
      o.duration ?? r.duration,
      i,
      n
    ),
    pauseOnHover: o.pauseOnHover ?? r.pauseOnHover ?? !0,
    showProgress: o.showProgress ?? r.showProgress ?? !1
  };
}
export {
  f as m,
  l as n
};
