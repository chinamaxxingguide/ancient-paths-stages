# Ancient paths: stage tables for 11 historical routes

Ordered stage sequences for **11 long-distance historical routes** — 100 stages in total — as used by the printable station packs at [ancientpathsguide.com](https://ancientpathsguide.com). Each stage is one day-ish of walking, with distance, ascent, descent, grade, where to sleep, and season.

Published because route data on the open web is usually either a blog post (one route, no structure) or a commercial GPX bundle (all routes, no text). This is the middle: structured, attributed, and small enough to read.

## What is in here

| File | What it is |
|---|---|
| `data/routes.json` | Index: route slug, stage count, and the km total that can be reconstructed from the stages |
| `data/routes/*.json` | One file per route, the stage list as published on the site |
| `data/stations.csv` | All 100 stages, flattened and normalised into one schema |
| `verify.mjs` | Checks stage numbering, coverage and km reconstruction |

| Route | Stages | km from stages |
|---|---|---|
| camino-frances | 33 | 772.7 |
| camino-real | 7 | — |
| caravan | 7 | — |
| hanse | 7 | — |
| kumano | 7 | — |
| maritime-silk | 5 | — |
| qhapaq | 7 | — |
| silk | 7 | — |
| swahili-coast | 7 | — |
| tea-horse | 5 | — |
| west-highland-way | 8 | 154 |

## The two schema families (read this before parsing)

The routes were published in two shapes, and `stations.csv` normalises them without pretending they are the same thing:

- **Walked routes** (camino-frances, west-highland-way) carry `from` / `to` / `km` / `ascent_m` / `descent_m` / `grade` — a day of walking between two points.
- **Station routes** (the rest) carry `station` / `place_slug` / `role` / `suggested_stay` / `local_walking` — a place to stop and look, where the walking distance is local rather than point-to-point.

In `stations.csv`, a station route has `to = null` and `km = null`. That is deliberate: filling the gap with a guess would make the two families look commensurable when they are not.

## Use it

```sh
node verify.mjs
```

Checks that every route starts at stage 1, numbers contiguously, has at least one stage, and — where km is present — that the stage distances still add up to the published total within 2%.

## Caveats

1. **Distances are editorial.** Where a stage says 24.2 km, that comes from published route descriptions and was not measured by GPS for this release.
2. **Season and price drift.** Cost per day and best season were written for the 2026 edition and will age.
3. **Not navigation.** This is stage structure and place sequence. It is not a GPX track and should not be used to walk without a map.

## Licence

- Data (`data/*`): CC BY 4.0.
- Code (`verify.mjs`): MIT.

Attribution: Chinamaxxing Guide, *Ancient Paths Stage Tables*, v1.0.0 (2026), https://github.com/chinamaxxingguide/ancient-paths-stages

## Coverage

Eleven routes, 100 stages. The Ancient Paths Guide shop turns ten of them into books, and those ten are 92 of the stages. West Highland Way is in here because its stage table is finished, not because a book exists. It has a page of its own - [ancientpathsguide.com/lines/west-highland-way](https://ancientpathsguide.com/lines/west-highland-way/) - that publishes the eight stages and says plainly that there is no book behind them. The site's citation line says the same thing: eleven routes, 100 stages, 92 of them inside the ten books.
## Where this data is used

These stage tables are the data behind [ancientpathsguide.com/data](https://ancientpathsguide.com/data/), and they are printed in the route books on the same site. The data page carries a "How to cite" block that points back here; the site footer repeats the link on every page.

Blank distances are deliberate: where a leg was a post station rather than a measured stretch, the distance is left empty instead of estimated. If you quote this, cite the version (v1.0.0).
