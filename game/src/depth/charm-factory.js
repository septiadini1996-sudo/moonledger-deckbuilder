// Charm factory: passive relics of the moon houses.
const HOOK_TEXT = {
  maxHp: (v) => `+${v} max HP`,
  startWard: (v) => `Start each fight with ${v} WARD`,
  startEnergy: (v) => `+${v} energy on turn 1`,
  drawPlus: (v) => `Draw +${v} each turn`,
  goldBonus: (v) => `+${v} gold after fights`,
  healAfter: (v) => `Heal ${v} after fights`,
  wanePlus: (v) => `WANE cards +${v}`,
  hitPlus: (v) => `First hit each turn +${v}`,
  delayFirst: (v) => `First enemy strike delayed ${v}`,
  tonicSlot: (v) => `+${v} tonic slot`,
  discount: (v) => `Shop prices -${v}%`,
  wardKeep: (v) => `Keep ${v} WARD between turns`,
};

export function buildCharms(house, rows) {
  return rows.map(([name, icon, hook, value], i) => ({
    id: `${house.toLowerCase()}-charm-${i}`,
    name, icon, house, hook, value,
    text: HOOK_TEXT[hook](value),
  }));
}
