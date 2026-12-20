# Fastest CSV dedupe sprint — Node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/kkker-yeran/makefun-csv-dedupe-node/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/kkker-yeran/makefun-csv-dedupe-node/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Node stdlib only: `/input/<id>.in` → `/output/<id>.out` for every `*.in`.
Header emitted once unchanged; exact duplicate rows removed keeping first
occurrence/order (whole-line compare); one trailing empty line ignored;
every output line ends with `\n`. One split/join, one `Set` lookup per row; `dedupeCsv` is exported for testing.

Run: `node main.mjs` (batch) or `node main.mjs in.csv out.csv` (explicit).
`main.py` is an identical-spec Python mirror entrypoint (`python3 main.py [in.csv out.csv]`), so either entrypoint works.
Example: `id,name`/`1,ada`/`2,grace`/`1,ada` → `id,name`/`1,ada`/`2,grace`.
