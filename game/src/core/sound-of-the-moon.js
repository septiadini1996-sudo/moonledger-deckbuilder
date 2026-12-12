let ctx = null;
function tone(hz, secs, wave, gain, slide) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  if (ctx.state === "suspended") ctx.resume();
  const osc = ctx.createOscillator(), amp = ctx.createGain(), t = ctx.currentTime;
  osc.type = wave;
  osc.frequency.setValueAtTime(hz, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t + secs);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(.0001, t + secs);
  osc.connect(amp).connect(ctx.destination);
  osc.start(); osc.stop(t + secs);
}
export const soundPhaseTurn = () => tone(880, .35, "sine", .12, 660);
export const soundCardSnap = () => tone(520, .09, "triangle", .1, 780);
export const soundCoin = () => tone(1175, .16, "sine", .09, 1568);
export const soundWon = () => [523, 659, 784, 1047].forEach(
  (hz, i) => setTimeout(() => tone(hz, .4, "sine", .11), i * 140));
