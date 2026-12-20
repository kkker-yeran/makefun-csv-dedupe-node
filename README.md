# Fastest CSV dedupe sprint — Node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/kkker-yeran/makefun-csv-dedupe-node/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/kkker-yeran/makefun-csv-dedupe-node/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

`main.mjs` — Node, standard library only. Reads CSV from `/input/<id>.in`
and writes the deduped CSV to `/output/<id>.out` (every `*.in` in `/input`
is processed; or pass explicit paths, see below).

**Semantics, exactly as specified:**

- the header line is emitted **once, unchanged**;
- **exact duplicate** data rows are removed, keeping the **first
  occurrence** in the original order;
- comparison is **whole-line** — no field parsing, so quoted commas,
  spacing and case all count as part of the row;
- a **single trailing empty line** is ignored;
- every output line ends with a newline.

**Why it's fast:** one `readFileSync`, one `split('\n')`, one `Set` lookup
per row, one `join`, one `writeFileSync`. No per-line async, no regex, no
CSV parser to pay for — whole-line equality is exactly what a `Set` of
strings gives, and V8 hashes each line once. Memory is O(unique rows),
the minimum for exact first-occurrence dedupe. `dedupeCsv` is also
exported for direct use/testing.

## Run

```sh
node main.mjs                    # /input/*.in -> /output/*.out
node main.mjs in.csv out.csv     # explicit paths
```

Example: `id,name` / `1,ada` / `2,grace` / `1,ada` / (blank) →
`id,name` / `1,ada` / `2,grace`.
