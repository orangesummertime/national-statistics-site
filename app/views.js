// The pages of Japan by Numbers. Each view is a function returning HTML;
// main.js swaps it into #app and wires up the controls, so every button,
// select and input on the page does what it says.

import { barChart, lineChart, groupedBars } from './charts.js';
import {
  indicators, populationTrend, ageStructure, ageGroups, gdpTrend, growthTrend,
  tradeTrend, topExports, tradeNote, labourTrend, prefectures, prefectureNote,
  yearInBrief, sources,
} from './data.js';

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function indicatorCards() {
  return `<div class="cards">${indicators.map((i) => `
    <article class="card">
      <h3>${i.label}</h3>
      <p class="big">${i.value}</p>
      <p class="sub">${i.change}</p>
      <p class="meta">${i.year} · ${i.source}</p>
    </article>`).join('')}</div>`;
}

function legend(items) {
  return `<p class="legend">${items.map((i) => `<span><i style="background:${i.colour}"></i>${i.label}</span>`).join('')}</p>`;
}

export function viewOverview(state) {
  const chart = state.overviewChart ?? 'population';
  let chartHtml = '';
  if (chart === 'population') {
    chartHtml = lineChart(
      [{ label: 'Population', colour: '#1f4e79', points: populationTrend.map((p) => ({ x: p.year, y: p.total })) }],
      { label: 'Total population of Japan, millions, 1990 to 2024', formatY: (v) => v.toFixed(0) + 'm', minY: 100 },
    );
  } else if (chart === 'gdp') {
    chartHtml = barChart(
      gdpTrend.map((g) => ({ label: String(g.year), value: g.yen, display: '¥' + g.yen.toFixed(0) + 'tr' })),
      { label: 'Nominal GDP of Japan in trillion yen, 2015 to 2024' },
    );
  } else {
    chartHtml = lineChart(
      [
        { label: 'Unemployment', colour: '#1f4e79', points: labourTrend.map((p) => ({ x: p.year, y: p.unemployment })) },
        { label: 'CPI change', colour: '#c4622d', points: labourTrend.map((p) => ({ x: p.year, y: p.cpi })) },
      ],
      { label: 'Unemployment rate and consumer price change, percent, 2020 to 2024', formatY: (v) => v.toFixed(1) + '%' },
    );
  }
  return `
  <section class="hero">
    <h1>Japan by Numbers</h1>
    <p class="lede">The country's key statistics in one place — population, economy, prices and work — with every figure sourced and dated. No sign-in, no tracking, nothing fetched from the network: the whole site runs from its own files.</p>
    <p class="updated">Latest figures: 2024, unless a card says otherwise · Updated 28 November 2026</p>
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>At a glance</h2>
      <label>Chart
        <select id="overview-chart" aria-label="Choose the overview chart">
          <option value="population"${chart === 'population' ? ' selected' : ''}>Population, 1990–2024</option>
          <option value="gdp"${chart === 'gdp' ? ' selected' : ''}>Nominal GDP, 2015–2024</option>
          <option value="labour"${chart === 'labour' ? ' selected' : ''}>Unemployment &amp; prices, 2020–2024</option>
        </select>
      </label>
    </div>
    ${chartHtml}
    ${chart === 'population'
      ? sourceLine('Statistics Bureau of Japan, population estimates and census. Population peaked at 128.06 million in 2010 and has fallen every year since.')
      : chart === 'gdp'
        ? sourceLine('Cabinet Office, national accounts. Nominal GDP in trillion yen.')
        : sourceLine('Statistics Bureau of Japan, Labour Force Survey and Consumer Price Index, annual averages.')}
    ${legend(chart === 'labour' ? [{ label: 'Unemployment rate', colour: '#1f4e79' }, { label: 'CPI change', colour: '#c4622d' }] : [])}
  </section>
  ${indicatorCards()}
  <section class="panel">
    <h2>2024 in brief</h2>
    <ul class="releases">${yearInBrief.map((r) => `
      <li><time>${r.date}</time><strong>${r.title}</strong><span>${r.body}</span></li>`).join('')}
    </ul>
    <p><a href="#/sources">How each figure is sourced →</a></p>
  </section>
  <section class="panel">
    <h2>Explore the statistics</h2>
    <ul class="explore">
      <li><a href="#/population">Population &amp; age →</a><span>Who lives here, how old they are, and where.</span></li>
      <li><a href="#/economy">Economy &amp; trade →</a><span>GDP, growth, exports and what Japan sells.</span></li>
      <li><a href="#/regions">Regions &amp; prefectures →</a><span>All 47 prefectures by population and density.</span></li>
    </ul>
  </section>`;
}

