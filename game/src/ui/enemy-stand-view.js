import{mark}from"../art/room-icons.js";
import{intentClass,intentLabel}from"../engine/enemy-intents.js";
import{figureFor}from"../art/figure-registry.js";
import{esc}from"../core/small-helpers.js";
const INTENT_MARK={steal:"hand",ward:"shield",buff:"moon",strike:"swords"};
const SIZE={bear:1.14,stag:1.11,boar:1.08,wolf:1.03,owl:.98,
fox:.94,crow:.9,moth:.85,bat:.82,toad:.92,mole:.88,lynx:1.02};
export function enemyStandView(run,enemy,index,targeted,leftPx=0){
const pct=Math.max(0,Math.round(enemy.hp/enemy.maxHp*100));
// Ghost segment: HP just lost stays pale in the bar a moment.
const before=Math.max(enemy.hp,enemy.prevHp??enemy.hp);
const ghostPct=Math.max(0,Math.round(before/enemy.maxHp*100));
const ticks=Math.max(0,6-run.combat.phase);
const wane=enemy.wane>0
?`<div class=wane-line>${mark("moon",15)} WANE ${enemy.wane}×${ticks}=${enemy.wane*ticks} · BURST ${enemy.wane*2}</div>`
:`<div style=min-height:21px>&nbsp;</div>`;
const ward=enemy.ward>0?` · ${mark("shield",14)}${enemy.ward}`:"";
const hp=before>enemy.hp?`${before}→${enemy.hp}`:enemy.hp;
const size=(SIZE[enemy.art]??1)*(enemy.isBoss?1.22:enemy.elite?1.1:1);
const deadStyle=enemy.dead?";opacity:.35;filter:grayscale(1)":"";
const chip=enemy.dead?"FELLED"
:`${mark(INTENT_MARK[enemy.intent.kind]||"moon",16)} ${esc(intentLabel(enemy))}`;
return `<button type=button class="enemy-stand${enemy.dead?" dead":""}${targeted?" targeted":""}"
style="left:${leftPx}px;background:none;border:none;color:inherit;font:inherit;cursor:pointer${deadStyle}"
data-action=target data-index=${index} ${enemy.dead?"disabled":""}
aria-label="${esc(enemy.name)}, ${enemy.hp} of ${enemy.maxHp} HP, ${esc(intentLabel(enemy))}">
<span class="intent-chip ${intentClass(enemy)}">${chip}</span>
<div class=figure style="transform:scale(${size});transform-origin:50% 100%">${figureFor(enemy.art,enemy.hue,{boss:enemy.isBoss,label:enemy.name})}</div>
<div class=name-plate>${esc(enemy.name)}<span class=role-tag>${esc(enemy.role)}</span></div>
<div class=hp-bar><div class=hp-ghost style=width:${ghostPct}%></div><div class=hp-fill style=width:${pct}%></div><div class=hp-text>${hp}/${enemy.maxHp}${ward}</div></div>${wane}</button>`}
