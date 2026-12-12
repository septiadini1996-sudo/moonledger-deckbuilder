// Figure frame: layered ground shadow, cream rim light, boss crown.
let uid = 0;
export function figureSvg(inner, { boss = false, label = "" } = {}) {
  const id = `shade${++uid}`;
  const crown = boss
    ? `<path d="M52 26 L64 8 L80 24 L96 8 L108 26 L104 38 L56 38 Z" fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>` : "";
  const halo = boss
    ? `<circle cx="80" cy="78" r="66" fill="none" stroke="#e8b64c" stroke-width="3" stroke-dasharray="7 9" opacity=".75"/>` : "";
  return `<svg viewBox="0 0 160 170" width="100%" role="img" aria-label="${label}">
  <defs><radialGradient id="${id}" cx="68%" cy="18%" r="85%">
  <stop offset="0%" stop-color="#fff3cf" stop-opacity=".34"/>
  <stop offset="45%" stop-color="#fff3cf" stop-opacity="0"/>
  <stop offset="100%" stop-color="#03141c" stop-opacity=".38"/></radialGradient></defs>
  ${halo}
  <ellipse cx="80" cy="158" rx="56" ry="11" fill="rgba(0,0,0,.5)"/>
  <ellipse cx="80" cy="155" rx="40" ry="7" fill="rgba(0,0,0,.45)"/>
  ${inner}
  <ellipse cx="80" cy="86" rx="62" ry="76" fill="url(#${id})" pointer-events="none"/>
  <path d="M122 40 Q140 84 124 126" stroke="#f7d98a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".32"/>
  ${crown}</svg>`;
}

export function eyes(x1, x2, y, r = 4.5) {
  return `<circle cx="${x1}" cy="${y}" r="${r}" fill="#1c1109"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#1c1109"/>
  <circle cx="${x1 + 1.5}" cy="${y - 1.5}" r="${r * .38}" fill="#fff6dd"/><circle cx="${x2 + 1.5}" cy="${y - 1.5}" r="${r * .38}" fill="#fff6dd"/>`;
}