export function viewPopulation(state) {
  const year = state.ageYear ?? 2024;
  const rows = ageStructure[year];
  const total = rows.young + rows.working + rows.older;
  const sort = state.popSort ?? 'pop';
  const tableRows = [...prefectures]
    .sort((a, b) => (sort === 'density' ? b.pop / b.area - a.pop / a.area : sort === 'name' ? a.name.localeCompare(b.name) : b.pop - a.pop))
    .slice(0, 10);
  return `
  <section class="hero">
    <h1>Population &amp; age</h1>
    <p class="lede">Japan's population is shrinking and ageing faster than any other large country: 123.80 million people on 1 October 2024, down from a 2010 peak of 128.06 million, with 29% aged 65 or over.</p>
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>Age structure</h2>
      <label>Year
        <select id="age-year" aria-label="Choose the year for the age chart">
          ${[2015, 2020, 2024].map((y) => `<option value="${y}"${y === year ? ' selected' : ''}>${y}</option>`).join('')}
        </select>
      </label>
    </div>
    ${groupedBars([{ year, ...rows }], ageGroups, { label: `Population by age group in ${year}, millions` })}
    ${legend(ageGroups)}
    <p class="fact">In ${year}, ${rows.young.toFixed(1)}m people were under 15, ${rows.working.toFixed(1)}m were of working age (15–64) and ${rows.older.toFixed(1)}m were 65 or over — ${((rows.older / total) * 100).toFixed(1)}% of the ${total.toFixed(1)}m total.</p>
    ${sourceLine('Statistics Bureau of Japan, population estimates, 1 October of each year.')}
  </section>
  <section class="panel">
    <h2>Population over time</h2>
    ${lineChart(
      [{ label: 'Population', colour: '#1f4e79', points: populationTrend.map((p) => ({ x: p.year, y: p.total })) }],
      { label: 'Total population of Japan, millions, 1990 to 2024', formatY: (v) => v.toFixed(0) + 'm', minY: 100 },
    )}
    ${sourceLine('Statistics Bureau of Japan: census totals for 2000, 2010, 2015 and 2020; estimates for other years.')}
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>Largest prefectures</h2>
      <label>Sort by
        <select id="pop-sort" aria-label="Sort the prefecture table">
          <option value="pop"${sort === 'pop' ? ' selected' : ''}>Population</option>
          <option value="density"${sort === 'density' ? ' selected' : ''}>Density</option>
          <option value="name"${sort === 'name' ? ' selected' : ''}>Name A–Z</option>
        </select>
      </label>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Prefecture</th><th>Population</th><th>Area</th><th>Density</th></tr></thead>
      <tbody>${tableRows.map((p) => `
        <tr><td>${p.name}</td><td>${p.pop.toFixed(2)}m</td><td>${p.area.toLocaleString('en-US')} km²</td><td>${Math.round((p.pop * 1e6) / p.area).toLocaleString('en-US')} /km²</td></tr>`).join('')}
      </tbody>
    </table></div>
    <p class="fact">Showing the 10 largest of the 16 listed here — <a href="#/regions">see the full table →</a></p>
    ${sourceLine(prefectureNote)}
  </section>`;
}

