import{roomIcon}from"../art/room-icons.js"
import{figureFor}from"../art/figure-registry.js"
export function floorPanelsView(bk){
const panels=bk.map.map(sheet=>{
const here=sheet.floor===bk.floor,done=sheet.floor<bk.floor
const dots=sheet.columns.slice(0,15)
.map((_,index)=>done||(here&&index<=bk.col)?"●":"○").join("")
+roomIcon("boss",17)
const status=done?"BEATEN":here?"YOU ARE HERE":"AHEAD"
const portrait=figureFor(sheet.boss.art,sheet.boss.hue,
{boss:true,label:sheet.boss.name})
return[`<div class="floor-panel dark-panel${here?" here":""}">`,
`<div class=floor-boss>${portrait}</div>`,
`<span class=floor-sub>16 ROOMS</span><div class=floor-name>FLOOR ${sheet.floor}</div>`,
`<div class=floor-note>${sheet.name}</div><div class=floor-dots>${dots}</div>`,
`<div class=floor-note><b>${status}</b> · BOSS: ${sheet.boss.name}</div></div>`
].join("\n")}).join("")
return`<div class=floor-panels>${panels}</div>`}
