export interface PoodleIndexManifestInfo {
  id: string;
  title: string;
  version: string;
  subsystems: string[];
}

export const POODLE_INDEX_MANIFEST: PoodleIndexManifestInfo = {
  id: 'PoodleRideAdventure',
  title: 'Poodle Ride Adventure',
  version: '2.5.0',
  subsystems: [
    'Characters',
    'Sound',
    'Visuals',
    'Engine',
    'Keyboard_And_Controllers',
    'Index',
    'Manor',
    'Plants',
    'Objects',
    'Play_Area',
    'Logic',
    'Legacy_Support'
  ]
};
