let uid = 0;
export function figureSvg(inner, { boss = false, label = "" } = {}) {
  const id = `s${++uid}`;
  const crown = boss ? `<path d="M54 24 L66 6 L80 22 L94 6 L106 24 L102 36 L58 36Z" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>` : "";
  const halo = boss ? `<circle cx="80" cy="80" r="68" fill="none" stroke="#e8b64c" stroke-width="3" stroke-dasharray="7 9" opacity=".7"/>` : "";
  return `<svg viewBox="0 0 160 170" width="100%" role="img" aria-label="${label}"><defs>
  <radialGradient id="${id}" cx="72%" cy="12%" r="95%">
  <stop offset="0%" stop-color="#ffe9b8" stop-opacity=".4"/><stop offset="45%" stop-color="#ffe9b8" stop-opacity="0"/>
  <stop offset="100%" stop-color="#02121c" stop-opacity=".3"/></radialGradient></defs>${halo}
  <ellipse cx="80" cy="164" rx="58" ry="7" fill="rgba(0,0,0,.6)"/>
  <ellipse cx="80" cy="162" rx="40" ry="4.5" fill="rgba(0,0,0,.55)"/>${inner}
  <ellipse cx="80" cy="86" rx="92" ry="102" fill="url(#${id})" pointer-events="none"/>
  <path d="M124 36 Q144 84 126 130" stroke="#f7d98a" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".38"/>
  <path d="M36 44 Q22 88 36 128" stroke="#7fc4c9" stroke-width="3" fill="none" stroke-linecap="round" opacity=".2"/>${crown}</svg>`;
}
export function eyes(x1, x2, y, r = 4.5, iris = "#4a2c14") {
  const e = (cx) => `<path d="M${cx - r * 1.5} ${y} Q${cx} ${y - r * 1.15} ${cx + r * 1.5} ${y} Q${cx} ${y + r * .8} ${cx - r * 1.5} ${y}Z" fill="#f6ead2"/>
  <circle cx="${cx}" cy="${y}" r="${r * .78}" fill="${iris}"/><circle cx="${cx}" cy="${y}" r="${r * .42}" fill="#140d06"/>
  <circle cx="${cx + r * .3}" cy="${y - r * .32}" r="${r * .2}" fill="#fff6dd"/>
  <path d="M${cx - r * 1.5} ${y} Q${cx} ${y - r * 1.3} ${cx + r * 1.5} ${y}" stroke="#1c1109" stroke-width="${Math.max(1.6, r * .42)}" fill="none" stroke-linecap="round"/>`;
  return e(x1) + e(x2);
}
export function fur(d, color, w = 2.4, o = .5) {
  return `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${o}"/>`;
}
