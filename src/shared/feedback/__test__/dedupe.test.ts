import { afterEach, describe, expect, it, vi } from "vitest";
import { shouldShowDeduped } from "../dedupe";

describe("shouldShowDeduped", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("blocks duplicate message within window", () => {
    vi.useFakeTimers();
    expect(shouldShowDeduped("same")).toBe(true);
    expect(shouldShowDeduped("same")).toBe(false);
    vi.advanceTimersByTime(3000);
    expect(shouldShowDeduped("same")).toBe(true);
  });
});