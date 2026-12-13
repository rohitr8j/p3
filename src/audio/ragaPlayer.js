/**
 * Pure Web Audio API Indian Raga & Tanpura Drone synthesizer.
 * Lets visitors genuinely listen to meditative raga notes right inside the editorial card.
 */
export class RagaAudioPlayer {
  constructor(onTick) {
    this.ctx = null;
    this.isPlaying = false;
    this.trackIndex = 0;
    this.intervalId = null;
    this.droneOscs = [];
    this.masterGain = null;
    this.step = 0;
    this.onTick = onTick;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  startDrone() {
    this.stopDrone();
    const baseFreqs = [130.81, 196.0, 261.63]; // C3 (Sa), G3 (Pa), C4 (Sa)
    baseFreqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = i === 1 ? 'triangle' : 'sawtooth';
      osc.frequency.value = freq;

      filter.type = 'lowpass';
      filter.frequency.value = 340 + i * 80;

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.05 / (i + 1), this.ctx.currentTime + 1.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();

      this.droneOscs.push({ osc, gain });
    });
  }

  stopDrone() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.droneOscs.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.15);
        osc.stop(now + 0.5);
      } catch {
        // ignore stopped osc
      }
    });
    this.droneOscs = [];
  }

  pluckNote(freq) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    // Gentle Indian meend (micro-glide)
    osc.frequency.exponentialRampToValueAtTime(freq * 1.004, now + 0.18);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq * 2.4, now);
    filter.Q.value = 2.2;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.28, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);

    osc.connect(filter);
    overtone.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.5);
    overtone.stop(now + 2.5);
  }

  toggle(track) {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.play(track);
    return true;
  }

  play(track) {
    this.initContext();
    this.isPlaying = true;
    this.startDrone();

    const pattern = [0, 2, 3, 4, 6, 4, 3, 2, 1, 0, 4, 7, 6, 4, 2, 0];
    const trigger = () => {
      if (!this.isPlaying) return;
      const idx = pattern[this.step % pattern.length];
      const freq = track.scale[idx % track.scale.length];
      this.pluckNote(freq);
      this.step += 1;
      if (this.onTick) this.onTick(this.step);
    };

    trigger();
    this.intervalId = window.setInterval(trigger, 920);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.stopDrone();
  }
}
