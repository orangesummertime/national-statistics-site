# Japan by Numbers — Make the best national statistics site

An original, offline national statistics site for Japan: population, economy,
trade, prices and regions, with every figure sourced and dated.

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

## Run it

```sh
node serve.ts        # http://localhost:8080
```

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
