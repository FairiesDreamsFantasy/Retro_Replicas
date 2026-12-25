/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AdThemeColor = 'lime' | 'pink' | 'emerald';

export interface InterstitialAdProps {
  onClose?: () => void;
  onAdComplete?: () => void;
  gameName?: string;
  themeColor?: AdThemeColor;
  skipCountdownSeconds?: number;
  maxDurationSeconds?: number;
  zoneId?: string;
  reviveId?: string;
}
