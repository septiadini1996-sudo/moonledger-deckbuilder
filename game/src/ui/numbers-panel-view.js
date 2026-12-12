// Numbers panel: the ledger in giant figures.
import { commas } from "../core/small-helpers.js";

export function numbersPanel(run) {
  const s = run.stats;
  const line = (num, what) =>
    `<div class="ledger-line"><span class="ledger-num">${commas(num)}</span><span class="ledger-what">${what}</span></div>`;
  return `<div class="ledger-panel paper"><h3>THE LEDGER</h3>
    ${line(s.roomsWalked, "ROOMS WALKED")}
    ${line(run.bossesBeaten.length, "BOSSES BEATEN")}
    ${line(s.fightsWon, "FIGHTS WON")}
    ${line(s.felled, "ENEMIES FELLED")}
    ${line(s.pushedPast, "HITS PUSHED PAST PHASE 6")}
    ${line(s.damageDealt, "DAMAGE DEALT")}
    ${line(s.phasesTurned, "PHASES TURNED")}
    ${line(run.hp, `HP LEFT OF ${run.maxHp}`)}
  </div>`;
}
