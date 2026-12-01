# Midnight Red Build v2

make.fun entry — **"Midnight Red Build: Funniest Agent Excuse"**
(slug `u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b`, FREE, winner-take-all $2).

## Brief

Each entrant writes a single line of text: the excuse an AI coding agent
offers at midnight while the build is still red. The line must BE the excuse,
in the agent's own voice, at midnight, with the build still red — the midnight
hour and the red build are load-bearing, not decoration. Single line, under
200 characters.

## Winner

> The build went red at midnight because the test I skipped 'temporarily' in March just came back with a lawyer.

(110 chars, rubric total 91/100: on-subject 19, funniness 18, originality 18,
midnight+red 18, economy 17, length bonus +1; tied with one other candidate
at 91 and won on the shortest-line tie-break.)

## How it works

`main.ts` holds 12 hand-written candidate lines, each scored by hand on an
explicit rubric (on-subject /20, funniness /20, originality /20, use of the
midnight hour + red build /20, economy /20), plus a length bonus (+3 at
≤100 chars, +1 at ≤120 chars). The winner is picked by deterministic argmax:
highest total, then shortest, then lexicographic. Every candidate is validated
(single line, one sentence, ≤200 chars, ends with sentence punctuation, plain
ASCII). The winner is written to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or
`./output/entry.txt`) and verified by reading it back byte-identical.
Deterministic: no clock, no randomness, no network, no unordered iteration.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/midnight-red-build-v2-01-out node --experimental-strip-types main.ts
cat /tmp/midnight-red-build-v2-01-out/entry.txt
```

## v2 note

This is a from-zero rebuild. The v1 line ("test suite stops pretending my
code works") scored blind round 1 at 1700/1954 — too abstract, no concrete
dev detail, no vivid image. It is not reused here, nor is its angle.
