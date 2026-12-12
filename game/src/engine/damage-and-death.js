// Damage and death: ward absorbs hits, wane ignores ward.
export function damageEnemy(run, enemy, amount, source = "hit") {
  if (enemy.dead || amount <= 0) return 0;
  let left = amount;
  if (source === "hit" && enemy.ward > 0) {
    const absorbed = Math.min(enemy.ward, left);
    enemy.ward -= absorbed;
    left -= absorbed;
  }
  enemy.hp -= left;
  run.stats.damageDealt += left;
  if (source === "wane") run.stats.waneDamage += left;
  run.combat.floaters.push({
    target: enemy.id + enemy.patternIdx, text: `-${amount}`, kind: source,
  });
  if (enemy.hp <= 0 && !enemy.dead) {
    enemy.dead = true;
    enemy.hp = 0;
    run.stats.felled += 1;
    if (enemy.intent.kind === "steal" && !enemy.intent.resolved) {
      run.stats.theftsFoiled += 1;
    }
  }
  return left;
}

export function damageHero(run, amount, attacker = null) {
  const combat = run.combat;
  let left = amount;
  if (combat.ward > 0) {
    const absorbed = Math.min(combat.ward, left);
    combat.ward -= absorbed;
    left -= absorbed;
    if (combat.riposte > 0 && attacker && !attacker.dead) {
      damageEnemy(run, attacker, combat.riposte, "hit");
    }
  }
  run.hp -= left;
  run.stats.hpTaken += left;
  combat.floaters.push({ target: "hero", text: `-${amount}`, kind: "hero" });
  return left;
}

export function livingEnemies(run) {
  return run.combat.enemies.filter((e) => !e.dead);
}

export function checkCombatOver(run) {
  if (run.hp <= 0) {
    run.hp = 0;
    run.over = true;
    run.won = false;
    run.combat.over = true;
    run.screen = "lost";
    return true;
  }
  if (livingEnemies(run).length === 0) {
    run.combat.over = true;
    return true;
  }
  return false;
}
