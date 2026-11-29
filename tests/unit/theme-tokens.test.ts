// @vitest-environment node
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Reads the real tokens from globals.css and computes WCAG 2.x contrast for both themes.
const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

function tokens(selector: string): Record<string, string> {
  const at = css.indexOf(`${selector} {`);
  if (at < 0) throw new Error(`No block for ${selector}`);
  const body = css.slice(css.indexOf("{", at) + 1, css.indexOf("}", at));
  return Object.fromEntries(
    [...body.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6})\b/gi)].map((m) => [
      m[1],
      m[2]!.toLowerCase(), // the capture group always exists when the pattern matches
    ]),
  );
}

const day = tokens('[data-theme="light"]');
const nightSystem = tokens(':root:not([data-theme="light"])');
const nightChosen = tokens('[data-theme="dark"]');

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string | undefined, b: string | undefined): number {
  if (!a || !b) throw new Error("Missing token");
  const [high = 0, low = 0] = [luminance(a), luminance(b)].sort(
    (x, y) => y - x,
  );
  return (high + 0.05) / (low + 0.05);
}

// docs/PLAN-3D-v2.md section 4.
const plan = {
  day: {
    bg: "#f5f3ee",
    "bg-2": "#ece9e2",
    card: "#ffffff",
    ink: "#111317",
    muted: "#5a5f69",
    line: "#d9d5cc",
    accent: "#ff5a1f",
    "accent-ink": "#0b0c0f",
    "accent-text": "#b83a0a",
    telemetry: "#08718a",
    success: "#1a7548",
    warn: "#8a5a00",
    error: "#c42e3b",
  },
  night: {
    bg: "#0b0c0f",
    "bg-2": "#111318",
    card: "#171a21",
    ink: "#f2f1ec",
    muted: "#a3a7b0",
    line: "#2a2e37",
    accent: "#ff5a1f",
    "accent-ink": "#0b0c0f",
    "accent-text": "#ff7a45",
    telemetry: "#38d4f0",
    success: "#3dd68c",
    warn: "#ffc247",
    error: "#ff5c6c",
  },
};

it("uses exactly the plan's colours in Day and Night", () => {
  expect(day).toEqual(plan.day);
  expect(nightChosen).toEqual(plan.night);
});

it("has the same Night colours from the system setting and from the toggle", () => {
  expect(nightSystem).toEqual(nightChosen);
});

describe.each([
  ["Day", day],
  ["Night", nightChosen],
])("%s contrast", (_name, theme) => {
  const surfaces = ["bg", "bg-2", "card"];
  const texts = [
    "ink",
    "muted",
    "accent-text",
    "telemetry",
    "success",
    "warn",
    "error",
  ];

  it.each(texts.flatMap((text) => surfaces.map((surface) => [text, surface])))(
    "%s text on %s is at least 4.5:1",
    (text, surface) => {
      expect(contrast(theme[text!], theme[surface!])).toBeGreaterThanOrEqual(
        4.5,
      );
    },
  );

  it.each(surfaces)(
    "field border and focus ring on %s are at least 3:1",
    (surface) => {
      expect(contrast(theme.muted, theme[surface])).toBeGreaterThanOrEqual(3);
      expect(
        contrast(theme["accent-text"], theme[surface]),
      ).toBeGreaterThanOrEqual(3);
    },
  );

  it("puts a dark label on orange, never white", () => {
    expect(contrast(theme["accent-ink"], theme.accent)).toBeGreaterThanOrEqual(
      4.5,
    );
    // White on this orange fails, which is why accent-ink must stay dark.
    expect(contrast("#ffffff", theme.accent)).toBeLessThan(4.5);
    expect(luminance(theme["accent-ink"]!)).toBeLessThan(0.05);
  });
});
