import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

// Private details from an offer letter must never reach the repo. Every file in content/ is
// read as plain text (comments included), so this also catches notes left in comments.
const forbidden: [string, RegExp][] = [
  ["83204", /83204/],
  ["CTC", /\bCTC\b/],
  ["₹", /₹/],
  ["probation", /probation/i],
  ["PT-EMP", /PT-EMP/],
  ["CIN", /\bCIN\b/],
  ["GSTIN", /\bGSTIN\b/],
  ["Annexure", /Annexure/i],
  // The PraverseAI project was removed on purpose; it must not creep back in.
  ["PraverseAI", /praverseai/i],
  ["praversetech.com", /praversetech.com/i],
  ["MediStaff", /medistaff/i],
  // An international number, or a bare 10-digit Indian mobile number.
  [
    "a phone number",
    /\+\d{1,3}[\s-]?\d{5}[\s-]?\d{5}|\b[6-9]\d{4}[\s-]?\d{5}\b/,
  ],
  // Research figures stay out until checked against the paper.
  ["97%", /\b97\s?%/],
  ["48 h", /\b48\s?h(ours?)?\b/i],
];

it("no file in content/ contains private offer-letter details", () => {
  const dir = join(process.cwd(), "content");
  const found: string[] = [];
  for (const file of readdirSync(dir)) {
    const text = readFileSync(join(dir, file), "utf8");
    for (const [name, pattern] of forbidden) {
      if (pattern.test(text)) found.push(`content/${file} contains "${name}"`);
    }
  }
  expect(found).toEqual([]);
});

it("public/assets has no file whose name starts with 'praverse'", () => {
  const dir = join(process.cwd(), "public", "assets");
  const found = readdirSync(dir).filter((name) => /^praverse/i.test(name));
  expect(found).toEqual([]);
});
