import{commas}from"../core/small-helpers.js"
export function numbersPanel(run){
const t=run.stats
const score=t.roomsWalked*100+run.bossesBeaten.length*1500
+t.damageDealt+t.eclipseDamage+run.charms.length*40
+Math.max(0,run.hp)*20
const grade=score>=12000?"S":score>=10000?"A":"B"
const rows=[
[t.roomsWalked,"ROOMS WALKED OF 48",`${commas(t.goldEarned)} GOLD EARNED`],
[run.bossesBeaten.length,"BOSSES BEATEN OF 3",`${t.elitesBeaten} ELITES FELLED`],
[t.fightsWon,"FIGHTS WON",`${t.theftsFoiled} THEFTS FOILED`],
[t.felled,"ENEMIES FELLED",`${t.pushedPast} PUSHED PAST PHASE 6`],
[t.damageDealt,"DAMAGE DEALT",`${commas(t.waneDamage)} BY WANE`],
[t.eclipses,"ECLIPSES TRIGGERED",`${commas(t.eclipseDamage)} ECLIPSE DAMAGE`],
[t.phasesTurned,"PHASES TURNED",`${commas(t.cardsPlayed)} CARDS · HP ${run.hp}/${run.maxHp}`]]
.map(([num,what,sub])=>`<div class=ledger-line>`+
`<span class=ledger-num>${commas(num)}</span>`+
`<span class=ledger-what>${what}<br><small>${sub}</small></span></div>`)
return`<div class="ledger-panel paper"><h3>THE LEDGER · RUN SCORE</h3>`+
`<div class=score-row><span class=score-num>${commas(score)}</span>`+
`<span class=score-grade>${grade}</span></div>`+
`<div class=score-formula>rooms×100 + bosses×1,500 + damage`+
` + eclipse + charms×40 + HP×20</div>${rows.join("")}</div>`}
