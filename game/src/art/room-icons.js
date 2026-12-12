// Room icons: one glyph per kind of room on the road.
export const ROOM_ICONS = {
  fight: "⚔️", elite: "👑", boss: "🌑", shop: "🪙",
  event: "❓", hearth: "🔥", chest: "🎁",
};

export const ROOM_NAMES = {
  fight: "FIGHT", elite: "ELITE", boss: "BOSS", shop: "PEDLAR",
  event: "EVENT", hearth: "HEARTH", chest: "CHEST",
};

export function roomIcon(type) {
  return ROOM_ICONS[type] || "⚔";
}
