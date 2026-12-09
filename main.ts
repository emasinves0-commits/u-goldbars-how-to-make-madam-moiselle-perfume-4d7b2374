// Madam Moiselle — DIY perfume recipe entry for make.fun
// Writes one short recipe (<=280 chars) to entry.txt in MAKEFUN_OUTPUT_DIR.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The recipe: all 14 public notes with drop proportions in 10 ml of 85%
// alcohol (24 drops total, about 12% fragrance load). Technique the plain
// pattern lacks: base notes go in first so the fixatives anchor the blend,
// and the macerated perfume is chilled and filtered before bottling.
const recipe: string =
  "10ml:85% alcohol + drops:bergamot 3, mandarin 2, orange 2, " +
  "orange blossom 2, Turkish rose 3, jasmine 2, ylang ylang 1, mimosa 1, " +
  "patchouli 2, white musk 2, vanilla 1, vetiver 1, tonka 1, opoponax 1. " +
  "Base first; macerate dark 14d, shake daily; chill+filter. " +
  "Patch-test; flammable.";

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, recipe, "utf8");
  chmodSync(outPath, 0o644);
}

main();
