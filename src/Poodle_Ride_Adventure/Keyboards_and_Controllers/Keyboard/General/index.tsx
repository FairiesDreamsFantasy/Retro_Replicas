import { C湧DELLA_KEYBOARD_LAYOUT, CedellaKeyboardLayoutInfo } from '../../Cedella/General';
import { ARDEN_DENIS_KEYBOARD_LAYOUT, ArdenDenisKeyboardLayoutInfo } from '../../Arden_Denis/General';

export type KeyboardLayoutType = 'Cedella' | 'Arden_Denis';

export interface KeyboardLayoutsCatalog {
  defaultLayout: KeyboardLayoutType;
  Cedella: CedellaKeyboardLayoutInfo;
  Arden_Denis: ArdenDenisKeyboardLayoutInfo;
}

export const KEYBOARD_LAYOUTS: KeyboardLayoutsCatalog = {
  defaultLayout: 'Cedella',
  Cedella: C湧DELLA_KEYBOARD_LAYOUT,
  Arden_Denis: ARDEN_DENIS_KEYBOARD_LAYOUT
};

export const POODLE_KEYBOARD_BINDINGS = C湧DELLA_KEYBOARD_LAYOUT;
