import type { ReactNode } from "react";

const recentMessages = new Map<string, number>();
const DEDUPE_MS = 3000;

/** Дедуп только для строкового `message`; для `ReactNode` и вызовов с `key` не применяется. */
export function shouldShowDeduped(message: ReactNode): boolean {
  if (typeof message !== "string") {
    return true;
  }
  const now = Date.now();
  const last = recentMessages.get(message);
  if (last != null && now - last < DEDUPE_MS) {
    return false;
  }
  recentMessages.set(message, now);
  setTimeout(() => {
    recentMessages.delete(message);
  }, DEDUPE_MS);
  return true;
}