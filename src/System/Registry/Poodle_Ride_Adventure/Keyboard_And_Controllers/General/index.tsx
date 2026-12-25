export * from '../Keyboard/General';

export interface PoodleControllersOverviewInfo {
  subsystems: string[];
  description: string;
}

export const POODLE_CONTROLLERS_OVERVIEW: PoodleControllersOverviewInfo = {
  subsystems: ['Keyboard'],
  description: 'Input processing matrix supporting continuous keyboard polling, discrete tap-tempo rotation, and accessibility shortcuts.'
};
