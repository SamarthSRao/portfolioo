"use client";

export type SoundEffect = "tick" | "press" | "release" | "toggle";

export const SFX_STORAGE_KEY = "sam-sfx-enabled";

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.12);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

export function isSfxEnabled(): boolean {
  if (typeof document === "undefined") return true;
  return document.documentElement.getAttribute("data-sfx") !== "off";
}

function playNoiseLayer(
  ctx: AudioContext,
  master: GainNode,
  opts: {
    freq: number;
    q: number;
    attack: number;
    decay: number;
    peak: number;
    offset?: number;
  }
) {
  const start = ctx.currentTime + (opts.offset ?? 0);
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(opts.freq, start);
  filter.Q.setValueAtTime(opts.q, start);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(opts.peak, start + opts.attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + opts.attack + opts.decay);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);

  src.start(start);
  src.stop(start + opts.attack + opts.decay + 0.02);
}

function playToneLayer(
  ctx: AudioContext,
  master: GainNode,
  opts: {
    freq: number;
    attack: number;
    decay: number;
    peak: number;
    offset?: number;
  }
) {
  const start = ctx.currentTime + (opts.offset ?? 0);
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(opts.freq, start);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(opts.peak, start + opts.attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + opts.attack + opts.decay);

  osc.connect(gain);
  gain.connect(master);

  osc.start(start);
  osc.stop(start + opts.attack + opts.decay + 0.02);
}

function triggerSfx(ctx: AudioContext, effect: SoundEffect) {
  const master = ctx.createGain();
  master.gain.value = 0.85;
  master.connect(ctx.destination);

  switch (effect) {
    case "press":
      playNoiseLayer(ctx, master, {
        freq: 1800,
        q: 1.3,
        attack: 0.001,
        decay: 0.022,
        peak: 0.3,
      });
      playToneLayer(ctx, master, {
        freq: 1100,
        attack: 0.001,
        decay: 0.014,
        peak: 0.08,
      });
      break;

    case "release":
      playNoiseLayer(ctx, master, {
        freq: 4600,
        q: 1.6,
        attack: 0.001,
        decay: 0.018,
        peak: 0.24,
      });
      playToneLayer(ctx, master, {
        freq: 3200,
        attack: 0.001,
        decay: 0.014,
        peak: 0.05,
        offset: 0.004,
      });
      break;

    case "tick":
      playNoiseLayer(ctx, master, {
        freq: 5400,
        q: 1.6,
        attack: 0.001,
        decay: 0.018,
        peak: 0.26,
      });
      playToneLayer(ctx, master, {
        freq: 2600,
        attack: 0.001,
        decay: 0.012,
        peak: 0.05,
      });
      break;

    case "toggle":
      playNoiseLayer(ctx, master, {
        freq: 2200,
        q: 1.5,
        attack: 0.001,
        decay: 0.018,
        peak: 0.26,
      });
      playNoiseLayer(ctx, master, {
        freq: 3800,
        q: 1.5,
        attack: 0.001,
        decay: 0.02,
        peak: 0.22,
        offset: 0.024,
      });
      break;
  }
}

export function playSfx(effect: SoundEffect, force = false) {
  if (!force && !isSfxEnabled()) return;
  const ctx = getContext();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    void ctx
      .resume()
      .then(() => triggerSfx(ctx, effect))
      .catch(() => {});
    return;
  }

  triggerSfx(ctx, effect);
}

