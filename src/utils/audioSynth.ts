/**
 * Web Audio API Industrial Sound Synthesizer for CARTT
 * Zero external audio files — 100% procedurally generated sound effects.
 */

class IndustrialAudioSynth {
  private ctx: AudioContext | null = null;
  private pumpOsc: OscillatorNode | null = null;
  private pumpGain: GainNode | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Heavy hydraulic ram metallic slam/thud
  playRamActuation() {
    this.initCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Sub bass thud
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.25);

    gain.gain.setValueAtTime(0.6, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);

    // Metal scrape/clank noise
    const bufferSize = this.ctx.sampleRate * 0.15;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, now);
    filter.Q.setValueAtTime(3.0, now);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.3, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);

    whiteNoise.start(now);
    whiteNoise.stop(now + 0.16);
  }

  // High-pressure gas or fluid bleed hiss
  playHighPressureHiss(duration = 0.5) {
    this.initCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2200, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
    noise.stop(now + duration + 0.05);
  }

  // Electrical Triplex pump continuous rumble
  startPumpRumble() {
    this.initCtx();
    if (!this.ctx || this.pumpOsc) return;
    const now = this.ctx.currentTime;

    this.pumpOsc = this.ctx.createOscillator();
    this.pumpGain = this.ctx.createGain();
    this.pumpOsc.type = 'sawtooth';
    this.pumpOsc.frequency.setValueAtTime(58, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, now);

    this.pumpGain.gain.setValueAtTime(0.12, now);

    this.pumpOsc.connect(filter);
    filter.connect(this.pumpGain);
    this.pumpGain.connect(this.ctx.destination);
    this.pumpOsc.start(now);
  }

  stopPumpRumble() {
    if (this.pumpOsc && this.pumpGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.pumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      setTimeout(() => {
        try {
          this.pumpOsc?.stop();
          this.pumpOsc?.disconnect();
          this.pumpOsc = null;
          this.pumpGain = null;
        } catch {}
      }, 220);
    }
  }

  // Click / toggle switch audio
  playSwitchClick() {
    this.initCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.04);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  // Emergency Klaxon / Warning alert tone
  playWarningBeep() {
    this.initCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.setValueAtTime(659, now + 0.1);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  // Aliases for semantic clarity
  playRamImpact() {
    this.playRamActuation();
  }

  playKlaxon() {
    this.playWarningBeep();
  }
}

export const audioSynth = new IndustrialAudioSynth();
