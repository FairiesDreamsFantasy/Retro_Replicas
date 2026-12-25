export interface PoodleMenuBarInfo {
  tag: 'div';
  component: 'PoodleMenuBar';
  position: 'above_game_view';
  actions: string[];
}

export const POODLE_MENU_BAR_INFO: PoodleMenuBarInfo = {
  tag: 'div',
  component: 'PoodleMenuBar',
  position: 'above_game_view',
  actions: ['Compass', 'InputLearn', 'TTS', 'Audio']
};
