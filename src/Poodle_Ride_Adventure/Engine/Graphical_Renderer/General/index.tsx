/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RendererConfig {
  viewportWidth: number;
  viewportHeight: number;
  fieldOfViewDeg: number;
  maxRenderDistance: number;
  enableDiurnalLighting: boolean;
  colorPaletteMode: 'true_color' | 'retro_palette' | 'grayscale';
  fpsTarget: number;
}

export const DEFAULT_RENDERER_CONFIG: RendererConfig = {
  viewportWidth: 1024,
  viewportHeight: 768,
  fieldOfViewDeg: 75,
  maxRenderDistance: 2000,
  enableDiurnalLighting: true,
  colorPaletteMode: 'true_color',
  fpsTarget: 60,
};

export interface CameraTransform {
  x: number;
  y: number;
  z: number;
  pitch: number;
  yaw: number;
  roll: number;
  zoom: number;
}

export const DEFAULT_CAMERA_TRANSFORM: CameraTransform = {
  x: 0,
  y: 0,
  z: 0,
  pitch: 0,
  yaw: 0,
  roll: 0,
  zoom: 1.0,
};

export function calculatePerspectiveScale(distance: number, fovDeg: number, viewportHeight: number): number {
  const fovRad = (fovDeg * Math.PI) / 180;
  const focalLength = (viewportHeight / 2) / Math.tan(fovRad / 2);
  return focalLength / Math.max(1, distance);
}
