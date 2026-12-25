export interface PoodleKeyboardBindingInfo {
  forwardKeys: string[];
  leftKeys: string[];
  rightKeys: string[];
  leanKeys: string[];
  graspKeys: string[];
  ttsToggleKeys: string[];
}

export const POODLE_KEYBOARD_BINDINGS: PoodleKeyboardBindingInfo = {
  forwardKeys: ['KeyW', 'ArrowUp'],
  leftKeys: ['KeyA', 'ArrowLeft'],
  rightKeys: ['KeyD', 'ArrowRight'],
  leanKeys: ['KeyS', 'ArrowDown'],
  graspKeys: ['Space'],
  ttsToggleKeys: ['KeyT']
};
