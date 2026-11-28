// Japan by Numbers — the figures behind the site.
//
// Every figure below is a published statistic, shown with its source and
// year on the site itself (see the Sources page). Values are rounded for
// display; the raw numbers here are the ones the charts and tables use.
// Population figures are the Statistics Bureau's 1 October estimates
// unless marked as a census year.

export const meta = {
  country: 'Japan',
  updated: '28 November 2026',
  note: 'Figures are the latest published values available on 28 November 2026.',
};

// Key indicators shown on the Overview page.
export const indicators = [
  { id: 'population', label: 'Population', value: '123.80m', change: '−0.4% on 2023', year: 2024, source: 'Statistics Bureau of Japan, population estimates (1 Oct 2024)' },
  { id: 'gdp', label: 'Nominal GDP', value: '¥609.3tr', change: '$4.03tr · 4th in the world', year: 2024, source: 'IMF World Economic Outlook, October 2025' },
  { id: 'gdpPerCapita', label: 'GDP per person', value: '$32,481', change: 'nominal, current prices', year: 2024, source: 'IMF World Economic Outlook, October 2025' },
  { id: 'life', label: 'Life expectancy', value: '84.0 yrs', change: 'women 87.1 · men 81.1', year: 2023, source: 'Ministry of Health, Labour and Welfare life tables; World Bank' },
  { id: 'unemployment', label: 'Unemployment rate', value: '2.5%', change: 'annual average', year: 2024, source: 'Statistics Bureau of Japan, Labour Force Survey' },
  { id: 'cpi', label: 'Consumer prices', value: '+2.7%', change: 'all items, year on year', year: 2024, source: 'Statistics Bureau of Japan, Consumer Price Index' },
  { id: 'medianAge', label: 'Median age', value: '49.5 yrs', change: 'oldest large country', year: 2024, source: 'United Nations, World Population Prospects 2024' },
  { id: 'fertility', label: 'Fertility rate', value: '1.15', change: 'births 720,988 in 2024', year: 2024, source: 'Ministry of Health, Labour and Welfare, vital statistics' },
  { id: 'debt', label: 'Public debt', value: '236.7%', change: 'of GDP, general government', year: 2024, source: 'IMF World Economic Outlook, October 2025' },
];

// Population, millions, 1 October estimates (census years 2000/2010/2015/2020).
export const populationTrend = [
  { year: 1990, total: 123.61 },
  { year: 1995, total: 125.57 },
  { year: 2000, total: 126.93 },
  { year: 2005, total: 127.77 },
  { year: 2010, total: 128.06 },
  { year: 2015, total: 127.09 },
  { year: 2020, total: 126.15 },
  { year: 2021, total: 125.50 },
  { year: 2022, total: 124.95 },
  { year: 2023, total: 124.35 },
  { year: 2024, total: 123.80 },
];

// Age structure, millions, by year (Statistics Bureau estimates).
export const ageStructure = {
  2015: { young: 15.89, working: 77.28, older: 33.92 },
  2020: { young: 15.03, working: 75.09, older: 36.03 },
  2024: { young: 13.83, working: 73.73, older: 36.24 },
};
export const ageGroups = [
  { key: 'young', label: 'Aged 0–14', colour: '#2f7d5b' },
  { key: 'working', label: 'Aged 15–64', colour: '#1f4e79' },
  { key: 'older', label: 'Aged 65+', colour: '#c4622d' },
];

// Nominal GDP, trillion yen (Cabinet Office, national accounts).
export const gdpTrend = [
  { year: 2015, yen: 532.7 },
  { year: 2016, yen: 538.7 },
  { year: 2017, yen: 553.8 },
  { year: 2018, yen: 558.7 },
  { year: 2019, yen: 560.9 },
  { year: 2020, yen: 539.1 },
  { year: 2021, yen: 557.4 },
  { year: 2022, yen: 560.8 },
  { year: 2023, yen: 589.7 },
  { year: 2024, yen: 609.3 },
];

// Real GDP growth, % year on year (Cabinet Office).
export const growthTrend = [
  { year: 2015, growth: 1.6 },
  { year: 2016, growth: 0.8 },
  { year: 2017, growth: 1.7 },
  { year: 2018, growth: 0.6 },
  { year: 2019, growth: -0.4 },
  { year: 2020, growth: -4.2 },
  { year: 2021, growth: 2.7 },
  { year: 2022, growth: 1.0 },
  { year: 2023, growth: 1.7 },
  { year: 2024, growth: -0.1 },
];

