import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { id: string; angle: string; text: string };

const CANDIDATES: Candidate[] = [
  { id: "classic-cream", angle: "classic creaming, sour cream, 175C", text: "Oven 175C. Line a 23 cm round tin, 8 cm deep. Mix 454 g (1 lb) plain flour, 2 tsp baking soda, 1 tsp salt. Beat 454 g (1 lb) soft unsalted butter with 454 g (1 lb) caster sugar 5 min; add 454 g (1 lb) eggs (8 large) one by one, 2 tsp vanilla, 80 g sour cream. Fold in 454 g (1 lb) very ripe bananas (3 large, peeled), mashed, then the flour. Bake 75-85 min until deep gold, springy, skewer has moist crumbs; crumb soft, close, caramel-scented. Cool 20 min in tin; rack. Variations: (1) Pecan brown butter: brown the butter, add 100 g pecans, top with 100 g browned-butter icing. (2) Lime coconut: 80 ml coconut milk for the sour cream, zest 2 limes, top with 50 g toasted coconut. Tips: (1) Moist crumb: pull at 75 min, skewer faintly moist; carry-over heat finishes it, 10 more minutes dry it. (2) Even rise: level the batter, tap the tin; a lopsided dome means an over-hot oven. (3) Banana flavour: black-spotted bananas, folded not beaten after flour; gluten mutes fruit." },
  { id: "melted-one-bowl", angle: "melted butter, one bowl, dense crumb", text: "Oven 175C. Line a 23 cm round tin, 8 cm deep. Mix 454 g (1 lb) plain flour, 2 tsp baking soda, 1 tsp salt. Beat 454 g (1 lb) soft unsalted butter with 454 g (1 lb) caster sugar 5 min; add 454 g (1 lb) eggs (8 large) one by one, 2 tsp vanilla, 200 ml buttermilk. Fold in 454 g (1 lb) very ripe bananas (3 large, peeled), mashed, then the flour in 3 goes. Bake 80-90 min until deep gold, springy, skewer has moist crumbs. Cool 20 min in tin; rack. Variations: (1) Pecan brown butter: brown the butter, add 100 g toasted pecans, top with 100 g browned-butter icing. (2) Lime coconut: 200 ml coconut milk for the buttermilk, zest 2 limes, top with 50 g toasted coconut. Tips: (1) Moist crumb: buttermilk acid tenderises the crumb; pull at 80 min, skewer faintly moist. (2) Even rise: level the batter, tap the tin twice; a lopsided dome means an over-hot oven. (3) Banana flavour: black-spotted bananas, folded not beaten after flour; gluten mutes fruit." },
  { id: "reverse-cream", angle: "reverse-cream, velvety crumb", text: "Oven 175C. Line a 23 cm round tin, 8 cm deep. Mix 454 g (1 lb) plain flour, 454 g (1 lb) caster sugar, 2 tsp baking soda, 1 tsp salt. Add 454 g (1 lb) unsalted butter in pieces; beat 2 min to a sandy paste. Beat 454 g (1 lb) eggs (8 large) with 2 tsp vanilla and 80 g sour cream; add in 3 goes, 30 s each. Fold in 454 g (1 lb) very ripe bananas (3 large, peeled), mashed. Bake 70-80 min until springy, skewer comes out with moist crumbs. Cool 20 min in tin, then rack. Variations: (1) Pecan brown butter: brown the butter, add 100 g toasted pecans, top with 100 g browned-butter icing. (2) Lime coconut: 80 ml coconut milk for the sour cream, zest 2 limes, top with 50 g toasted coconut. Tips: (1) Moist crumb: reverse-creaming traps water in a velvety crumb; pull at 70 min, skewer faintly moist. (2) Even rise: level the batter, tap the tin twice; a lopsided dome means an over-hot oven. (3) Banana flavour: black-spotted bananas, folded not beaten after flour; gluten mutes fruit." },
  { id: "numbered-beginner", angle: "numbered beginner walkthrough", text: "1) Oven 175C; line a 23 cm round tin, 8 cm deep. 2) Mix 454 g (1 lb) plain flour, 2 tsp baking soda, 1 tsp salt. 3) Beat 454 g (1 lb) unsalted butter and 454 g (1 lb) caster sugar 5 min. 4) Beat in 454 g (1 lb) eggs (8 large) one by one, 2 tsp vanilla, 80 g sour cream. 5) Stir in 454 g (1 lb) very ripe bananas (3 large, peeled), mashed; fold in the flour. 6) Spoon in, level; bake 75-85 min until deep gold, springy, skewer has moist crumbs. 7) Cool 20 min in tin, then rack. Variations: (1) Pecan brown butter: brown the butter, add 100 g toasted pecans, top with 100 g browned-butter icing. (2) Lime coconut: 80 ml coconut milk for the sour cream, zest 2 limes, top with 50 g toasted coconut. Tips: (1) Moist crumb: pull at 75 min, skewer faintly moist; carry-over heat finishes it, 10 more minutes dry it. (2) Even rise: level the batter, tap the tin twice; a lopsided dome means an over-hot oven. (3) Banana flavour: black-spotted bananas, folded not beaten after flour; gluten mutes fruit." },
  { id: "aroma-first", angle: "aroma-first, caramel crumb", text: "Oven 175C. Line a 23 cm round tin, 8 cm deep. Mix 454 g (1 lb) plain flour, 2 tsp baking soda, 1 tsp salt. Beat 454 g (1 lb) unsalted butter with 454 g (1 lb) caster sugar 5 min; add 454 g (1 lb) eggs (8 large) one by one, 2 tsp vanilla, 80 g sour cream. Fold in 454 g (1 lb) very ripe bananas (3 large, peeled), mashed, then the flour. Bake 75-85 min until deep gold and springy, skewer comes out with moist crumbs; crumb soft, close, caramel-scented. Cool 20 min in tin, then rack. Variations: (1) Pecan brown butter: brown the butter, add 100 g toasted pecans, top with 100 g browned-butter icing. (2) Lime coconut: 80 ml coconut milk for the sour cream, zest 2 limes, top with 50 g toasted coconut. Tips: (1) Moist crumb: pull at 75 min, skewer faintly moist; carry-over heat finishes it, 10 more minutes dry it. (2) Even rise: level the batter, tap the tin; a lopsided dome means an over-hot oven. (3) Banana flavour: black-spotted bananas, folded not beaten after flour; gluten mutes fruit." },
  { id: "cold-start", angle: "cold oven start, flat even top", text: "Cold oven, set 170C. Line a 23 cm round tin, 8 cm deep. Mix 454 g (1 lb) plain flour, 2 tsp baking soda, 1 tsp salt. Beat 454 g (1 lb) soft unsalted butter with 454 g (1 lb) caster sugar 6 min to pale. Add 454 g (1 lb) eggs (8 large) one by one, 2 tsp vanilla, 80 g sour cream. Fold in 454 g (1 lb) very ripe bananas (3 large, peeled), mashed, then the flour. Bake 90-100 min from cold until deep gold, springy, skewer moist; crumb plush, open, banana-caramel aroma. Cool 20 min; rack. Variations: (1) Pecan brown butter: brown the butter, add 100 g pecans, top with browned-butter icing. (2) Lime coconut: 80 ml coconut milk for sour cream, zest 2 limes, top with toasted coconut. Tips: (1) Moist crumb: the cold start warms the tin slowly, setting the centre first; pull at 90 min, skewer faintly moist. (2) Even rise: level the batter, tap the tin; a flat top means the slow start worked. (3) Banana flavour: black-spotted bananas, folded not beaten after flour; gluten mutes fruit." },
  { id: "whipped-whites", angle: "whipped whites, airy crumb", text: "Oven 170C. Line a 23 cm round tin, 8 cm deep. Mix 454 g (1 lb) plain flour, 2 tsp baking soda, 1 tsp salt. Cream 454 g (1 lb) soft unsalted butter with 354 g of the 454 g (1 lb) caster sugar 5 min. Add yolks of 454 g (1 lb) eggs (8 large), 2 tsp vanilla, 80 g sour cream. Fold in 454 g (1 lb) very ripe bananas (3 large, peeled), mashed, then flour. Whip the 8 whites with 100 g sugar to soft peaks; fold in. Bake 70-80 min until deep gold, skewer moist; crumb light, open, banana-caramel aroma. Cool 20 min; rack. Variations: (1) Pecan brown butter: brown the butter, add 100 g pecans, ice with browned butter. (2) Lime coconut: 80 ml coconut milk for sour cream, zest 2 limes, top with toasted coconut. Tips: (1) Moist crumb: whites add air, so pull at 70 min, skewer faintly moist; carry-over finishes it. (2) Even rise: fold whites in 2 goes, tap the tin; flat top means no deflation. (3) Banana flavour: black-spotted bananas, folded not beaten after flour; gluten mutes fruit." },
];

