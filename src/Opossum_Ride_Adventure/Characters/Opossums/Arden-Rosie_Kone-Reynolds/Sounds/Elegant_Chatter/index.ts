/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Triggers Arden-Rosie's elegant chatter sequence using Web Audio API.
 * Pitch is 7% lower than Ashley's chatter.
 */
export function playArdenRosieElegantChatter(ctx: AudioContext, isRetro: boolean = false, destination: AudioNode = ctx.destination) {
  const now = ctx.currentTime;
  const chirpCount = 6;
  const spacing = 0.08;
  const duration = 0.04;
  const maxVolume = 0.200232;
  const waveType = isRetro ? "square" : "sawtooth";

  for (let i = 0; i < chirpCount; i++) {
    const startTime = now + i * spacing;
    const endTime = startTime + duration;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = waveType;
    // Arden-Rosie's elegant sweeps (7% lower than Ashley's)
    // Ashley: 1150 -> 380
    // Arden-Rosie: 1069.5 -> 353.4
    osc.frequency.setValueAtTime(1069.5, startTime);
    osc.frequency.exponentialRampToValueAtTime(353.4, endTime);

    gainNode.gain.setValueAtTime(maxVolume, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc.connect(gainNode);
    gainNode.connect(destination);

    osc.start(startTime);
    osc.stop(endTime);
  }
}
