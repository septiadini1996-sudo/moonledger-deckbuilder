import { eyes, fur } from "./figure-frame.js";
export function keeperNightFigure() {
  return `<path d="M59 144h16v17H59zM85 144h16v17H85z" fill="#4a5468"/>
<path d="M52 76 Q80 64 108 76 L115 146 L45 146Z" fill="#14586e" stroke="#082a36"/>
<path d="M52 76 L47 146 L66 146 L62 82Z" fill="#0c3a4a"/><path d="M104 78 L115 146 L100 146 L96 84Z" fill="#1f748e"/>
<path d="M68 74 L80 146 L92 74 Q80 68 68 74Z" fill="#f0e2c4"/><path d="M80 78 L74 96 L80 116 L86 96Z" fill="#a83a2a"/>
<path d="M62 74 L80 92 L72 108 L58 84Z M98 74 L80 92 L88 108 L102 84Z" fill="#0e4356"/>
${fur("M60 96 Q64 116 62 140 M100 96 Q96 116 98 140", "#082a36", 2.2, .5)}
<path d="M54 122 L106 122 L108 134 L52 134Z" fill="#33200f"/>
<rect x="73" y="121" width="14" height="14" fill="none" stroke="#e8b64c" stroke-width="3"/>
<rect x="106" y="102" width="34" height="44" rx="4" fill="#6e3a1d" stroke="#2e1c0e" stroke-width="3" transform="rotate(7 123 124)"/>
<text x="124" y="132" text-anchor="middle" font-size="18" fill="#e8b64c" transform="rotate(7 123 124)">◐</text>
<path d="M104 80 Q126 94 122 118" stroke="#14586e" stroke-width="13" fill="none"/>
<circle cx="121" cy="120" r="6" fill="#d9a06f" stroke="#5a3418" stroke-width="2.4"/>
<path d="M56 80 Q34 96 38 124" stroke="#124c60" stroke-width="13" fill="none"/>
<circle cx="38" cy="144" r="8" fill="none" stroke="#e8b64c" stroke-width="4.5"/>
<path d="M38 152 L38 166 M38 159 L48 159" stroke="#e8b64c" stroke-width="4.5"/>
<path d="M57 40 Q57 66 68 74 Q80 80 92 74 Q103 66 103 40 Q103 22 80 22 Q57 22 57 40Z" fill="#e3ac7c" stroke="#5a3418" stroke-width="3.5"/>
<path d="M57 38 Q58 62 66 72 Q58 58 60 36Z" fill="#c98f5f"/><path d="M96 28 Q104 44 98 64 Q102 42 92 30Z" fill="#f0c294"/>
<path d="M80 50 L77 60 Q80 63 84 60" stroke="#a86a3c" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M70 68 Q80 72 90 68" stroke="#7a4a24" stroke-width="2.8" fill="none" stroke-linecap="round"/>
<path d="M64 74 Q80 82 96 74 L94 84 Q80 90 66 84Z" fill="#7a2e3a"/>
<path d="M54 36 Q52 10 80 8 Q108 10 106 36 Q94 24 80 25 Q66 24 54 36Z" fill="#2e3440"/>
<path d="M44 26 Q80 4 116 26 L110 38 Q80 20 50 38Z" fill="#14586e" stroke="#082a36" stroke-width="3"/>
<circle cx="80" cy="15" r="8.5" fill="#e8b64c" stroke="#6e4c12" stroke-width="2.6"/>
${eyes(69, 91, 46, 3.6)}
<path d="M62 38 Q69 35 76 38 M84 38 Q91 35 98 38" stroke="#4a2c14" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M55 159h23q6 1 6 9H51q0-9 4-9zM82 159h23q4 0 4 9H78q0-8 4-9z" fill="#241708"/>
<path d="M51 168h33M78 168h31" stroke="#e8b64c" stroke-width="2.4"/>`;
}
