import { describe, expect, it, vi, afterEach } from "vitest";
import { feedbackStore } from "../feedback";

describe("feedbackStore", () => {
  afterEach(() => {
    feedbackStore.resetForTests();
  });

  it("notifies subscribers on pushNotification", () => {
    const listener = vi.fn();
    const stop = feedbackStore.subscribe("notification", listener);
    feedbackStore.pushNotification({ children: "A" });
    expect(listener).toHaveBeenCalledOnce();
    expect(feedbackStore.getNotificationSnapshot()).toHaveLength(1);
    stop();
  });

  it("replaceMessage keeps a single message item", () => {
    feedbackStore.replaceMessage({ children: "Первое" });
    feedbackStore.replaceMessage({ children: "Второе" });
    expect(feedbackStore.getMessageSnapshot()).toHaveLength(1);
    expect(feedbackStore.getMessageSnapshot()[0]?.children).toBe("Второе");
  });

  it("removeNotification drops item by id", () => {
    const id = feedbackStore.pushNotification({ children: "x" });
    feedbackStore.removeNotification(id);
    expect(feedbackStore.getNotificationSnapshot()).toHaveLength(0);
  });

  it("stores placement on notification push", () => {
    feedbackStore.pushNotification({ children: "a" }, { placement: "bottomRight" });
    expect(feedbackStore.getNotificationSnapshot()[0]?._placement).toBe("bottomRight");
  });

  it("uses config default placement when not passed", () => {
    feedbackStore.patchNotificationConfig({ placement: "topLeft" });
    feedbackStore.pushNotification({ children: "b" });
    expect(feedbackStore.getNotificationSnapshot()[0]?._placement).toBe("topLeft");
  });

  it("payload placement wins over config", () => {
    feedbackStore.patchNotificationConfig({ placement: "topLeft" });
    feedbackStore.pushNotification({ children: "c" }, { placement: "bottomLeft" });
    expect(feedbackStore.getNotificationSnapshot()[0]?._placement).toBe("bottomLeft");
  });

  it("destroyNotification by key removes one item", () => {
    feedbackStore.pushNotification({ children: "keep" });
    feedbackStore.pushNotification({ children: "gone" }, { key: "k1" });
    expect(feedbackStore.getNotificationSnapshot()).toHaveLength(2);
    feedbackStore.destroyNotification("k1");
    expect(feedbackStore.getNotificationSnapshot()).toHaveLength(1);
    expect(feedbackStore.getNotificationSnapshot()[0]?.children).toBe("keep");
  });

  it("trims oldest notifications when maxCount exceeded in placement", () => {
    feedbackStore.patchNotificationConfig({ maxCount: 2, placement: "topRight" });
    feedbackStore.pushNotification({ children: "1" }, { placement: "topRight" });
    feedbackStore.pushNotification({ children: "2" }, { placement: "topRight" });
    feedbackStore.pushNotification({ children: "3" }, { placement: "topRight" });
    const texts = feedbackStore.getNotificationSnapshot().map((item) => item.children);
    expect(texts).toEqual(["2", "3"]);
  });

  it("calls onClose when destroying notification by key", () => {
    const onClose = vi.fn();
    feedbackStore.pushNotification({ children: "x", onClose }, { key: "k" });
    feedbackStore.destroyNotification("k");
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("notifies config subscribers", () => {
    const listener = vi.fn();
    const stop = feedbackStore.subscribeConfig(listener);
    feedbackStore.patchMessageConfig({ placement: "bottom" });
    expect(listener).toHaveBeenCalledOnce();
    stop();
  });
});