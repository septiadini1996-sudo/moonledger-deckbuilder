import{ALL_CARDS}from"./catalogue-of-240-cards.js"
import{ALL_CHARMS}from"./catalogue-of-96-charms.js"
import{ALL_ENEMIES}from"./catalogue-of-72-enemies.js"
import{ALL_BOSSES}from"./catalogue-of-9-bosses.js"
import{ALL_EVENTS}from"./catalogue-of-48-events.js"
import{ALL_TONICS}from"./catalogue-of-24-tonics.js"
import{ECLIPSES}from"./eclipses-twenty-deep.js"
import{KEEPERS}from"./keepers-three-of-them.js"
import{ROOMS_PER_RUN}from"./floors-three-of-them.js"
const base=rows=>rows.filter(row=>!row.eclipse).length
export const CATALOGUE={
cards:ALL_CARDS.filter(c=>!c.upgraded&&!c.eclipse).length,
forms:ALL_CARDS.length,
charms:base(ALL_CHARMS),charmForms:ALL_CHARMS.length,
enemies:base(ALL_ENEMIES),enemyForms:ALL_ENEMIES.length,
bosses:ALL_BOSSES.filter(b=>b.phase===0).length,
bossForms:ALL_BOSSES.length,
events:base(ALL_EVENTS),eventForms:ALL_EVENTS.length,
tonics:ALL_TONICS.length,eclipses:ECLIPSES.length,
keepers:KEEPERS.length,rooms:ROOMS_PER_RUN}
export function catalogueFooterText(){
const c=CATALOGUE
return`${c.cards} cards/${c.forms} forms · ${c.charms} charms/${c.charmForms} · `+
`${c.enemies} enemies/${c.enemyForms} · ${c.bosses} bosses/${c.bossForms} · `+
`${c.events} events/${c.eventForms} · ${c.tonics} tonics · ${c.eclipses} eclipses · `+
`${c.keepers} keepers · ${c.rooms} rooms a run`}
