export * from '../Cedella/General';
export * from '../Arden_Denis/General';
export * from '../Keyboard/General';

export interface KeyboardsControllersManifest {
  subsystems: string[];
  supportedLayouts: string[];
  defaultLayout: 'Cedella';
  description: string;
}

export const KEYBOARD_CONTROLLERS_MANIFEST: KeyboardsControllersManifest = {
  subsystems: ['Cedella', 'Arden_Denis', 'Keyboard'],
  supportedLayouts: ['Cedella (Original Arrow Keys)', 'Arden_Denis (ASDW Navigation)'],
  defaultLayout: 'Cedella',
  description: 'Multi-layout input matrix supporting original Cédella arrow-key mechanics and alternative Arden Denis ASDW mappings.'
};
