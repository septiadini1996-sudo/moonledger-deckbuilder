import{figureFor}from"../art/figure-registry.js";
import{cardById}from"../depth/catalogue-of-240-cards.js";
import{CHARM_BY_ID}from"../depth/catalogue-of-96-charms.js";
import{cardIcon,charmMark}from"./card-view.js";
import{burstBadge}from"../art/phase-moons.js";
export function bossesPanel(run){
const bosses=run.map.map(floorMap=>{
const boss=floorMap.boss;
return `<div class=boss-cell><span class=boss-burst>${burstBadge(104,"gold")}</span><div style="width:44px;margin:0 auto;border-bottom:3px solid #c9a24d99;position:relative">${figureFor(boss.art,boss.hue,{boss:true,label:boss.name})}</div>
<div class=boss-name>${boss.name}</div>
${run.bossesBeaten.includes(boss.id)?'<span class=beaten-tag>BEATEN</span>':""}</div>`}).join("");
const deck=run.deck.map(id=>{
const card=cardById(id);
return `<span class="mini-card fam-${card.family.toLowerCase()}" title="${card.name}"${card.upgraded?' style="border-color:#c9962a;box-shadow:0 0 7px #e8b64c"':""}>${cardIcon(card.family,20)}<i class="mini-cost c${Math.min(card.cost,4)}">${card.cost}</i><b>${card.amount}</b></span>`}).join("");
const charms=run.charms.map(id=>charmMark(CHARM_BY_ID.get(id),19)).join("");
return `<div class="ledger-panel paper"><h3>THE BOSSES · ${run.bossesBeaten.length} OF 3 BEATEN</h3><div class=boss-row>${bosses}</div>
<h3 style="margin-top:8px;white-space:nowrap">THE DECK · ${run.deck.length} CARDS · ${run.charms.length} CHARMS</h3>
<div class=deck-grid>${deck}</div><div style="font-size:19px;margin-top:6px">${charms}</div></div>`}
