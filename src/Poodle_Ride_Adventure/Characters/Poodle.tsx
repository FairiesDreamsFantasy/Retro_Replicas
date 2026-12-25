import React from 'react';
import {
  POODLE_DESCRIPTION as MODULAR_POODLE_DESCRIPTION,
  PoodleAsset as MODULAR_PoodleAsset,
  renderPoodleFullCharacter
} from './Poodle/index';
import { PoodleOverlay as ModularPoodleOverlay } from './POV/index';

export * from './Poodle/index';
export * from './POV/index';

export const POODLE_DESCRIPTION = MODULAR_POODLE_DESCRIPTION;
export const PoodleAsset = MODULAR_PoodleAsset;

export function drawPoodleRiderView(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLeaning: boolean,
  isGraspingCollar: boolean,
  time: number
) {
  renderPoodleFullCharacter(ctx, width, height, isLeaning, isGraspingCollar, time);
}

export const PoodleOverlay = ModularPoodleOverlay;

