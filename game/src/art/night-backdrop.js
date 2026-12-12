// Backdrop.
export function nightBackdrop(seed = 7) {
  let stars = "", x = seed * 137 % 997, arches = "", pillars = "", lamps = "", grain = "";
  for (let i = 0; i < 60; i++) {
    x = (x * 48271) % 2147483647;
    stars += `<circle cx="${x % 1024}" cy="${(x >> 4) % 300}" r="${1 + (x % 3) * .7}" fill="#f6ead2" opacity="${.3 + (x % 60) / 110}"/>`;
  }
  for (let i = 0; i < 5; i++) {
    const a = 66 + i * 196;
    arches += `<path d="M${a} 356 L${a} 150 Q${a + 62} 62 ${a + 124} 150 L${a + 124} 356 Z" fill="url(#glass)" stroke="#c9a24d" stroke-width="3"/>
    <path d="M${a + 12} 356 L${a + 12} 156 Q${a + 62} 80 ${a + 112} 156 L${a + 112} 356 Z" fill="#082633" opacity=".72"/>
    <path d="M${a + 62} 92 L${a + 62} 356 M${a + 12} 238 L${a + 112} 238 M${a + 12} 306 L${a + 112} 306" stroke="#c9a24d" stroke-width="2" opacity=".55"/>
    <path d="M${a - 4} 120 Q${a + 22} 230 ${a + 4} 316 L${a - 8} 356 L${a - 16} 150 Z M${a + 128} 120 Q${a + 102} 230 ${a + 120} 316 L${a + 132} 356 L${a + 140} 150 Z" fill="#4a1f2b" opacity=".85"/>`;
    pillars += `<rect x="${a + 138}" y="96" width="26" height="260" fill="url(#pillar)" stroke="#06222b" stroke-width="3"/>
    <rect x="${a + 132}" y="86" width="38" height="16" rx="3" fill="#14586e"/><rect x="${a + 132}" y="340" width="38" height="16" rx="3" fill="#14586e"/>`;
  }
  for (const lx of [217, 413, 609, 805]) lamps += `<ellipse cx="${lx}" cy="150" rx="74" ry="104" fill="url(#lampglow)"/>
  <ellipse cx="${lx}" cy="394" rx="96" ry="18" fill="#f7d98a" opacity=".12"/>
  <path d="M${lx - 9} 104 L${lx + 9} 104 L${lx + 6} 130 L${lx - 6} 130 Z" fill="#f7d98a" stroke="#6e4c12" stroke-width="2"/><circle cx="${lx}" cy="117" r="5" fill="#fff3cf"/>`;
  let rails = `<rect x="0" y="330" width="1024" height="9" fill="#0a2e3b"/><rect x="0" y="330" width="1024" height="3" fill="#c9a24d" opacity=".5"/>
  <rect x="0" y="346" width="1024" height="12" fill="#0a2e3b"/><rect x="0" y="346" width="1024" height="3" fill="#c9a24d" opacity=".7"/>`;
  let plants = "";
  for (const px of [120, 512, 904]) plants += `<ellipse cx="${px}" cy="376" rx="30" ry="6" fill="rgba(0,0,0,.5)"/>
  <path d="M${px - 20} 376 L${px + 20} 376 L${px + 13} 344 L${px - 13} 344 Z" fill="#5d3320" stroke="#2e1c0e" stroke-width="3"/>
  <path d="M${px} 346 Q${px - 34} 318 ${px - 44} 292 M${px} 346 Q${px - 12} 310 ${px - 8} 284 M${px} 346 Q${px + 14} 308 ${px + 26} 288 M${px} 346 Q${px + 36} 322 ${px + 46} 300" stroke="#1e5c46" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  let seams = "", veins = "";
  for (let i = -6; i <= 6; i++) {
    seams += `M${512 + i * 42} 358 L${512 + i * 128} 640 `;
    veins += `M${512 + i * 42 + 14} 366 Q${512 + i * 84} 520 ${512 + i * 128 + 26} 636 `;
  }
  grain = `<path d="${seams}M0 392 H1024 M0 430 H1024 M0 478 H1024 M0 540 H1024 M0 600 H1024" stroke="#120a05" stroke-width="3" opacity=".6"/>
  <path d="${veins}" stroke="#6e4a26" stroke-width="2" fill="none" opacity=".4"/>`;
  const st = (o, c, p = 1) => `<stop offset="${o}%" stop-color="${c}" stop-opacity="${p}"/>`;
  const rg = (id, c, p) => `<radialGradient id="${id}">${st(0, c, p)}${st(100, c, 0)}</radialGradient>`;
  const lg = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st(0, a)}${st(100, b)}</linearGradient>`;
  return `<svg class="backdrop" viewBox="0 0 1024 640" preserveAspectRatio="none" aria-hidden="true"><defs>
  ${rg("moonglow", "#f6ead2", .6)}${rg("lampglow", "#f7d98a", .5)}
  ${lg("floorwarm", "#4a2f16", "#1c1109")}${lg("glass", "#155e73", "#0b3242")}
  <linearGradient id="pillar" x1="0" y1="0" x2="1" y2="0">${st(0, "#082a36")}${st(45, "#176077")}${st(100, "#06222b")}</linearGradient>
  <pattern id="wallpaper" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M23 6 L34 23 L23 40 L12 23 Z" fill="none" stroke="#f6ead2" stroke-opacity=".07"/></pattern>
  <radialGradient id="vignette" cx="50%" cy="42%" r="78%">${st(58, "#020c11", 0)}${st(100, "#020c11", .62)}</radialGradient></defs>
  <rect x="0" y="0" width="1024" height="358" fill="url(#wallpaper)"/>${stars}${arches}
  <circle cx="886" cy="128" r="118" fill="url(#moonglow)"/><circle cx="886" cy="128" r="52" fill="#f6ead2"/>
  <circle cx="868" cy="112" r="10" fill="#e2d2ac"/>${pillars}${rails}
  <rect x="0" y="358" width="1024" height="282" fill="url(#floorwarm)"/>
  <ellipse cx="512" cy="520" rx="470" ry="110" fill="#e8b64c" opacity=".09"/>
  <path d="M330 640 L442 368 L582 368 L694 640 Z" fill="#5d2430" opacity=".72"/>
  <path d="M366 640 L462 368 L562 368 L658 640 Z" fill="#74303d" opacity=".8"/>
  <path d="M352 640 L452 368 M672 640 L572 368" stroke="#c9a24d" stroke-width="3" opacity=".55"/>${grain}${plants}${lamps}
  <rect x="0" y="0" width="1024" height="640" fill="url(#vignette)"/></svg>`;
}
