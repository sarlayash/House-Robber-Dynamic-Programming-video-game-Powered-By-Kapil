class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playCoinLoot(tier: 'coins' | 'cash' | 'gold' = 'coins') {
    if (tier === 'gold') {
      this.playTone(659.25, 0.12, 'triangle', 0.13, 0);
      this.playTone(880, 0.14, 'triangle', 0.14, 0.06);
      this.playTone(1318.5, 0.24, 'sine', 0.15, 0.12);
    } else if (tier === 'cash') {
      this.playTone(587.33, 0.1, 'triangle', 0.12, 0);
      this.playTone(880, 0.18, 'sine', 0.13, 0.06);
    } else {
      this.playTone(783.99, 0.1, 'sine', 0.11, 0);
      this.playTone(1046.5, 0.16, 'sine', 0.12, 0.055);
    }
  }

  public playUnloot() {
    this.playTone(440, 0.09, 'sine', 0.08, 0);
    this.playTone(329.63, 0.12, 'sine', 0.07, 0.05);
  }

  public playAlarmBlocked() {
    this.playTone(220, 0.11, 'sawtooth', 0.09, 0);
    this.playTone(165, 0.16, 'sawtooth', 0.09, 0.09);
  }

  public playStep() {
    this.playTone(190, 0.045, 'triangle', 0.05, 0);
  }

  public playSuboptimal() {
    this.playTone(392, 0.14, 'triangle', 0.1, 0);
    this.playTone(349.23, 0.2, 'triangle', 0.1, 0.11);
  }

  public playLevelWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.24, 'triangle', 0.13, idx * 0.085);
    });
    this.playTone(1318.51, 0.45, 'sine', 0.14, 0.36);
  }

  public playCertificate() {
    const chord = [523.25, 659.25, 783.99, 987.77, 1046.5];
    chord.forEach((freq, idx) => {
      this.playTone(freq, 0.55, 'sine', 0.1, idx * 0.06);
    });
  }
}

export const soundFX = new SoundEngine();
