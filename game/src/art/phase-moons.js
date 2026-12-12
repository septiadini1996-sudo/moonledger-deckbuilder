const BURST_TONES = {
  gold: ["#d96b3f", "#f2a541", "#fff6dd"],
  ward: ["#2e7d6b", "#7fc98a", "#f6ead2"],
  wane: ["#623d78", "#a678c9", "#f3e8ff"] };
function starOutline(cx, cy, radius, waist) {
  const points = [];
  for (let step = 0; step < 24; step += 1) {
    const angle = Math.PI * step / 12 - Math.PI / 2;
    const reach = step % 2 === 0 ? radius : radius * waist;
    points.push(`${(cx + Math.cos(angle) * reach).toFixed(1)},`
      + `${(cy + Math.sin(angle) * reach).toFixed(1)}`);
  }
  return points.join(" ");
}
export function eclipseBurst(cx, cy, radius, tone = "gold") {
  const [outer, inner, core] = BURST_TONES[tone] || BURST_TONES.gold;
  const sparks = [0.9, 2.4, 3.9, 5.4].map((a) =>
    `<circle cx="${(cx + Math.cos(a) * radius * 1.08).toFixed(1)}" `
    + `cy="${(cy + Math.sin(a) * radius * 1.08).toFixed(1)}" `
    + `r="${(radius * .07).toFixed(1)}" fill="${inner}"/>`).join("");
  return `<polygon points="${starOutline(cx, cy, radius, .52)}" fill="${outer}" opacity=".92"/>`
    + `<polygon points="${starOutline(cx, cy, radius * .7, .58)}" fill="${inner}"/>`
    + `<circle cx="${cx}" cy="${cy}" r="${(radius * .34).toFixed(1)}" fill="${core}"/>`
    + sparks;
}
export function burstBadge(size = 120, tone = "gold") {
  return `<svg class="burst-badge" width="${size}" height="${size}" `
    + `viewBox="-60 -60 120 120" aria-hidden="true">${eclipseBurst(0, 0, 50, tone)}</svg>`;
}
