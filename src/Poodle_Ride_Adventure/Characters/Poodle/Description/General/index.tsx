export * from '../Dimensions/General';

export interface PoodleDescriptionInfo {
  name: string;
  species: string;
  furColor: string;
  eyeColor: string;
  noseType: string;
  accessories: string[];
  text: string;
}

export const POODLE_DESCRIPTION_TEXT = "A white poodle with her head perched on top of her neck for stability. She has a cartoon pink button round nose (no nostrils), shiny blue eyes, and a girl-like head form. Her skin is a refined peach color with a hint of shine. She wears a pink collar with horizontal white diamonds and a pink tiara with a heart-shaped gem. Her legs are thickened by 3%. Her tail stands diagonally at an acute angle, wagging like a spring with an enlarged furry ball tip (5% larger).";

export const POODLE_DESCRIPTION_INFO: PoodleDescriptionInfo = {
  name: 'Poodle',
  species: 'Giant Royal White Poodle',
  furColor: '#ffffff',
  eyeColor: '#00bfff',
  noseType: 'Cartoon pink button round nose (no nostrils)',
  accessories: ['Pink tiara with heart-shaped gem', 'Pink collar with horizontal white diamonds'],
  text: POODLE_DESCRIPTION_TEXT
};
