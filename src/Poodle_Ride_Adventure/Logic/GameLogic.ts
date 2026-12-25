import { Direction } from '../../types';

export interface GameState {
  isPlaying: boolean;
  isGameOver: boolean;
  gridX: number;
  gridY: number;
  direction: Direction;
  screenReaderText: string;
  hasAnnouncedWelcome: boolean;
  isJumping: boolean;
  jumpY: number;
  area: 'Foyer' | 'Garden' | 'Porch' | 'West_Blue_Carpeted_Playground' | 'East_White_Carpeted_Playground';
  doorwayStep: number;
  isCSTEnabled: boolean;
  showSunRays: boolean;
  ttsEngine: 'native' | 'gemini';
  isTTSEnabled: boolean;
  isLeaning: boolean;
  isGraspingCollar: boolean;
  isAutomated: boolean;
  isInputLearnActive: boolean;
  isSpanked: boolean;
  moonPhase: number;
  lastGoatSoundTime: number;
  lightingMode: 'Day' | 'Evening' | 'Night';
  choices: string[] | null;
}

export const GRID_SIZE = 400; // Expanded by 350 feet from original 50

export const INVASIVE_PLANTS = [
  {
    name: "Japanese Knotweed",
    benefit: "Goats eating this prevent it from damaging building foundations and displacing native riverbank species. It's a highly aggressive invader that can grow through concrete."
  },
  {
    name: "English Ivy",
    benefit: "By consuming English Ivy, goats prevent it from strangling trees and creating 'ivy deserts' where nothing else can grow on the forest floor."
  },
  {
    name: "Kudzu",
    benefit: "Known as 'the vine that ate the South', goats are one of the few effective ways to control Kudzu without heavy herbicides, protecting local biodiversity."
  },
  {
    name: "Multiflora Rose",
    benefit: "Goats enjoy the thorny Multiflora Rose, which otherwise forms impenetrable thickets that block wildlife movement and crowd out native shrubs."
  }
];

export const INITIAL_STATE: GameState = {
  isPlaying: false,
  isGameOver: false,
  gridX: Math.floor(GRID_SIZE / 2),
  gridY: Math.floor(GRID_SIZE / 2),
  direction: 'North',
  screenReaderText: '',
  hasAnnouncedWelcome: false,
  isJumping: false,
  jumpY: 0,
  area: 'Foyer',
  doorwayStep: 0,
  isCSTEnabled: false,
  showSunRays: false,
  ttsEngine: 'native',
  isTTSEnabled: true,
  isLeaning: false,
  isGraspingCollar: false,
  isAutomated: false,
  isInputLearnActive: false,
  isSpanked: false,
  moonPhase: 0,
  lastGoatSoundTime: Date.now(),
  lightingMode: 'Day',
  choices: null,
};

export const DIRECTIONS: Direction[] = ['North', 'East', 'South', 'West'];
export const MOVE_COOLDOWN = 150;

export function getCSTTime() {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  return new Date(utc + (3600000 * -6));
}

export function getLightingMode(hour: number): 'Day' | 'Evening' | 'Night' {
  if (hour >= 21 || hour < 4) return 'Night';
  if (hour >= 18 && hour < 21) return 'Evening';
  return 'Day';
}
