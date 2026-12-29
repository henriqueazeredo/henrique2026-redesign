/**
 * Lightweight zero-asset Web Audio lo-fi vinyl synthesizer.
 * Plays a warm Rhodes-style chord loop with subtle vinyl crackle and soft drums
 * when the user drops the vinyl record onto the turntable player.
 */

interface VinylEngine {
  ctx: AudioContext;
  master: GainNode;
  crackleSource: AudioBufferSourceNode;
  loopTimer?: number;
  startTimeout?: number;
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

function playNeedleDropAndSpinUp(ctx: AudioContext, dest: AudioNode, start: number) {
  // 1. Soft tonearm click / stylus contact
  const clickLen = Math.floor(0.022 * ctx.sampleRate);
  const clickBuf = ctx.createBuffer(1, clickLen, ctx.sampleRate);
  const clickData = clickBuf.getChannelData(0);
  for (let i = 0; i < clickLen; i++) {
    clickData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (0.003 * ctx.sampleRate));
  }
  const clickSrc = ctx.createBufferSource();
  clickSrc.buffer = clickBuf;
  const clickBp = ctx.createBiquadFilter();
  clickBp.type = "bandpass";
  clickBp.frequency.setValueAtTime(2100, start);
  clickBp.Q.setValueAtTime(1.8, start);
  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(0.45, start);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.024);
  clickSrc.connect(clickBp).connect(clickGain).connect(dest);
  clickSrc.start(start);
  clickSrc.stop(start + 0.026);

  // 2. Low platter thump when stylus lands on vinyl
  const thump = ctx.createOscillator();
  thump.type = "sine";
  thump.frequency.setValueAtTime(98, start + 0.006);
  thump.frequency.exponentialRampToValueAtTime(34, start + 0.14);
  const thumpGain = ctx.createGain();
  thumpGain.gain.setValueAtTime(0.0001, start);
  thumpGain.gain.linearRampToValueAtTime(0.55, start + 0.01);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
  thump.connect(thumpGain).connect(dest);
  thump.start(start);
  thump.stop(start + 0.18);

  // 3. Lead-in groove needle skim / scratchy hiss sweeping up as platter accelerates
  const skimLen = Math.floor(0.75 * ctx.sampleRate);
  const skimBuf = ctx.createBuffer(1, skimLen, ctx.sampleRate);
  const skimData = skimBuf.getChannelData(0);
  for (let i = 0; i < skimLen; i++) {
    const t = i / skimLen;
    const pop = Math.random() > 0.996 ? (Math.random() * 2 - 1) * 0.65 : 0;
    const grain = (Math.random() * 2 - 1) * 0.14 * Math.sin(t * Math.PI);
    skimData[i] = grain + pop;
  }
  const skimSrc = ctx.createBufferSource();
  skimSrc.buffer = skimBuf;
  const skimBp = ctx.createBiquadFilter();
  skimBp.type = "bandpass";
  skimBp.frequency.setValueAtTime(1100, start + 0.05);
  skimBp.frequency.exponentialRampToValueAtTime(3600, start + 0.72);
  skimBp.Q.setValueAtTime(1.1, start + 0.05);
  const skimGain = ctx.createGain();
  skimGain.gain.setValueAtTime(0.0001, start + 0.04);
  skimGain.gain.linearRampToValueAtTime(0.32, start + 0.16);
  skimGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.78);
  skimSrc.connect(skimBp).connect(skimGain).connect(dest);
  skimSrc.start(start + 0.04);
  skimSrc.stop(start + 0.8);

  // 4. Subtle turntable motor spin-up hum gliding up to 33 1/3 RPM
  const motor = ctx.createOscillator();
  motor.type = "triangle";
  motor.frequency.setValueAtTime(48, start + 0.06);
  motor.frequency.exponentialRampToValueAtTime(116, start + 0.72);
  const motorLp = ctx.createBiquadFilter();
  motorLp.type = "lowpass";
  motorLp.frequency.setValueAtTime(220, start + 0.06);
  const motorGain = ctx.createGain();
  motorGain.gain.setValueAtTime(0.0001, start + 0.05);
  motorGain.gain.linearRampToValueAtTime(0.085, start + 0.25);
  motorGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);
  motor.connect(motorLp).connect(motorGain).connect(dest);
  motor.start(start + 0.05);
  motor.stop(start + 0.88);
}

