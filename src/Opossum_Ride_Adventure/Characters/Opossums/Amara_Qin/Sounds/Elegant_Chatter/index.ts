/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Triggers Amara Qin's unique majestic Elegant Chatter sound sequence using the Web Audio API.
 * High-speed, clear, and bright chirrups reflecting her white-furred majestic presence.
 */
export function playAmaraElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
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
    // Bright and clear majestic sweeps for Amara Qin
    osc.frequency.setValueAtTime(1400, startTime);
    osc.frequency.exponentialRampToValueAtTime(500, endTime);

    gainNode.gain.setValueAtTime(maxVolume, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc.connect(gainNode);
    gainNode.connect(destination);

    osc.start(startTime);
    osc.stop(endTime);
  }
}
