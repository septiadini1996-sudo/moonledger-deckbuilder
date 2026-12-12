// Night backdrop: big moon, rooftops, lit windows, drifting stars.
export function nightBackdrop(seed = 7) {
  let stars = "";
  let x = seed * 137 % 997;
  for (let i = 0; i < 70; i++) {
    x = (x * 48271) % 2147483647;
    const sx = x % 1024;
    const sy = (x >> 4) % 330;
    const r = 1 + (x % 3) * 0.7;
    stars += `<circle class="star" cx="${sx}" cy="${sy}" r="${r}" fill="#f6ead2" opacity="${0.35 + (x % 60) / 100}"/>`;
  }
  let windows = "";
  for (let i = 0; i < 26; i++) {
    const wx = 30 + i * 39;
    const wy = 552 + ((i * 37) % 58);
    windows += `<rect x="${wx}" y="${wy}" width="10" height="13" fill="#e8b64c" opacity="${0.35 + (i % 5) / 12}"/>`;
  }
  return `<svg class="backdrop" viewBox="0 0 1024 640" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <radialGradient id="moonglow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#f6ead2" stop-opacity=".55"/>
        <stop offset="100%" stop-color="#f6ead2" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${stars}
    <circle cx="886" cy="100" r="126" fill="url(#moonglow)"/>
    <circle cx="886" cy="100" r="60" fill="#f6ead2"/>
    <circle cx="866" cy="82" r="11" fill="#e2d2ac"/>
    <circle cx="906" cy="118" r="8" fill="#e2d2ac"/>
    <circle cx="892" cy="70" r="6" fill="#e2d2ac"/>
    <path d="M0 470 L90 420 L180 470 L270 414 L370 470 L470 428 L580 470 L680 418 L790 470 L890 424 L1024 470 L1024 640 L0 640 Z" fill="#0a2230"/>
    <path d="M0 530 L140 492 L300 530 L460 496 L640 530 L810 498 L1024 530 L1024 640 L0 640 Z" fill="#061722"/>
    ${windows}
  </svg>`;
}
