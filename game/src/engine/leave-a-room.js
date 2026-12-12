// Leave a room: back to the map, up a floor, or the run is won.
export function leaveRoom(run) {
  run.combat = null;
  run.reward = null;
  run.shop = null;
  run.event = null;
  if (run.col === 15) {
    const boss = run.map[run.floor - 1].boss;
    if (!run.bossesBeaten.includes(boss.id)) run.bossesBeaten.push(boss.id);
    if (run.floor === 3) {
      run.over = true;
      run.won = true;
      run.screen = "won";
      return;
    }
    run.floor += 1;
    run.col = -1;
    run.row = 1;
  }
  run.screen = "map";
}
