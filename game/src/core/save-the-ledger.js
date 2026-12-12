const KEY = "moonledger-ledger-v1";
const blank = () => ({ runs: 0, wins: 0, bestEclipse: 0, lastSeed: "" });
export function loadLedger() {
  try { return JSON.parse(localStorage.getItem(KEY)) || blank(); }
  catch { return blank(); }
}
function save(ledger) {
  try { localStorage.setItem(KEY, JSON.stringify(ledger)); } catch {}
  return ledger;
}
export function recordRun(seed) {
  const ledger = loadLedger();
  ledger.runs += 1; ledger.lastSeed = seed;
  return save(ledger);
}
export function recordWin(eclipse) {
  const ledger = loadLedger();
  ledger.wins += 1;
  ledger.bestEclipse = Math.max(ledger.bestEclipse, eclipse);
  return save(ledger);
}
