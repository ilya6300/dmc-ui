import { beforeEach, describe, expect, it, vi } from "vitest";
import { themeStore } from "../theme";

describe("themeStore", () => {
  beforeEach(() => {
    themeStore.resetForTests();
  });

  it("starts with light resolved theme", () => {
    const value = themeStore.getSnapshot();
    expect(value.theme).toBe("light");
    expect(value.preference).toBe("light");
  });

  it("updates preference when uncontrolled", () => {
    themeStore.syncController({ defaultTheme: "light" });
    themeStore.incProvider();
    const value = themeStore.getSnapshot();
    value.setTheme("dark");
    expect(themeStore.getSnapshot().preference).toBe("dark");
    expect(themeStore.getSnapshot().theme).toBe("dark");
    themeStore.decProvider();
  });

  it("controlled mode delegates preference to props", () => {
    themeStore.syncController({ theme: "light", onThemeChange: vi.fn() });
    themeStore.getSnapshot().setTheme("dark");
    expect(themeStore.getSnapshot().preference).toBe("light");
  });

  it("merges color override into snapshot value", () => {
    themeStore.syncController({ colors: { primary: "blue" } });
    expect(themeStore.getSnapshot().colors.primary).toBe("blue");
  });
});