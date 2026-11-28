# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/orangesummertime/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/orangesummertime/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Japan by Numbers — an original, offline national statistics site for Japan: population, economy, trade, prices and regions, with every figure sourced and dated. Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

## What it is

- `app/` — the site as plain static files (no build step, no network): an
  overview of nine key indicators, pages for population & age, economy &
  trade, regions & prefectures, and sources & methods. Charts are SVG drawn
  from the site's own data; every control (chart switchers, year selector,
  table sort, prefecture search) works.
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes
  `/output/dossier.json` with the vendored make.fun library.
- `screenshots/` — four real renders of the site in a browser (three desktop,
  one phone).

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

Statistics Bureau of Japan (population, labour, CPI), Cabinet Office
(national accounts), IMF World Economic Outlook October 2025, Ministry of
Health, Labour and Welfare, United Nations World Population Prospects 2024,
Ministry of Finance trade statistics, Geospatial Information Authority of
Japan. Each figure on the site names its source and year; see the Sources
page for the full list.

---

<sub>Entered on [make.fun](https://make.fun/?ref=j6ctznzy&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
