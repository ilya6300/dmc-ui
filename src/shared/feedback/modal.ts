import { useMemo } from "react";
import { createModalApi, type ModalApi, type ModalStaticInstance } from "./modal-api";

export type { ModalApi, ModalStaticInstance };

/** Imperative API (как antd `Modal.confirm` / static methods). */
export const modal: ModalApi = createModalApi();

/** Хук с тем же API, что и `modal`. */
export function useModal(): ModalApi {
  return useMemo(() => createModalApi(), []);
}