import { feedbackStore } from "../context/feedback";
import type { ModalStaticConfig, ModalStaticType } from "./types";

export type ModalStaticInstance = {
  destroy: () => void;
  update: (patch: Partial<ModalStaticConfig>) => void;
};

export type ModalApi = {
  open: (config: ModalStaticConfig) => ModalStaticInstance;
  confirm: (config: ModalStaticConfig) => ModalStaticInstance;
  info: (config: ModalStaticConfig) => ModalStaticInstance;
  success: (config: ModalStaticConfig) => ModalStaticInstance;
  error: (config: ModalStaticConfig) => ModalStaticInstance;
  warning: (config: ModalStaticConfig) => ModalStaticInstance;
  destroy: (key?: string) => void;
};

function push(type: ModalStaticType, config: ModalStaticConfig): ModalStaticInstance {
  const okCancel = config.okCancel ?? type === "confirm";
  const id = feedbackStore.showModal({
    ...config,
    type,
    okCancel,
  });
  return {
    destroy: () => {
      feedbackStore.removeModal(id);
    },
    update: (patch) => {
      feedbackStore.updateModal(id, patch);
    },
  };
}

export function createModalApi(): ModalApi {
  return {
    open: (config) => push("open", config),
    confirm: (config) => push("confirm", { ...config, okCancel: config.okCancel ?? true }),
    info: (config) => push("info", config),
    success: (config) => push("success", config),
    error: (config) => push("error", config),
    warning: (config) => push("warning", config),
    destroy: (key?: string) => {
      feedbackStore.destroyModal(key);
    },
  };
}