const FIVE: Array<[string, RegExp]> = [
  ["plain flour", /454\s*g\s*\(1\s*lb\)\s*plain flour/i],
  ["unsalted butter", /454\s*g\s*\(1\s*lb\)\s*(?:soft\s+)?unsalted butter/i],
  ["caster sugar", /454\s*g\s*\(1\s*lb\)\s*caster sugar/i],
  ["eggs", /454\s*g\s*\(1\s*lb\)\s*eggs\s*\(8 large\)/i],
  ["very ripe bananas", /454\s*g\s*\(1\s*lb\)\s*very ripe bananas/i],
];

function grade(text: string): number {
  let value = 0;
  const add = (n: number) => { value += n; };

  for (const [, re] of FIVE) if (re.test(text)) add(14);
  if (/\b1 lb\b/.test(text) && /\b454 g\b/.test(text)) add(5); else add(-40);

  if (/23 cm round tin/.test(text)) add(12); else add(-8);
  if (/Oven \d{3}C/.test(text)) add(12); else add(-8);
  if (/\d+\s*-\s*\d+\s*min/.test(text)) add(10); else add(-6);
  if (/skewer|springs back/i.test(text) && /(moist crumbs|springy|firm)/i.test(text)) add(10);

  if (/Variations:/.test(text) && /\(1\)/.test(text) && /\(2\)/.test(text)) add(14);
  if (/pecan/i.test(text) && /(coconut|lime)/i.test(text)) add(6);

  for (const label of ["Moist crumb", "Even rise", "Banana flavour"]) {
    if (text.includes(label)) add(12); else add(-8);
  }
  if (/scented|aroma/i.test(text)) add(6);
  if (/soft unsalted butter/i.test(text)) add(4);
  if (/^\d\)/.test(text)) add(3);

  if (text.length > 1000) add(-80);
  if (text.length < 850) add(-10);
  const vague = text.match(/\b(delicious|tasty|as desired|some)\b/gi) ?? [];
  add(-20 * vague.length);
  return value;
}

const ranked = CANDIDATES.map((c) => ({ ...c, score: grade(c.text) })).sort(
  (a, b) => b.score - a.score || a.text.length - b.text.length || a.id.localeCompare(b.id),
);

const best = ranked[0];
if (!best) throw new Error("no candidates");
if (best.text.length < 1 || best.text.length > 1000) {
  throw new Error("length out of range: " + best.text.length);
}
if (best.text.trim().length === 0) throw new Error("recipe is only whitespace");
if (/[\r\n]/.test(best.text)) throw new Error("recipe must be a single line");

const missing = FIVE.filter(([, re]) => !re.test(best.text)).map(([name]) => name);
if (missing.length) throw new Error("winner missing: " + missing.join(", "));
if (!/Variations:/.test(best.text) || !/\(2\)/.test(best.text)) {
  throw new Error("winner lacks two variations");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, best.text + "\n", "utf8");

const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== best.text + "\n") throw new Error("write verification failed");

console.log("winner:", best.id, "-", best.angle);
console.log("chars:", best.text.length, "score:", best.score);
console.log(best.text);
console.log("wrote:", outPath);
console.log("ranking:", ranked.map((r) => r.id + "=" + r.score + "/" + r.text.length).join(" "));
