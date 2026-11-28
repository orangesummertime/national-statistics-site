// Small SVG chart helpers. No libraries: every chart is drawn from the
// site's own data, so the first load stays tiny and nothing is fetched.

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

function niceMax(max) {
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil(max / step) * step;
}

// Vertical bars with value labels. `points` is [{label, value, colour?}].
export function barChart(points, opts = {}) {
  const width = opts.width ?? 640;
  const height = opts.height ?? 300;
  const pad = { top: 24, right: 12, bottom: 30, left: 54 };
  const max = niceMax(Math.max(...points.map((p) => p.value)) * 1.08);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const slot = plotW / points.length;
  const barW = Math.min(46, slot * 0.62);
  let s = svgOpen(width, height, opts.label ?? 'Bar chart');
  s += `<line x1="${pad.left}" y1="${pad.top + plotH}" x2="${width - pad.right}" y2="${pad.top + plotH}" stroke="#94a3b8" stroke-width="1"/>`;
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const y = pad.top + plotH - (v / max) * plotH;
    s += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtAxis(v)}</text>`;
  }
  points.forEach((p, i) => {
    const h = (p.value / max) * plotH;
    const x = pad.left + i * slot + (slot - barW) / 2;
    const y = pad.top + plotH - h;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${p.colour ?? '#1f4e79'}"><title>${p.label}: ${p.display ?? p.value}</title></rect>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">${p.display ?? p.value}</text>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${pad.top + plotH + 18}" text-anchor="middle" font-size="11" fill="#64748b">${p.label}</text>`;
  });
  s += '</svg>';
  return s;
}

function fmtAxis(v) {
  if (v >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k';
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// A line chart with dots. `series` is [{label, colour, points: [{x, y}]}]
// sharing one x axis (years). `formatY` formats the y values.
export function lineChart(series, opts = {}) {
  const width = opts.width ?? 640;
  const height = opts.height ?? 300;
  const pad = { top: 24, right: 16, bottom: 30, left: 54 };
  const xs = series[0].points.map((p) => p.x);
  const allY = series.flatMap((s) => s.points.map((p) => p.y));
  const min = opts.minY ?? Math.min(0, ...allY);
  const max = niceMax(Math.max(...allY) * 1.08);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const xAt = (i) => pad.left + (i / (xs.length - 1)) * plotW;
  const yAt = (v) => pad.top + plotH - ((v - min) / (max - min)) * plotH;
  let s = svgOpen(width, height, opts.label ?? 'Line chart');
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) / 4) * g;
    const y = yAt(v);
    s += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${(opts.formatY ?? fmtAxis)(v)}</text>`;
  }
  xs.forEach((x, i) => {
    s += `<text x="${xAt(i).toFixed(1)}" y="${pad.top + plotH + 18}" text-anchor="middle" font-size="11" fill="#64748b">${x}</text>`;
  });
  series.forEach((ser) => {
    const d = ser.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
    s += `<path d="${d}" fill="none" stroke="${ser.colour}" stroke-width="2.5" stroke-linejoin="round"/>`;
    ser.points.forEach((p, i) => {
      s += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="3.5" fill="${ser.colour}"><title>${ser.label} ${p.x}: ${(opts.formatY ?? fmtAxis)(p.y)}</title></circle>`;
    });
  });
  s += '</svg>';
  return s;
}

// Grouped bars: one cluster per year, one bar per group.
export function groupedBars(years, groups, opts = {}) {
  const width = opts.width ?? 640;
  const height = opts.height ?? 300;
  const pad = { top: 24, right: 12, bottom: 30, left: 54 };
  const max = niceMax(Math.max(...years.flatMap((y) => groups.map((g) => y[g.key]))) * 1.08);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const slot = plotW / years.length;
  const barW = Math.min(30, (slot * 0.7) / groups.length);
  let s = svgOpen(width, height, opts.label ?? 'Grouped bar chart');
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const y = pad.top + plotH - (v / max) * plotH;
    s += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtAxis(v)}</text>`;
  }
  years.forEach((y, i) => {
    const clusterW = barW * groups.length;
    const x0 = pad.left + i * slot + (slot - clusterW) / 2;
    groups.forEach((g, j) => {
      const v = y[g.key];
      const h = (v / max) * plotH;
      const x = x0 + j * barW;
      s += `<rect x="${x.toFixed(1)}" y="${(pad.top + plotH - h).toFixed(1)}" width="${(barW - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${g.colour}"><title>${y.year} ${g.label}: ${v.toFixed(1)}m</title></rect>`;
      s += `<text x="${(x + (barW - 2) / 2).toFixed(1)}" y="${(pad.top + plotH - h - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">${v.toFixed(1)}m</text>`;
    });
    s += `<text x="${(pad.left + i * slot + slot / 2).toFixed(1)}" y="${pad.top + plotH + 18}" text-anchor="middle" font-size="11" fill="#64748b">${y.year}</text>`;
  });
  s += '</svg>';
  return s;
}
