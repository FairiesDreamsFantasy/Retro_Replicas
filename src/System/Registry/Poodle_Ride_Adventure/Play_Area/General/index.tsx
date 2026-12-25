export * from '../Header/General';
export * from '../Main/General';

export interface PoodlePlayAreaRegistryCatalog {
  elements: string[];
  subsystems: string[];
}

export const POODLE_PLAY_AREA_CATALOG: PoodlePlayAreaRegistryCatalog = {
  elements: ['Header', 'Main', 'Main/Menu_Bar', 'Main/Game_View'],
  subsystems: ['CanvasProjection', 'MenuBarNavigation', 'AudioFeedback']
};