function playNeedleLift(ctx: AudioContext, dest: AudioNode, start: number) {
  // 1. Crisp tonearm / stylus lift click
  const tickLen = Math.floor(0.024 * ctx.sampleRate);
  const tickBuf = ctx.createBuffer(1, tickLen, ctx.sampleRate);
  const tickData = tickBuf.getChannelData(0);
  for (let i = 0; i < tickLen; i++) {
    tickData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (0.003 * ctx.sampleRate));
  }
  const tickSrc = ctx.createBufferSource();
  tickSrc.buffer = tickBuf;
  const tickBp = ctx.createBiquadFilter();
  tickBp.type = "bandpass";
  tickBp.frequency.setValueAtTime(2800, start);
  tickBp.Q.setValueAtTime(1.8, start);
  const tickGain = ctx.createGain();
  tickGain.gain.setValueAtTime(0.48, start);
  tickGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.026);
  tickSrc.connect(tickBp).connect(tickGain).connect(dest);
  tickSrc.start(start);
  tickSrc.stop(start + 0.028);

  // 2. Quick vinyl slide-off / scratch zip as record lifts away
  const zipLen = Math.floor(0.28 * ctx.sampleRate);
  const zipBuf = ctx.createBuffer(1, zipLen, ctx.sampleRate);
  const zipData = zipBuf.getChannelData(0);
  for (let i = 0; i < zipLen; i++) {
    const t = i / zipLen;
    const pop = Math.random() > 0.996 ? (Math.random() * 2 - 1) * 0.5 : 0;
    const grain = (Math.random() * 2 - 1) * 0.16 * Math.sin(t * Math.PI);
    zipData[i] = grain + pop;
  }
  const zipSrc = ctx.createBufferSource();
  zipSrc.buffer = zipBuf;
  const zipBp = ctx.createBiquadFilter();
  zipBp.type = "bandpass";
  zipBp.frequency.setValueAtTime(3400, start + 0.01);
  zipBp.frequency.exponentialRampToValueAtTime(750, start + 0.27);
  zipBp.Q.setValueAtTime(1.2, start + 0.01);
  const zipGain = ctx.createGain();
  zipGain.gain.setValueAtTime(0.0001, start);
  zipGain.gain.linearRampToValueAtTime(0.32, start + 0.04);
  zipGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.29);
  zipSrc.connect(zipBp).connect(zipGain).connect(dest);
  zipSrc.start(start);
  zipSrc.stop(start + 0.3);

  // 3. Downward turntable motor wind-down
  const motor = ctx.createOscillator();
  motor.type = "triangle";
  motor.frequency.setValueAtTime(114, start);
  motor.frequency.exponentialRampToValueAtTime(36, start + 0.42);
  const motorLp = ctx.createBiquadFilter();
  motorLp.type = "lowpass";
  motorLp.frequency.setValueAtTime(240, start);
  const motorGain = ctx.createGain();
  motorGain.gain.setValueAtTime(0.11, start);
  motorGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.44);
  motor.connect(motorLp).connect(motorGain).connect(dest);
  motor.start(start);
  motor.stop(start + 0.46);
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

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.36, now);
  master.connect(ctx.destination);

  // Immediate tactile needle drop + platter spin-up sound
  playNeedleDropAndSpinUp(ctx, master, now);

  // Continuous subtle vinyl crackle fading in as the needle lands
  const crackleSource = ctx.createBufferSource();
  crackleSource.buffer = createCrackleBuffer(ctx);
  crackleSource.loop = true;

  const crackleFilter = ctx.createBiquadFilter();
  crackleFilter.type = "bandpass";
  crackleFilter.frequency.value = 3400;
  crackleFilter.Q.value = 0.7;

  const crackleGain = ctx.createGain();
  crackleGain.gain.setValueAtTime(0.0001, now);
  crackleGain.gain.linearRampToValueAtTime(0.65, now + 0.25);

  crackleSource.connect(crackleFilter).connect(crackleGain).connect(master);
  crackleSource.start(now + 0.05);

  let barIndex = 0;
  const scheduleBar = () => {
    if (!engine || engine.ctx !== ctx) return;
    const t = ctx.currentTime + 0.04;
    const chord = CHORDS[barIndex % CHORDS.length];
    const bass = BASS[barIndex % BASS.length];

    playWarmChord(ctx, master, chord, t, BAR * 0.96);
    playBass(ctx, master, bass, t, BEAT * 1.9);
    playBass(ctx, master, bass * 1.5, t + BEAT * 2.5, BEAT * 1.1);

    // Gentle lo-fi kick pattern
    playKick(ctx, master, t);
    playKick(ctx, master, t + BEAT * 2.5);

    // Soft swung hi-hats
    for (let i = 0; i < 4; i++) {
      playHat(ctx, master, t + BEAT * i, i % 2 === 1);
      playHat(ctx, master, t + BEAT * i + BEAT * 0.54, false);
    }

    barIndex++;
  };

  // Begin lo-fi track right as the platter finishes spinning up
  const startTimeout = window.setTimeout(() => {
    if (!engine || engine.ctx !== ctx) return;
    scheduleBar();
    engine.loopTimer = window.setInterval(scheduleBar, BAR * 1000);
  }, 780);

  engine = {
    ctx,
    master,
    crackleSource,
    startTimeout,
  };
}

