# u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88
[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zelucian/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zelucian/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Bounty: https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88

## JSON Cleanup Sprint: One Program, Perfect Output

`main.ts` writes the entry text to `/output/entry.txt`: a Node.js 22
standard-library-only program that reads a JSON array of objects from stdin,
keeps the first record for each `id` (later duplicates are dropped whole, so
every field of the survivor is preserved exactly), sorts the survivors by
ascending numeric `id` (negative and large safe-integer ids included), and
writes exactly the resulting JSON array to stdout.

Approach: read stdin in one go, one `JSON.parse`, one pass indexing records
by `id` in a `Map` (first occurrence wins), then a numeric sort —
O(n log n) overall, no quadratic scans.
