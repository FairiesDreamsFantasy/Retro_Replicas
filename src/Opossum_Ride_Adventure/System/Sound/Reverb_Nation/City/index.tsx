/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Procedural reverb generator for the City profile.
 * Models an urban canyon with hard concrete reflections and high noise floor.
 */
export class CityReverbProfile {
  private impulseBuffer: AudioBuffer | null = null;

  public getOrCreateImpulseResponse(ctx: AudioContext): AudioBuffer {
    if (this.impulseBuffer) return this.impulseBuffer;

    const sampleRate = ctx.sampleRate;
    const duration = 2.0;
    const numSamples = sampleRate * duration;
    const buffer = ctx.createBuffer(2, numSamples, sampleRate);

    const leftData = buffer.getChannelData(0);
    const rightData = buffer.getChannelData(1);

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 4.2);
      // Hard building reflections
      const reflection = Math.abs(Math.sin(t * Math.PI * 120)) > 0.9 ? 1.5 : 0.8;
      
      leftData[i] = (Math.random() * 2 - 1) * decay * reflection * 0.4;
      rightData[i] = (Math.random() * 2 - 1) * decay * reflection * 0.4;
    }

    this.impulseBuffer = buffer;
    return buffer;
  }
}
