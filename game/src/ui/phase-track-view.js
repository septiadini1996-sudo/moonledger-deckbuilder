import { livingEnemies } from "../engine/damage-and-death.js";
import { mark } from "../art/room-icons.js";
const SHADOW = [78, 58, 38, 18, 0, 0];
const TAG = { strike: "HIT", steal: mark("hand", 14), ward: mark("shield", 14), buff: `${mark("moon", 14)} +` };
export function phaseTrackView(run) {
  const combat = run.combat;
  let cells = "";
  for (let phase = 1; phase <= 6; phase++) {
    const tags = livingEnemies(run)
      .filter((e) => !e.intent.resolved && e.intent.phase === phase)
      .map((e) => `<span class="strike-tag ${e.intent.kind}">${TAG[e.intent.kind] ? `${TAG[e.intent.kind]} ${e.intent.amount}` : "WAIT"}</span>`)
      .join(" ");
    const cls = phase < combat.phase ? "phase-moon past"
      : phase === combat.phase + 1 ? "phase-moon next" : "phase-moon";
    const nextTag = phase === combat.phase + 1 ? "NEXT" : phase === combat.phase ? "NOW" : "";
    const sh = SHADOW[phase - 1];
    cells += `<div class="${cls}" style="left:${(phase - .5) / 6 * 100}%">
    <div class="next-tag">${nextTag}</div>
    <div class="moon-disc"><div class="moon-shadow" style="left:-${sh}%;right:${sh ? 100 - sh : 100}%"></div>
    <div class="phase-num">${phase}</div></div><div>${tags}</div></div>`;
  }
  return `<div class="phase-track" aria-label="Phase ${combat.phase} of 6"><div class="phase-rail"></div>${cells}</div>`;
}
