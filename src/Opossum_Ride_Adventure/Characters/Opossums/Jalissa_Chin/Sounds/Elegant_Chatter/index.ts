/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Triggers Jalissa Chin's unique Elegant Chatter sound sequence using the Web Audio API.
 * Pitch and volume are designed mathematically to be exactly halfway between Melissa's and Saffron's.
 */
export function playJalissaElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
  const now = ctx.currentTime;
  const chirpCount = 6;
  const spacing = 0.08;
  const duration = 0.04;
  
  // Halfway between Melissa's (0.200232) and Saffron's (0.196227) volume:
  const maxVolume = 0.19823; 
  const waveType = isRetro ? "square" : "sawtooth";

  // Halfway between Melissa's (1300 -> 450) and Saffron's (1274 -> 441) frequencies:
  const startFreq = 1287;
  const endFreq = 445.5;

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
