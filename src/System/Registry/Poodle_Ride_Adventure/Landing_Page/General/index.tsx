export * from '../Header/General';
export * from '../Main/General';

export interface PoodleLandingRegistryCatalog {
  elements: string[];
  template: string;
}

export const POODLE_LANDING_CATALOG: PoodleLandingRegistryCatalog = {
  elements: ['Header', 'Main'],
  template: 'PoodleRideAdventure_Landing'
};
