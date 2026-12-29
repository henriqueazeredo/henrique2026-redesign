/**
 * Lightweight zero-asset Web Audio lo-fi vinyl synthesizer.
 * Plays a warm Rhodes-style chord loop with subtle vinyl crackle and soft drums
 * when the user drops the vinyl record onto the turntable player.
 */

interface VinylEngine {
  ctx: AudioContext;
  master: GainNode;
  crackleSource: AudioBufferSourceNode;
  loopTimer: number;
  stopTimeout?: number;
}

let engine: VinylEngine | null = null;

// Fmaj7 -> Em7 -> Dm7 -> Cmaj7 (in Hz)
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63],
  [164.81, 196.0, 246.94, 293.66],
  [146.83, 174.61, 220.0, 261.63],
  [130.81, 164.81, 196.0, 246.94],
];

const BASS: number[] = [87.31, 82.41, 73.42, 65.41];

const BPM = 76;
const BEAT = 60 / BPM; // ~0.789s
const BAR = BEAT * 4;

function playWarmChord(ctx: AudioContext, dest: AudioNode, freqs: number[], start: number, dur: number) {
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(980, start);
  filter.Q.setValueAtTime(0.8, start);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(0.11, start + 0.08);
  env.gain.exponentialRampToValueAtTime(0.055, start + dur * 0.65);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

  filter.connect(env).connect(dest);

  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type = idx % 2 === 0 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(f, start);
    // Subtle vintage tape warmth detune
    osc.detune.setValueAtTime((idx - 1.5) * 3.5, start);
    osc.connect(filter);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  });
}

function playBass(ctx: AudioContext, dest: AudioNode, freq: number, start: number, dur: number) {
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, start);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(0.18, start + 0.04);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

  osc.connect(env).connect(dest);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

function playKick(ctx: AudioContext, dest: AudioNode, start: number) {
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(118, start);
  osc.frequency.exponentialRampToValueAtTime(42, start + 0.14);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.28, start);
  env.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);

  osc.connect(env).connect(dest);
  osc.start(start);
  osc.stop(start + 0.24);
}

function playHat(ctx: AudioContext, dest: AudioNode, start: number, accent: boolean) {
  const length = Math.floor(0.045 * ctx.sampleRate);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (0.01 * ctx.sampleRate));
  }

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.setValueAtTime(5200, start);

  const env = ctx.createGain();
  env.gain.setValueAtTime(accent ? 0.055 : 0.032, start);
  env.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);

  src.connect(hp).connect(env).connect(dest);
  src.start(start);
  src.stop(start + 0.05);
}

function createCrackleBuffer(ctx: AudioContext): AudioBuffer {
  const length = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    // Gentle warm dust floor + sparse pops
    const hiss = (Math.random() * 2 - 1) * 0.008;
    const pop = Math.random() > 0.9993 ? (Math.random() * 2 - 1) * 0.28 : 0;
    data[i] = hiss + pop;
  }
  return buffer;
}

export function startVinylMusic(): void {
  if (typeof window === "undefined") return;
  if (engine) return;

  const AudioCtx =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  if (ctx.state === "suspended") {
    void ctx.resume();
  }

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.32, ctx.currentTime + 0.35);
  master.connect(ctx.destination);

  // Continuous subtle vinyl crackle
  const crackleSource = ctx.createBufferSource();
  crackleSource.buffer = createCrackleBuffer(ctx);
  crackleSource.loop = true;

  const crackleFilter = ctx.createBiquadFilter();
  crackleFilter.type = "bandpass";
  crackleFilter.frequency.value = 3400;
  crackleFilter.Q.value = 0.7;

  const crackleGain = ctx.createGain();
  crackleGain.gain.value = 0.55;

  crackleSource.connect(crackleFilter).connect(crackleGain).connect(master);
  crackleSource.start();

  let barIndex = 0;
  const scheduleBar = () => {
    if (!engine || engine.ctx !== ctx) return;
    const now = ctx.currentTime + 0.04;
    const chord = CHORDS[barIndex % CHORDS.length];
    const bass = BASS[barIndex % BASS.length];

    playWarmChord(ctx, master, chord, now, BAR * 0.96);
    playBass(ctx, master, bass, now, BEAT * 1.9);
    playBass(ctx, master, bass * 1.5, now + BEAT * 2.5, BEAT * 1.1);

    // Gentle lo-fi kick pattern
    playKick(ctx, master, now);
    playKick(ctx, master, now + BEAT * 2.5);

    // Soft swung hi-hats
    for (let i = 0; i < 4; i++) {
      playHat(ctx, master, now + BEAT * i, i % 2 === 1);
      playHat(ctx, master, now + BEAT * i + BEAT * 0.54, false);
    }

    barIndex++;
  };

  scheduleBar();
  const loopTimer = window.setInterval(scheduleBar, BAR * 1000);

  engine = {
    ctx,
    master,
    crackleSource,
    loopTimer,
  };
}

export function stopVinylMusic(): void {
  if (!engine) return;
  const current = engine;
  engine = null;

  window.clearInterval(current.loopTimer);

  const now = current.ctx.currentTime;
  current.master.gain.cancelScheduledValues(now);
  current.master.gain.setValueAtTime(Math.max(current.master.gain.value, 0.0001), now);
  current.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

  window.setTimeout(() => {
    try {
      current.crackleSource.stop();
    } catch {
      // already stopped
    }
    void current.ctx.close().catch(() => {});
  }, 300);
}
