// Phase track view: six moons on a rail, strike tags pinned by phase.
import { livingEnemies } from "../engine/damage-and-death.js";

const SHADOW = [78, 58, 38, 18, 0, 0];

export function phaseTrackView(run) {
  const combat = run.combat;
  let cells = "";
  for (let phase = 1; phase <= 6; phase++) {
    const left = ((phase - 0.5) / 6) * 100;
    const tags = livingEnemies(run)
      .filter((e) => !e.intent.resolved && e.intent.phase === phase)
      .map((e) => `<span class="strike-tag ${e.intent.kind}">${
        e.intent.kind === "strike" ? `HIT ${e.intent.amount}` :
        e.intent.kind === "steal" ? `✋ ${e.intent.amount}` :
        e.intent.kind === "ward" ? `🛡 ${e.intent.amount}` :
        e.intent.kind === "buff" ? `🌙 +${e.intent.amount}` : "💤"}</span>`)
      .join(" ");
    const cls = phase < combat.phase ? "phase-moon past" :
      phase === combat.phase + 1 ? "phase-moon next" : "phase-moon";
    const nextTag = phase === combat.phase + 1 ? "NEXT" :
      phase === combat.phase ? "NOW" : "";
    cells += `<div class="${cls}" style="left:${left}%">
      <div class="next-tag">${nextTag}</div>
      <div class="moon-disc">
        <div class="moon-shadow" style="left:-${SHADOW[phase - 1]}%;right:${SHADOW[phase - 1] ? 100 - SHADOW[phase - 1] : 100}%"></div>
        <div class="phase-num">${phase}</div>
      </div>
      <div>${tags}</div>
    </div>`;
  }
  return `<div class="phase-track" aria-label="Phase ${combat.phase} of 6">
    <div class="phase-rail"></div>${cells}</div>`;
}
