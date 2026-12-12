import{ROOM_NAMES,bossMark,mark,roomIcon}from"../art/room-icons.js"
import{figureFor}from"../art/figure-registry.js"
import{reachableNodes}from"../engine/reachable-nodes.js"
import{eclipseBurst}from"../art/phase-moons.js"
export function mapSheetView(bk){
const sheet=bk.map[bk.floor-1]
const open=new Set(reachableNodes(bk).map(node=>node.col+"-"+node.row))
const px=col=>30+col/15*660,py=row=>64+row*112
const roads=[],nodes=[]
for(let col=0;col<15;col++)
for(const from of sheet.columns[col])
for(const to of sheet.columns[col+1])
if(Math.abs(from.row-to.row)<=1){
const walked=from.chosen&&to.chosen
roads.push(`<line x1=${px(from.col)} y1=${py(from.row)} x2=${px(to.col)} `+
`y2=${py(to.row)} stroke=${walked?"#b8402e":"#8a7a5a"} `+
`stroke-width=${walked?5:3} stroke-dasharray="${walked?"":"6 6"}" opacity=.8/>`)}
for(const column of sheet.columns)for(const node of column){
const can=open.has(node.col+"-"+node.row),boss=node.type==="boss"
const here=node.col===bk.col&&node.row===bk.row
const cx=px(node.col),cy=py(node.row)
const fill=boss?"#2a1410":node.chosen?"#b8402e":can?"#e8b64c":"#f9efdb"
nodes.push(`<g ${can?`data-action=room data-col=${node.col} data-row=${node.row} style=cursor:pointer`:""}>`
+(boss?eclipseBurst(cx,cy,42,"gold"):here?eclipseBurst(cx,cy,34,"ward"):"")
+`<circle cx=${cx} cy=${cy} r=${boss?27:19} fill=${fill} `+
`stroke=${boss||here?"#e8b64c":"#0e4a56"} stroke-width=${boss?3.5:here?5:can?4:2.5}/>`
+`<circle cx=${cx} cy=${cy} r=${boss?22:14} fill=none `+
`stroke=${boss?"#b8402e":"#8a5a2459"} stroke-width=1.6 stroke-dasharray="3 4"/>`
+(boss?bossMark(cx,cy,1.05)
:`<g transform="translate(${cx-14} ${cy-14})">${roomIcon(node.type,28)}</g>`)
+(here?`<text x=${cx} y=${cy-30} text-anchor=middle font-size=13 `+
`font-weight=bold fill=#b8402e>YOU ARE HERE</text>`:"")+"</g>")}
const legend="fight elite hearth shop event chest boss".split(" ")
.map(kind=>`<span>${roomIcon(kind)} ${ROOM_NAMES[kind]}</span>`).join("")
const bossFigure=figureFor(sheet.boss.art,sheet.boss.hue,
{boss:true,label:sheet.boss.name})
return[`<div class="map-sheet paper">`,
`<div class=sheet-title>FLOOR ${bk.floor} · ${sheet.name} · `+
`ROOM ${Math.max(1,bk.room)} of 48 · ${mark("coin",17)} ${bk.gold} · `+
`HP ${bk.hp}/${bk.maxHp}</div>`,
`<svg class=map-svg viewBox="0 0 740 380">${roads.join("")}${nodes.join("")}</svg>`,
`<div class=map-boss>${bossFigure}`,
`<div>${sheet.boss.name}<br><small>${sheet.boss.role}</small></div></div>`,
`<div class=map-legend>${legend}</div></div>`].join("\n")}
