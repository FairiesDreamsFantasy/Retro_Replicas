/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SlidingDoorSoundConfig {
  pitch: number;
  volume: number;
  duration: number;
}

export const defaultSlidingDoorConfig: SlidingDoorSoundConfig = {
  pitch: 160,
  volume: 0.65,
  duration: 1.2,
};
