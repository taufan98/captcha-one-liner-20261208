// Funniest CAPTCHA One-Liner — make.fun bounty
// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// Writes a single line (at most 200 characters) that a CAPTCHA challenge
// says to a human proving they are not a robot, to /output/entry.txt.
// Node 22, standard library only, no network access at runtime.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke is the CAPTCHA's own voice: polite suspicion, a little power,
// and a second question no robot would ever answer honestly.
const LINE =
  "Select all the traffic lights. Then, for my records, tell me which one you'd run at 3 a.m. — robots never answer that.";

if (LINE.length > 200) {
  throw new Error(`one-liner is ${LINE.length} characters, over the 200-character limit`);
}
if (!LINE.trim()) {
  throw new Error("one-liner must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length}-character one-liner to /output/entry.txt`);
