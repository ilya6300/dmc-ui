import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { feedbackStore } from "../../context/feedback";
import { notification, send } from "../notification";

describe("notification", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    feedbackStore.resetForTests();
    feedbackStore.setHostReady(true);
  });

  afterEach(() => {
    feedbackStore.resetForTests();
    vi.useRealTimers();
  });

  it("forwards payload to feedback store", () => {
    const push = vi.spyOn(feedbackStore, "pushNotification");
    send({ message: "Ошибка", type: "error" });
    expect(push).toHaveBeenCalledOnce();
    expect(push.mock.calls[0][0].color).toBe("error");
    push.mockRestore();
  });

  it("dedupes identical messages", () => {
    notification.error("Один");
    notification.error("Один");
    expect(feedbackStore.getNotificationSnapshot()).toHaveLength(1);
  });

  it("forwards placement to store", () => {
    notification.open({ message: "Угол", placement: "bottomLeft" });
    expect(feedbackStore.getNotificationSnapshot()[0]?._placement).toBe("bottomLeft");
  });
});