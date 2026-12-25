import type { EqualizerSettings } from '../types/music';

class AudioEngine {
  private audio: HTMLAudioElement;
  private ctx: AudioContext | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private filters: {
    bass?: BiquadFilterNode;
    lowMid?: BiquadFilterNode;
    mid?: BiquadFilterNode;
    highMid?: BiquadFilterNode;
    treble?: BiquadFilterNode;
  } = {};
  private isInitialized = false;

  constructor() {
    this.audio = new Audio();
    this.audio.crossOrigin = 'anonymous';
    this.audio.preload = 'metadata';
  }

  public init() {
    if (this.isInitialized) return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.sourceNode = this.ctx.createMediaElementSource(this.audio);
      this.gainNode = this.ctx.createGain();
      this.analyserNode = this.ctx.createAnalyser();
      this.analyserNode.fftSize = 128; // 64 frequency bins
      this.analyserNode.smoothingTimeConstant = 0.8;

      // 5-Band Biquad Filters
      this.filters.bass = this.ctx.createBiquadFilter();
      this.filters.bass.type = 'lowshelf';
      this.filters.bass.frequency.value = 60;

      this.filters.lowMid = this.ctx.createBiquadFilter();
      this.filters.lowMid.type = 'peaking';
      this.filters.lowMid.frequency.value = 250;
      this.filters.lowMid.Q.value = 1.0;

      this.filters.mid = this.ctx.createBiquadFilter();
      this.filters.mid.type = 'peaking';
      this.filters.mid.frequency.value = 1000;
      this.filters.mid.Q.value = 1.0;

      this.filters.highMid = this.ctx.createBiquadFilter();
      this.filters.highMid.type = 'peaking';
      this.filters.highMid.frequency.value = 4000;
      this.filters.highMid.Q.value = 1.0;

      this.filters.treble = this.ctx.createBiquadFilter();
      this.filters.treble.type = 'highshelf';
      this.filters.treble.frequency.value = 12000;

      // Connect graph
      this.sourceNode
        .connect(this.filters.bass)
        .connect(this.filters.lowMid)
        .connect(this.filters.mid)
        .connect(this.filters.highMid)
        .connect(this.filters.treble)
        .connect(this.analyserNode)
        .connect(this.gainNode)
        .connect(this.ctx.destination);

      this.isInitialized = true;
    } catch (e) {
      console.warn('AudioContext init deferred:', e);
    }
  }

  public async resumeContext() {
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  public getAudioElement() {
    return this.audio;
  }

  public loadTrack(url: string) {
    this.audio.src = url;
    this.audio.load();
  }

  public async play() {
    this.init();
    await this.resumeContext();
    return this.audio.play();
  }

  public pause() {
    this.audio.pause();
  }

  public seek(seconds: number) {
    if (isFinite(seconds)) {
      this.audio.currentTime = seconds;
    }
  }

  public setVolume(val: number) {
    const clamped = Math.max(0, Math.min(1, val));
    this.audio.volume = clamped;
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(clamped, this.ctx.currentTime);
    }
  }

  public setPlaybackRate(rate: number) {
    this.audio.playbackRate = Math.max(0.25, Math.min(2.5, rate));
  }

  public setEqualizer(settings: EqualizerSettings) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.filters.bass) this.filters.bass.gain.setValueAtTime(settings.bass, now);
    if (this.filters.lowMid) this.filters.lowMid.gain.setValueAtTime(settings.lowMid, now);
    if (this.filters.mid) this.filters.mid.gain.setValueAtTime(settings.mid, now);
    if (this.filters.highMid) this.filters.highMid.gain.setValueAtTime(settings.highMid, now);
    if (this.filters.treble) this.filters.treble.gain.setValueAtTime(settings.treble, now);
  }

  public getFrequencyData(array: Uint8Array<ArrayBuffer>): void {
    if (this.analyserNode) {
      this.analyserNode.getByteFrequencyData(array);
    } else {
      array.fill(0);
    }
  }

  public getAnalyserFrequencyBinCount(): number {
    return this.analyserNode ? this.analyserNode.frequencyBinCount : 64;
  }
}

export const audioEngine = new AudioEngine();

