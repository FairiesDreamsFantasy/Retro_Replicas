export interface ArdenDenisKeyboardLayoutInfo {
  layoutId: 'Arden_Denis';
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

export const ARDEN_DENIS_KEYBOARD_LAYOUT: ArdenDenisKeyboardLayoutInfo = {
  layoutId: 'Arden_Denis',
  name: 'Arden Denis ASDW Layout',
  description: 'Alternative action-adventure ASDW / WASD keyboard matrix mapping W/S/A/D directly to steering and navigation.',
  forwardKeys: ['KeyW', 'ArrowUp'],
  reverseKeys: ['KeyS', 'ArrowDown'],
  turnLeftKeys: ['KeyA', 'ArrowLeft'],
  turnRightKeys: ['KeyD', 'ArrowRight'],
  barkKeys: ['KeyO', 'KeyB'],
  areaInfoKeys: ['KeyI'],
  leanKeys: ['KeyL'],
  collarKeys: ['KeyC'],
  petKeys: ['KeyP'],
  jumpKeys: ['Space'],
  usesWasdForSteering: true
};
