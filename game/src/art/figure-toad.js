import { eyes, fur, torso, skull } from "./figure-frame.js";
export function toadFigure(hue = "#4d7a3a") {
  const s = `stroke="#223c16"`;
  return `<path d="M50 116Q24 128 30 156Q44 164 54 150Z M110 116Q136 128 130 156Q116 164 106 150Z" fill="${hue}" ${s}/>
${torso(hue, "#385c28", "#6e9a4e", "#cfe0a8", "#223c16")}
<circle cx="57" cy="42" r="13" fill="${hue}" ${s}/><circle cx="103" cy="42" r="13" fill="${hue}" ${s}/>
${skull(hue, "#385c28", "#6e9a4e", "#223c16")}
<ellipse cx="80" cy="78" rx="19" ry="12" fill="#e9d9ae"/>
${eyes(57, 103, 41, 4.6, "#8a6a1c")}
<path d="M48 34Q57 30 66 34M94 34Q103 30 112 34" stroke="#223c16" stroke-width="3.4" fill="none"/>
<path d="M56 72Q80 86 104 72" stroke="#223c16" stroke-width="3.6" fill="none"/>
<circle cx="63" cy="60" r="4.5" fill="#7aa85a"/><circle cx="97" cy="58" r="5.5" fill="#7aa85a"/><circle cx="80" cy="52" r="3.6" fill="#7aa85a"/>
${fur("M62 96Q68 106 66 118M98 96Q92 106 94 118", "#385c28", 2.2, .6)}
<path d="M64 90Q80 97 96 90L94 100Q80 106 66 100Z" fill="#7a2e3a"/>`;
}
