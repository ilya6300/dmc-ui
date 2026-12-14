import { beforeEach, describe, expect, it, vi } from "vitest";
import { themeStore } from "../theme";

describe("themeStore", () => {
  beforeEach(() => {
    themeStore.resetForTests();
  });

  it("starts with light theme", () => {
    expect(themeStore.getSnapshot().theme).toBe("light");
  });

  it("updates theme when uncontrolled", () => {
    themeStore.syncController({ defaultTheme: "light" });
    themeStore.incProvider();
    themeStore.getSnapshot().setTheme("dark");
    expect(themeStore.getSnapshot().theme).toBe("dark");
    themeStore.decProvider();
  });

  it("controlled mode keeps the prop theme and calls onThemeChange", () => {
    const onThemeChange = vi.fn();
    themeStore.syncController({ theme: "light", onThemeChange });
    themeStore.getSnapshot().setTheme("dark");
    expect(onThemeChange).toHaveBeenCalledWith("dark");
    expect(themeStore.getSnapshot().theme).toBe("light");
  });
});