import{cardById}from"../depth/catalogue-of-240-cards.js";
import{livingEnemies,checkCombatOver}from"./damage-and-death.js";
import{advancePhase}from"./phase-advance.js";
import{applyEffects}from"./apply-effects.js";
// Family synergies: played while its partner family is still in
// hand, a card gains COMBO +2 on its hit, ward or wane.
export const COMBO_PAIRS={EMBER:"WANE",WANE:"EMBER",WARDEN:"THORN",THORN:"WARDEN",
MOON:"TEMPO",TEMPO:"MOON",TIDE:"LEDGER",LEDGER:"TIDE"};
export function comboBonusFor(handIds,card){
const partner=COMBO_PAIRS[card.family];
if(!partner)return 0;
return handIds.some(id=>cardById(id).family===partner)?2:0}
export function canPlay(run,card){
return!run.combat.over&&run.combat.energy>=card.cost}
export function playCard(run,handIndex,targetIndex=0){
const combat=run.combat,cardId=combat.hand[handIndex];
if(!cardId)return false;
const card=cardById(cardId);
if(!canPlay(run,card))return false;
combat.floaters=[];combat.energy-=card.cost;
combat.hand.splice(handIndex,1);
const combo=comboBonusFor(combat.hand,card);
combat.playing={cardId,targetIndex};run.stats.cardsPlayed+=1;
const living=livingEnemies(run);
const target=living[Math.min(targetIndex,living.length-1)]||null;
applyEffects(run,card.effects,target,combo);
if(card.effects.burn)combat.exhaust.push(cardId);
else combat.discard.push(cardId);
if(!checkCombatOver(run)&&!card.quick)advancePhase(run);
checkCombatOver(run);return true}
export function needsTarget(card){
const e=card.effects;return Boolean(e.hit||e.wane||e.delay)}
