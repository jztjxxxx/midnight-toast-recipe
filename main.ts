import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// Midnight Salted-Honey Peanut Butter Toast.
// One slice of bread plus exactly four ordinary pantry ingredients:
// salted butter, smooth peanut butter, honey and flaky sea salt.
const RECIPE = [
  "Midnight Salted-Honey Peanut Butter Toast",
  "",
  "One thick slice of white bread, 15 g salted butter, 1 tablespoon smooth peanut butter, 1 teaspoon honey, a pinch of flaky sea salt.",
  "",
  "Melt the butter in a small pan over medium heat, about 1 minute until it foams. Fry the bread 90 seconds a side until the edges turn deep gold and crisp. Lift it out, spread the peanut butter thick while the slice is still hot so it melts into the crumb, drizzle the honey in slow ribbons, and finish with the salt. Eat at once, standing in the kitchen, while the crust crackles and the middle stays soft and salty-sweet.",
].join("\n");

const EXPECTED_SHA256 =
  "9b61ac196528c731b62a96331ea054ce67845fb99a86a47b0efe5f9d7dcfed93";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, RECIPE, "utf8");

const chars = [...RECIPE].length;
if (chars < 1 || chars > 600) {
  throw new Error(`entry is ${chars} characters, outside the 1-600 gate`);
}

const sha = createHash("sha256").update(RECIPE, "utf8").digest("hex");
if (sha !== EXPECTED_SHA256) {
  throw new Error(`recipe changed: sha256 ${sha} != expected ${EXPECTED_SHA256}`);
}
console.log(`wrote ${OUT}: ${chars} characters, sha256 ${sha}`);
