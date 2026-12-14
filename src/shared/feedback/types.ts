import type { ReactNode } from "react";

export type NotifyLevel = "success" | "error" | "warning" | "info";

export type NotificationPlacement =
  | "top"
  | "topLeft"
  | "topRight"
  | "bottom"
  | "bottomLeft"
  | "bottomRight"
  | "center"
  | "centerLeft"
  | "centerRight";

export type MessagePlacement =
  | "top"
  | "bottom"
  | "center"
  | "centerLeft"
  | "centerRight";

export type NotificationConfig = {
  placement?: NotificationPlacement;
  /** Отступ от верхнего края viewport (px) для placement с префиксом `top` (не `center*`). */
  top?: number;
  /** Отступ от нижнего края viewport (px) для placement с префиксом `bottom` (не `center*`). */
  bottom?: number;
  /** Длительность по умолчанию (секунды) для новых notification. */
  duration?: number;
  /** Макс. число в одном placement-стеке; `0` / не задано — без лимита. */
  maxCount?: number;
  pauseOnHover?: boolean;
  showProgress?: boolean;
};

export type MessageConfig = {
  placement?: MessagePlacement;
  /** Отступ сверху (px) для `top` (не `center*`). */
  top?: number;
  /** Отступ снизу (px) для `bottom` (не `center*`). */
  bottom?: number;
  duration?: number;
  /** По умолчанию 1 (как antd `message`). `0` — без лимита. */
  maxCount?: number;
  pauseOnHover?: boolean;
  showProgress?: boolean;
};

export type NotifyPayload = {
  title?: ReactNode;
  message: ReactNode;
  type?: NotifyLevel;
  /** Длительность в секундах (как antd `notification`); по умолчанию 4.5. `0` — не скрывать по таймеру. */
  duration?: number;
  placement?: NotificationPlacement;
  key?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  onClose?: () => void;
  onClick?: () => void;
  pauseOnHover?: boolean;
  showProgress?: boolean;
};

export type MessageLevel = "success" | "error" | "info" | "warning" | "loading";

export type MessagePayload = {
  content: ReactNode;
  type?: MessageLevel;
  /** Длительность в секундах (как antd `message`); по умолчанию 3. Не применяется к `loading`. */
  duration?: number;
  placement?: MessagePlacement;
  key?: string;
  icon?: ReactNode;
  onClose?: () => void;
  onClick?: () => void;
  pauseOnHover?: boolean;
  showProgress?: boolean;
};

export type MessageOpenOptions = Omit<MessagePayload, "content">;

export type FeedbackConfigSnapshot = {
  notification: Required<Pick<NotificationConfig, "placement">> & NotificationConfig;
  message: Required<Pick<MessageConfig, "placement" | "maxCount">> & MessageConfig;
};

export type ModalStaticType = "confirm" | "info" | "success" | "error" | "warning" | "open";

export type ModalStaticConfig = {
  title?: ReactNode;
  content?: ReactNode;
  onOk?: () => void | Promise<void>;
  onCancel?: () => void;
  okText?: string;
  cancelText?: string;
  width?: number | string;
  /** Показать Cancel (для confirm — true по умолчанию). */
  okCancel?: boolean;
  maskClosable?: boolean;
  keyboard?: boolean;
  zIndex?: number;
  key?: string;
};