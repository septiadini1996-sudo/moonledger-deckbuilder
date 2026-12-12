let uid = 0;
export function figureSvg(inner, { boss = false, label = "" } = {}) {
  const id = `s${++uid}`;
  const crown = boss ? `<path d="M54 24L66 6L80 22L94 6L106 24L102 36L58 36Z" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>` : "";
  const halo = boss ? `<circle cx="80" cy="80" r="68" fill="none" stroke="#e8b64c" stroke-width="3" stroke-dasharray="7 9" opacity=".7"/>` : "";
  return `<svg viewBox="0 0 160 170" width="100%" stroke-width="4" stroke-linecap="round" role="img" aria-label="${label}"><defs><radialGradient id="${id}" cx="72%" cy="12%" r="95%"><stop offset="0%" stop-color="#ffe9b8" stop-opacity=".4"/><stop offset="45%" stop-color="#ffe9b8" stop-opacity="0"/><stop offset="100%" stop-color="#02121c" stop-opacity=".3"/></radialGradient></defs>${halo}<ellipse cx="80" cy="164" rx="58" ry="7" fill="rgba(0,0,0,.6)"/><ellipse cx="80" cy="162" rx="40" ry="4.5" fill="rgba(0,0,0,.55)"/>${inner}<ellipse cx="80" cy="86" rx="92" ry="102" fill="url(#${id})" pointer-events="none"/><path d="M124 36Q144 84 126 130" stroke="#f7d98a" stroke-width="3.5" fill="none" opacity=".38"/><path d="M36 44Q22 88 36 128" stroke="#7fc4c9" stroke-width="3" fill="none" opacity=".2"/>${crown}</svg>`;
}
export function eyes(x1, x2, y, r = 4.5, iris = "#4a2c14") {
  const e = (cx) => `<path d="M${cx - r * 1.5} ${y}Q${cx} ${y - r * 1.15} ${cx + r * 1.5} ${y}Q${cx} ${y + r * .8} ${cx - r * 1.5} ${y}Z" fill="#f6ead2"/><circle cx="${cx}" cy="${y}" r="${r * .78}" fill="${iris}"/><circle cx="${cx}" cy="${y}" r="${r * .42}" fill="#140d06"/><circle cx="${cx + r * .3}" cy="${y - r * .32}" r="${r * .2}" fill="#fff6dd"/><circle cx="${cx - r * .34}" cy="${y + r * .3}" r="${r * .13}" fill="#fff6dd" opacity=".85"/><path d="M${cx - r * 1.5} ${y}Q${cx} ${y - r * 1.3} ${cx + r * 1.5} ${y}" stroke="#1c1109" stroke-width="${Math.max(1.6, r * .42)}" fill="none"/>`;
  return e(x1) + e(x2);
}
export function fur(d, color, w = 2.4, o = .5) {
  return `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" opacity="${o}"/>`;
}
export function torso(hue, dark, light, belly, ink) {
  const s = `stroke="${ink}"`;
  return `<path d="M52 92Q80 80 108 92L114 152L46 152Z" fill="${hue}" ${s}/><path d="M52 92L48 150L64 150L62 96Z" fill="${dark}"/><path d="M100 90L114 150L98 150L94 96Z" fill="${light}"/><ellipse cx="80" cy="126" rx="19" ry="25" fill="${belly}"/>${fur("M64 106Q70 120 68 136M96 106Q90 120 92 136", dark, 2.2, .55)}<path d="M54 150L50 168L68 168L68 150Z M92 150L92 168L110 168L106 150Z" fill="${dark}" ${s}/>`;
}
export function skull(hue, dark, light, ink) {
  return `<path d="M54 60Q54 34 80 32Q106 34 106 60Q106 84 80 90Q54 84 54 60Z" fill="${hue}" stroke="${ink}"/><path d="M56 48Q58 74 67 84Q56 66 58 46Z" fill="${dark}"/><path d="M100 40Q106 58 100 78Q104 54 93 40Z" fill="${light}"/>`;
}
