import{makeRng,seedCode}from"../core/seeded-rng.js"
import{KEEPERS}from"../depth/keepers-three-of-them.js"
import{generateMap}from"./map-generation.js"
import{gainCharm}from"./gain-a-charm.js"
export function newRun({keeperId="night-keeper",eclipse=0,seed="MOON",runNumber=1}={}){
const keeper=KEEPERS.find(entry=>entry.id===keeperId)??KEEPERS[0]
const rng=makeRng([seed,keeperId,eclipse].join("-"))
const tally=Object.fromEntries(("roomsWalked fightsWon elitesBeaten felled "+
"pushedPast damageDealt waneDamage phasesTurned cardsPlayed hpTaken "+
"goldEarned theftsFoiled eclipses eclipseDamage").split(" ").map(k=>[k,0]))
const bk={seed,runNumber,keeper,eclipse,rng,stats:tally,
seedCode:seedCode(makeRng(seed)),floor:1,col:-1,row:1,room:0,
hp:keeper.hp,maxHp:keeper.hp,gold:keeper.gold,deck:keeper.deck.slice(),
charms:[],tonics:["tonic-first-0"],map:generateMap(rng,eclipse),path:[],
bossesBeaten:[],screen:"map",combat:null,reward:null,shop:null,
event:null,message:"",over:false,won:false}
gainCharm(bk,keeper.charm);bk.hp=bk.maxHp;return bk}
export const currentRoomNumber=bk=>(bk.floor-1)*16+bk.col+1
export function heal(bk,amount){
const was=bk.hp;bk.hp=Math.min(bk.maxHp,was+amount);return bk.hp-was}
export function gainGold(bk,amount){
bk.gold+=amount;if(amount>0)bk.stats.goldEarned+=amount}
