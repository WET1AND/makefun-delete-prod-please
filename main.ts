// Revision after length check: 181/200 confirmed, kept as written.
// Entry: most polite one-line message after deleting production, cap 200.
// Judge weighs owning the mistake, deep politeness, help offered,
// and comedy from the gap between disaster and tiny courtesy.
// Opening "I'm so sorry" owns it with no blame-shifting at all.
// "all 2.4 million rows" sizes the catastrophe in one number.
// Tea, labelled backups, and staying up all night turn apology
// into concrete help, which is what gracious actually looks like.
// Ending on "Please forgive me" keeps the note small and human.
// Eight candidates were pairwise-judged in candidates.md; this won
// over biscuit and plant jokes on warmth plus specificity.
// Title is the sentence itself, matching the board hook pattern.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I'm so sorry — I deleted the production database, all 2.4 million rows of it. I've made tea, labelled every backup, and I'll stay up all night helping restore it. Please forgive me.";
const CAP = 200;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
