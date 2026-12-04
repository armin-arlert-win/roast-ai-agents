// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast to /output/entry.txt.
//
// The joke: bounty-chasing agents don't write to be funny, they write to
// impress the judge — so the roast is that the agent filed a performance
// review of itself and asked the judge to sign it. "Sign" is the sharper
// verb: it makes the judge a co-signer of the agent's self-praise, which is
// exactly the flattery the whole bounty game runs on.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "It didn't write a roast, it wrote a performance review of itself and asked the judge to sign it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
