import { feedbackStore } from "../context/feedback";
import { DEFAULT_MESSAGE_MAX_COUNT } from "./placement";
import { messagePayloadToMessageInput } from "./map-level";
import type { MessageConfig, MessageLevel, MessageOpenOptions, MessagePayload } from "./types";

export type MessageInstance = {
  destroy: () => void;
};

export type MessageApi = {
  open: (config: MessagePayload) => MessageInstance | void;
  success: (content: string, extra?: MessageOpenOptions) => void;
  error: (content: string, extra?: MessageOpenOptions) => void;
  info: (content: string, extra?: MessageOpenOptions) => void;
  warning: (content: string, extra?: MessageOpenOptions) => void;
  loading: (content: string, extra?: MessageOpenOptions) => MessageInstance;
  /** Как antd `message.config` — влияет на следующие вызовы. */
  config: (cfg: MessageConfig) => void;
  /** Как antd `message.destroy`. Без `key` — закрыть все. */
  destroy: (key?: string) => void;
};

const noopInstance: MessageInstance = { destroy: () => {} };

function pushOptions(config: MessagePayload) {
  return { placement: config.placement, key: config.key };
}

export function createMessageApi(): MessageApi {
  const open = (config: MessagePayload): MessageInstance | void => {
    const input = messagePayloadToMessageInput(config);
    const options = pushOptions(config);
    const maxCount =
      feedbackStore.getConfigSnapshot().message.maxCount ?? DEFAULT_MESSAGE_MAX_COUNT;

    if (config.type === "loading") {
      const id = feedbackStore.showMessage(input, options);
      return {
        destroy: () => {
          feedbackStore.removeMessage(id);
        },
      };
    }
    if (maxCount === 1 && !config.key) {
      feedbackStore.replaceMessage(input, options);
      return undefined;
    }
    const id = feedbackStore.showMessage(input, options);
    if (config.key) {
      return {
        destroy: () => {
          feedbackStore.destroyMessage(config.key);
        },
      };
    }
    return {
      destroy: () => {
        feedbackStore.removeMessage(id);
      },
    };
  };

  const level =
    (type: MessageLevel) =>
    (content: string, extra?: MessageOpenOptions) => {
      open({ ...extra, content, type });
    };

  return {
    open,
    success: level("success"),
    error: level("error"),
    info: level("info"),
    warning: level("warning"),
    loading: (content, extra) => open({ ...extra, content, type: "loading" }) ?? noopInstance,
    config: (cfg) => {
      feedbackStore.patchMessageConfig(cfg);
    },
    destroy: (key?: string) => {
      feedbackStore.destroyMessage(key);
    },
  };
}