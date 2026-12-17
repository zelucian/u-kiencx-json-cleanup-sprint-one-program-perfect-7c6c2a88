// Entry program: writes the judged text (the JSON cleanup solution below)
// to /output/entry.txt, as this competition's harness requires.
import { mkdirSync, writeFileSync } from "node:fs";

const solution = `// JSON cleanup: keep the first record per id, sort survivors by
// ascending numeric id, and preserve every field exactly.
// O(n) dedupe plus O(n log n) sort; nothing quadratic.
import { readFileSync } from "node:fs";

// Read stdin (fd 0) in one go; a single parse handles large input.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass indexed by id: store a record only when its id is first
// seen, so later duplicates with different data are dropped whole.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids numerically, never as strings and without subtracting,
// so negatives and large safe integers order exactly; [] stays [].
const byIdAscending = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const cleaned = [...firstById.values()].sort(byIdAscending);

// Stdout carries exactly the resulting JSON array, nothing else.
process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", solution, "utf8");
