// Figure frame: ground shadow, moon halo and boss crown for any beast.
export function figureSvg(inner, { boss = false, label = "" } = {}) {
  const crown = boss
    ? `<path d="M52 26 L64 8 L80 24 L96 8 L108 26 L104 38 L56 38 Z"
         fill="#e8b64c" stroke="#6e4c12" stroke-width="3"/>`
    : "";
  const halo = boss
    ? `<circle cx="80" cy="78" r="66" fill="none" stroke="#e8b64c"
         stroke-width="3" stroke-dasharray="7 9" opacity="0.75"/>`
    : "";
  return `<svg viewBox="0 0 160 170" width="100%" role="img" aria-label="${label}">
    ${halo}
    <ellipse cx="80" cy="156" rx="52" ry="10" fill="rgba(0,0,0,.45)"/>
    ${inner}
    ${crown}
  </svg>`;
}

export function eyes(x1, x2, y, r = 4.5) {
  return `<circle cx="${x1}" cy="${y}" r="${r}" fill="#1c1109"/>
    <circle cx="${x2}" cy="${y}" r="${r}" fill="#1c1109"/>
    <circle cx="${x1 + 1.5}" cy="${y - 1.5}" r="${r * 0.38}" fill="#fff6dd"/>
    <circle cx="${x2 + 1.5}" cy="${y - 1.5}" r="${r * 0.38}" fill="#fff6dd"/>`;
}
