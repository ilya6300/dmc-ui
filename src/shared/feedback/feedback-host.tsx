import { useLayoutEffect, useMemo, type CSSProperties } from "react";
import { cls } from "../lib";
import {
  feedbackStore,
  useFeedbackConfig,
  useFeedbackMessage,
  useFeedbackNotifications,
  type StoredMessageItem,
  type StoredNotificationItem,
} from "../context/feedback";
import { FeedbackStackContext } from "./internal/feedback-stack-context";
import { Message } from "../ui/message/message";
import { StaticModalHost } from "../ui/modal/static-modal-host";
import { Notification } from "../ui/notification/notification";
import {
  feedbackStackOffsetStyle,
  MESSAGE_PLACEMENTS,
  NOTIFICATION_PLACEMENTS,
} from "./placement";
import type { MessagePlacement, NotificationPlacement } from "./types";
import "./feedback-host.css";

function toMessageProps(item: StoredMessageItem) {
  const { _messageId, _placement, _key, ...rest } = item;
  void _placement;
  void _key;
  return { ...rest, _messageId };
}

function toNotificationProps(item: StoredNotificationItem) {
  const { _messageId, _placement, _key, ...rest } = item;
  void _placement;
  void _key;
  return { ...rest, _messageId };
}

type PlacementStackProps = {
  channel: "notification" | "message";
  placement: NotificationPlacement | MessagePlacement;
  items: readonly StoredNotificationItem[] | readonly StoredMessageItem[];
  remove: (messageId: number) => void;
  offsetStyle: CSSProperties;
};

function FeedbackPlacementStack({
  channel,
  placement,
  items,
  remove,
  offsetStyle,
}: PlacementStackProps) {
  const context = useMemo(() => ({ remove }), [remove]);

  if (items.length === 0) {
    return null;
  }

  const placementClass =
    channel === "message"
      ? `dmc-feedback-host--message-${placement}`
      : `dmc-feedback-host--${placement}`;

  const stackFromBottom =
    placement === "bottom" || placement === "bottomLeft" || placement === "bottomRight";

  return (
    <div
      className={cls(
        "dmc-feedback-host",
        channel === "notification"
          ? "dmc-feedback-host--notification"
          : "dmc-feedback-host--message",
        placementClass,
        stackFromBottom ? "dmc-feedback-host--from-bottom" : undefined,
      )}
      style={offsetStyle}
      aria-live="polite"
    >
      <FeedbackStackContext.Provider value={context}>
        {channel === "message"
          ? (items as readonly StoredMessageItem[]).map((item) => (
              <Message key={item._messageId} {...toMessageProps(item)} />
            ))
          : (items as readonly StoredNotificationItem[]).map((item) => (
              <Notification key={item._messageId} {...toNotificationProps(item)} />
            ))}
      </FeedbackStackContext.Provider>
    </div>
  );
}

/** Рендер очередей из feedbackStore (useSyncExternalStore, как Template). */
export function FeedbackHost() {
  const notifications = useFeedbackNotifications();
  const messages = useFeedbackMessage();
  const config = useFeedbackConfig();

  useLayoutEffect(() => {
    feedbackStore.setHostReady(true);
    return () => {
      feedbackStore.setHostReady(false);
    };
  }, []);

  return (
    <>
      {NOTIFICATION_PLACEMENTS.map((placement) => (
        <FeedbackPlacementStack
          key={`notification-${placement}`}
          channel="notification"
          placement={placement}
          items={notifications.filter((item) => item._placement === placement)}
          remove={(messageId) => feedbackStore.removeNotification(messageId)}
          offsetStyle={feedbackStackOffsetStyle(placement, config.notification)}
        />
      ))}
      {MESSAGE_PLACEMENTS.map((placement) => (
        <FeedbackPlacementStack
          key={`message-${placement}`}
          channel="message"
          placement={placement}
          items={messages.filter((item) => item._placement === placement)}
          remove={(messageId) => feedbackStore.removeMessage(messageId)}
          offsetStyle={feedbackStackOffsetStyle(placement, config.message)}
        />
      ))}
      <StaticModalHost />
    </>
  );
}