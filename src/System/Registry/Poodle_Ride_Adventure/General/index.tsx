export * from '../Landing_Page/General';
export * from '../Play_Area/General';
export * from '../Characters/General';
export * from '../Sound/General';
export * from '../Visuals/General';
export * from '../Engine/General';
export * from '../Keyboards_and_Controllers/General';
export * from '../Index/General';

export interface PoodleRideAdventureRegistryCatalog {
  gameId: 'PoodleRideAdventure';
  title: string;
  version: string;
  subsystems: string[];
}

export const POODLE_RIDE_ADVENTURE_REGISTRY_CATALOG: PoodleRideAdventureRegistryCatalog = {
  gameId: 'PoodleRideAdventure',
  title: 'Poodle Ride Adventure',
  version: 'v2.5.0',
  subsystems: [
    'Landing_Page',
    'Play_Area',
    'Characters',
    'Sound',
    'Visuals',
    'Engine',
    'Keyboard_And_Controllers',
    'Index',
    'Manor',
    'Plants',
    'Objects',
    'Logic'
  ]
};
