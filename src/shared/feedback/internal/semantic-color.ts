import type { MessageLevel, NotifyLevel } from "../types";

export type FeedbackSemanticColor = "primary" | "secondary" | "success" | "error" | "warning";

export function levelToColor(
  level: NotifyLevel | MessageLevel | undefined,
): FeedbackSemanticColor {
  switch (level) {
    case "success":
      return "success";
    case "error":
      return "error";
    case "warning":
      return "warning";
    case "info":
    case "loading":
    default:
      return "primary";
  }
}