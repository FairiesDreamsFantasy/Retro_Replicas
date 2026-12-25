export type Direction = 'North' | 'South' | 'East' | 'West';
export type TTSLanguage = 'EN_US' | 'En_Rastafari' | 'En_JP_UK' | 'En_JP_US' | 'Japanese' | 'EN_En-RP';
export type BitMode = '64-bit' | '32-bit' | '16-bit' | '8-bit';
export type GameLevel = 'Staging Garden' | 'Zion Garden';

export interface GridPos {
  x: number;
  y: number;
}

export type GameArea = 'Staging Garden' | 'Ramp' | 'Porch' | 'Zion Garden';

export interface GameState {
  score: number;
  isGameOver: boolean;
  isPlaying: boolean;
  rabbitY: number;
  rabbitVelocity: number;
  obstacles: Obstacle[];
  distance: number;
  direction: Direction;
  isPoweredUp: boolean;
  ttsLanguage: TTSLanguage;
  ttsEngine: 'native' | 'gemini';
  bitMode: BitMode;
  gridX: number;
  gridY: number;
  screenReaderText: string;
  showGirlOnOpossum: boolean;
  currentLevel: GameLevel;
  area: GameArea;
  rampStep: number;
  opossumGridX: number;
  opossumGridY: number;
  aKeyPressCount: number;
  lastAKeyPressTime: number;
  isInteracting: boolean;
  interactionChoice: 'none' | 'adventure' | 'tea' | 'share_rabbit';
  hasSharedRabbit: boolean;
  isWaitingForYN: boolean;
  isRidingOpossum: boolean;
  activeQuestion: 'none' | 'ride_opossum' | 'tea_party_or_adventure';
  lastTurnType: 'none' | 'left' | 'right';
  hasRefusedShare: boolean;
  hasFedOpossum: boolean;
  isTTSEnabled: boolean;
  isSelfishSequenceActive: boolean;
  selfishSequenceStep: number;
  girlInGarden: boolean;
  girlGardenX: number;
  girlGardenY: number;
  isPOV: boolean;
  keySequence: string[];
  isCSTEnabled: boolean;
  showSunRays: boolean;
  doorwayStep: number;
  isLeaning: boolean;
  isGraspingCollar: boolean;
  isAutomated: boolean;
  isInputLearnActive: boolean;
  isSpanked: boolean;
  moonPhase: number;
}

export interface Obstacle {
  id: string;
  x: number;
  width: number;
  height: number;
  passed: boolean;
}

export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600; // 4:3 Aspect Ratio for VGA compatibility
export const GROUND_Y = 500;
export const RABBIT_X = 100;
export const GRAVITY = 0.6;
export const JUMP_FORCE = -15;
export const OBSTACLE_SPEED = 5;
export const SPAWN_RATE = 1500; // ms
export const TRUE_BLACK = '#020202';
