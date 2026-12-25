/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Triggers Saffron Rose's unique Elegant Chatter sound sequence using the Web Audio API.
 * 2% lower than Melissa's elegant chatter in pitch (frequency) and volume.
 */
export function playSaffronElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
  const now = ctx.currentTime;
  const chirpCount = 6;
  const spacing = 0.08;
  const duration = 0.04;
  
  // Melissa's volume was 0.200232. Saffron is 2% lower:
  const maxVolume = 0.196227; 
  const waveType = isRetro ? "square" : "sawtooth";

  // Melissa's frequencies: 1300 -> 450. Saffron is 2% lower:
  const startFreq = 1274; // 1300 * 0.98
  const endFreq = 441;    // 450 * 0.98

  for (let i = 0; i < chirpCount; i++) {
    const startTime = now + i * spacing;
    const endTime = startTime + duration;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = waveType;
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, endTime);

    gainNode.gain.setValueAtTime(maxVolume, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc.connect(gainNode);
    gainNode.connect(destination);

    osc.start(startTime);
    osc.stop(endTime);
  }
}
