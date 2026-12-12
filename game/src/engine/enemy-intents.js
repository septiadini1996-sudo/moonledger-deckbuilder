// Enemy intents: every strike is scheduled on a phase, in the open.
export function rollIntent(run, enemy) {
  const kind = enemy.pattern[enemy.patternIdx % enemy.pattern.length];
  enemy.patternIdx += 1;
  const phase = run.rng.range(2, 6);
  const amount = kind === "strike" ? enemy.dmg + enemy.buff :
    kind === "steal" ? 6 + enemy.rank * 2 :
    kind === "ward" ? 6 + enemy.rank * 2 :
    kind === "buff" ? 2 : 0;
  enemy.intent = { kind, amount, phase, resolved: false };
  return enemy.intent;
}

export function intentLabel(enemy) {
  const { kind, amount, phase } = enemy.intent;
  if (kind === "strike") return `HIT ${amount} on PHASE ${phase}`;
  if (kind === "steal") return `✋ STEALS ${amount} on PHASE ${phase}`;
  if (kind === "ward") return `🛡 WARD ${amount} on PHASE ${phase}`;
  if (kind === "buff") return `🌙 CALLS +${amount} on PHASE ${phase}`;
  return "WAITS";
}

export function intentClass(enemy) {
  const kind = enemy.intent.kind;
  return kind === "ward" || kind === "buff" ? "ward" :
    kind === "steal" ? "steal" : kind === "wait" ? "wait" : "";
}
