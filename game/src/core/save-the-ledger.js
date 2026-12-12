// The ledger remembers: runs, wins, best eclipse, last seed.
const KEY = "moonledger-ledger-v1";

export function loadLedger() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ||
      { runs: 0, wins: 0, bestEclipse: 0, lastSeed: "" };
  } catch {
    return { runs: 0, wins: 0, bestEclipse: 0, lastSeed: "" };
  }
}

export function recordRun(seed) {
  const ledger = loadLedger();
  ledger.runs += 1;
  ledger.lastSeed = seed;
  try { localStorage.setItem(KEY, JSON.stringify(ledger)); } catch { /* private mode */ }
  return ledger;
}

export function recordWin(eclipse) {
  const ledger = loadLedger();
  ledger.wins += 1;
  ledger.bestEclipse = Math.max(ledger.bestEclipse, eclipse);
  try { localStorage.setItem(KEY, JSON.stringify(ledger)); } catch { /* private mode */ }
  return ledger;
}
