import { useMemo } from "react";
import { createMessageApi, type MessageApi, type MessageInstance } from "./message-api";

export type { MessageApi, MessageInstance };

/** Imperative API (как antd `message` в static-хосте). */
export const message: MessageApi = createMessageApi();

/** Хук с тем же API, что и `message` (как antd `App.useApp().message`). */
export function useMessage(): MessageApi {
  return useMemo(() => createMessageApi(), []);
}