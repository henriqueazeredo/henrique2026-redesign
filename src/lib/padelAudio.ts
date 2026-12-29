/**
 * Lightweight zero-asset Web Audio synthesizer for padel racket hits
 * and rubber ball bounces on screen edges.
 */

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Velocity-sensitive carbon-fiber padel racket sound.
 * Low intensity -> gentle soft "plip". High intensity -> loud punchy SMASH.
 */
export function playPadelHitSfx(intensity = 0.6): void {
  const ctx = getCtx();
  if (!ctx) return;

  const p = Math.max(0.08, Math.min(1, intensity));
  const now = ctx.currentTime;
  const master = ctx.createGain();
  // Soft tap: ~0.16, Full smash: ~0.88
  master.gain.setValueAtTime(0.14 + p * p * 0.74, now);
  master.connect(ctx.destination);

  // Hollow resonant pop / booming punch
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(220 + p * 260, now);
  osc.frequency.exponentialRampToValueAtTime(88 + (1 - p) * 24, now + 0.075 + p * 0.045);
  const oscEnv = ctx.createGain();
  oscEnv.gain.setValueAtTime(0.42 + p * 0.48, now);
  oscEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.085 + p * 0.06);
  osc.connect(oscEnv).connect(master);
  osc.start(now);
  osc.stop(now + 0.16);

  // Carbon face slap transient (crisper & louder on smash)
  const dur = 0.018 + p * 0.032;
  const len = Math.floor(dur * ctx.sampleRate);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  const decay = (0.0025 + p * 0.0045) * ctx.sampleRate;
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / decay);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(1050 + p * 1850, now);
  bp.Q.setValueAtTime(1.1 + p * 0.6, now);
  const nEnv = ctx.createGain();
  nEnv.gain.setValueAtTime(0.28 + p * 0.62, now);
  nEnv.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.008);
  noise.connect(bp).connect(nEnv).connect(master);
  noise.start(now);
  noise.stop(now + dur + 0.015);

  // Extra high crack for strong smashes
  if (p > 0.62) {
    const crackOsc = ctx.createOscillator();
    crackOsc.type = "sawtooth";
    crackOsc.frequency.setValueAtTime(680 + p * 420, now);
    crackOsc.frequency.exponentialRampToValueAtTime(160, now + 0.04);
    const crackLp = ctx.createBiquadFilter();
    crackLp.type = "lowpass";
    crackLp.frequency.setValueAtTime(2800, now);
    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime((p - 0.6) * 0.75, now);
    crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    crackOsc.connect(crackLp).connect(crackGain).connect(master);
    crackOsc.start(now);
    crackOsc.stop(now + 0.05);
  }
}

/**
 * Velocity-sensitive rubber ball bounce against screen edges/corners.
 * Soft bounce -> subtle dull thud. Hard wall hit -> louder crisp smack.
 */
export function playPadelBounceSfx(intensity = 0.5): void {
  const ctx = getCtx();
  if (!ctx) return;

  const p = Math.max(0.05, Math.min(1, intensity));
  const vol = 0.04 + p * p * 0.48;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(155 + p * 175, now);
  osc.frequency.exponentialRampToValueAtTime(68 + (1 - p) * 14, now + 0.06 + p * 0.03);

  const env = ctx.createGain();
  env.gain.setValueAtTime(vol, now);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.075 + p * 0.04);

  osc.connect(env).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.13);

  // Add subtle rubber slap transient on harder wall/corner hits
  if (p > 0.3) {
    const len = Math.floor((0.012 + p * 0.018) * ctx.sampleRate);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (0.0025 * ctx.sampleRate));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(900 + p * 1200, now);
    bp.Q.setValueAtTime(1.4, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(p * 0.24, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    noise.connect(bp).connect(nGain).connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.035);
  }
}
