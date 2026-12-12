import{nightBackdrop}from"../art/night-backdrop.js"
import{planBannerText}from"../engine/plan-banner.js"
import{combatTopLeft}from"./combat-top-left.js"
import{roadAheadPanel}from"./road-ahead-panel.js"
import{phaseTrackView}from"./phase-track-view.js"
import{heroStandView}from"./hero-stand-view.js"
import{enemyStandView}from"./enemy-stand-view.js"
import{playingCardView}from"./playing-card-view.js"
import{combatBottomBar}from"./combat-bottom-bar.js"
import{catalogueFooterView}from"./catalogue-footer-view.js"
import{floatersView}from"./floaters-view.js"
export function combatScreen(bk,ui){
const foes=bk.combat.enemies
const spots=[[690],[572,764],[492,654,816]][foes.length-1]??[492,654,816]
const stands=foes.map((foe,i)=>
enemyStandView(bk,foe,i,ui.target===i,spots[i]??500+i*168)).join("")
const banner=planBannerText(bk).replace("PLAN:","<b>PLAN:</b>")
return[`<div class=theatre>${nightBackdrop(bk.room)}${combatTopLeft(bk)}`,
"<div class=stakes-line>Every card you play turns the moon.<br>"+
"Enemies strike on their phase.</div>",
phaseTrackView(bk)+roadAheadPanel(bk),
`<div class=plan-banner>${banner}</div>`,
`<div class=arena>${heroStandView(bk)}${stands}</div>`,
playingCardView(bk)+floatersView(bk)+combatBottomBar(bk,ui.selected),
catalogueFooterView()+"</div>"].join("\n")}
