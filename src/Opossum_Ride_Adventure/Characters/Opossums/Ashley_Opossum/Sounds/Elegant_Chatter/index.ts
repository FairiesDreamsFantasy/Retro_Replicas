/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Triggers Ashley's sturdy, cheerful chatter sequence using Web Audio API.
 * High-speed clicks and stable bird-like sweeping frequencies matching her sturdy poise.
 */
export function playAshleyElegantChatter(ctx: AudioContext, isRetro: boolean = false, destination: AudioNode = ctx.destination) {
  const now = ctx.currentTime;
  const chirpCount = 6;
  const spacing = 0.08;
  const duration = 0.04;
  const maxVolume = 0.200232; // Amplified by 8% as requested
  const waveType = isRetro ? "square" : "sawtooth";

  for (let i = 0; i < chirpCount; i++) {
    const startTime = now + i * spacing;
    const endTime = startTime + duration;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = waveType;
    // Ashley's sturdy sweeps (slightly deeper base but high range frequency)
    osc.frequency.setValueAtTime(1150, startTime);
    osc.frequency.exponentialRampToValueAtTime(380, endTime);

    gainNode.gain.setValueAtTime(maxVolume, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc.connect(gainNode);
    gainNode.connect(destination);

    osc.start(startTime);
    osc.stop(endTime);
  }
}
