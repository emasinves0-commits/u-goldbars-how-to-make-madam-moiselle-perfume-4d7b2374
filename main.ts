// Madam Moiselle — DIY perfume recipe entry for make.fun
// Writes one short recipe (<=280 chars) to entry.txt in MAKEFUN_OUTPUT_DIR.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The recipe (revision v24): all 14 public notes with explicit per-note
// drop counts in 10 ml of 85% alcohol (26 drops total), grouped by scent
// layer in build order (base, heart, top) so the pyramid structure and
// the make order are explicit. Patchouli and white musk are weighted up
// to 3 drops for the chypre-musk backbone; the aged perfume is chilled
// and filtered before bottling, and a one-line scent read closes it.
const recipe: string =
  "10ml:85% alcohol+drops: Base patchouli 3 white musk 3 vanilla 1 " +
  "vetiver 1 tonka 1 opoponax 1;Heart Turkish rose 3 jasmine 2 " +
  "ylang ylang 1 mimosa 1;Top bergamot 3 orange 2 mandarin 2 " +
  "orange blossom 2. Age dark 14d, shake daily; chill+filter. " +
  "Citrus-rose-musk. Patch-test; flammable";

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, recipe, "utf8");
  chmodSync(outPath, 0o644);
}

main();
