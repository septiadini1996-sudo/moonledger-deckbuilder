let shared = null;
function ring(pitch, length, wave, level, glide) {
  const Maker = window.AudioContext || window.webkitAudioContext;
  if (!Maker) return;
  shared ??= new Maker();
  if (shared.state === "suspended") shared.resume();
  const voice = shared.createOscillator(), envelope = shared.createGain();
  const startAt = shared.currentTime;
  voice.type = wave;
  voice.frequency.setValueAtTime(pitch, startAt);
  if (glide) voice.frequency.exponentialRampToValueAtTime(glide, startAt + length);
  envelope.gain.setValueAtTime(level, startAt);
  envelope.gain.exponentialRampToValueAtTime(.0001, startAt + length);
  voice.connect(envelope).connect(shared.destination);
  voice.start(); voice.stop(startAt + length);
}
export const soundPhaseTurn = () => ring(880, .35, "sine", .12, 660);
export const soundCardSnap = () => ring(520, .09, "triangle", .1, 780);
export const soundCoin = () => ring(1175, .16, "sine", .09, 1568);
export const soundWon = () => [523, 659, 784, 1047].forEach((pitch, step) =>
  setTimeout(() => ring(pitch, .4, "sine", .11), step * 140));
