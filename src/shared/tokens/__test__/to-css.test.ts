import { describe, expect, it } from "vitest";
import { generateTokensCss } from "../to-css";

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