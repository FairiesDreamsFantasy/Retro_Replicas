/**
 * General Polyphonic Synthesizer Voice & Oscillator Helpers
 * High-performance polyphonic voice allocation and spike-prevention utilities.
 */

export interface VoiceConfig {
  frequency: number;
  type: OscillatorType;
  gain: number;
  attack: number;
  decay: number;
  sustain: number;
  release: number;
  pan?: number;
}

export interface ActiveVoice {
  id: string;
  osc: OscillatorNode;
  gainNode: GainNode;
  pannerNode?: StereoPannerNode | PannerNode;
  startTime: number;
  releaseTime: number;
  stopTimeout: any;
}

export class PolyphonicVoicePool {
  private maxVoices: number;
  private activeVoices: Map<string, ActiveVoice> = new Map();

  constructor(maxVoices: number = 16) {
    this.maxVoices = maxVoices;
  }

  public getActiveVoiceCount(): number {
    return this.activeVoices.size;
  }

  public canAllocateVoice(): boolean {
    return this.activeVoices.size < this.maxVoices;
  }

  public registerVoice(id: string, voice: ActiveVoice) {
    // Voice stealing if over capacity
    if (this.activeVoices.size >= this.maxVoices) {
      const oldestId = this.activeVoices.keys().next().value;
      if (oldestId) {
        this.stopVoice(oldestId);
      }
    }
    this.activeVoices.set(id, voice);
  }

  public stopVoice(id: string) {
    const voice = this.activeVoices.get(id);
    if (voice) {
      try {
        if (voice.stopTimeout) clearTimeout(voice.stopTimeout);
        voice.osc.stop();
        voice.osc.disconnect();
        voice.gainNode.disconnect();
        if (voice.pannerNode) voice.pannerNode.disconnect();
      } catch (e) {
        // Safe node cleanup ignore
      }
      this.activeVoices.delete(id);
    }
  }

  public clearAll() {
    this.activeVoices.forEach((_v, id) => this.stopVoice(id));
    this.activeVoices.clear();
  }
}
