import { describe, expect, it } from "vitest";
import {
  feedbackStackOffsetStyle,
  resolveMessagePlacement,
  resolveNotificationPlacement,
} from "../placement";

describe("placement resolve", () => {
  it("uses payload placement over config", () => {
    expect(
      resolveNotificationPlacement("bottomLeft", { placement: "topRight" }),
    ).toBe("bottomLeft");
    expect(resolveMessagePlacement("bottom", { placement: "top" })).toBe("bottom");
  });

  it("falls back to config then default", () => {
    expect(resolveNotificationPlacement(undefined, { placement: "topLeft" })).toBe("topLeft");
    expect(resolveNotificationPlacement(undefined, {})).toBe("topRight");
    expect(resolveMessagePlacement(undefined, {})).toBe("top");
  });

  it("resolves center placements", () => {
    expect(resolveNotificationPlacement("center", { placement: "topRight" })).toBe("center");
    expect(resolveMessagePlacement("centerLeft", { placement: "top" })).toBe("centerLeft");
  });

  it("omits top/bottom offset for vertical center placements", () => {
    expect(feedbackStackOffsetStyle("center", { top: 8, bottom: 12 })).toEqual({});
    expect(feedbackStackOffsetStyle("centerRight", { top: 8, bottom: 12 })).toEqual({});
    expect(feedbackStackOffsetStyle("top", { top: 8 })).toEqual({ top: 8, bottom: undefined });
    expect(feedbackStackOffsetStyle("bottom", { bottom: 12 })).toEqual({
      bottom: 12,
      top: undefined,
    });
  });
});