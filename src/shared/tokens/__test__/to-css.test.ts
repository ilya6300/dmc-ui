import { describe, expect, it } from "vitest";
import { generateTailwindThemeCss, generateTokensCss } from "../to-css";

describe("generateTokensCss", () => {
  const css = generateTokensCss();

  it("contains master success and error tokens for all themes", () => {
    expect(css).toContain("--dmc-color-success: #3cab42");
    expect(css).toContain("--dmc-color-error: #df2727");
    const errorCount = (css.match(/--dmc-color-error: #df2727/g) ?? []).length;
    expect(errorCount).toBeGreaterThanOrEqual(3);
  });

  it("includes Montserrat and default m control height on :root", () => {
    expect(css).toContain("Montserrat");
    expect(css).toMatch(/:root[\s\S]*--dmc-control-min-height: 40px/);
  });

  it("does not emit legacy CSS variable names", () => {
    const forbidden = [
      `--${"main-blue-1"}`,
      `--${"mast-blue"}`,
      `--${"mast-yellow"}`,
      `--${"lgt-grey-border"}`,
      `--${"color-primary"}`,
    ];
    for (const name of forbidden) {
      expect(css).not.toContain(name);
    }
  });
});

describe("generateTailwindThemeCss", () => {
  const themeCss = generateTailwindThemeCss();

  it("emits @theme inline with exactly 20 --color-dmc-* mappings", () => {
    expect(themeCss).toMatch(/^@theme inline \{/);
    const lines = themeCss.match(/^\s*--color-dmc-[\w-]+:\s*var\(--dmc-color-[\w-]+\);$/gm) ?? [];
    expect(lines).toHaveLength(20);
    expect(themeCss).toContain("--color-dmc-surface: var(--dmc-color-surface);");
    expect(themeCss).toContain("--color-dmc-text-primary: var(--dmc-color-text-primary);");
    expect(themeCss).toContain("--color-dmc-toggle-track-off: var(--dmc-color-toggle-track-off);");
  });

  it("does not contain raw hex values or non-color tokens", () => {
    expect(themeCss).not.toMatch(/#[0-9a-fA-F]{3,6}/);
    expect(themeCss).not.toContain("--dmc-focus-ring");
    expect(themeCss).not.toContain("--dmc-card-shadow-color");
    expect(themeCss).not.toContain("--dmc-font-family");
    expect(themeCss).not.toContain("--dmc-spacing");
  });
});