export interface CedellaKeyboardLayoutInfo {
  layoutId: 'Cedella';
  name: string;
  description: string;
  forwardKeys: string[];
  reverseKeys: string[];
  turnLeftKeys: string[];
  turnRightKeys: string[];
  barkKeys: string[];
  areaInfoKeys: string[];
  leanKeys: string[];
  collarKeys: string[];
  petKeys: string[];
  jumpKeys: string[];
  usesWasdForSteering: boolean;
}

export const C湧DELLA_KEYBOARD_LAYOUT: CedellaKeyboardLayoutInfo = {
  layoutId: 'Cedella',
  name: 'Cédella Original Layout',
  description: 'Pure Arrow-Key movement matrix preserving S for Bark and A for Area Descriptions without ASDW steering interference.',
  forwardKeys: ['ArrowUp'],
  reverseKeys: ['ArrowDown'],
  turnLeftKeys: ['ArrowLeft'],
  turnRightKeys: ['ArrowRight'],
  barkKeys: ['KeyS'],
  areaInfoKeys: ['KeyA'],
  leanKeys: ['KeyL'],
  collarKeys: ['KeyC'],
  petKeys: ['KeyP'],
  jumpKeys: ['Space'],
  usesWasdForSteering: false
};
