// Tiny WebAudio chimes: a bell for the phase, a thud for the hit.
let ctx = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, seconds, type, gainValue, slideTo) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + seconds);
  gain.gain.setValueAtTime(gainValue, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + seconds);
  osc.connect(gain).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + seconds);
}

export const soundPhaseTurn = () => tone(880, 0.35, "sine", 0.12, 660);
export const soundCardSnap = () => tone(520, 0.09, "triangle", 0.1, 780);
export const soundHit = () => tone(160, 0.18, "square", 0.07, 70);
export const soundWard = () => tone(392, 0.22, "sine", 0.1, 523);
export const soundCoin = () => tone(1175, 0.16, "sine", 0.09, 1568);
export const soundWon = () => [523, 659, 784, 1047].forEach((f, i) =>
  setTimeout(() => tone(f, 0.4, "sine", 0.11), i * 140));
