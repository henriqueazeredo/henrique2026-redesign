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

/** Crisp carbon-fiber padel racket "pock/thwack" on ball strike. */
export function playPadelHitSfx(): void {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.42, now);
  master.connect(ctx.destination);

  // Hollow resonant pop
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(115, now + 0.08);
  const oscEnv = ctx.createGain();
  oscEnv.gain.setValueAtTime(0.65, now);
  oscEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
  osc.connect(oscEnv).connect(master);
  osc.start(now);
  osc.stop(now + 0.11);

  // Carbon face slap transient
  const len = Math.floor(0.022 * ctx.sampleRate);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (0.003 * ctx.sampleRate));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(1650, now);
  bp.Q.setValueAtTime(1.5, now);
  const nEnv = ctx.createGain();
  nEnv.gain.setValueAtTime(0.55, now);
  nEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
  noise.connect(bp).connect(nEnv).connect(master);
  noise.start(now);
  noise.stop(now + 0.028);
}

/** Softer rubber ball bounce against screen edges. */
export function playPadelBounceSfx(intensity = 0.6): void {
  const ctx = getCtx();
  if (!ctx) return;

  const vol = Math.max(0.05, Math.min(0.32, intensity * 0.28));
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(195 + intensity * 65, now);
  osc.frequency.exponentialRampToValueAtTime(75, now + 0.065);

  const env = ctx.createGain();
  env.gain.setValueAtTime(vol, now);
  env.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

  osc.connect(env).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.085);
}
