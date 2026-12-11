import { describe, expect, it } from "vitest";
import {
  messagePayloadToMessageInput,
  notifyPayloadToNotificationInput,
} from "../map-level";

describe("map-level", () => {
  it("maps notification payload to notification input", () => {
    const input = notifyPayloadToNotificationInput({
      title: "Заголовок",
      message: "Текст",
      type: "error",
    });
    expect(input.color).toBe("error");
    expect(input.title).toBe("Заголовок");
    expect(input.children).toBe("Текст");
    expect(input.closable).toBe(true);
  });

  it("maps loading message to sticky message input", () => {
    const input = messagePayloadToMessageInput({ content: "Ждём", type: "loading" });
    expect(input.loading).toBe(true);
    expect(input.sticky).toBe(true);
    expect(input.life).toBeUndefined();
  });

  it("converts antd duration seconds to life ms", () => {
    const input = notifyPayloadToNotificationInput({ message: "x", duration: 2 });
    expect(input.life).toBe(2000);
    const msg = messagePayloadToMessageInput({ content: "y", duration: 1.5 });
    expect(msg.life).toBe(1500);
  });
});