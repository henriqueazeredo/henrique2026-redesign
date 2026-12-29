"use client";

import { useEffect } from "react";

/**
 * Global subtle interaction sounds (hover tick + click tap) synthesized via
 * Web Audio API, inspired by shedsgns.me. Unlocks cleanly on the first user
 * gesture with zero external audio assets.
 */
export function InteractionSounds() {
  useEffect(() => {
    let ctx: AudioContext | null = null;
    let unlocked = false;
    let lastHovered: Element | null = null;
    let lastHoverTime = 0;

    function getContext(): AudioContext | null {
      if (ctx) return ctx;
      const AudioCtx =
        window.AudioContext ||
        (window as typeof window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      return ctx;
    }

    function unlock(audioCtx: AudioContext): Promise<void> {
      if (unlocked) return Promise.resolve();
      unlocked = true;
      const buffer = audioCtx.createBuffer(1, 1, 22050);
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.connect(audioCtx.destination);
      source.start(0);
      if (audioCtx.state === "suspended") {
        return audioCtx.resume().catch(() => {});
      }
      return Promise.resolve();
    }

    function playClick(audioCtx: AudioContext) {
      const now = audioCtx.currentTime;
      const master = audioCtx.createGain();
      master.gain.value = 0.42;
      master.connect(audioCtx.destination);

      const length = Math.floor(0.022 * audioCtx.sampleRate);
      const noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      const tau = 0.0022 * audioCtx.sampleRate;
      for (let i = 0; i < length; i++) {
        data[i] = (2 * Math.random() - 1) * Math.exp(-i / tau);
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 4800;
      filter.Q.value = 1.4;

      const noiseGain = audioCtx.createGain();
      noiseGain.gain.setValueAtTime(0.18, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

      noise.connect(filter).connect(noiseGain).connect(master);
      noise.start(now);
      noise.stop(now + 0.03);

      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 1900;

      const oscGain = audioCtx.createGain();
      oscGain.gain.setValueAtTime(0.0001, now);
      oscGain.gain.exponentialRampToValueAtTime(0.045, now + 0.001);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

      osc.connect(oscGain).connect(master);
      osc.start(now);
      osc.stop(now + 0.03);
    }

    function playHover(audioCtx: AudioContext) {
      const now = audioCtx.currentTime;
      const master = audioCtx.createGain();
      master.gain.value = 0.38;
      master.connect(audioCtx.destination);

      const length = Math.floor(0.014 * audioCtx.sampleRate);
      const noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      const tau = 0.0016 * audioCtx.sampleRate;
      for (let i = 0; i < length; i++) {
        data[i] = (2 * Math.random() - 1) * Math.exp(-i / tau);
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 5400;
      filter.Q.value = 1.8;

      const noiseGain = audioCtx.createGain();
      noiseGain.gain.setValueAtTime(0.14, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

      noise.connect(filter).connect(noiseGain).connect(master);
      noise.start(now);
      noise.stop(now + 0.02);

      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 2600;

      const oscGain = audioCtx.createGain();
      oscGain.gain.setValueAtTime(0.0001, now);
      oscGain.gain.exponentialRampToValueAtTime(0.018, now + 0.001);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

      osc.connect(oscGain).connect(master);
      osc.start(now);
      osc.stop(now + 0.014);
    }

    function handlePointerDown(e: PointerEvent) {
      if (e.button !== 0) return;
      const target = e.target as Element | null;
      if (!target || !target.closest("a, button")) return;

      const audioCtx = getContext();
      if (audioCtx) {
        const trigger = () => playClick(audioCtx);
        const unlockPromise = unlock(audioCtx);
        if (audioCtx.state === "running") {
          trigger();
        } else {
          Promise.resolve(unlockPromise)
            .then(() => {
              if (audioCtx.state === "suspended") {
                return audioCtx.resume();
              }
            })
            .then(() => {
              if (audioCtx.state === "running") trigger();
            })
            .catch(() => {});
        }
      }

      if (
        typeof navigator !== "undefined" &&
        typeof navigator.vibrate === "function"
      ) {
        navigator.vibrate(8);
      }
    }

    function handlePointerOver(e: PointerEvent) {
      if (
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
        e.pointerType !== "mouse"
      ) {
        return;
      }

      const target = e.target as Element | null;
      if (!target) return;

      const interactive = target.closest("a, button");
      if (!interactive || interactive === lastHovered) return;

      const related = e.relatedTarget as Node | null;
      if (related && interactive.contains(related)) return;

      const now = performance.now();
      if (now - lastHoverTime < 90) {
        lastHovered = interactive;
        lastHoverTime = now;
        return;
      }

      lastHovered = interactive;
      lastHoverTime = now;

      const audioCtx = getContext();
      if (audioCtx && audioCtx.state === "running") {
        playHover(audioCtx);
      }
    }

    function handlePointerOut(e: PointerEvent) {
      if (!lastHovered) return;
      const related = e.relatedTarget as Node | null;
      if (related && lastHovered.contains(related)) return;
      const target = e.target as Element | null;
      if (target && target.closest("a, button") === lastHovered) {
        lastHovered = null;
      }
    }

    function handleFirstGesture() {
      const audioCtx = getContext();
      if (audioCtx) {
        void unlock(audioCtx);
      }
      window.removeEventListener("pointerdown", handleFirstGesture, true);
      window.removeEventListener("keydown", handleFirstGesture, true);
      window.removeEventListener("touchstart", handleFirstGesture, true);
    }

    window.addEventListener("pointerdown", handleFirstGesture, true);
    window.addEventListener("keydown", handleFirstGesture, true);
    window.addEventListener("touchstart", handleFirstGesture, {
      capture: true,
      passive: true,
    });
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);

    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture, true);
      window.removeEventListener("keydown", handleFirstGesture, true);
      window.removeEventListener("touchstart", handleFirstGesture, true);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, []);

  return null;
}
