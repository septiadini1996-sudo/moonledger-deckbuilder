// Phase moons: six moons, waxing to full, the schedule made visible.
export function phaseMoonSvg(phase, size = 40) {
  const shadowX = [26, 19, 12, 5, -2, -30][phase - 1];
  const id = `phaseclip-${phase}-${size}`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">
    <defs><clipPath id="${id}"><circle cx="20" cy="20" r="16"/></clipPath></defs>
    <circle cx="20" cy="20" r="16" fill="#f6ead2"/>
    <g clip-path="url(#${id})">
      <circle cx="${20 + shadowX}" cy="20" r="15" fill="#0d2b3a"/>
    </g>
    <circle cx="20" cy="20" r="16" fill="none" stroke="#e8b64c" stroke-width="2"/>
  </svg>`;
}
