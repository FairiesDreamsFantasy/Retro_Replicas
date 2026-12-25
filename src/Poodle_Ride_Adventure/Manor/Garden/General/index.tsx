export interface GardenSpecs {
  zoneName: string;
  widthFeet: number;
  lengthFeet: number;
  barrierHeightFeet: number;
  fenceHeightFeet: number;
  benchPosition: { xRatio: number; yOffset: number };
  tablePosition: { xRatio: number; yOffset: number };
}

export const GARDEN_SPECS: GardenSpecs = {
  zoneName: 'Garden of Peace & Ecological Sanctuary',
  widthFeet: 1200,
  lengthFeet: 400,
  barrierHeightFeet: 40,
  fenceHeightFeet: 4,
  benchPosition: { xRatio: 0.2, yOffset: 150 },
  tablePosition: { xRatio: 0.7, yOffset: 180 },
};

export interface GardenTemporalEvent {
  id: string;
  name: string;
  day?: number; // 0=Sun, 1=Mon, 2=Tue, etc.
  startHour: number;
  endHour: number;
  emoji: string;
  direction: 'West' | 'East' | 'South' | 'North';
  description: string;
}

export const GARDEN_TEMPORAL_EVENTS: GardenTemporalEvent[] = [
  {
    id: 'white_rabbit_tea',
    name: 'White Rabbit Tea Party',
    day: 2, // Tuesday
    startHour: 15,
    endHour: 16.5,
    emoji: '🐇☕',
    direction: 'West',
    description: 'A girl riding a white rabbit enjoying tea along the fence.'
  },
  {
    id: 'opossum_recycling',
    name: 'Opossum Recycling Route',
    day: 5, // Friday
    startHour: 17,
    endHour: 18,
    emoji: '🐀♻️',
    direction: 'West',
    description: 'An opossum helper actively managing neighborhood recycling.'
  },
  {
    id: 'pink_fox_cleaning',
    name: 'Pink Fox Morning Sweeping',
    startHour: 7,
    endHour: 8,
    emoji: '🦊🧹',
    direction: 'West',
    description: 'A pink fox sweeping the garden pathways.'
  },
  {
    id: 'yellow_poodle_library',
    name: 'Yellow Poodle Book Lending',
    startHour: 7,
    endHour: 18,
    emoji: '🐩📚',
    direction: 'West',
    description: 'Yellow upright poodle borrowing/returning literature.'
  },
  {
    id: 'rastafarian_girl_fox',
    name: 'Rastafarian Girl on Fox',
    day: 5, // Friday
    startHour: 14,
    endHour: 15,
    emoji: '👧🦊',
    direction: 'East',
    description: 'Rastafarian Girl riding a friendly red fox.'
  },
  {
    id: 'jack_opossum_trash',
    name: 'Gray Jack Opossum Waste Logistics',
    startHour: 10,
    endHour: 11,
    emoji: '🐀🗑️',
    direction: 'East',
    description: 'Gray jack opossum organizing clean waste management.'
  }
];
