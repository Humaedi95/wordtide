// WordTide sound: tiny WebAudio beeps generated in code, no audio files.
let ctx = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function beep(freq, ms, type, gain) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + ms / 1000);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + ms / 1000);
}

export const sounds = {
  pick() { beep(520, 60, 'sine', 0.08); },
  valid() { beep(660, 90, 'sine', 0.12); setTimeout(() => beep(880, 120, 'sine', 0.12), 80); },
  invalid() { beep(160, 160, 'square', 0.07); },
  flood() { beep(220, 300, 'sawtooth', 0.1); setTimeout(() => beep(110, 500, 'sawtooth', 0.1), 200); },
  start() { beep(440, 80, 'sine', 0.1); setTimeout(() => beep(587, 80, 'sine', 0.1), 90); setTimeout(() => beep(784, 140, 'sine', 0.1), 180); },
};
