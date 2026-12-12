import{nightBackdrop}from"../art/night-backdrop.js"
import{figureFor}from"../art/figure-registry.js"
import{KEEPERS}from"../depth/keepers-three-of-them.js"
import{ECLIPSES}from"../depth/eclipses-twenty-deep.js"
import{catalogueFooterView}from"./catalogue-footer-view.js"
import{COIN}from"../art/room-icons.js"
export function menuScreen(ui,ledger){
const keepers=KEEPERS.map((keeper,slot)=>
`<button type=button class="keeper-card paper${ui.keeperId===keeper.id?" chosen":""}" data-action=keeper data-id=${keeper.id}>
<div style="width:82px;margin:0 auto">${figureFor(keeper.art,null,{label:keeper.name})}</div>
<h3><kbd>${slot+1}</kbd> ${keeper.name}</h3><div class=keeper-role>${keeper.role}</div><p>${keeper.blurb}</p>
<div class=keeper-stats>HP ${keeper.hp} · ENERGY ${keeper.energy} · ${COIN} ${keeper.gold} · DECK ${keeper.deck.length}</div></button>`).join("")
const record=ledger?` · Runs ${ledger.runs} · Wins ${ledger.wins}`:""
return[`<div class=theatre>${nightBackdrop(1)}`,
"<div class=menu-title><div class=big-title>MOONLEDGER</div>",
"<div class=menu-stakes>Every card you play turns the moon.<br>Enemies strike on their phase.</div>",
`<div class=how-to style=margin-top:8px>Delay strikes past PHASE 6 and they never land.<br>`,
`Banner keys: 1-9 pick/play · E end turn · Enter start.${record}</div></div>`,
`<div class=keeper-row>${keepers}</div>`,
"<div class=menu-controls><div class=eclipse-picker>ECLIPSE",
`<button type=button data-action=eclipse-down aria-label="Lower eclipse">−</button><b>${ui.eclipse}</b>`,
`<button type=button data-action=eclipse-up aria-label="Raise eclipse">+</button>`,
`<span style=font-weight:400>${ECLIPSES[ui.eclipse].text}</span></div>`,
`<button type=button class=start-run data-action=start><kbd>Enter</kbd> START RUN</button></div>`,
catalogueFooterView()+"</div>"].join("\n")}
