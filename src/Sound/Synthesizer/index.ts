/**
 * Polyphonic Sound Synthesizer Engine
 * Optimized for low-latency, zero-spike polyphonic audio playback in Web Audio API.
 */

import { PolyphonicVoicePool, VoiceConfig, ActiveVoice } from './General';
export * from './General';

export class PolyphonicSynthesizer {
  private ctx: AudioContext;
  private outputGain: GainNode;
  private compressor: DynamicsCompressorNode;
  private voicePool: PolyphonicVoicePool;
  private voiceCounter: number = 0;

  constructor(ctx: AudioContext, destination: AudioNode, maxVoices: number = 24) {
    this.ctx = ctx;
    this.voicePool = new PolyphonicVoicePool(maxVoices);

    // High fidelity limiter & compressor to prevent CPU/audio spikes and distortion clipping
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
    this.compressor.knee.setValueAtTime(30, this.ctx.currentTime);
    this.compressor.ratio.setValueAtTime(12, this.ctx.currentTime);
    this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
    this.compressor.release.setValueAtTime(0.1, this.ctx.currentTime);

    this.outputGain = this.ctx.createGain();
    this.outputGain.gain.setValueAtTime(1.0, this.ctx.currentTime);

    this.outputGain.connect(this.compressor);
    this.compressor.connect(destination);
  }

  public setGain(level: number) {
    this.outputGain.gain.setValueAtTime(Math.max(0, level), this.ctx.currentTime);
  }

  public playPolyNote(config: VoiceConfig): string {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const voiceId = `voice_${++this.voiceCounter}_${Date.now()}`;

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = config.type;
    osc.frequency.setValueAtTime(config.frequency, now);

    // ADSR Envelope
    const attack = Math.max(0.001, config.attack);
    const decay = Math.max(0.001, config.decay);
    const sustain = Math.max(0.0001, config.sustain);
    const release = Math.max(0.001, config.release);
    const peakGain = Math.max(0.0001, config.gain);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(peakGain, now + attack);
    gainNode.gain.linearRampToValueAtTime(peakGain * sustain, now + attack + decay);

    osc.connect(gainNode);

    let pannerNode: StereoPannerNode | undefined;
    if (typeof config.pan === 'number' && this.ctx.createStereoPanner) {
      pannerNode = this.ctx.createStereoPanner();
      pannerNode.pan.setValueAtTime(Math.max(-1, Math.min(1, config.pan)), now);
      gainNode.connect(pannerNode);
      pannerNode.connect(this.outputGain);
    } else {
      gainNode.connect(this.outputGain);
    }

    osc.start(now);

    const totalDuration = attack + decay + release + 0.1;
    osc.stop(now + totalDuration);

    // Release envelope schedule
    gainNode.gain.setValueAtTime(peakGain * sustain, now + attack + decay);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + totalDuration);

    const activeVoice: ActiveVoice = {
      id: voiceId,
      osc,
      gainNode,
      pannerNode,
      startTime: now,
      releaseTime: now + totalDuration,
      stopTimeout: setTimeout(() => {
        this.voicePool.stopVoice(voiceId);
      }, totalDuration * 1000 + 50)
    };

    this.voicePool.registerVoice(voiceId, activeVoice);
    return voiceId;
  }

  public stopAllVoices() {
    this.voicePool.clearAll();
  }
}
