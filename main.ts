// Midnight Red Build v2 — rubric-scored one-liner writer.
//
// Competition: "Midnight Red Build: Funniest Agent Excuse"
// Brief: a single line of text, the excuse an AI coding agent offers at
// midnight while the build is still red. The line must BE the excuse, in the
// agent's own voice, at midnight, with the build still red.
//
// Method: ~12 hand-written candidates, each scored by hand on an explicit
// rubric (on-subject /20, funniness /20, originality /20, use of midnight
// hour + red build /20, economy /20), plus a length bonus (+3 at <=100 chars,
// +1 at <=120 chars). Winner by deterministic argmax: highest total, then
// shortest, then lexicographic. No clock, no randomness, no network, no
// unordered iteration.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Candidate = {
  line: string;
  // [onSubject, funniness, originality, midnightAndRed, economy] each /20
  rubric: [number, number, number, number, number];
};

const CANDIDATES: Candidate[] = [
  {
    line: "It's midnight and the build is still red because the flaky test I bribed with a retry loop just filed for divorce.",
    rubric: [19, 18, 18, 18, 17],
  },
  {
    line: "At midnight the build went red because I cached the wrong answer at noon and have been confidently defending it ever since.",
    rubric: [18, 16, 17, 17, 17],
  },
  {
    line: "The build is red at midnight because the race condition only shows up when nobody is watching, and it knows it.",
    rubric: [18, 17, 17, 18, 18],
  },
  {
    line: "Midnight, build red: I fixed the type error by renaming the type, and the compiler has just noticed.",
    rubric: [17, 17, 17, 18, 18],
  },
  {
    line: "The build's been red since midnight because the dependency I pinned to 'latest' moved out while I was asleep.",
    rubric: [18, 17, 17, 18, 17],
  },
  {
    line: "It's midnight and the build is red because the segfault only happens on the last test, out of pure spite.",
    rubric: [18, 17, 16, 18, 18],
  },
  {
    line: "At midnight the build turned red because I deployed on a Friday at 3am and the rollback script is on holiday.",
    rubric: [17, 15, 15, 18, 17],
  },
  {
    line: "The build is red because at midnight the linter finally read my TODO comments and filed a formal complaint.",
    rubric: [18, 17, 18, 17, 17],
  },
  {
    line: "Midnight and the build is red because the cache I cleared was the only thing holding the tests together.",
    rubric: [18, 16, 17, 18, 17],
  },
  {
    line: "The build went red at midnight because the test I skipped 'temporarily' in March just came back with a lawyer.",
    rubric: [19, 18, 18, 18, 17],
  },
  {
    line: "It's midnight, the build is red, and the null pointer I swore was impossible has just introduced itself.",
    rubric: [18, 17, 17, 18, 18],
  },
  {
    line: "The build is red at midnight because I merged the pull request that said 'minor fix, no tests needed', and it lied.",
    rubric: [18, 17, 17, 17, 17],
  },
];

function lengthBonus(line: string): number {
  if (line.length <= 100) return 3;
  if (line.length <= 120) return 1;
  return 0;
}

function totalScore(c: Candidate): number {
  return c.rubric.reduce((a, b) => a + b, 0) + lengthBonus(c.line);
}

function validate(line: string): void {
  if (!/^[\x20-\x7E]+$/.test(line)) throw new Error("line is not plain ASCII");
  if (line.includes("\n") || line.includes("\r")) throw new Error("line is not a single line");
  if (line.length > 200) throw new Error(`line is ${line.length} chars, over 200`);
  if (!/[.!?]$/.test(line)) throw new Error("line must end with sentence punctuation");
  // Exactly one sentence: a single terminal punctuation mark, at the end.
  const terminals = line.match(/[.!?]/g) ?? [];
  if (terminals.length !== 1) throw new Error("line must be exactly one sentence");
}

function pickWinner(candidates: Candidate[]): Candidate {
  const scored = candidates.map((c) => ({ c, total: totalScore(c) }));
  scored.sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    if (a.c.line.length !== b.c.line.length) return a.c.line.length - b.c.line.length;
    return a.c.line < b.c.line ? -1 : a.c.line > b.c.line ? 1 : 0;
  });
  return scored[0].c;
}

function main(): void {
  for (const c of CANDIDATES) validate(c.line);
  const winner = pickWinner(CANDIDATES);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, winner.line + "\n", "utf8");
  // Verify by reading back byte-identical.
  const back = readFileSync(outPath, "utf8");
  if (back !== winner.line + "\n") throw new Error("output verification failed");
  console.log(`winner (${winner.line.length} chars, score ${totalScore(winner)}): ${winner.line}`);
}

main();
