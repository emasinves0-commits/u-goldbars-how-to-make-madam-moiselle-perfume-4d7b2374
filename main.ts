// Madam Moiselle — DIY perfume recipe entry for make.fun
// Writes one short recipe (<=280 chars) to entry.txt in MAKEFUN_OUTPUT_DIR.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The recipe: all 14 public notes with drop proportions in 10 ml of
// perfumer's alcohol (24 drops total, about 12% fragrance load),
// maceration steps, and safety notes — compressed to fit the gate.
const recipe: string =
  "10ml perfumer's alcohol + drops: bergamot 3, mandarin 2, orange 2, " +
  "orange blossom 2, Turkish rose 3, jasmine 2, ylang ylang 1, mimosa 1, " +
  "patchouli 2, white musk 2, vanilla 1, vetiver 1, tonka 1, opoponax 1. " +
  "Macerate dark 14d, shake daily. Patch-test; flammable, keep from eyes.";

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, recipe, "utf8");
  chmodSync(outPath, 0o644);
}

main();
