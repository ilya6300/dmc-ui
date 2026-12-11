import { useCallback, useSyncExternalStore } from "react";
import {
  createDefaultFeedbackConfig,
  DEFAULT_MESSAGE_MAX_COUNT,
  resolveMessagePlacement,
  resolveNotificationPlacement,
} from "../feedback/placement";
import type {
  FeedbackConfigSnapshot,
  MessageConfig,
  MessagePlacement,
  NotificationConfig,
  NotificationPlacement,
} from "../feedback/types";
import type { MessageInput } from "../ui/message/message";
import type { NotificationInput } from "../ui/notification/notification";

type Listener = () => void;
export type FeedbackChannel = "notification" | "message";

export type NotificationPushOptions = {
  placement?: NotificationPlacement;
  key?: string;
};

export type MessagePushOptions = {
  placement?: MessagePlacement;
  key?: string;
};

export type StoredNotificationItem = NotificationInput & {
  _messageId: number;
  _placement: NotificationPlacement;
  _key?: string;
};

export type StoredMessageItem = MessageInput & {
  _messageId: number;
  _placement: MessagePlacement;
  _key?: string;
};

const EMPTY_NOTIFICATIONS: readonly StoredNotificationItem[] = [];
const EMPTY_MESSAGES: readonly StoredMessageItem[] = [];

let notificationList: StoredNotificationItem[] = [];
let messageList: StoredMessageItem[] = [];
let messageIdx = 0;
let hostReady = false;

let feedbackConfig: FeedbackConfigSnapshot = createDefaultFeedbackConfig();

const notificationKeyIndex = new Map<string, number>();
const messageKeyIndex = new Map<string, number>();

const listenersByChannel = new Map<FeedbackChannel, Set<Listener>>();
const configListeners = new Set<Listener>();

function emit(channel: FeedbackChannel) {
  const set = listenersByChannel.get(channel);
  if (!set) {
    return;
  }
  for (const listener of set) {
    listener();
  }
}

function emitConfig() {
  for (const listener of configListeners) {
    listener();
  }
}

function nextId() {
  messageIdx += 1;
  return messageIdx;
}

function invokeOnClose(item: { onClose?: () => void } | undefined) {
  item?.onClose?.();
}

function detachKey(
  item: { _key?: string; _messageId: number } | undefined,
  index: Map<string, number>,
) {
  if (!item?._key) {
    return;
  }
  const mapped = index.get(item._key);
  if (mapped === item._messageId) {
    index.delete(item._key);
  }
}

function removeNotificationById(messageId: number) {
  const item = notificationList.find((entry) => entry._messageId === messageId);
  if (!item) {
    return;
  }
  detachKey(item, notificationKeyIndex);
  invokeOnClose(item);
  notificationList = notificationList.filter((entry) => entry._messageId !== messageId);
  emit("notification");
}

function removeMessageById(messageId: number) {
  const item = messageList.find((entry) => entry._messageId === messageId);
  if (!item) {
    return;
  }
  detachKey(item, messageKeyIndex);
  invokeOnClose(item);
  messageList = messageList.filter((entry) => entry._messageId !== messageId);
  emit("message");
}

function trimNotificationMaxCount() {
  const maxCount = feedbackConfig.notification.maxCount;
  if (maxCount == null || maxCount <= 0) {
    return;
  }
  const placements = new Set(notificationList.map((item) => item._placement));
  let next = notificationList;
  for (const placement of placements) {
    const before = next;
    const inPlacement = next.filter((item) => item._placement === placement);
    if (inPlacement.length <= maxCount) {
      continue;
    }
    const toDrop = inPlacement.slice(0, inPlacement.length - maxCount);
    const dropIds = new Set(toDrop.map((item) => item._messageId));
    for (const dropped of toDrop) {
      detachKey(dropped, notificationKeyIndex);
      invokeOnClose(dropped);
    }
    next = next.filter((item) => !dropIds.has(item._messageId));
    if (next !== before) {
      // continue with updated next
    }
  }
  notificationList = next;
}