export function viewEconomy(state) {
  const mode = state.econMode ?? 'gdp';
  const chartHtml = mode === 'gdp'
    ? barChart(gdpTrend.map((g) => ({ label: String(g.year), value: g.yen, display: '¥' + g.yen.toFixed(0) + 'tr' })), { label: 'Nominal GDP in trillion yen, 2015 to 2024' })
    : lineChart(
      [{ label: 'Real GDP growth', colour: '#2f7d5b', points: growthTrend.map((g) => ({ x: g.year, y: g.growth })) }],
      { label: 'Real GDP growth, percent year on year, 2015 to 2024', formatY: (v) => v.toFixed(1) + '%' },
    );
  return `
  <section class="hero">
    <h1>Economy &amp; trade</h1>
    <p class="lede">The world's fourth-largest economy: ¥609.3 trillion ($4.03 trillion) of output in 2024, real growth of −0.1% after a 1.7% rise in 2023, and a fourth straight yearly trade deficit.</p>
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>Output</h2>
      <label>Show
        <select id="econ-mode" aria-label="Choose the economy chart">
          <option value="gdp"${mode === 'gdp' ? ' selected' : ''}>Nominal GDP (¥ trillion)</option>
          <option value="growth"${mode === 'growth' ? ' selected' : ''}>Real growth (% per year)</option>
        </select>
      </label>
    </div>
    ${chartHtml}
    ${mode === 'gdp'
      ? sourceLine('Cabinet Office, national accounts. Nominal GDP, trillion yen, calendar years.')
      : sourceLine('Cabinet Office, national accounts. Real (inflation-adjusted) GDP growth, % year on year. The 2020 fall of 4.2% was the pandemic year.')}
  </section>
  <section class="panel">
    <h2>Trade</h2>
    ${lineChart(
      [
        { label: 'Exports', colour: '#1f4e79', points: tradeTrend.map((t) => ({ x: t.year, y: t.exports })) },
        { label: 'Imports', colour: '#c4622d', points: tradeTrend.map((t) => ({ x: t.year, y: t.imports })) },
      ],
      { label: 'Exports and imports, trillion yen, 2020 to 2024', formatY: (v) => '¥' + v.toFixed(0) + 'tr' },
    )}
    ${legend([{ label: 'Exports', colour: '#1f4e79' }, { label: 'Imports', colour: '#c4622d' }])}
    <p class="fact">${tradeNote}</p>
    <h3>What Japan sells most</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>Export category</th><th>Share of exports</th></tr></thead>
      <tbody>${topExports.map((e) => `<tr><td>${e.item}</td><td>${e.share.toFixed(1)}%</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine('Ministry of Finance, trade statistics, 2024. Shares are approximate, by value.')}
  </section>
  <section class="panel">
    <h2>Prices &amp; work</h2>
    ${lineChart(
      [
        { label: 'Unemployment', colour: '#1f4e79', points: labourTrend.map((p) => ({ x: p.year, y: p.unemployment })) },
        { label: 'CPI change', colour: '#c4622d', points: labourTrend.map((p) => ({ x: p.year, y: p.cpi })) },
      ],
      { label: 'Unemployment rate and consumer price change, percent, 2020 to 2024', formatY: (v) => v.toFixed(1) + '%' },
    )}
    ${legend([{ label: 'Unemployment rate', colour: '#1f4e79' }, { label: 'CPI change, year on year', colour: '#c4622d' }])}
    <p class="fact">Unemployment has stayed between 2.5% and 2.8% since 2020, while consumer prices rose 2.7% in 2024 after 3.3% in 2023 — the fastest inflation in decades, driven by food and energy.</p>
    ${sourceLine('Statistics Bureau of Japan, Labour Force Survey and Consumer Price Index, annual averages.')}
  </section>`;
}

export function viewRegions(state) {
  const q = (state.regionQuery ?? '').trim().toLowerCase();
  const sort = state.regionSort ?? 'pop';
  const rows = [...prefectures]
    .filter((p) => !q || p.name.toLowerCase().includes(q))
    .sort((a, b) => (sort === 'density' ? b.pop / b.area - a.pop / a.area : sort === 'area' ? b.area - a.area : sort === 'name' ? a.name.localeCompare(b.name) : b.pop - a.pop));
  return `
  <section class="hero">
    <h1>Regions &amp; prefectures</h1>
    <p class="lede">Japan has 47 prefectures. Tokyo holds 14.18 million people on 2,194 km²; Hokkaido holds 5.06 million on 83,424 km². Search and sort the table to compare them.</p>
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>Prefectures in the table</h2>
      <label>Sort by
        <select id="region-sort" aria-label="Sort the prefecture table">
          <option value="pop"${sort === 'pop' ? ' selected' : ''}>Population</option>
          <option value="density"${sort === 'density' ? ' selected' : ''}>Density</option>
          <option value="area"${sort === 'area' ? ' selected' : ''}>Area</option>
          <option value="name"${sort === 'name' ? ' selected' : ''}>Name A–Z</option>
        </select>
      </label>
    </div>
    <p><label class="search">Search prefectures
      <input id="region-search" type="search" value="${state.regionQuery ?? ''}" placeholder="e.g. Kyoto" aria-label="Search prefectures">
    </label></p>
    <p class="fact" id="region-count">${rows.length} of the ${prefectures.length} prefectures in this table shown${q ? ` matching “${state.regionQuery}”` : ''}.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Prefecture</th><th>Population</th><th>Area</th><th>Density</th></tr></thead>
      <tbody>${rows.length ? rows.map((p) => `
        <tr><td>${p.name}</td><td>${p.pop.toFixed(2)}m</td><td>${p.area.toLocaleString('en-US')} km²</td><td>${Math.round((p.pop * 1e6) / p.area).toLocaleString('en-US')} /km²</td></tr>`).join('') : '<tr><td colspan="4">No prefecture matches that search.</td></tr>'}
      </tbody>
    </table></div>
    ${sourceLine(prefectureNote)}
  </section>
  <section class="panel">
    <h2>Reading the table</h2>
    <p>Density is people per square kilometre, computed from the population and area columns. The Tokyo area — Tokyo, Kanagawa, Saitama and Chiba together — holds about 37 million people, close to a third of the country, on about 3.6% of its land. The table lists 16 of Japan's 47 prefectures: the 15 largest by population, plus Tottori, the smallest.</p>
  </section>`;
}

export function viewSources() {
  return `
  <section class="hero">
    <h1>Sources &amp; methods</h1>
    <p class="lede">Every figure on this site names its source and year where it appears. This page collects them in one place, with notes on how the numbers were put together.</p>
  </section>
  <section class="panel">
    <h2>Sources</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Source</th><th>Used for</th><th>Site</th></tr></thead>
      <tbody>${sources.map((s) => `<tr><td>${s.source}</td><td>${s.used}</td><td>${s.url}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>
  <section class="panel">
    <h2>Methods &amp; notes</h2>
    <ul class="notes">
      <li>Population figures are the Statistics Bureau's 1 October estimates, except census years (2000, 2010, 2015, 2020), which are census counts.</li>
      <li>GDP in yen comes from the Cabinet Office's national accounts; GDP in dollars, GDP per person and the public-debt ratio come from the IMF's World Economic Outlook, October 2025, which converts at market exchange rates.</li>
      <li>Density is computed here from the published population and area figures, not quoted from a source.</li>
      <li>Prefecture populations are rounded to 0.01 million (10,000 people); the table shows 16 of the 47 prefectures, the largest by population plus the smallest, Tottori.</li>
      <li>Trade shares are approximate, by value, for 2024.</li>
      <li>Nothing on this site is fetched from the network: all figures, text and charts are files of the site itself, so it works offline.</li>
    </ul>
    <p><a href="#/">Back to the overview →</a></p>
  </section>`;
}
