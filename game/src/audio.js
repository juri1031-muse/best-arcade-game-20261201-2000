// Tiny WebAudio bleeps generated in code — no audio files are loaded.
let audioContext = null;
function ensureAudioContext() {
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (Ctor) audioContext = new Ctor();
  }
  return audioContext;
}
export function playTone(frequency, durationSeconds, type = 'square', volume = 0.05) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type; osc.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSeconds);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime + durationSeconds);
}
export function playShootSound() { playTone(880, 0.08, 'square', 0.03); }
export function playExplosionSound() { playTone(140, 0.22, 'sawtooth', 0.06); }
export function playGemSound() { playTone(1320, 0.16, 'sine', 0.06); playTone(1760, 0.2, 'sine', 0.04); }
export function playHurtSound() { playTone(90, 0.35, 'sawtooth', 0.08); }