function trimMessageMaxCount() {
  const maxCount = feedbackConfig.message.maxCount ?? DEFAULT_MESSAGE_MAX_COUNT;
  if (maxCount <= 0) {
    return;
  }
  const placements = new Set(messageList.map((item) => item._placement));
  let next = messageList;
  for (const placement of placements) {
    const inPlacement = next.filter((item) => item._placement === placement);
    if (inPlacement.length <= maxCount) {
      continue;
    }
    const toDrop = inPlacement.slice(0, inPlacement.length - maxCount);
    const dropIds = new Set(toDrop.map((item) => item._messageId));
    for (const dropped of toDrop) {
      detachKey(dropped, messageKeyIndex);
      invokeOnClose(dropped);
    }
    next = next.filter((item) => !dropIds.has(item._messageId));
  }
  messageList = next;
}

function toStoredNotification(
  input: NotificationInput,
  options?: NotificationPushOptions,
): StoredNotificationItem {
  const placement = resolveNotificationPlacement(
    options?.placement,
    feedbackConfig.notification,
  );
  return {
    ...input,
    _messageId: nextId(),
    _placement: placement,
    _key: options?.key,
  };
}

function toStoredMessage(input: MessageInput, options?: MessagePushOptions): StoredMessageItem {
  const placement = resolveMessagePlacement(options?.placement, feedbackConfig.message);
  return {
    ...input,
    _messageId: nextId(),
    _placement: placement,
    _key: options?.key,
  };
}

export function warnMissingFeedbackHost(channel: FeedbackChannel) {
  if (hostReady) {
    return;
  }
  if (typeof process !== "undefined" && process.env?.NODE_ENV !== "production") {
    console.warn(
      `[dmc-ui] ${channel} вызван до mount FeedbackHost (ThemeProvider); событие буферизуется в store.`,
    );
  }
}

