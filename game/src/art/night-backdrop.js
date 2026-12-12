// Night gallery: arched moon windows, pillars, lanterns, plank floor.
export function nightBackdrop(seed = 7) {
  let stars = "", x = seed * 137 % 997, arches = "", pillars = "", lanterns = "", planks = "";
  for (let i = 0; i < 60; i++) {
    x = (x * 48271) % 2147483647;
    stars += `<circle cx="${x % 1024}" cy="${(x >> 4) % 300}" r="${1 + (x % 3) * .7}" fill="#f6ead2" opacity="${.3 + (x % 60) / 110}"/>`;
  }
  for (let i = 0; i < 5; i++) {
    const a = 66 + i * 196;
    arches += `<path d="M${a} 430 L${a} 150 Q${a + 62} 62 ${a + 124} 150 L${a + 124} 430 Z" fill="#0b3242" stroke="#c9a24d" stroke-width="3"/>
    <path d="M${a + 12} 430 L${a + 12} 156 Q${a + 62} 80 ${a + 112} 156 L${a + 112} 430 Z" fill="#082633"/>
    <path d="M${a + 62} 92 L${a + 62} 430 M${a + 12} 250 L${a + 112} 250 M${a + 12} 345 L${a + 112} 345" stroke="#c9a24d" stroke-width="2" opacity=".55"/>`;
    pillars += `<rect x="${a + 138}" y="96" width="26" height="340" fill="#0d3d4c" stroke="#06222b" stroke-width="3"/>
    <rect x="${a + 132}" y="86" width="38" height="16" rx="3" fill="#14586e"/><rect x="${a + 132}" y="428" width="38" height="16" rx="3" fill="#14586e"/>`;
  }
  for (const lx of [217, 413, 609, 805]) lanterns += `<circle cx="${lx}" cy="118" r="40" fill="url(#lampglow)"/>
  <path d="M${lx - 9} 104 L${lx + 9} 104 L${lx + 6} 130 L${lx - 6} 130 Z" fill="#f7d98a" stroke="#6e4c12" stroke-width="2"/><circle cx="${lx}" cy="117" r="5" fill="#fff3cf"/>`;
  for (let i = -6; i <= 6; i++)
    planks += `<line x1="${512 + i * 42}" y1="444" x2="${512 + i * 128}" y2="640" stroke="#120a05" stroke-width="3" opacity=".65"/>`;
  for (const py of [468, 502, 546, 600])
    planks += `<line x1="0" y1="${py}" x2="1024" y2="${py}" stroke="#120a05" stroke-width="2" opacity=".5"/>`;
  return `<svg class="backdrop" viewBox="0 0 1024 640" preserveAspectRatio="none" aria-hidden="true">
  <defs><radialGradient id="moonglow"><stop offset="0%" stop-color="#f6ead2" stop-opacity=".6"/><stop offset="100%" stop-color="#f6ead2" stop-opacity="0"/></radialGradient>
  <radialGradient id="lampglow"><stop offset="0%" stop-color="#f7d98a" stop-opacity=".5"/><stop offset="100%" stop-color="#f7d98a" stop-opacity="0"/></radialGradient>
  <linearGradient id="floorwarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4a2f16"/><stop offset="100%" stop-color="#1c1109"/></linearGradient></defs>
  ${stars}${arches}<circle cx="886" cy="128" r="118" fill="url(#moonglow)"/><circle cx="886" cy="128" r="52" fill="#f6ead2"/>
  <circle cx="868" cy="112" r="10" fill="#e2d2ac"/><circle cx="904" cy="144" r="7" fill="#e2d2ac"/>${pillars}
  <rect x="0" y="444" width="1024" height="196" fill="url(#floorwarm)"/>
  <ellipse cx="512" cy="540" rx="470" ry="86" fill="#e8b64c" opacity=".09"/>
  <path d="M330 640 L442 452 L582 452 L694 640 Z" fill="#5d2430" opacity=".72"/>
  <path d="M366 640 L462 452 L562 452 L658 640 Z" fill="#74303d" opacity=".8"/>${planks}${lanterns}</svg>`;
}
