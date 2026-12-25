/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SlidingDoorSoundConfig, defaultSlidingDoorConfig } from '../General';

export function playSlidingDoorOpen(ctx: AudioContext, dest: AudioNode, config: SlidingDoorSoundConfig = defaultSlidingDoorConfig) {
  const now = ctx.currentTime;
  const duration = config.duration;

  // 1. Initial Mechanical "Click" (Rollers engaging)
  const clickOsc = ctx.createOscillator();
  const clickGain = ctx.createGain();
  clickOsc.type = "square";
  clickOsc.frequency.setValueAtTime(800, now);
  clickOsc.frequency.exponentialRampToValueAtTime(100, now + 0.05);
  clickGain.gain.setValueAtTime(0, now);
  clickGain.gain.linearRampToValueAtTime(config.volume * 0.3, now + 0.005);
  clickGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.05);
  clickOsc.connect(clickGain);
  clickGain.connect(dest);
  clickOsc.start(now);
  clickOsc.stop(now + 0.05);

  // 2. Metallic Brass Resonance (Multiple Harmonics)
  const harmonics = [1, 2.1, 3.4, 5.2];
  harmonics.forEach((h, index) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = index === 0 ? "triangle" : "sine";
    const baseFreq = config.pitch * h;
    osc.frequency.setValueAtTime(baseFreq, now);
    // Subtle pitch drift as it moves
    osc.frequency.linearRampToValueAtTime(baseFreq * 1.05, now + duration);
    
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(config.volume * (0.4 / h), now + 0.2);
    g.gain.setValueAtTime(config.volume * (0.4 / h), now + duration - 0.3);
    g.gain.exponentialRampToValueAtTime(1e-4, now + duration);
    
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + duration);
  });

  // 3. Realistic Friction Noise (Track/Rail interaction)
  try {
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    // High-pass for the "hiss" of the track
    const hpFilter = ctx.createBiquadFilter();
    hpFilter.type = "highpass";
    hpFilter.frequency.setValueAtTime(1200, now);
    
    // Bandpass for the "rumble" of the rollers
    const bpFilter = ctx.createBiquadFilter();
    bpFilter.type = "bandpass";
    bpFilter.frequency.setValueAtTime(450, now);
    bpFilter.frequency.linearRampToValueAtTime(650, now + duration);
    bpFilter.Q.setValueAtTime(2.5, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0, now);
    noiseGain.gain.linearRampToValueAtTime(config.volume * 0.5, now + 0.15);
    noiseGain.gain.setValueAtTime(config.volume * 0.5, now + duration - 0.2);
    noiseGain.gain.exponentialRampToValueAtTime(1e-4, now + duration);

    noise.connect(hpFilter);
    hpFilter.connect(bpFilter);
    bpFilter.connect(noiseGain);
    noiseGain.connect(dest);

    noise.start(now);
    noise.stop(now + duration);
  } catch (e) {
    // Fallback
  }
}
