import{CATALOGUE}from"../depth/catalogue-counts.js"
import{botRun}from"./bot-plays-the-run.js"
import{newRun}from"./run-state.js"
import{stageCoverCombat}from"../shots/stage-cover-combat.js"
import{planBannerText,projectTurn}from"./plan-banner.js"
export function runSelftest(){
const checks=[],verify=(name,ok)=>checks.push({name,ok:!!ok})
for(const[kind,count]of Object.entries({cards:240,forms:960,charms:96,
charmForms:192,enemies:72,enemyForms:144,bosses:9,bossForms:54,
events:48,eventForms:96,tonics:24,eclipses:20,keepers:3,rooms:48}))
verify(count+" "+kind,CATALOGUE[kind]===count)
const fresh=newRun({seed:"SELFTEST"})
verify("48 rooms",fresh.map.reduce((s,f)=>s+f.columns.length,0)===48)
verify("boss ends floors",fresh.map.every(f=>f.columns[15][0].type==="boss"))
const first=botRun("MOON"),second=botRun("MOON")
verify("seed replay",first.won===second.won&&first.hp===second.hp
&&first.stats.damageDealt===second.stats.damageDealt
&&first.deck.length===second.deck.length)
verify("bot wins, eclipse",first.won&&first.room===48
&&first.stats.eclipses>0&&first.stats.eclipseDamage>0)
const others=["WARD","PHASE","WANE","NIGHT","K4T9"].map(seed=>botRun(seed))
verify("bot loses, gold ok",
others.some(bk=>!bk.won)&&others.every(bk=>Number.isFinite(bk.gold)))
const cover=stageCoverCombat(),look=projectTurn(cover)
verify("cover take 6 burst 4",look.take===6&&look.eclipse.in===5
&&look.eclipse.burst===4&&look.eclipse.ward===0)
verify("theft foiled",planBannerText(cover).includes("theft foiled"))
const piles=cover.combat
verify("piles sum",piles.drawPile.length+piles.hand.length
+piles.discard.length+1===cover.deck.length)
const failed=checks.filter(entry=>!entry.ok)
return{checks,passed:checks.length-failed.length,failed}}