export function stopVinylMusic(): void {
  if (!engine) return;
  const current = engine;
  engine = null;

  if (current.startTimeout !== undefined) {
    window.clearTimeout(current.startTimeout);
  }
  if (current.loopTimer !== undefined) {
    window.clearInterval(current.loopTimer);
  }

  const now = current.ctx.currentTime;
  const sfxBus = current.ctx.createGain();
  sfxBus.gain.setValueAtTime(0.38, now);
  sfxBus.connect(current.ctx.destination);
  playNeedleLift(current.ctx, sfxBus, now);

  current.master.gain.cancelScheduledValues(now);
  current.master.gain.setValueAtTime(Math.max(current.master.gain.value, 0.0001), now);
  current.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

  window.setTimeout(() => {
    try {
      current.crackleSource.stop();
    } catch {
      // already stopped
    }
    void current.ctx.close().catch(() => {});
  }, 540);
}

let sfxCtx: AudioContext | null = null;

function getSfxCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sfxCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    sfxCtx = new AudioCtx();
  }
  if (sfxCtx.state === "suspended") {
    void sfxCtx.resume().catch(() => {});
  }
  return sfxCtx;
}

/** One-shot tactile needle drop + platter spin-up SFX (used with YouTube embed). */
export function playVinylDropSfx(): void {
  const ctx = getSfxCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const sfxBus = ctx.createGain();
  sfxBus.gain.setValueAtTime(0.45, now);
  sfxBus.connect(ctx.destination);
  playNeedleDropAndSpinUp(ctx, sfxBus, now);
}

/** One-shot crisp click + needle lift + vinyl slide-off + wind-down SFX. */
export function playVinylRemoveSfx(): void {
  const ctx = getSfxCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const sfxBus = ctx.createGain();
  sfxBus.gain.setValueAtTime(0.65, now);
  sfxBus.connect(ctx.destination);

  // Tactile mechanical latch "click" when grabbing/removing the vinyl
  const clickOsc = ctx.createOscillator();
  clickOsc.type = "triangle";
  clickOsc.frequency.setValueAtTime(1400, now);
  clickOsc.frequency.exponentialRampToValueAtTime(280, now + 0.022);
  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(0.55, now);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
  clickOsc.connect(clickGain).connect(sfxBus);
  clickOsc.start(now);
  clickOsc.stop(now + 0.03);

  // Secondary pop right as disc detaches from the spindle
  const popOsc = ctx.createOscillator();
  popOsc.type = "sine";
  popOsc.frequency.setValueAtTime(520, now + 0.032);
  popOsc.frequency.exponentialRampToValueAtTime(140, now + 0.068);
  const popGain = ctx.createGain();
  popGain.gain.setValueAtTime(0.0001, now + 0.028);
  popGain.gain.linearRampToValueAtTime(0.42, now + 0.034);
  popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.072);
  popOsc.connect(popGain).connect(sfxBus);
  popOsc.start(now + 0.028);
  popOsc.stop(now + 0.08);

  playNeedleLift(ctx, sfxBus, now);
}
