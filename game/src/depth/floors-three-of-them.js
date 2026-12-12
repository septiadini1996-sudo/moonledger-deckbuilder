// Three floors, sixteen rooms each: 48 rooms a run.
export const FLOORS = [
  { n: 1, name: "THE ROOT CELLAR", short: "THE CELLAR" },
  { n: 2, name: "THE LONG GALLERY", short: "THE GALLERY" },
  { n: 3, name: "THE MOON ROOF", short: "THE ROOF" },
];

export const ROOMS_PER_FLOOR = 16;
export const ROOMS_PER_RUN = 48;

export function floorOfRoom(room) {
  return Math.min(3, Math.floor((room - 1) / ROOMS_PER_FLOOR) + 1);
}

export function roomInFloor(room) {
  return ((room - 1) % ROOMS_PER_FLOOR) + 1;
}
