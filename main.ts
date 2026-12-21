// Velvet Heel, Kitchen Batch — an original beginner DIY perfume recipe
// inspired by the publicly known notes of Good Girl (almond, coffee,
// tuberose, jasmine sambac, tonka bean, cacao, vanilla).
// Not the original formula and not affiliated with the brand.
// Node standard library only. Writes the entry (979 characters, under
// the 1000-character gate) to entry.txt in $MAKEFUN_OUTPUT_DIR, or
// /output when that variable is unset.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Velvet Heel, Kitchen Batch — inspired by Good Girl's public notes, not the original/brand.
Makes 30 g, ~16% concentrate. Weigh on a 0.1 g kitchen scale into a clean glass vial:
sweet almond fragrance oil 0.6 g, coffee absolute 0.8 g, tuberose absolute 0.7 g, jasmine sambac absolute 0.7 g, tonka bean absolute 0.6 g, cacao absolute 0.5 g, vanilla absolute 0.9 g, perfumer's alcohol 25.2 g.
Method: 1) Base first: vanilla, tonka, cacao, almond; swirl. 2) Stir in coffee for the dark middle. 3) Add tuberose and jasmine sambac last so the floral heart stays bright. 4) Add alcohol, cap, label (date+ingredients), shake gently. 5) Macerate 2-3 weeks cool/dark, shaking daily in week 1; cure 7 days in the spray bottle. Almond-tonka rounds out as flowers settle.
Safety: skin-safe materials only; never exceed supplier/IFRA leave-on limits—add alcohol if any is lower. Patch-test inner elbow 24 h; stop if irritated. Flammable: avoid eyes, flames, children, pets. Personal use only.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
