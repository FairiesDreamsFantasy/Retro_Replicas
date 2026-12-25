import { getSharedAudioContext } from "../../../../utils/tts";

/**
 * BGM Synthesizer Module
 * Procedural music generation using the Web Audio API for immersive, 
 * dynamic background soundscapes.
 */
export class BGMSynthesizer {
  private ctx: AudioContext | null = null;

  constructor() {
    this.ctx = getSharedAudioContext();
  }

  generateAmbientPad(frequency: number = 440) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 4);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 4);
  }
}
