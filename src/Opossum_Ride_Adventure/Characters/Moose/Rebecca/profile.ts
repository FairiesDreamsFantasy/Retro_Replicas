/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MooseCharacter {
  name: string;
  type: "Cow" | "Bull";
  color: string; // White
  belief: string; // Babylonian Christian
  description: string;
}

export const REBECCA_MOOSE: MooseCharacter = {
  name: "Rebecca",
  type: "Cow",
  color: "White",
  belief: "Babylonian Christian",
  description: "A majestic, pure white cow moose representing a Babylonian Christian perspective. Unlike the fiercely Rastafarian opossums (Melissa, Ashley, and Amara) who oppose Babylon entirely, Rebecca follows her own theological path under her snowy fur."
};
