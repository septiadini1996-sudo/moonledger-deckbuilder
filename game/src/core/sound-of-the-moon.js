let ctx = null;
function tone(freq, secs, type, vol, slideTo) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  if (ctx.state === "suspended") ctx.resume();
  const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + secs);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(.0001, t + secs);
  osc.connect(gain).connect(ctx.destination);
  osc.start(); osc.stop(t + secs);
}
export const soundPhaseTurn = () => tone(880, .35, "sine", .12, 660);
export const soundCardSnap = () => tone(520, .09, "triangle", .1, 780);
export const soundHit = () => tone(160, .18, "square", .07, 70);
export const soundWard = () => tone(392, .22, "sine", .1, 523);
export const soundCoin = () => tone(1175, .16, "sine", .09, 1568);
export const soundWon = () => [523, 659, 784, 1047].forEach((f, i) =>
  setTimeout(() => tone(f, .4, "sine", .11), i * 140));