// Trade, trillion yen (Ministry of Finance, trade statistics).
export const tradeTrend = [
  { year: 2020, exports: 68.4, imports: 67.7 },
  { year: 2021, exports: 83.1, imports: 84.8 },
  { year: 2022, exports: 98.2, imports: 118.2 },
  { year: 2023, exports: 100.9, imports: 110.2 },
  { year: 2024, exports: 107.1, imports: 112.5 },
];
export const topExports = [
  { item: 'Motor vehicles', share: 15.5 },
  { item: 'Semiconductor machinery & chips', share: 9.8 },
  { item: 'General machinery', share: 8.6 },
  { item: 'Electrical machinery', share: 8.1 },
  { item: 'Iron & steel', share: 5.2 },
];
export const tradeNote = '2024: exports ¥107.1tr, imports ¥112.5tr — a deficit of ¥5.3tr, the fourth straight yearly deficit. Source: Ministry of Finance, trade statistics, 2024.';

// Unemployment and CPI, annual averages (Statistics Bureau).
export const labourTrend = [
  { year: 2020, unemployment: 2.8, cpi: 0.0 },
  { year: 2021, unemployment: 2.8, cpi: -0.2 },
  { year: 2022, unemployment: 2.6, cpi: 2.5 },
  { year: 2023, unemployment: 2.6, cpi: 3.3 },
  { year: 2024, unemployment: 2.5, cpi: 2.7 },
];

// Prefectures: population (millions, 1 Oct 2024 estimates), area (km²), density computed.
export const prefectures = [
  { name: 'Tokyo', pop: 14.18, area: 2194 },
  { name: 'Kanagawa', pop: 9.24, area: 2416 },
  { name: 'Osaka', pop: 8.81, area: 1905 },
  { name: 'Aichi', pop: 7.51, area: 5173 },
  { name: 'Saitama', pop: 7.34, area: 3798 },
  { name: 'Chiba', pop: 6.28, area: 5158 },
  { name: 'Hyogo', pop: 5.45, area: 8401 },
  { name: 'Fukuoka', pop: 5.13, area: 4987 },
  { name: 'Hokkaido', pop: 5.06, area: 83424 },
  { name: 'Shizuoka', pop: 3.55, area: 7777 },
  { name: 'Ibaraki', pop: 2.86, area: 6097 },
  { name: 'Hiroshima', pop: 2.76, area: 8479 },
  { name: 'Kyoto', pop: 2.55, area: 4612 },
  { name: 'Miyagi', pop: 2.27, area: 7282 },
  { name: 'Niigata', pop: 2.16, area: 12584 },
  { name: 'Tottori', pop: 0.54, area: 3507 },
];
export const prefectureNote = 'Population: Statistics Bureau of Japan, population estimates, 1 October 2024. Area: Geospatial Information Authority of Japan. Density is people per km², computed from the two. Tottori is the least populous prefecture; Hokkaido is the largest by area.';

// The year in numbers: 2024 in brief. Every item below restates a figure
// already in this file, with its source, so nothing here needs a separate
// news lookup.
export const yearInBrief = [
  { date: '2024', title: 'Population fell by 550,000', body: 'Total population 123.80 million on 1 October 2024, down 0.44% on the year — the 14th straight yearly fall. Source: Statistics Bureau of Japan.' },
  { date: '2024', title: 'A record-low 720,988 babies were born', body: 'Births fell below 730,000 for the first time, and the fertility rate dropped to 1.15. Source: Ministry of Health, Labour and Welfare.' },
  { date: '2024', title: 'Prices rose 2.7% while growth stalled', body: 'Consumer prices rose 2.7% and real GDP shrank 0.1% — the first contraction since 2020. Sources: Statistics Bureau; Cabinet Office.' },
  { date: '2024', title: 'A fourth straight trade deficit', body: 'Exports ¥107.1 trillion against imports of ¥112.5 trillion, a deficit of ¥5.3 trillion. Source: Ministry of Finance.' },
];

// Sources page: every source the site cites, with what it is used for.
export const sources = [
  { source: 'Statistics Bureau of Japan, population estimates', used: 'Total population, age structure, prefecture populations, unemployment, CPI', url: 'stat.go.jp' },
  { source: 'Statistics Bureau of Japan, Population Census', used: 'Census-year population totals (2000, 2010, 2015, 2020)', url: 'stat.go.jp' },
  { source: 'Cabinet Office, national accounts', used: 'Nominal GDP in yen and real GDP growth by year', url: 'cao.go.jp' },
  { source: 'IMF World Economic Outlook, October 2025', used: 'GDP in US dollars, GDP per person, public debt ratio', url: 'imf.org' },
  { source: 'Ministry of Health, Labour and Welfare', used: 'Life expectancy, fertility rate, number of births', url: 'mhlw.go.jp' },
  { source: 'United Nations, World Population Prospects 2024', used: 'Median age', url: 'population.un.org' },
  { source: 'Ministry of Finance, trade statistics', used: 'Exports, imports and the trade balance', url: 'customs.go.jp' },
  { source: 'Geospatial Information Authority of Japan', used: 'Prefecture areas', url: 'gsi.go.jp' },
  { source: 'World Bank, World Development Indicators', used: 'Life expectancy cross-check', url: 'data.worldbank.org' },
];
