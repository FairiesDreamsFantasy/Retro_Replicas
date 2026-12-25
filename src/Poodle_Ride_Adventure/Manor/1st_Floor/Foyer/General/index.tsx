export interface FoyerSpecs {
  roomName: string;
  widthFeet: number;
  lengthFeet: number;
  wallStyle: string;
  ledCount: number;
  doorwayDirection: 'South';
  hasRainbowSheen: boolean;
}

export const FOYER_SPECS: FoyerSpecs = {
  roomName: 'Grand Foyer of Peace',
  widthFeet: 400,
  lengthFeet: 1200,
  wallStyle: 'Fireproof Metallic Rainbow Vertical Stripes',
  ledCount: 4,
  doorwayDirection: 'South',
  hasRainbowSheen: true,
};

export const FOYER_RAINBOW_COLORS = [
  '#ff0000', // Red
  '#ff7f00', // Orange
  '#ffff00', // Yellow
  '#00ff00', // Green
  '#0000ff', // Blue
  '#4b0082', // Indigo
  '#8b00ff'  // Violet
];
