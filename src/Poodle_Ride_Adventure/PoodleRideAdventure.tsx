import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Play, Rabbit as DogIcon, Compass, Hand, Info, Zap, Download, Clock, Heart, DollarSign, X } from 'lucide-react';
import { PoodleRideAdventuresInterstitialAds } from '../System/Ads/Interstitial';
import { PoodleSoundEngine } from './Sound';
import { Direction, GAME_WIDTH, GAME_HEIGHT, TRUE_BLACK } from '../types';
import { GameState, INITIAL_STATE, DIRECTIONS, MOVE_COOLDOWN, getCSTTime, getLightingMode, INVASIVE_PLANTS, GRID_SIZE } from './Logic/GameLogic';
import { PHYSICS_GAIT_CONFIG, evaluateBoundaryCollisions, calculateVerticalJumpHeight, projectWorldToScreen, calculateAcousticAttenuationDb, PoodleGameEngineCard } from './Engine';
import { FOYER_SPECS } from './Manor/1st_Floor/Foyer/General';
import { GARDEN_SPECS } from './Manor/Garden/General';
import { POODLE_DESCRIPTION, PoodleOverlay, drawPoodleRiderView } from './Characters/Poodle';
import { ScreenReader } from './Logic/ScreenReader';
import { getManorPlace, drawFoyer, drawGarden, drawWindowViews } from './Manor';
import { drawTree, drawBerryBush } from './Plants/GardenPlants';
import { 
  drawTable, 
  drawGoat, 
  drawBench, 
  drawGirlRidingOpossum, 
  drawFence, 
  drawSouthBarrier, 
  drawSubwayTrain, 
  drawRailwayTracks,
  drawDoors,
  drawPoodlePOV
} from './Objects/GardenObjects';
import { detectHardwareProfile, applyLegacyConstraints } from './Legacy_Support/HardwareOptimization';
import { PlayArea, ScreenReaderManager, ScreenReaderRef } from './Play_Area';
import { Header, Footer, ChoiceInterface } from './General';
import { Accessibility } from './AI';

// Poodle Ride Adventure uses an amplified sound engine (+20% higher than previous 1.40 factor => 1.68 / 168%)
const audio = new PoodleSoundEngine(1.68);

const DynamicTelemetryPanel: React.FC<{ state: GameState }> = ({ state }) => {
  const currentHour = getCSTTime().getHours();
  const isNight = currentHour >= 21 || currentHour < 4;
  
  // Calculate dynamic acoustic attenuation from double doors (center: 200, 0 in Foyer, 200, 400 in Garden)
  const doorX = 200;
  const doorY = state.area === 'Foyer' ? 0 : 400;
  const acousticDb = calculateAcousticAttenuationDb(doorX, doorY, state.gridX, state.gridY, 90.0, 5.0, 0.005);

  // Compute boundaries
  const distNorth = 400 - state.gridY;
  const distSouth = state.gridY;
  const distEast = 400 - state.gridX;
  const distWest = state.gridX;

  // Jump physics telemetry
  const jumpHeight = state.isJumping ? calculateVerticalJumpHeight(0.3) : 0.0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      {/* Core Poodle Simulation Config Card */}
      <PoodleGameEngineCard />

      {/* Real-Time Live Mathematical Telemetry Panel */}
      <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300 space-y-2">
        <div className="text-pink-400 font-bold border-b border-white/10 pb-1">REAL-TIME KINEMATIC & ACOUSTIC TELEMETRY</div>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
          <div>X-Coordinate: <span className="text-white font-semibold">{state.gridX.toFixed(4)} ft</span></div>
          <div>Y-Coordinate: <span className="text-white font-semibold">{state.gridY.toFixed(4)} ft</span></div>
          <div>Orientation Angle: <span className="text-white font-semibold">{state.direction === 'North' ? '90.000°' : state.direction === 'East' ? '0.000°' : state.direction === 'South' ? '270.000°' : '180.000°'}</span></div>
          <div>Active Environment: <span className="text-white font-semibold">{state.area.toUpperCase()}</span></div>
          <div>Jump Trajectory: <span className="text-pink-300 font-semibold">{state.isJumping ? `ACTIVE (+${jumpHeight.toFixed(4)} ft)` : 'GROUNDED'}</span></div>
          <div>Garden Doors: <span className="text-white font-semibold">Slide open and shut</span></div>
        </div>

        <div className="border-t border-white/5 pt-1.5 space-y-1 text-[10px] text-stone-400">
          <div className="text-pink-300 font-semibold uppercase tracking-wider text-[9px]">Acoustic & Geometrical Attenuation</div>
          <div>Doorway Sound Level: <span className="text-white">{acousticDb.toFixed(4)} dB (Inverse Square Law)</span></div>
          <div className="flex justify-between">
            <span>Wall Dist: N: {distNorth}ft | S: {distSouth}ft</span>
            <span>E: {distEast}ft | W: {distWest}ft</span>
          </div>
          <div>Projection Frame Mode: <span className="text-pink-400 font-semibold uppercase">LinearPerspectiveProjection3D</span></div>
        </div>
      </div>
    </div>
  );
};

