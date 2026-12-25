/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SlidingDoorSoundConfig, defaultSlidingDoorConfig } from '../General';

export function playSlidingDoorShut(ctx: AudioContext, dest: AudioNode, config: SlidingDoorSoundConfig = defaultSlidingDoorConfig) {
  const now = ctx.currentTime;
  const duration = config.duration;

  // 1. Metallic Brass Resonance (Multiple Harmonics)
  const harmonics = [1, 2.15, 3.45, 5.3];
  harmonics.forEach((h, index) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = index === 0 ? "triangle" : "sine";
    const baseFreq = config.pitch * h;
    osc.frequency.setValueAtTime(baseFreq * 1.05, now);
    // Pitch lowers slightly as it slows down to shut
    osc.frequency.linearRampToValueAtTime(baseFreq, now + duration);
    
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(config.volume * (0.35 / h), now + 0.1);
    g.gain.setValueAtTime(config.volume * (0.35 / h), now + duration - 0.25);
    g.gain.exponentialRampToValueAtTime(1e-4, now + duration);
    
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + duration);
  });

  // 2. Realistic Friction Noise (Track/Rail interaction)
  try {
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const hpFilter = ctx.createBiquadFilter();
    hpFilter.type = "highpass";
    hpFilter.frequency.setValueAtTime(1000, now);
    
    const bpFilter = ctx.createBiquadFilter();
    bpFilter.type = "bandpass";
    bpFilter.frequency.setValueAtTime(600, now);
    bpFilter.frequency.linearRampToValueAtTime(400, now + duration);
    bpFilter.Q.setValueAtTime(2.2, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0, now);
    noiseGain.gain.linearRampToValueAtTime(config.volume * 0.4, now + 0.1);
    noiseGain.gain.setValueAtTime(config.volume * 0.4, now + duration - 0.25);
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

  // 3. Final Mechanical "Latch" & Thump (Double-vault impact)
  const impactTime = now + duration - 0.1;
  
  // Low thump
  const thumpOsc = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thumpOsc.type = "sine";
  thumpOsc.frequency.setValueAtTime(120, impactTime);
  thumpOsc.frequency.exponentialRampToValueAtTime(40, impactTime + 0.1);
  thumpGain.gain.setValueAtTime(0, impactTime);
  thumpGain.gain.linearRampToValueAtTime(config.volume * 0.9, impactTime + 0.01);
  thumpGain.gain.exponentialRampToValueAtTime(1e-4, impactTime + 0.15);
  thumpOsc.connect(thumpGain);
  thumpGain.connect(dest);
  thumpOsc.start(impactTime);
  thumpOsc.stop(impactTime + 0.15);

  // Metallic "Ring" on impact
  const ringOsc = ctx.createOscillator();
  const ringGain = ctx.createGain();
  ringOsc.type = "triangle";
  ringOsc.frequency.setValueAtTime(440, impactTime);
  ringGain.gain.setValueAtTime(0, impactTime);
  ringGain.gain.linearRampToValueAtTime(config.volume * 0.4, impactTime + 0.005);
  ringGain.gain.exponentialRampToValueAtTime(1e-4, impactTime + 0.3);
  ringOsc.connect(ringGain);
  ringGain.connect(dest);
  ringOsc.start(impactTime);
  ringOsc.stop(impactTime + 0.3);
}
