import type { CSSProperties } from "react";
import type {
  FeedbackConfigSnapshot,
  MessageConfig,
  MessagePlacement,
  NotificationConfig,
  NotificationPlacement,
} from "./types";

export const DEFAULT_FEEDBACK_OFFSET_PX = 24;
export const DEFAULT_MESSAGE_MAX_COUNT = 1;

export const DEFAULT_NOTIFICATION_PLACEMENT: NotificationPlacement = "topRight";
export const DEFAULT_MESSAGE_PLACEMENT: MessagePlacement = "top";

export const NOTIFICATION_PLACEMENTS: readonly NotificationPlacement[] = [
  "top",
  "topLeft",
  "topRight",
  "bottom",
  "bottomLeft",
  "bottomRight",
  "center",
  "centerLeft",
  "centerRight",
] as const;

export const MESSAGE_PLACEMENTS: readonly MessagePlacement[] = [
  "top",
  "bottom",
  "center",
  "centerLeft",
  "centerRight",
] as const;

export function createDefaultFeedbackConfig(): FeedbackConfigSnapshot {
  return {
    notification: { placement: DEFAULT_NOTIFICATION_PLACEMENT },
    message: { placement: DEFAULT_MESSAGE_PLACEMENT, maxCount: DEFAULT_MESSAGE_MAX_COUNT },
  };
}

export function resolveNotificationPlacement(
  override: NotificationPlacement | undefined,
  config: NotificationConfig,
): NotificationPlacement {
  return override ?? config.placement ?? DEFAULT_NOTIFICATION_PLACEMENT;
}

export function resolveMessagePlacement(
  override: MessagePlacement | undefined,
  config: MessageConfig,
): MessagePlacement {
  return override ?? config.placement ?? DEFAULT_MESSAGE_PLACEMENT;
}

export function placementUsesTopEdge(placement: NotificationPlacement | MessagePlacement): boolean {
  return placement === "top" || placement.startsWith("top");
}

export function placementUsesBottomEdge(
  placement: NotificationPlacement | MessagePlacement,
): boolean {
  return placement === "bottom" || placement.startsWith("bottom");
}

export function placementUsesVerticalCenter(
  placement: NotificationPlacement | MessagePlacement,
): boolean {
  return placement === "center" || placement.startsWith("center");
}

export function feedbackStackOffsetStyle(
  placement: NotificationPlacement | MessagePlacement,
  channelConfig: NotificationConfig | MessageConfig,
): CSSProperties {
  if (placementUsesVerticalCenter(placement)) {
    return {};
  }
  if (placementUsesTopEdge(placement)) {
    const top = channelConfig.top ?? DEFAULT_FEEDBACK_OFFSET_PX;
    return { top, bottom: undefined };
  }
  if (placementUsesBottomEdge(placement)) {
    const bottom = channelConfig.bottom ?? DEFAULT_FEEDBACK_OFFSET_PX;
    return { bottom, top: undefined };
  }
  return {};
}