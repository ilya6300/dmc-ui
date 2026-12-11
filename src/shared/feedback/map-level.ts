import { feedbackStore } from "../context/feedback";
import type { MessageInput } from "../ui/message/message";
import type { NotificationInput } from "../ui/notification/notification";
import { levelToColor } from "./internal/semantic-color";
import type { MessageLevel, MessagePayload, NotifyLevel, NotifyPayload } from "./types";

/** Как antd notification.duration (секунды). */
const DEFAULT_NOTIFY_DURATION_SEC = 4.5;
/** Как antd message.duration (секунды). */
const DEFAULT_MESSAGE_DURATION_SEC = 3;

function durationToLifeMs(
  durationSec: number | undefined,
  fallbackSec: number,
  sticky: boolean,
): number | undefined {
  if (sticky) {
    return undefined;
  }
  const sec = durationSec ?? fallbackSec;
  if (sec <= 0) {
    return undefined;
  }
  return Math.round(sec * 1000);
}

export function notifyPayloadToNotificationInput(item: NotifyPayload): NotificationInput {
  const type: NotifyLevel = item.type ?? "info";
  const { notification } = feedbackStore.getConfigSnapshot();
  return {
    title: item.title,
    children: item.message,
    color: levelToColor(type),
    closable: true,
    icon: item.icon,
    action: item.actions,
    onClose: item.onClose,
    onClick: item.onClick,
    showIcon: item.icon == null ? true : undefined,
    life: durationToLifeMs(
      item.duration ?? notification.duration,
      DEFAULT_NOTIFY_DURATION_SEC,
      false,
    ),
    pauseOnHover: item.pauseOnHover ?? notification.pauseOnHover ?? true,
    showProgress: item.showProgress ?? notification.showProgress ?? false,
  };
}

export function messagePayloadToMessageInput(item: MessagePayload): MessageInput {
  const type: MessageLevel = item.type ?? "info";
  const isLoading = type === "loading";
  const { message } = feedbackStore.getConfigSnapshot();

  return {
    children: item.content,
    color: levelToColor(type),
    loading: isLoading,
    sticky: isLoading,
    icon: item.icon,
    onClose: item.onClose,
    onClick: item.onClick,
    showIcon: item.icon == null && !isLoading ? true : undefined,
    life: durationToLifeMs(
      item.duration ?? message.duration,
      DEFAULT_MESSAGE_DURATION_SEC,
      isLoading,
    ),
    pauseOnHover: item.pauseOnHover ?? message.pauseOnHover ?? true,
    showProgress: item.showProgress ?? message.showProgress ?? false,
  };
}