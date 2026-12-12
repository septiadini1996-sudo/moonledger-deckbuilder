// Card kinds: the sixteen shapes a card can take, text and effects.
export const KIND_TEXT = {
  hit: (a) => `HIT ${a}`, hitAll: (a) => `HIT ALL ${a}`, ward: (a) => `WARD ${a}`,
  wardRiposte: (a) => `WARD ${a} · RIPOSTE`, wane: (a) => `WANE ${a}`,
  waneAll: (a) => `WANE ALL ${a}`, delayHit: (a) => `HIT ${a} · DELAY 1`,
  delayAll: (a) => `DELAY ALL 1 · WARD ${a}`, drawEnergy: (a) => `DRAW ${a} · ENERGY 1`,
  energyBurn: (a) => `ENERGY ${a} · BURNS`, healWard: (a) => `HEAL ${a} · WARD ${a}`,
  hitWard: (a) => `HIT ${a} · WARD ${a}`, strength: (a) => `+${a} STRENGTH`,
  goldDraw: (a) => `GOLD ${a * 4} · DRAW 1`, quickHit: (a) => `HIT ${a} · QUICK`,
  wardNext: (a) => `WARD ${a} · ENERGY NEXT TURN`,
};
export const KIND_EFFECTS = {
  hit: (a) => ({ hit: a }), hitAll: (a) => ({ hitAll: a }), ward: (a) => ({ ward: a }),
  wardRiposte: (a) => ({ ward: a, riposte: Math.ceil(a / 2) }), wane: (a) => ({ wane: a }),
  waneAll: (a) => ({ waneAll: a }), delayHit: (a) => ({ hit: a, delay: 1 }),
  delayAll: (a) => ({ delayAll: 1, ward: a }), drawEnergy: (a) => ({ draw: a, energy: 1 }),
  energyBurn: (a) => ({ energy: a, burn: true }), healWard: (a) => ({ heal: a, ward: a }),
  hitWard: (a) => ({ hit: a, ward: a }), strength: (a) => ({ strength: a }),
  goldDraw: (a) => ({ gold: a * 4, draw: 1 }), quickHit: (a) => ({ hit: a, quick: true }),
  wardNext: (a) => ({ ward: a, energyNext: 1 }),
};
