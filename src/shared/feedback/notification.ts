import { feedbackStore } from "../context/feedback";
import { shouldShowDeduped } from "./dedupe";
import { notifyPayloadToNotificationInput } from "./map-level";
import type { NotificationConfig, NotifyPayload } from "./types";

export function send(item: NotifyPayload) {
  if (!item.key && !shouldShowDeduped(item.message)) {
    return;
  }
  feedbackStore.pushNotification(notifyPayloadToNotificationInput(item), {
    placement: item.placement,
    key: item.key,
  });
}

function notifyLevel(
  type: NotifyPayload["type"],
  title: string,
  message?: string,
  extra?: NotifyPayload,
) {
  send({
    ...extra,
    title: message ? title : undefined,
    message: message || title,
    type,
  });
}

export const notification = {
  /** Как antd `notification.open`. */
  open: (config: NotifyPayload) => {
    send(config);
  },
  error: (title: string, message?: string, extra?: NotifyPayload) => {
    notifyLevel("error", title, message, extra);
  },
  success: (title: string, message?: string, extra?: NotifyPayload) => {
    notifyLevel("success", title, message, extra);
  },
  info: (title: string, message?: string, extra?: NotifyPayload) => {
    notifyLevel("info", title, message, extra);
  },
  warning: (title: string, message?: string, extra?: NotifyPayload) => {
    notifyLevel("warning", title, message, extra);
  },
  /** Алиас lk-client. */
  danger: (title: string, message?: string, extra?: NotifyPayload) => {
    notifyLevel("warning", title, message, extra);
  },
  /** Алиас lk-client (= `info`). */
  alert: (title: string, message?: string, extra?: NotifyPayload) => {
    notifyLevel("info", title, message, extra);
  },
  /** Как antd `notification.config` — влияет на следующие вызовы. */
  config: (cfg: NotificationConfig) => {
    feedbackStore.patchNotificationConfig(cfg);
  },
  /** Как antd `notification.destroy`. Без `key` — закрыть все. */
  destroy: (key?: string) => {
    feedbackStore.destroyNotification(key);
  },
};

export function useNotification() {
  return notification;
}