// Three keepers, three starting decks, three ways to read the moon.
export const KEEPERS = [
  {
    id: "night-keeper", name: "THE NIGHT KEEPER", role: "WARDEN OF PHASES",
    art: "keeper-night", hp: 80, energy: 3, gold: 99,
    blurb: "Turns the moon with a brass key and trusts the schedule. Balanced ward, honest hits, one delay for emergencies.",
    deck: ["moon-0", "warden-0", "warden-0", "warden-1", "ember-1", "ember-1",
      "wane-0", "tempo-0", "tide-0", "thorn-0"],
    charm: "ward-charm-0",
  },
  {
    id: "wane-witch", name: "THE WANE WITCH", role: "READER OF ROT",
    art: "keeper-witch", hp: 68, energy: 3, gold: 120,
    blurb: "Wins by waiting: wane on everything, delay what matters, and let phase 6 arrive like a debt collector.",
    deck: ["wane-0", "wane-1", "wane-4", "moon-2", "moon-0", "warden-6",
      "tempo-2", "tide-0", "ember-0", "thorn-3"],
    charm: "wane-charm-0",
  },
  {
    id: "ledger-fox", name: "THE LEDGER FOX", role: "AUDITOR OF GOLD",
    art: "keeper-fox", hp: 72, energy: 4, gold: 160,
    blurb: "Four energy, a fat purse and no patience. Buys the run outright, then audits whatever is left standing.",
    deck: ["ledger-0", "ledger-1", "tempo-0", "tempo-1", "ember-1", "ember-3",
      "warden-0", "moon-0", "tide-1", "thorn-1"],
    charm: "gold-charm-0",
  },
];
