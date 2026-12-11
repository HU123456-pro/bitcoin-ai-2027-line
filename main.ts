// One Line for 2027: Bitcoin and AI — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note (revision):
// The call is deliberately two-sided but falsifiable: a volume claim about
// agent-settled payments plus the concrete chokepoint, first-wallet approval,
// that keeps it honest. "Settle" vs "initiate" carries the asymmetry; a
// vaguer verb like "use" would make the prediction untestable.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "By the end of 2027, AI agents will settle more Bitcoin payments than humans initiate, but every agent treasury will still need a human to approve its first wallet.";

// The sealed gate accepts only UTF-8 text of 1 to 200 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-200`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
