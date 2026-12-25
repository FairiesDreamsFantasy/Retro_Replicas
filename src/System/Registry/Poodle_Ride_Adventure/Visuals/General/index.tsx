export * from '../Animations/General';

export interface PoodleVisualsInfo {
  resolution: string;
  canvasPipeline: string;
  colorProfile: string;
  aspectRatio: string;
}

export const POODLE_VISUALS_MANIFEST: PoodleVisualsInfo = {
  resolution: '800x600 Scaled',
  canvasPipeline: 'HTML5 Canvas 2D Perspective Projection',
  colorProfile: 'SRGB High Contrast Diurnal',
  aspectRatio: '4:3 Responsive'
};
