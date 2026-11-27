// charts.js — the site's charts, drawn as plain inline SVG so they need
// no library and no network. A donut for spending by category, and a bar
// chart for the six-month trend.

/** Donut of spending by category. slices: [{label, value, color}]. */
export function donut(slices, size = 220) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  const r = 78;
  const cx = size / 2;
  const cy = size / 2;
  let angle = -Math.PI / 2;
  let paths = '';
  for (const s of slices) {
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    if (frac <= 0) continue;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    paths += `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${s.color}"/>`;
  }
  const hole = `<circle cx="${cx}" cy="${cy}" r="46" fill="#fff"/>`;
  const label = `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#0a3a37">Spent</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="17" font-weight="800" fill="#0a3a37">$${Math.round(total).toLocaleString('en-US')}</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category">${paths}${hole}${label}</svg>`;
}

/** Vertical bars for a monthly trend. points: [{month, spent}]. */
export function trendBars(points) {
  const max = Math.max(...points.map((p) => p.spent), 1);
  const cols = points
    .map((p, i) => {
      const h = Math.max(2, Math.round((p.spent / max) * 150));
      const cls = i === points.length - 1 ? 'bar amber' : 'bar';
      return `<div class="bar-col"><span class="val">$${p.spent.toLocaleString('en-US')}</span>` +
        `<div class="${cls}" style="height:${h}px"></div><span class="lbl">${p.month}</span></div>`;
    })
    .join('');
  return `<div class="bar-chart">${cols}</div>`;
}
