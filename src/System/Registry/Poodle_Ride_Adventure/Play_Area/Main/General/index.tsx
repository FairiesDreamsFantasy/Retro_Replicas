export * from '../Game_View/General';
export * from '../Menu_Bar/General';

export interface PoodlePlayAreaMainInfo {
  tag: 'main';
  role: string;
  subComponents: string[];
}

export const POODLE_PLAY_AREA_MAIN_INFO: PoodlePlayAreaMainInfo = {
  tag: 'main',
  role: 'main',
  subComponents: ['MenuBar', 'GameView']
};
