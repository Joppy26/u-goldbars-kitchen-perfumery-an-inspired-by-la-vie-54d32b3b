// Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe
//
// Craft notes: this is an original, inspired-by DIY recipe built only from
// the publicly known note pyramid (blackcurrant and pear on top; iris,
// jasmine and orange blossom in the heart; praline, vanilla, patchouli and
// tonka in the base). It is not the proprietary formula. Every ingredient
// is given in grams so a first-timer can weigh it on a kitchen scale and
// repeat the blend exactly. The amounts sum to a round 100 g batch: 16 g
// of scent materials in 84 g of perfumer's alcohol, a mixable strength
// that keeps the sweet praline-vanilla base from swamping the iris heart.
// Steps are deliberately few (add, shake, macerate, strain) and the entry
// closes with a patch-test safety note. The text is hardcoded so every run
// is byte-identical, and its length is validated against the 1-800
// character limit before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// It works because weighed grams, a simple layering order, and a safety close make the scent repeatable for beginners.
const entry = `Kitchen Perfumery: Inspired-by La Vie Est Belle (original DIY, not the proprietary formula)
Expect a bright fruity opening, a powdery floral heart, and a warm sweet dry-down.

Weigh fragrance oils/absolutes into a clean glass bottle:
Top: blackcurrant 2 g, pear 2 g
Heart: iris 3 g, jasmine 2 g, orange blossom 1 g
Base: praline 2 g, vanilla 2 g, patchouli 1 g, tonka 1 g
Perfumer's alcohol 84 g
Total 100 g.

1. Add base, then heart, then top notes to the alcohol.
2. Cap, shake gently 30 seconds.
3. Rest in a dark cupboard 14 days, shaking daily.
4. Strain if cloudy, decant to a spray bottle, rest 2 more days.

First-timer tip: weigh, never count drops, so you can repeat it.
Safety: patch-test on inner elbow for 24 hours before wearing; stop if irritation occurs.
`;

if (entry.length < 1 || entry.length > 800) {
  throw new Error(`Entry length ${entry.length} is outside 1-800 characters`);
}

// Guard the brief: every public note must be present, weighed in grams,
// and the entry must close with the patch-test safety note.
const requiredNotes = [
  "blackcurrant", "pear", "iris", "jasmine", "orange blossom",
  "praline", "vanilla", "patchouli", "tonka",
];
for (const note of requiredNotes) {
  if (!new RegExp(`${note} \\d+ g`).test(entry)) {
    throw new Error(`Missing weighed amount for note: ${note}`);
  }
}
if (!entry.trimEnd().endsWith("stop if irritation occurs.")) {
  throw new Error("Entry must close with the patch-test safety note");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length} characters) to ${outputDir}`);