export const feedbackStore = {
  subscribe(channel: FeedbackChannel, listener: Listener) {
    let set = listenersByChannel.get(channel);
    if (!set) {
      set = new Set();
      listenersByChannel.set(channel, set);
    }
    set.add(listener);
    return () => {
      set.delete(listener);
      if (set.size === 0) {
        listenersByChannel.delete(channel);
      }
    };
  },
  subscribeConfig(listener: Listener) {
    configListeners.add(listener);
    return () => {
      configListeners.delete(listener);
    };
  },
  getConfigSnapshot(): FeedbackConfigSnapshot {
    return feedbackConfig;
  },
  patchNotificationConfig(partial: NotificationConfig) {
    feedbackConfig = {
      ...feedbackConfig,
      notification: {
        ...feedbackConfig.notification,
        ...partial,
        placement: partial.placement ?? feedbackConfig.notification.placement,
      },
    };
    emitConfig();
  },
  patchMessageConfig(partial: MessageConfig) {
    feedbackConfig = {
      ...feedbackConfig,
      message: {
        ...feedbackConfig.message,
        ...partial,
        placement: partial.placement ?? feedbackConfig.message.placement,
        maxCount: partial.maxCount ?? feedbackConfig.message.maxCount,
      },
    };
    emitConfig();
  },
  getNotificationSnapshot(): readonly StoredNotificationItem[] {
    return notificationList;
  },
  getMessageSnapshot(): readonly StoredMessageItem[] {
    return messageList;
  },
  setHostReady(ready: boolean) {
    hostReady = ready;
  },
  isHostReady() {
    return hostReady;
  },
  pushNotification(input: NotificationInput, options?: NotificationPushOptions) {
    warnMissingFeedbackHost("notification");
    if (options?.key) {
      const existingId = notificationKeyIndex.get(options.key);
      if (existingId != null) {
        removeNotificationById(existingId);
      }
    }
    const item = toStoredNotification(input, options);
    if (options?.key) {
      notificationKeyIndex.set(options.key, item._messageId);
    }
    notificationList = [...notificationList, item];
    trimNotificationMaxCount();
    emit("notification");
    return item._messageId;
  },
  removeNotification(messageId: number) {
    if (notificationList.every((item) => item._messageId !== messageId)) {
      return;
    }
    removeNotificationById(messageId);
  },
  destroyNotification(key?: string) {
    if (key == null) {
      for (const item of notificationList) {
        invokeOnClose(item);
      }
      notificationList = [];
      notificationKeyIndex.clear();
      emit("notification");
      return;
    }
    const id = notificationKeyIndex.get(key);
    if (id != null) {
      removeNotificationById(id);
    }
  },
  clearNotifications() {
    feedbackStore.destroyNotification();
  },
  replaceMessage(input: MessageInput, options?: MessagePushOptions) {
    warnMissingFeedbackHost("message");
    if (options?.key) {
      const existingId = messageKeyIndex.get(options.key);
      if (existingId != null) {
        removeMessageById(existingId);
      }
      const item = toStoredMessage(input, options);
      messageKeyIndex.set(options.key, item._messageId);
      messageList = [...messageList, item];
      trimMessageMaxCount();
      emit("message");
      return item._messageId;
    }
    for (const entry of messageList) {
      detachKey(entry, messageKeyIndex);
      invokeOnClose(entry);
    }
    messageKeyIndex.clear();
    const item = toStoredMessage(input, options);
    messageList = [item];
    emit("message");
    return item._messageId;
  },
  showMessage(input: MessageInput, options?: MessagePushOptions) {
    warnMissingFeedbackHost("message");
    if (options?.key) {
      const existingId = messageKeyIndex.get(options.key);
      if (existingId != null) {
        removeMessageById(existingId);
      }
    }
    const item = toStoredMessage(input, options);
    if (options?.key) {
      messageKeyIndex.set(options.key, item._messageId);
    }
    messageList = [...messageList, item];
    trimMessageMaxCount();
    emit("message");
    return item._messageId;
  },
  removeMessage(messageId: number) {
    if (messageList.every((item) => item._messageId !== messageId)) {
      return;
    }
    removeMessageById(messageId);
  },
  destroyMessage(key?: string) {
    if (key == null) {
      for (const item of messageList) {
        invokeOnClose(item);
      }
      messageList = [];
      messageKeyIndex.clear();
      emit("message");
      return;
    }
    const id = messageKeyIndex.get(key);
    if (id != null) {
      removeMessageById(id);
    }
  },
  /** Только для unit-тестов. */
  resetForTests() {
    notificationList = [];
    messageList = [];
    messageIdx = 0;
    hostReady = false;
    notificationKeyIndex.clear();
    messageKeyIndex.clear();
    feedbackConfig = createDefaultFeedbackConfig();
    emit("notification");
    emit("message");
    emitConfig();
  },
};

export function useFeedbackNotifications() {
  const subscribe = useCallback(
    (listener: Listener) => feedbackStore.subscribe("notification", listener),
    [],
  );
  const getSnapshot = useCallback(() => feedbackStore.getNotificationSnapshot(), []);
  const getServerSnapshot = useCallback(() => EMPTY_NOTIFICATIONS, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useFeedbackMessage() {
  const subscribe = useCallback(
    (listener: Listener) => feedbackStore.subscribe("message", listener),
    [],
  );
  const getSnapshot = useCallback(() => feedbackStore.getMessageSnapshot(), []);
  const getServerSnapshot = useCallback(() => EMPTY_MESSAGES, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const CONFIG_SERVER_SNAPSHOT = createDefaultFeedbackConfig();

export function useFeedbackConfig() {
  const subscribe = useCallback(
    (listener: Listener) => feedbackStore.subscribeConfig(listener),
    [],
  );
  const getSnapshot = useCallback(() => feedbackStore.getConfigSnapshot(), []);
  const getServerSnapshot = useCallback(() => CONFIG_SERVER_SNAPSHOT, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}