export default function PoodleRideAdventure() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const screenReaderRef = useRef<ScreenReaderRef>(null);

  const [isMuted, setIsMuted] = useState(false);
  const [keyboardLayout, setKeyboardLayout] = useState<'Cedella' | 'Arden_Denis'>('Cedella');
  const [barkNotifications, setBarkNotifications] = useState(false); // OFF by default
  const barkNotificationsRef = useRef(false);

  // Configure sound amplification and mute controls
  useEffect(() => {
    audio.setAmplification(1.68);
  }, []);

  useEffect(() => {
    audio.setVolume(isMuted ? 0 : 1);
  }, [isMuted]);
  const [showAd, setShowAd] = useState(true);
  const [pendingState, setPendingState] = useState<any>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  const ambientIntervalRef = useRef<any>(null);
  const keysPressed = useRef<Set<string>>(new Set());
  const lastMoveTime = useRef<number>(0);
  const lastRotateTime = useRef<number>(0);
  const lastKeyTime = useRef<{ [key: string]: number }>({});
  const aTapCount = useRef<number>(0);
  const aTapTimeout = useRef<any>(null);

  const gameStateRef = useRef<GameState>(gameState);
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  const announceToScreenReader = useCallback((text: string) => {
    if (gameStateRef.current.isTTSEnabled) {
      screenReaderRef.current?.announce(text);
    }
  }, []);

  const speak = useCallback((text: string, lang: any = 'EN_US') => {
    if (gameStateRef.current.isTTSEnabled) {
      audio.speak(text, lang);
    }
  }, []);

  const toggleKeyboardLayout = useCallback(() => {
    setKeyboardLayout(prev => {
      const next = prev === 'Cedella' ? 'Arden_Denis' : 'Cedella';
      const msg = `Keyboard layout switched to ${next === 'Cedella' ? 'Cédella original arrow keys' : 'Arden Denis ASDW navigation'}.`;
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      return next;
    });
  }, [speak, announceToScreenReader]);

  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      isGameOver: false,
      gridX: Math.floor(GRID_SIZE / 2),
      gridY: Math.floor(GRID_SIZE / 2),
      direction: 'North',
    }));
    
    if (!gameState.hasAnnouncedWelcome) {
      const welcomeMsg = `Welcome to a poodle ride. You are in a massive foyer, ${GRID_SIZE} feet by ${GRID_SIZE} feet, with high ceilings. ${POODLE_DESCRIPTION} You are sitting on her back. Use the arrow keys to move. The 'UP' key goes forward, the 'Left' and 'Right' keys are used for turning left or right, and the 'Down' key is used to go reverse. Your space bar is used for jumping.`;
      audio.speak(welcomeMsg, 'EN_US');
      announceToScreenReader(welcomeMsg);
      setGameState(prev => ({ ...prev, hasAnnouncedWelcome: true }));
    } else {
      audio.speak("Journey resumed.", 'EN_US');
    }
  };

  // Continuous 64-Bit Ambient Mixer Loop (City Sounds, Garden Chimes, Environmental FX)
  useEffect(() => {
    if (gameState.isPlaying && !isMuted) {
      ambientIntervalRef.current = setInterval(() => {
        const { gridY, area } = gameStateRef.current;
        const cstDate = getCSTTime();
        const hour = cstDate.getHours();

        if (area === 'Foyer') {
          // Street sounds to the North (upper half)
          if (gridY > FOYER_SPECS.lengthFeet / 2) {
            audio.playAmbientStreet(0, 0, -1);
          } else {
            // Chimes to the South (lower half)
            audio.playAmbientChimes(0, 0, 1);
          }
        } else if (area === 'Garden') {
          // Continuous garden chimes spatialized
          audio.playAmbientChimes((Math.random() * 2 - 1) * 0.6, 0, 0.8);
          // Railway rumble to the South (low Y)
          if (gridY < GARDEN_SPECS.lengthFeet * 0.08) {
            audio.playRailwayRumble(0, 0, 1);
          }
          // Opossum hunting sounds from 22:00 to 06:30
          if ((hour >= 22 || hour < 6) || (hour === 6 && cstDate.getMinutes() < 30)) {
            if (Math.random() < 0.15) {
              audio.playOpossumHunt(Math.random() * 2 - 1, 0, Math.random() * 2 - 1);
            }
          }
        }
      }, 2500);
    } else {
      if (ambientIntervalRef.current) clearInterval(ambientIntervalRef.current);
    }
    return () => {
      if (ambientIntervalRef.current) clearInterval(ambientIntervalRef.current);
    };
  }, [gameState.isPlaying, isMuted]);

  const moveForward = useCallback(() => {
    const state = gameStateRef.current;
    const soundArea = (state.area === 'West_Blue_Carpeted_Playground' || state.area === 'East_White_Carpeted_Playground')
      ? 'Foyer'
      : state.area;
    audio.playPoodleForward(soundArea);
    
    let { gridX, gridY, direction, area, doorwayStep } = state;
    let nextX = gridX;
    let nextY = gridY;
    let nextArea = area;
    let nextDoorwayStep = doorwayStep;
    let msg = "Moving forward.";
    let wallDesc = "";

    const stride = PHYSICS_GAIT_CONFIG.strideFeet;
    switch (direction) {
      case 'North': nextY += stride; break;
      case 'South': nextY -= stride; break;
      case 'East': nextX += stride; break;
      case 'West': nextX -= stride; break;
    }

    // Modular Place Doorway Transition Logic
    const currentPlace = getManorPlace(area);
    const transition = currentPlace.getDoorwayTransition(gridX, gridY, direction, doorwayStep, currentPlace.boundaries.maxY);
    if (transition) {
      nextArea = transition.nextArea;
      if (transition.nextY !== undefined) nextY = transition.nextY;
      if (transition.nextX !== undefined) nextX = transition.nextX;
      nextDoorwayStep = transition.nextDoorwayStep;
      msg = transition.message;

      // Play high-fidelity Garden Doors slide open and shut sounds
      if (nextArea !== area) {
        audio.playSlidingDoorOpen();
        setTimeout(() => {
          audio.playSlidingDoorShut();
        }, 550);
      }
    }

    // Modular Boundaries & Wall Descriptions
    if (nextDoorwayStep === 0) {
      const collision = evaluateBoundaryCollisions(nextX, nextY, currentPlace.boundaries.maxX, currentPlace.boundaries.maxY);
      if (collision.isCollided) {
        wallDesc = currentPlace.getWallDescription(nextX, nextY, direction, getCSTTime()) || '';
        if (wallDesc) {
          speak(wallDesc, 'EN_US');
          announceToScreenReader(wallDesc);
          return;
        }
      }
    }

    // Spatial audio cues triggered by target place
    const targetPlace = getManorPlace(nextArea);
    targetPlace.triggerSpatialAudio(nextX, nextY, direction, targetPlace.boundaries.maxY, getCSTTime(), audio);

    if (msg !== "Moving forward.") {
      audio.speak(msg, 'EN_US');
    }
    announceToScreenReader(msg);

    setGameState(prev => ({
      ...prev,
      gridX: nextX,
      gridY: nextY,
      area: nextArea,
      doorwayStep: nextDoorwayStep
    }));
  }, [speak, announceToScreenReader]);

  const moveReverse = useCallback(() => {
    audio.playPoodleThump();
    const state = gameStateRef.current;
    let { gridX, gridY, direction, area } = state;
    let nextX = gridX;
    let nextY = gridY;
    
    const stride = PHYSICS_GAIT_CONFIG.strideFeet;
    switch (direction) {
      case 'North': nextY -= stride; break;
      case 'South': nextY += stride; break;
      case 'East': nextX -= stride; break;
      case 'West': nextX += stride; break;
    }

    const currentPlace = getManorPlace(area);
    const collision = evaluateBoundaryCollisions(nextX, nextY, currentPlace.boundaries.maxX, currentPlace.boundaries.maxY);
    if (collision.isCollided) return;

    announceToScreenReader("Backing up.");
    setGameState(prev => ({ ...prev, gridX: nextX, gridY: nextY }));
  }, [announceToScreenReader]);

  const rotate = useCallback((delta: number) => {
    const now = Date.now();
    if (now - lastRotateTime.current < 200) return;
    lastRotateTime.current = now;

    const state = gameStateRef.current;
    const currentIndex = DIRECTIONS.indexOf(state.direction);
    const nextIndex = (currentIndex + delta + DIRECTIONS.length) % DIRECTIONS.length;
    const nextDirection = DIRECTIONS[nextIndex];
    const msg = nextDirection;
    
    audio.speak(msg, 'EN_US');
    announceToScreenReader(msg);
    
    setGameState(prev => ({ ...prev, direction: nextDirection }));
  }, [announceToScreenReader]);

  const jump = useCallback(() => {
    if (!gameState.isJumping) {
      setGameState(prev => ({ ...prev, isJumping: true }));
      audio.playJumpSound();
      setTimeout(() => {
        audio.playPoodleThump(); // Land thump
        setGameState(prev => ({ ...prev, isJumping: false }));
      }, 500);
    }
  }, [gameState.isJumping]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const state = gameStateRef.current;
      if (!state.isPlaying) return;
      
      const now = Date.now();
      const isShift = e.shiftKey;

      // Prevent repeat for toggle and one-shot actions
      const isOneShotKey = ['KeyH', 'KeyA', 'KeyD', 'Digit0', 'KeyE', 'KeyZ', 'KeyL', 'KeyC', 'KeyP'].includes(e.code);
      if (e.repeat && isOneShotKey) return;
      
      // Input Learn Logic
      if (state.isInputLearnActive && e.code !== 'KeyH') {
        let desc = "";
        switch(e.code) {
          case 'ArrowUp': desc = "Move Forward"; break;
          case 'ArrowDown': desc = "Move Reverse"; break;
          case 'ArrowLeft': desc = "Turn Left"; break;
          case 'ArrowRight': desc = "Turn Right"; break;
          case 'Space': desc = "Jump"; break;
          case 'KeyP': desc = "Pet Poodle"; break;
          case 'KeyS': desc = keyboardLayout === 'Cedella' ? "Bark" : "Move Reverse"; break;
          case 'KeyO': desc = "Bark"; break;
          case 'KeyB': desc = "Bark"; break;
          case 'KeyL': desc = "Toggle Lean Forward"; break;
          case 'KeyC': desc = "Toggle Grasp Collar"; break;
          case 'KeyH': desc = "Confirm Love / Toggle Input Learn"; break;
          case 'KeyA': desc = isShift ? "Describe Screen Fully" : "A key"; break;
          case 'KeyD': desc = (isShift && keysPressed.current.has('KeyA')) ? "Describe Position" : "D key"; break;
          case 'Digit0': desc = isShift ? "Toggle CST Clock" : "0 key"; break;
          case 'KeyE': desc = isShift ? "Toggle TTS Engine (Double tap)" : "E key"; break;
          case 'KeyZ': desc = isShift ? "Toggle TTS (Double tap)" : "Z key"; break;
        }
        if (desc) {
          speak(desc, 'EN_US');
          announceToScreenReader(desc);
        }
        return;
      }

      // Input Learn Toggle (Shift + H)
      if (isShift && e.code === 'KeyH') {
        e.preventDefault();
        const next = !state.isInputLearnActive;
        speak(next ? "Input Learn On" : "Input Learn Off", 'EN_US');
        setGameState(prev => ({ ...prev, isInputLearnActive: next }));
        return;
      }

      // Multi-tap 'A' Logic (Cedella Layout)
      if (keyboardLayout === 'Cedella' && e.code === 'KeyA' && !isShift) {
        aTapCount.current++;
        if (aTapTimeout.current) clearTimeout(aTapTimeout.current);
        
        aTapTimeout.current = setTimeout(() => {
          if (aTapCount.current === 2) {
            const { area } = gameStateRef.current;
            let desc = "";
            if (area === 'Foyer') {
              desc = `You are in a massive ${FOYER_SPECS.widthFeet} feet by ${FOYER_SPECS.lengthFeet} feet foyer with high ceilings and a pink and white checked floor. To the North is the street entrance, and to the South are the wide rainbow glass doors leading to the garden.`;
            } else if (area === 'Garden') {
              desc = `You are in the ${GARDEN_SPECS.widthFeet} feet by ${GARDEN_SPECS.lengthFeet} feet Garden of Peace. To the North is the house. To the South is a 40-foot barrier overlooking railway tracks. To the West is a 4-foot fence with a bench and bushes. To the East is a 4-foot fence with berry bushes and tables.`;
            }
            speak(desc, 'EN_US');
            announceToScreenReader(desc);
          } else if (aTapCount.current === 3) {
            const { gridX, gridY, direction, area } = gameStateRef.current;
            let ahead = "";
            let paces = 0;
            if (area === 'Foyer') {
              if (direction === 'South') {
                paces = gridY;
                if (gridX >= 190 && gridX <= 210) {
                  ahead = `The massive 20-foot wide double doors leading to the garden are ${paces} feet ahead. Each single door of the set is 10 feet wide and 20 feet high.`;
                } else {
                  ahead = `The South wall is ${paces} feet ahead. The double doors are centered between 190 and 210 feet from the West wall.`;
                }
              } else if (direction === 'North') {
                paces = FOYER_SPECS.lengthFeet - gridY;
                ahead = `The North wall is ${paces} feet ahead.`;
              } else if (direction === 'East') {
                paces = FOYER_SPECS.widthFeet - gridX;
                ahead = `The East wall with a grand tapestry is ${paces} feet ahead.`;
              } else if (direction === 'West') {
                paces = gridX;
                ahead = `The West wall with a large mirror is ${paces} feet ahead.`;
              }
            } else if (area === 'Garden') {
              if (direction === 'South') {
                paces = gridY;
                ahead = `The 40-foot barrier overlooking the railway tracks is ${paces} feet ahead.`;
              } else if (direction === 'North') {
                paces = GARDEN_SPECS.lengthFeet - gridY;
                if (gridX >= 190 && gridX <= 210) {
                  ahead = `The massive 20-foot wide double doors leading back into the foyer are ${paces} feet ahead.`;
                } else {
                  ahead = `The house doors are ${paces} feet ahead.`;
                }
              } else if (direction === 'East') {
                paces = GARDEN_SPECS.widthFeet - gridX;
                ahead = `The 4-foot East fence with berry bushes and tables is ${paces} feet ahead.`;
              } else if (direction === 'West') {
                paces = gridX;
                ahead = `The 4-foot West fence with a bench and bushes is ${paces} feet ahead.`;
              }
            }
            const msg = `You are at position ${gridX}, ${gridY} feet in the ${area}. Facing ${direction}. ${ahead}`;
            speak(msg, 'EN_US');
            announceToScreenReader(msg);
          }
          aTapCount.current = 0;
        }, 400);
        return;
      }

      // CST Toggle (Shift + 0)
      if (isShift && e.code === 'Digit0') {
        e.preventDefault();
        const next = !state.isCSTEnabled;
        speak(next ? "CST Clock Enabled (Chicago, IL)" : "CST Clock Disabled", 'EN_US');
        setGameState(prev => ({ ...prev, isCSTEnabled: next }));
        return;
      }

      // TTS Engine Toggle (Shift + E + E)
      if (isShift && e.code === 'KeyE') {
        const lastE = lastKeyTime.current['KeyE'] || 0;
        if (now - lastE < 500) {
          e.preventDefault();
          const next = state.ttsEngine === 'native' ? 'gemini' : 'native';
          speak(`Speech engine toggled to ${next}`, 'EN_US');
          setGameState(prev => ({ ...prev, ttsEngine: next }));
        }
        lastKeyTime.current['KeyE'] = now;
      }

      // TTS Toggle (Shift + Z + Z)
      if (isShift && e.code === 'KeyZ') {
        const lastZ = lastKeyTime.current['KeyZ'] || 0;
        if (now - lastZ < 500) {
          e.preventDefault();
          const next = !state.isTTSEnabled;
          // We use audio.speak directly here because we want to announce the change even if it's being disabled
          audio.speak(next ? "TTS Enabled" : "TTS Disabled", 'EN_US');
          setGameState(prev => ({ ...prev, isTTSEnabled: next }));
        }
        lastKeyTime.current['KeyZ'] = now;
      }

      // Poodle Interactions
      if (e.code === 'KeyP') {
        audio.playPetSound();
        speak("You pet the poodle's soft, long white fur.", 'EN_US');
      }
      if (e.code === 'KeyI') {
        const { area, gridX, gridY } = gameStateRef.current;
        const hour = getCSTTime().getHours();
        const min = getCSTTime().getMinutes();
        const timeVal = hour + min / 60;

        if (area === 'Garden') {
          // East Fence: Goats
          if (gridX > GARDEN_SPECS.widthFeet * 0.8) {
            const plant = INVASIVE_PLANTS[Math.floor(Math.random() * INVASIVE_PLANTS.length)];
            const msg = `You interact with the yellow goat at the East fence. It is currently eating ${plant.name}. ${plant.benefit}`;
            speak(msg, 'EN_US');
            announceToScreenReader(msg);
          } 
          // West Fence: Opossums
          else if (gridX < GARDEN_SPECS.widthFeet * 0.2) {
            if (timeVal >= 22 || timeVal < 6.5) {
              const msg = "You are at the West fence. You hear an opossum rustling in the bushes, hunting vermin to keep the garden healthy.";
              speak(msg, 'EN_US');
              announceToScreenReader(msg);
            } else if (timeVal >= 18 && timeVal <= 22) {
              speak("You are at the West fence. You see a girl riding an opossum through the bushes.", 'EN_US');
            } else {
              speak("You are at the West fence. It's a peaceful spot with a bench. Opossums are active here at night.", 'EN_US');
            }
          }
          // South Barrier
          else if (gridY < GARDEN_SPECS.lengthFeet * 0.2) {
            speak("You are at the South barrier. You can hear the rumble of the railway tracks below.", 'EN_US');
          }
          // North Wall (House)
          else if (gridY > GARDEN_SPECS.lengthFeet * 0.8) {
            speak("You are near the North wall of the garden, by the house. The rainbow brass sliding doors lead back inside.", 'EN_US');
          }
          else {
            speak("You are in the middle of the Garden of Peace. The grass is soft beneath the poodle's paws.", 'EN_US');
          }
        } else if (area === 'Foyer') {
          if (gridY > FOYER_SPECS.lengthFeet * 0.8) {
            speak("You are at the North wall of the foyer. The sounds of the street are muffled here.", 'EN_US');
          } else if (gridX > FOYER_SPECS.widthFeet * 0.8) {
            speak("You are by the East wall, looking at a grand tapestry.", 'EN_US');
          } else if (gridX < FOYER_SPECS.widthFeet * 0.2) {
            speak("You are by the West wall, looking into a large mirror.", 'EN_US');
          } else if (gridY < FOYER_SPECS.lengthFeet * 0.2) {
            speak("You are near the South exit. The massive rainbow brass sliding doors lead to the garden.", 'EN_US');
          } else {
            speak("You are in the center of the grand foyer. The ceiling is high and the floor is polished.", 'EN_US');
          }
        }
      }
      if (e.code === 'KeyL') {
        const next = !state.isLeaning;
        if (next) audio.playCollarGraspSound();
        else audio.playDefaultGraspSound();
        speak(next ? "Leaning forward towards the poodle's warm furry head." : "Returning to upright position.", 'EN_US');
        setGameState(prev => ({ ...prev, isLeaning: next }));
      }
      if ((keyboardLayout === 'Cedella' && e.code === 'KeyS' && !isShift) || (keyboardLayout === 'Arden_Denis' && (e.code === 'KeyO' || e.code === 'KeyB'))) {
        Accessibility.triggerBarkNotification(audio, screenReaderRef, gameStateRef.current.isTTSEnabled, barkNotificationsRef.current);
      }
      if (e.code === 'KeyC') {
        const next = !state.isGraspingCollar;
        if (next) audio.playCollarGraspSound();
        else audio.playDefaultGraspSound();
        speak(next ? "Grasping the pink collar with horizontal white diamonds." : "Returning hands to default position.", 'EN_US');
        setGameState(prev => ({ ...prev, isGraspingCollar: next }));
      }
      if (e.code === 'KeyH' && !isShift) {
        if (!state.isSpanked) {
          speak("The poodle nuzzles your hand. She loves you because you treat her with kindness and oppose Babylonian norms.", 'EN_US');
        } else {
          speak("The poodle seems distant.", 'EN_US');
        }
      }



      // Toggle Bark Notifications (Shift-1 / !)
      if ((e.code === 'Digit1' && isShift) || e.key === '!') {
        e.preventDefault();
        setBarkNotifications(prev => {
          const next = !prev;
          barkNotificationsRef.current = next; // Update ref
          const msg = next
            ? "Bark Notifications ON."
            : "Bark Notifications OFF. You can now clearly hear a poodle's elegant bark.";
          speak(msg, 'EN_US');
          announceToScreenReader(msg);
          return next;
        });
        return;
      }

      // Multiple Choice (1-4)
      if (!isShift && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
        speak(`Choice ${e.code.slice(-1)} selected.`, 'EN_US');
      }

      keysPressed.current.add(e.code);
      if (e.code === 'Space') {
        e.preventDefault();
        jump();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.code);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [speak, announceToScreenReader, jump, keyboardLayout]);

  // Game Loop for continuous movement
  useEffect(() => {
    if (!gameState.isPlaying) return;

    const loop = (time: number) => {
      if (time - lastMoveTime.current > MOVE_COOLDOWN) {
        const isFwd = keysPressed.current.has('ArrowUp') || (keyboardLayout === 'Arden_Denis' && keysPressed.current.has('KeyW')) || gameState.isAutomated;
        const isRev = keysPressed.current.has('ArrowDown') || (keyboardLayout === 'Arden_Denis' && keysPressed.current.has('KeyS'));
        const isLeft = keysPressed.current.has('ArrowLeft') || (keyboardLayout === 'Arden_Denis' && keysPressed.current.has('KeyA'));
        const isRight = keysPressed.current.has('ArrowRight') || (keyboardLayout === 'Arden_Denis' && keysPressed.current.has('KeyD'));

        if (isFwd) {
          moveForward();
          lastMoveTime.current = time;
        } else if (isRev) {
          moveReverse();
          lastMoveTime.current = time;
        }

        if (isLeft) {
          rotate(-1);
          lastMoveTime.current = time;
        } else if (isRight) {
          rotate(1);
          lastMoveTime.current = time;
        }
      }
      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameState.isPlaying, gameState.isAutomated, moveForward, moveReverse, rotate, keyboardLayout]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

      const render = () => {
      const cstDate = getCSTTime();
      const currentHour = cstDate.getHours();
      const lighting = getLightingMode(currentHour);
      const isNight = lighting === 'Night';

      const hw = detectHardwareProfile();
      applyLegacyConstraints(ctx);

      // Ultra Black for night skies to save power and reduce strain
      ctx.fillStyle = isNight ? '#020202' : '#050505';
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      const { area, doorwayStep, isCSTEnabled, isLeaning, isGraspingCollar } = gameState;

      // Draw Environment via Modular Place Definition
      const activePlace = getManorPlace(area);
      activePlace.renderEnvironment(ctx, GAME_WIDTH, GAME_HEIGHT, gameState, Date.now() / 1000, cstDate);

      // Draw Poodle (Rider's View)
      drawPoodleRiderView(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, isGraspingCollar, Date.now() / 1000);

      // Draw CST Clock if enabled
      if (isCSTEnabled) {
        ctx.save();
        const timeStr = cstDate.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        ctx.fillStyle = '#00ff00';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(`CST: ${timeStr} (Chicago)`, 20, 30);
        ctx.restore();
      }

      // Draw Tiled Floor (Perspective Hack)
      ctx.save();
      const horizon = GAME_HEIGHT / 2;
      
      if (area === 'Foyer') {
        // Draw Perspective Lines for floor and ceiling
        ctx.strokeStyle = isNight ? '#111111' : '#333333';
        ctx.lineWidth = 2;
        for (let i = -10; i <= 10; i++) {
          // Floor lines
          ctx.beginPath();
          ctx.moveTo(GAME_WIDTH / 2, horizon);
          ctx.lineTo(GAME_WIDTH / 2 + i * 200, GAME_HEIGHT);
          ctx.stroke();
          
          // Ceiling lines
          ctx.beginPath();
          ctx.moveTo(GAME_WIDTH / 2, horizon);
          ctx.lineTo(GAME_WIDTH / 2 + i * 200, 0);
          ctx.stroke();
        }

        // Pink and White Checked Floor (Polygons)
        for (let z = 20; z > 0; z--) {
          const y1 = horizon + (1 / z) * 500;
          const y2 = horizon + (1 / (z - 1)) * 500;
          const h = y2 - y1;
          
          if (isNight) {
            ctx.fillStyle = z % 2 === 0 ? '#331122' : '#222222';
          } else {
            ctx.fillStyle = z % 2 === 0 ? '#ffdae9' : '#ffffff';
          }
          ctx.fillRect(0, y1, GAME_WIDTH, h);
        }

        // Ceiling (Polygons)
        for (let z = 20; z > 0; z--) {
          const y1 = horizon - (1 / z) * 500;
          const y2 = horizon - (1 / (z - 1)) * 500;
          const h = y1 - y2;
          
          ctx.fillStyle = z % 2 === 0 ? '#111111' : '#1a1a1a';
          ctx.fillRect(0, y2, GAME_WIDTH, h);
        }

        // Gentle Glow Lighting
        ctx.save();
        ctx.globalAlpha = 0.1;
        const glow = ctx.createRadialGradient(GAME_WIDTH/2, horizon, 0, GAME_WIDTH/2, horizon, 400);
        glow.addColorStop(0, '#ffffaa');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
        ctx.restore();

      } else if (area === 'Garden') {
        // Garden Rendering (50x50)
        ctx.fillStyle = isNight ? '#0a140a' : '#1a2e1a'; // Dark grass
        ctx.fillRect(0, horizon, GAME_WIDTH, GAME_HEIGHT - horizon);
        
        // Sky
        if (isNight) {
          ctx.fillStyle = '#020202'; // Ultra Black
          ctx.fillRect(0, 0, GAME_WIDTH, horizon);
          
          // Stars (Pixel dots)
          ctx.fillStyle = '#ffffff';
          for (let i = 0; i < 50; i++) {
            const sx = (Math.sin(i * 123.45) * 0.5 + 0.5) * GAME_WIDTH;
            const sy = (Math.cos(i * 678.9) * 0.5 + 0.5) * horizon;
            ctx.fillRect(sx, sy, 1, 1);
          }

          // Moon Phases (Lightweight)
          ctx.save();
          const moonX = 100;
          const moonY = 50;
          const moonSize = 20;
          ctx.fillStyle = '#ffffcc';
          ctx.beginPath();
          ctx.arc(moonX, moonY, moonSize, 0, Math.PI * 2);
          ctx.fill();
          // Shadow for phase
          ctx.fillStyle = '#020202';
          ctx.beginPath();
          const phaseOffset = Math.sin(Date.now() / 1000000) * moonSize * 2;
          ctx.arc(moonX + phaseOffset, moonY, moonSize, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

        } else {
          const skyGrad = ctx.createLinearGradient(0, 0, 0, horizon);
          skyGrad.addColorStop(0, '#000033');
          skyGrad.addColorStop(1, '#000066');
          ctx.fillStyle = skyGrad;
          ctx.fillRect(0, 0, GAME_WIDTH, horizon);
        }

        // Sun Rays (Lightweight manipulation)
        if (gameState.isCSTEnabled && !isNight) {
          ctx.save();
          ctx.globalAlpha = 0.2;
          const rayGrad = ctx.createRadialGradient(GAME_WIDTH, 50, 0, GAME_WIDTH, 50, 400);
          rayGrad.addColorStop(0, '#ffffaa');
          rayGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(GAME_WIDTH, 50);
          ctx.lineTo(GAME_WIDTH - 300, horizon);
          ctx.lineTo(GAME_WIDTH, horizon);
          ctx.fill();
          ctx.restore();
        }

        // South Barrier (40ft high) and Subway
        if (gameState.direction === 'South') {
          const z = gameState.gridY;
          const depthNorm = Math.max(0.01, z / GRID_SIZE);
          const scale = 20 / (depthNorm * 45 + 5);
          const barrierHeight = 400 * scale;
          const floorY = horizon + (1 / (depthNorm * 45 + 0.1)) * 500;
          
          drawSouthBarrier(ctx, floorY, barrierHeight, GAME_WIDTH, isNight);
          
          // Gap with Railway Tracks
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, floorY, GAME_WIDTH, 100 * scale);
          
          // Subway Train (Artist-first approach)
          const trainTime = (Date.now() % 10000) / 10000; // 10s loop
          const trainX = (trainTime * GAME_WIDTH * 3) - GAME_WIDTH;
          drawSubwayTrain(ctx, trainX, floorY + 10 * scale, scale, GAME_WIDTH);
          
          // Tracks
          drawRailwayTracks(ctx, floorY, scale, GAME_WIDTH);
        }

        // East/West Fences and Details
        if (gameState.direction === 'East' || gameState.direction === 'West') {
          const z = gameState.direction === 'East' ? (GRID_SIZE + 1) - gameState.gridX : gameState.gridX;
          const depthNorm = Math.max(0.01, z / GRID_SIZE);
          const scale = 20 / (depthNorm * 45 + 5);
          const fenceHeight = 40 * scale;
          const floorY = horizon + (1 / (depthNorm * 45 + 0.1)) * 500;

          // Fence (4ft)
          drawFence(ctx, floorY, fenceHeight, GAME_WIDTH, isNight);

          // Objects close to the outside wall of the house (North wall of garden, gridY > 80% of GRID_SIZE)
          if (gameState.gridY > GRID_SIZE * 0.8) {
            if (gameState.direction === 'East') {
              // Berry Bush
              drawBerryBush(ctx, GAME_WIDTH * 0.7, floorY, scale * 0.8);
              
              // Table
              drawTable(ctx, GAME_WIDTH * 0.6, floorY, scale * 0.8);

              // Goat at East Fence (schedule removed)
              drawGoat(ctx, GAME_WIDTH * 0.3, floorY, scale);
            } else {
              // Bench
              drawBench(ctx, GAME_WIDTH * 0.4, floorY, scale);
              
              // Girl riding opossum (West fence)
              drawGirlRidingOpossum(ctx, GAME_WIDTH * 0.2, floorY, scale);
            }
          }
        }

        // Far Fence Trees (North/South view depending on where you are)
        if (gameState.direction === 'North' || gameState.direction === 'South') {
          const z = gameState.direction === 'North' ? (GRID_SIZE + 1) - gameState.gridY : gameState.gridY;
          if (z > GRID_SIZE * 0.8) {
            const depthNorm = Math.max(0.01, z / GRID_SIZE);
            const scale = 20 / (depthNorm * 45 + 5);
            const floorY = horizon + (1 / (depthNorm * 45 + 0.1)) * 500;
            for (let i = 0; i < 5; i++) {
              const tx = (i + 1) * (GAME_WIDTH / 6);
              const hasNestingBox = (currentHour >= 18 || currentHour < 6) && i === 2;
              drawTree(ctx, tx, floorY, scale, z, hasNestingBox, isNight);
            }
          }
        }
      }

      // Draw Doors
      const getDoorZ = (isNorth: boolean): number => {
        const { gridY, direction, area } = gameState;
        if (area === 'Foyer') {
          if (direction === 'North' && isNorth) return (GRID_SIZE + 1) - gridY;
          if (direction === 'South' && !isNorth) return gridY;
        } else if (area === 'Garden') {
          if (direction === 'North' && isNorth) return gridY;
        }
        return 0;
      };

      drawDoors(ctx, true, getDoorZ(true), GAME_WIDTH, GAME_HEIGHT, horizon);
      drawDoors(ctx, false, getDoorZ(false), GAME_WIDTH, GAME_HEIGHT, horizon);
      
      ctx.restore();

      // POV Poodle Rendering
      drawPoodlePOV(
        ctx, 
        GAME_WIDTH, 
        GAME_HEIGHT, 
        gameState.isJumping, 
        gameState.isLeaning, 
        gameState.isGraspingCollar
      );

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameState]);

  if (showAd) {
    return (
      <PoodleRideAdventuresInterstitialAds 
        onClose={() => {
          if (pendingState) {
            setGameState(prev => ({ ...prev, ...pendingState }));
            setPendingState(null);
          }
          setShowAd(false);
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-4 font-sans">
      <div className="max-w-4xl w-full space-y-8">
        <Header 
          isMuted={isMuted} 
          onToggleMute={() => setIsMuted(!isMuted)} 
          keyboardLayout={keyboardLayout}
          onToggleKeyboardLayout={toggleKeyboardLayout}
        />



        <PlayArea 
          canvasRef={canvasRef} 
          isPlaying={gameState.isPlaying} 
          onStartGame={startGame} 
        />

        <DynamicTelemetryPanel state={gameState} />
        
        {/* Multiple Choice System - Only appears when choices are set and conditions are met */}
        {gameState.choices && (window.matchMedia("(pointer: fine)").matches || window.matchMedia("(orientation: portrait)").matches) && (
          <ChoiceInterface 
            choices={gameState.choices} 
            onSelectChoice={(index, choice) => {
              speak(`Choice ${index + 1}: ${choice} selected.`, 'EN_US');
            }} 
          />
        )}

        <Footer area={gameState.area} />
      </div>
    </div>
  );
}
