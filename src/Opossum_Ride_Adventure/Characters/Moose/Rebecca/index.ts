/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { REBECCA_MOOSE } from "./profile";
import * as Animations from "./Animations";

export const RebeccaMooseCharacter = {
  profile: REBECCA_MOOSE,
  ...Animations,
  draw3D: (ctx: CanvasRenderingContext2D, px: number, py: number, ow: number, oh: number) => {
    // Rebecca is a cow moose, so isBull is false. She is pure white!
    Animations.drawRebecca3D(ctx, px, py, ow, oh, false);
  }
};
