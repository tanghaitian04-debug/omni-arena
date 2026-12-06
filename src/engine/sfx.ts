// Procedural Arcade SFX Engine (Pure Web Audio API, Zero External Files)
export class ArcadeAudio {
  ctx: AudioContext | null = null;
  muted: boolean = false;
  constructor() {
    
  }

  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq: number, endFreq: number, duration: number, type: OscillatorType = 'sawtooth', vol = 0.16, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playNoise(duration = 0.14, vol = 0.18, highpass = 800, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const bufSize = Math.floor(this.ctx.sampleRate * duration);
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(highpass, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
  }

  click() {
    this.playTone(680, 960, 0.06, 'triangle', 0.12);
  }

  tick(urgent = false) {
    this.playTone(urgent ? 980 : 540, urgent ? 780 : 480, 0.05, 'square', urgent ? 0.13 : 0.07);
  }

  slash() {
    this.playNoise(0.11, 0.22, 1600);
    this.playTone(920, 260, 0.12, 'sawtooth', 0.18);
    this.playTone(1320, 1760, 0.09, 'triangle', 0.12, 0.04);
  }

  crit() {
    this.playNoise(0.22, 0.3, 600);
    this.playTone(180, 42, 0.28, 'sawtooth', 0.32);
    this.playTone(1480, 520, 0.18, 'square', 0.16, 0.02);
    this.playTone(880, 1760, 0.16, 'triangle', 0.14, 0.06);
  }

  guardBreak() {
    this.playNoise(0.24, 0.28, 2200);
    this.playTone(320, 95, 0.26, 'sawtooth', 0.22);
    this.playTone(210, 75, 0.3, 'square', 0.16, 0.06);
  }

  heal() {
    this.playTone(523, 659, 0.12, 'sine', 0.15, 0);
    this.playTone(659, 784, 0.14, 'sine', 0.15, 0.08);
    this.playTone(784, 1046, 0.2, 'triangle', 0.16, 0.16);
  }

  ultimate() {
    // Charge sweep
    this.playTone(220, 1280, 0.45, 'sawtooth', 0.22, 0);
    this.playTone(330, 1560, 0.42, 'triangle', 0.18, 0.05);
    // Impact explosion
    this.playNoise(0.45, 0.34, 240, 0.45);
    this.playTone(150, 32, 0.55, 'sawtooth', 0.36, 0.45);
    this.playTone(880, 220, 0.35, 'square', 0.2, 0.48);
  }

  ko() {
    this.playTone(160, 38, 0.5, 'sawtooth', 0.34, 0);
    this.playNoise(0.35, 0.28, 300, 0);
    // Victory fanfare chord
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.playTone(f, f * 1.01, 0.38, 'triangle', 0.15, 0.35 + idx * 0.09);
    });
  }
}

export const sfx = new ArcadeAudio();
