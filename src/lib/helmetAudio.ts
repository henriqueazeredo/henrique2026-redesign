/**
 * Lightweight zero-asset Web Audio synth riff inspired by the viral
 * "tu-tu-tu-du, Max Verstappen" F1 chant rhythm.
 * Triggered cleanly on hover over the helmet with a short cooldown.
 */

let lastPlayedAt = 0;

interface Note {
  freq: number;
  start: number;
  dur: number;
  gain: number;
}

// Punchy brassy rhythm: "tu - tu - tu - du ... Max Ver-stap-pen"
const RIFF: Note[] = [
  { freq: 392.0, start: 0.0, dur: 0.11, gain: 0.24 }, // tu (G4)
  { freq: 392.0, start: 0.14, dur: 0.11, gain: 0.24 }, // tu (G4)
  { freq: 392.0, start: 0.28, dur: 0.11, gain: 0.26 }, // tu (G4)
  { freq: 523.25, start: 0.42, dur: 0.16, gain: 0.3 }, // du (C5)

  { freq: 659.25, start: 0.72, dur: 0.18, gain: 0.28 }, // Max (E5)
  { freq: 587.33, start: 0.94, dur: 0.11, gain: 0.24 }, // Ver (D5)
  { freq: 523.25, start: 1.07, dur: 0.12, gain: 0.24 }, // stap (C5)
  { freq: 392.0, start: 1.22, dur: 0.28, gain: 0.28 }, // pen (G4)
];

function playBrassNote(ctx: AudioContext, dest: AudioNode, note: Note, baseTime: number) {
  const t = baseTime + note.start;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = "sawtooth";
  osc2.type = "triangle";
  osc1.frequency.setValueAtTime(note.freq, t);
  osc2.frequency.setValueAtTime(note.freq * 0.5, t);
  osc1.detune.setValueAtTime(4, t);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2200, t);
  filter.frequency.exponentialRampToValueAtTime(900, t + note.dur);
  filter.Q.setValueAtTime(1.4, t);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(note.gain, t + 0.014);
  env.gain.exponentialRampToValueAtTime(0.0001, t + note.dur);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(env).connect(dest);

  osc1.start(t);
  osc2.start(t);
  osc1.stop(t + note.dur + 0.04);
  osc2.stop(t + note.dur + 0.04);
}

export function playHelmetChant(): void {
  if (typeof window === "undefined") return;
  const nowMs = performance.now();
  if (nowMs - lastPlayedAt < 1800) return;
  lastPlayedAt = nowMs;

  const AudioCtx =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }

  const base = ctx.currentTime + 0.02;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.28, base);
  master.connect(ctx.destination);

  RIFF.forEach((n) => playBrassNote(ctx, master, n, base));

  window.setTimeout(() => {
    void ctx.close().catch(() => {});
  }, 1900);
}
