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

  it("does not contain raw hex values", () => {
    expect(themeCss).not.toMatch(/#[0-9a-fA-F]{3,6}/);
  });

  it("maps every non-color base DMC token to a Tailwind theme variable", () => {
    const expected = [
      "--font-dmc: var(--dmc-font-family);",
      "--text-dmc-base: var(--dmc-font-size);",
      "--text-dmc-control: var(--dmc-control-font-size);",
      "--text-dmc-caption: var(--dmc-caption-font-size);",
      "--text-dmc-chip: var(--dmc-chip-font-size);",
      "--radius-dmc: var(--dmc-border-radius);",
      "--shadow-dmc-focus: var(--dmc-focus-ring);",
      "--spacing-dmc: var(--dmc-spacing);",
      "--spacing-dmc-padding: var(--dmc-padding);",
      "--spacing-dmc-margin: var(--dmc-margin);",
      "--spacing-dmc-gap: var(--dmc-gap);",
      "--spacing-dmc-control-h: var(--dmc-control-min-height);",
      "--spacing-dmc-control-py: var(--dmc-control-padding-y);",
      "--spacing-dmc-control-px: var(--dmc-control-padding-x);",
      "--spacing-dmc-chip-py: var(--dmc-chip-padding-y);",
      "--spacing-dmc-chip-px: var(--dmc-chip-padding-x);",
      "--spacing-dmc-chip-h: var(--dmc-chip-min-height);",
      "--spacing-dmc-icon: var(--dmc-icon-size);",
      "--spacing-dmc-toggle-w: var(--dmc-toggle-track-w);",
      "--spacing-dmc-toggle-h: var(--dmc-toggle-track-h);",
      "--spacing-dmc-toggle-knob: var(--dmc-toggle-knob);",
      "--spacing-dmc-toggle-translate: var(--dmc-toggle-knob-translate);",
      "--spacing-dmc-keypad: var(--dmc-keypad-min);",
    ];
    for (const line of expected) {
      expect(themeCss).toContain(line);
    }
    const mapped = themeCss.match(/^\s*--(?:font|text|radius|shadow|spacing)-dmc[\w-]*:\s*var\(--dmc-[\w-]+\);$/gm) ?? [];
    expect(mapped).toHaveLength(expected.length);
  });

  it("does not map font-scale and card shadow color", () => {
    expect(themeCss).not.toContain("--dmc-font-scale");
    expect(themeCss).not.toContain("--dmc-card-shadow-color");
  });
});