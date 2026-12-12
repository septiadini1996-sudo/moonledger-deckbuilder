import{commas}from"../core/small-helpers.js"
export function numbersPanel(bk){
const t=bk.stats
const row=(num,what,sub="")=>"<div class=ledger-line>"+
`<span class=ledger-num>${commas(num)}</span>`+
`<span class=ledger-what>${what}${sub?`<br><small>${sub}</small>`:""}</span></div>`
const rows=[
[t.roomsWalked,"ROOMS WALKED OF 48",`${commas(t.goldEarned)} GOLD EARNED`],
[bk.bossesBeaten.length,"BOSSES BEATEN OF 3",`${t.elitesBeaten} ELITES FELLED`],
[t.fightsWon,"FIGHTS WON",`${t.theftsFoiled} THEFTS FOILED`],
[t.felled,"ENEMIES FELLED",`${t.pushedPast} PUSHED PAST PHASE 6`],
[t.damageDealt,"DAMAGE DEALT",`${commas(t.waneDamage)} BY WANE`],
[t.eclipses,"ECLIPSES TRIGGERED",`${commas(t.eclipseDamage)} ECLIPSE DAMAGE`],
[t.phasesTurned,"PHASES TURNED",`${commas(t.cardsPlayed)} CARDS PLAYED`],
[bk.hp,`HP LEFT OF ${bk.maxHp}`,`${commas(t.hpTaken)} TAKEN`]]
return[`<div class="ledger-panel paper"><h3>THE LEDGER</h3>`,
...rows.map(([num,what,sub])=>row(num,what,sub)),"</div>"].join("\n")}
