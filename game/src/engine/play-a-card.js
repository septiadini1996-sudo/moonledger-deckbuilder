import{applyEffects}from"./apply-effects.js";
import{advancePhase}from"./phase-advance.js";
import{checkCombatOver,livingEnemies}from"./damage-and-death.js";
import{cardById}from"../depth/catalogue-of-240-cards.js";
// Holding the partner family in hand grants COMBO +2.
export const COMBO_PAIRS={EMBER:"WANE",WANE:"EMBER",
WARDEN:"THORN",THORN:"WARDEN",MOON:"TEMPO",TEMPO:"MOON",
TIDE:"LEDGER",LEDGER:"TIDE"};
export function comboBonusFor(handIds,card){
const partner=COMBO_PAIRS[card.family];
if(!partner)return 0;
return handIds.some(id=>cardById(id).family===partner)?2:0}
export function canPlay(run,card){
return!run.combat.over&&run.combat.energy>=card.cost}
export function needsTarget(card){
const fx=card.effects;
return Boolean(fx.hit||fx.wane||fx.delay)}
export function playCard(run,handIndex,targetIndex=0){
const fight=run.combat,cardId=fight.hand[handIndex];
if(!cardId)return false;
const card=cardById(cardId);
if(!canPlay(run,card))return false;
fight.floaters=[];fight.energy-=card.cost;
fight.hand.splice(handIndex,1);
const combo=comboBonusFor(fight.hand,card);
fight.playing={cardId,targetIndex};run.stats.cardsPlayed++;
const foes=livingEnemies(run);
const target=foes[Math.min(targetIndex,foes.length-1)]||null;
applyEffects(run,card.effects,target,combo);
(card.effects.burn?fight.exhaust:fight.discard).push(cardId);
if(!checkCombatOver(run)&&!card.quick)advancePhase(run);
checkCombatOver(run);return true}
