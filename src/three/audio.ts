// Procedural Web Audio API music-box melody & subtle interaction SFX

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;
  private melodyTimer: number | null = null;
  private stepIdx = 0;
  private timePhase = 0;

  // Sweet pentatonic music-box notes (Hz)
  private readonly dayScale = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33];
  private readonly sunsetScale = [440.0, 523.25, 587.33, 659.25, 783.99, 659.25, 523.25, 440.0];
  private readonly nightScale = [392.0, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0];

  public init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.28;
    this.masterGain.connect(this.ctx.destination);
    this.startMelodyLoop();
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.28, this.ctx.currentTime, 0.08);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setTimePhase(phase: number) {
    this.timePhase = phase;
  }

  private playTone(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0,
  ) {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  private startMelodyLoop() {
    if (this.melodyTimer !== null) return;
    const tick = () => {
      if (this.ctx && this.ctx.state === 'running' && !this.muted) {
        const scale =
          this.timePhase < 0.35
            ? this.dayScale
            : this.timePhase < 0.72
              ? this.sunsetScale
              : this.nightScale;
        const note = scale[this.stepIdx % scale.length];
        this.playTone(note, 1.35, 0.09, 'sine');
        if (this.stepIdx % 4 === 0) {
          this.playTone(note * 0.5, 2.1, 0.05, 'triangle');
        }
        this.stepIdx++;
      }
      const interval = this.timePhase > 0.7 ? 950 : 780;
      this.melodyTimer = window.setTimeout(tick, interval);
    };
    this.melodyTimer = window.setTimeout(tick, 500);
  }

  public playChoiceChime() {
    this.init();
    this.playTone(659.25, 0.28, 0.14, 'triangle', 0);
    this.playTone(880.0, 0.42, 0.14, 'sine', 0.08);
  }

  public playHeartBurst() {
    this.init();
    this.playTone(523.25, 0.45, 0.12, 'sine', 0);
    this.playTone(659.25, 0.5, 0.12, 'sine', 0.09);
    this.playTone(783.99, 0.65, 0.14, 'sine', 0.18);
    this.playTone(1046.5, 0.8, 0.1, 'triangle', 0.27);
  }

  public playObjectiveComplete() {
    this.init();
    this.playTone(587.33, 0.35, 0.14, 'triangle', 0);
    this.playTone(783.99, 0.45, 0.14, 'sine', 0.1);
    this.playTone(987.77, 0.6, 0.12, 'sine', 0.2);
  }

  public playFootstep() {
    if (!this.ctx || !this.masterGain || this.muted || this.ctx.state !== 'running') return;
    this.playTone(135 + Math.random() * 25, 0.06, 0.035, 'triangle');
  }

  public dispose() {
    if (this.melodyTimer !== null) {
      clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
