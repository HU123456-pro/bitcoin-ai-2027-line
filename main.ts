// Craft note: a forecast should be able to lose, so I stake a number and a date.
// Craft note: 65% keeps the doubt honest; machine-to-machine payment is the mechanism, not a price call.
// Craft note: "originate" is the checkable part — agent wallets either show up on-chain or they do not.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I give it 65%: by Dec 31, 2027, AI agents will originate at least 1% of Bitcoin on-chain transactions, mostly paying other machines for data and compute.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line, "utf8");
console.log(line);
