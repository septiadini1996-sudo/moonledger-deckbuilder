import{commas}from"../core/small-helpers.js";
export function numbersPanel(run){
const s=run.stats;
const line=(num,what,sub="")=>
`<div class=ledger-line><span class=ledger-num>${commas(num)}</span><span class=ledger-what>${what}${sub?`<br><small>${sub}</small>`:""}</span></div>`;
return `<div class="ledger-panel paper"><h3>THE LEDGER</h3>
${line(s.roomsWalked,"ROOMS WALKED OF 48",`${commas(s.goldEarned)} GOLD EARNED`)}
${line(run.bossesBeaten.length,"BOSSES BEATEN OF 3",`${s.elitesBeaten} ELITES FELLED`)}
${line(s.fightsWon,"FIGHTS WON",`${s.theftsFoiled} THEFTS FOILED`)}
${line(s.felled,"ENEMIES FELLED",`${s.pushedPast} PUSHED PAST PHASE 6`)}
${line(s.damageDealt,"DAMAGE DEALT",`${commas(s.waneDamage)} BY WANE`)}
${line(s.eclipses,"ECLIPSES TRIGGERED",`${commas(s.eclipseDamage)} ECLIPSE DAMAGE`)}
${line(s.phasesTurned,"PHASES TURNED",`${commas(s.cardsPlayed)} CARDS PLAYED`)}
${line(run.hp,`HP LEFT OF ${run.maxHp}`,`${commas(s.hpTaken)} TAKEN`)}
</div>`}
