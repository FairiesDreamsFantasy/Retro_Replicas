import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Play, RotateCcw, Rabbit as RabbitIcon, Compass, Hand, Info, Zap, ShieldAlert, Clock, Heart, DollarSign, X } from 'lucide-react';
import { RabbitRiderZionsInterstitialAds } from '../System/Ads/Interstitial';
import { GoogleGenAI } from "@google/genai";
import { SoundManager } from '../Sound/SoundManager';
import { speak } from '../services/ttsService';
import { GameState, Obstacle, Direction, TTSLanguage, BitMode, GameLevel, GAME_WIDTH, GAME_HEIGHT, GROUND_Y, RABBIT_X, GRAVITY, JUMP_FORCE, OBSTACLE_SPEED, SPAWN_RATE } from '../types';
import { drawGirlOnOpossum, drawRabbit, drawGirlOnRabbit, drawOpossum } from '../Graphics/Characters';
import { GIRL_DESCRIPTION } from '../components/Characters/girl/GirlDescription';
import { OPOSSUM_DESCRIPTION } from '../components/Characters/opossum/OpossumDescription';

// Logic Imports
import * as BlockLogic from '../Staging_Level/Functions_Logic/BlockLogic';
import * as TriggerLogic from '../Staging_Level/Functions_Logic/TriggerLogic';
import * as QuestionLogic from '../Staging_Level/Functions_Logic/QuestionLogic';
import * as ChoiceLogic from '../Staging_Level/Functions_Logic/ChoiceLogic';

const audio = new SoundManager();

const DIRECTIONS: Direction[] = ['North', 'East', 'South', 'West'];
const TTS_LANGUAGES: TTSLanguage[] = ['EN_US', 'En_Rastafari', 'En_JP_UK', 'En_JP_US', 'Japanese', 'EN_En-RP'];
const BIT_MODES: BitMode[] = ['64-bit', '32-bit', '16-bit', '8-bit'];

const TRUE_BLACK = '#020202'; 
const HIGH_CONTRAST_YELLOW = '#FFFF00';

export default function RabbitRideZion() {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    isGameOver: false,
    isPlaying: false,
    rabbitY: GROUND_Y,
    rabbitVelocity: 0,
    obstacles: [],
    distance: 0,
    direction: 'North',
    isPoweredUp: false,
    ttsLanguage: 'EN_US',
    ttsEngine: 'native',
    bitMode: '64-bit',
    gridX: 8,
    gridY: 1,
    screenReaderText: '',
    showGirlOnOpossum: true,
    currentLevel: 'Staging Garden',
    area: 'Staging Garden',
    rampStep: 0,
    opossumGridX: 7,
    opossumGridY: 3,
    aKeyPressCount: 0,
    lastAKeyPressTime: 0,
    isInteracting: false,
    interactionChoice: 'none',
    hasSharedRabbit: false,
    isWaitingForYN: false,
    isRidingOpossum: false,
    activeQuestion: 'none',
    lastTurnType: 'none',
    hasRefusedShare: false,
    hasFedOpossum: false,
    isTTSEnabled: true,
    isSelfishSequenceActive: false,
    selfishSequenceStep: 0,
    girlInGarden: true,
    girlGardenX: 7,
    girlGardenY: 3,
    isPOV: false,
    keySequence: [],
    isCSTEnabled: false,
    showSunRays: false,
    doorwayStep: 0,
    isLeaning: false,
    isGraspingCollar: false,
    isAutomated: false,
    isInputLearnActive: false,
    isSpanked: false,
    moonPhase: 0
  });

  const [isMuted, setIsMuted] = useState(false);
  const [showAd, setShowAd] = useState(true);
  const [pendingState, setPendingState] = useState<any>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastSpawnRef = useRef<number>(0);
  const requestRef = useRef<number>(0);

  const announceToScreenReader = (text: string) => {
    setGameState(prev => ({ ...prev, screenReaderText: text }));
  };

  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      isGameOver: false,
      score: 0,
      distance: 0,
      obstacles: [],
      gridX: 8,
      gridY: 1,
      area: 'Staging Garden',
      currentLevel: 'Staging Garden'
    }));
    audio.playStartSound();
    const msg = "Game started. You are in the Staging Garden. Use Arrow Keys to move.";
    audio.speak(msg, gameState.ttsLanguage);
    announceToScreenReader(msg);
  };

  useEffect(() => {
    if (gameState.isSelfishSequenceActive) {
      const runSequence = async () => {
        const step = gameState.selfishSequenceStep;
        
        if (step === 0) {
          // Step 1: Girl rides off, door shuts
          audio.speak("A girl is riding her opossum off the porch, entering the house.", gameState.ttsLanguage);
          audio.playOpossumMoveSound();
          setTimeout(() => {
            audio.playDoorShut();
            setGameState(prev => ({ ...prev, selfishSequenceStep: 1 }));
          }, 2000);
        } else if (step === 1) {
          // Step 2: Opossum hopping away
          audio.speak("An opossum is hopping away with her girl.", gameState.ttsLanguage);
          audio.playOpossumVocal();
          audio.playOpossumJumpSound();
          setTimeout(() => {
            setGameState(prev => ({ ...prev, selfishSequenceStep: 2 }));
          }, 2000);
        } else if (step === 2) {
          // Step 3: Fading away
          audio.speak("The girl and her opossum are fading away into the distance.", gameState.ttsLanguage);
          // Simulate fade by playing quieter sounds
          setTimeout(() => {
            setGameState(prev => ({ ...prev, selfishSequenceStep: 3 }));
          }, 2000);
        } else if (step === 3) {
          // Step 4: Rabbit sits down, player removed
          audio.speak("Your rabbit finds a grape bush and sits down to watch the garden. You are removed from your rabbit.", gameState.ttsLanguage);
          audio.playRabbitCluckingSound();
          setTimeout(() => {
            setGameState(prev => ({ ...prev, selfishSequenceStep: 4 }));
          }, 3000);
        } else if (step === 4) {
          // Step 5: Walk into house, try different rabbit
          audio.speak("You walk into your house and try to ride a different rabbit, but she refuses.", gameState.ttsLanguage);
          audio.playRabbitGrunt();
          setTimeout(() => {
            setGameState(prev => ({ ...prev, selfishSequenceStep: 5 }));
          }, 3000);
        } else if (step === 5) {
          // Step 6: Walk down hallway, try different opossum
          audio.speak("You walk down the hallway and try to ride a different opossum, but she hisses at you.", gameState.ttsLanguage);
          audio.playOpossumHiss();
          setTimeout(() => {
            setGameState(prev => ({ ...prev, selfishSequenceStep: 6 }));
          }, 3000);
        } else if (step === 6) {
          // Step 7: Stopped by Babylonian Christian, removed from house
          audio.speak("You are stopped by a Babylonian Christian and removed from your house.", gameState.ttsLanguage);
          setTimeout(() => {
            setGameState(prev => ({ ...prev, selfishSequenceStep: 7 }));
          }, 3000);
        } else if (step === 7) {
          // Step 8: Carted away by Babylonian pastors
          audio.speak("You are carted away by Babylonian pastors who are shipping you to Babylon for good!", gameState.ttsLanguage);
          setTimeout(() => {
            setGameState(prev => ({ 
              ...prev, 
              isGameOver: true, 
              isPlaying: false,
              isSelfishSequenceActive: false 
            }));
          }, 4000);
        }
      };
      runSequence();
    }
  }, [gameState.isSelfishSequenceActive, gameState.selfishSequenceStep]);

  const jump = useCallback(() => {
    if (gameState.rabbitY === GROUND_Y) {
      setGameState(prev => ({ ...prev, rabbitVelocity: JUMP_FORCE }));
      audio.playJumpSound();
    }
  }, [gameState.rabbitY]);

  const petRabbit = useCallback(() => {
    audio.playPetSound();
    const msg = "You pet the rabbit. She clucks happily.";
    audio.speak(msg, gameState.ttsLanguage);
    announceToScreenReader(msg);
  }, [gameState.ttsLanguage]);

  const announceDirection = useCallback(() => {
    const msg = `You are facing ${gameState.direction}.`;
    audio.speak(msg, gameState.ttsLanguage);
    announceToScreenReader(msg);
  }, [gameState.direction, gameState.ttsLanguage]);

  const toggleTTSEngine = useCallback(() => {
    setGameState(prev => {
      const nextEngine = prev.ttsEngine === 'native' ? 'gemini' : 'native';
      const msg = `TTS Engine switched to ${nextEngine}.`;
      audio.speak(msg, prev.ttsLanguage);
      announceToScreenReader(msg);
      return { ...prev, ttsEngine: nextEngine };
    });
  }, []);

  const toggleTTSLanguage = (delta: number) => {
    setGameState(prev => {
      const currentIndex = TTS_LANGUAGES.indexOf(prev.ttsLanguage);
      const nextIndex = (currentIndex + delta + TTS_LANGUAGES.length) % TTS_LANGUAGES.length;
      const nextLang = TTS_LANGUAGES[nextIndex];
      const msg = `Language switched to ${nextLang}.`;
      audio.speak(msg, nextLang);
      announceToScreenReader(msg);
      return { ...prev, ttsLanguage: nextLang };
    });
  };

  const setBitMode = (mode: BitMode) => {
    setGameState(prev => {
      const msg = `Graphics mode set to ${mode}.`;
      audio.speak(msg, prev.ttsLanguage);
      announceToScreenReader(msg);
      return { ...prev, bitMode: mode };
    });
  };

  const cycleBitMode = () => {
    const currentIndex = BIT_MODES.indexOf(gameState.bitMode);
    const nextIndex = (currentIndex + 1) % BIT_MODES.length;
    setBitMode(BIT_MODES[nextIndex]);
  };

  const checkSpecialAnnouncements = (gridX: number, gridY: number, direction: Direction, area: string) => {
    if (area === 'Staging Garden') {
      if (gridX === 7 && gridY === 3) {
        const msg = "A girl and an opossum are facing south. An opossum's pink tail slowly wags.";
        audio.speak(msg, gameState.ttsLanguage);
      }
    }
  };

  const describeScene = useCallback(() => {
    const { gridX, gridY, direction, area, opossumGridX, opossumGridY } = gameState;
    
    if (area === 'Ramp') {
      const rampStep = gameState.rampStep;
      const msg = `You are on the ramp, step ${rampStep} of 3, facing ${direction}. The Gardening Shack is to the East.`;
      audio.speak(msg, gameState.ttsLanguage);
      announceToScreenReader(msg);
      return;
    }

    let msg = `You are currently facing ${direction}. `;
    
    if (area === 'Porch') {
      msg += "You are on the porch. The house is to the North. The ramp is to the South. The edges have railings for safety. ";
      if (gameState.isRidingOpossum) {
        msg += "A girl is now riding your white rabbit nearby. ";
      }
      if (gridX === opossumGridX && gridY === opossumGridY) {
        msg += "The girl on the opossum is right here with you. ";
      } else {
        let frontX = gridX;
        let frontY = gridY;
        switch (direction) {
          case 'North': frontY++; break;
          case 'South': frontY--; break;
          case 'East': frontX++; break;
          case 'West': frontX--; break;
        }
        if (frontX === opossumGridX && frontY === opossumGridY) {
          msg += "The girl on the opossum is right in front of you. ";
        }
      }
    } else if (area === 'Staging Garden') {
      msg += "You are in the main garden. The porch ramp is to the North. The rock garden is to the South. The Gardening Shack is to the East. ";
      
      if (gridX === 7 && gridY === 3) {
        msg += "A girl and an opossum are facing south. An opossum's pink tail slowly wags. ";
      }
      if (gridX === 4 && gridY === 9 || gridX === 12 && gridY === 7) {
        msg += "You can clearly see a girl riding an opossum, facing south. An opossum's tail is slowly wagging. ";
      }
      if (gridX === 9 && gridY === 11 && direction === 'East') {
        msg += "A girl riding an opossum, facing south. ";
      }
      if (gridX === 13 && gridY === 11 && direction === 'South') {
        msg += "You can see a girl riding her opossum, facing same direction, you can see an opossum's tail wagging slowly. ";
      }

      if (gridX === opossumGridX && gridY === opossumGridY) {
        msg += "The girl on the opossum is right here with you. ";
      }
    }
    
    audio.speak(msg, gameState.ttsLanguage);
    announceToScreenReader(msg);
  }, [gameState]);

  const rotateDirection = useCallback((delta: number) => {
    setGameState(prev => {
      const currentIndex = DIRECTIONS.indexOf(prev.direction);
      const nextIndex = (currentIndex + delta + DIRECTIONS.length) % DIRECTIONS.length;
      const nextDirection = DIRECTIONS[nextIndex];
      const turnDir: 'left' | 'right' = delta === -1 ? "left" : "right";
      
      let msg = `Turning ${turnDir}. Facing ${nextDirection}`;
      
      checkSpecialAnnouncements(prev.gridX, prev.gridY, nextDirection, prev.area);
      
      if (prev.area === 'Staging Garden' || prev.area === 'Porch') {
        const alignmentMsg = TriggerLogic.checkAlignmentNotification(prev.gridX, prev.gridY, nextDirection, prev.area);
        if (alignmentMsg) msg = alignmentMsg;

        const triggerMsg = TriggerLogic.checkTurningTrigger(prev.gridX, prev.gridY, nextDirection, prev.area, turnDir);
        if (triggerMsg) {
          setTimeout(() => {
            audio.speak(triggerMsg, prev.ttsLanguage);
            setGameState(p => ({ ...p, activeQuestion: 'ride_opossum' }));
          }, 500);
        }
      }
      
      setTimeout(() => {
        audio.speak(msg, prev.ttsLanguage);
        announceToScreenReader(msg);
      }, 0);
      
      return { ...prev, direction: nextDirection, lastTurnType: turnDir };
    });
  }, []);

  const moveForward = useCallback(() => {
    if (gameState.isRidingOpossum) {
      audio.playOpossumMoveSound();
    } else {
      audio.playForwardSound();
    }
    setGameState(prev => {
      let { gridX, gridY, area, rampStep, direction } = prev;
      
      if (area === 'Staging Garden') {
        let nextGridX = gridX;
        let nextGridY = gridY;
        switch (direction) {
          case 'North': nextGridY++; break;
          case 'South': nextGridY--; break;
          case 'East': nextGridX++; break;
          case 'West': nextGridX--; break;
        }
        nextGridX = Math.max(1, Math.min(15, nextGridX));
        nextGridY = Math.max(1, Math.min(15, nextGridY));

        const blockingMsg = BlockLogic.handleBlockingNotification(prev, { x: nextGridX, y: nextGridY }, direction, nextGridX, nextGridY);
        if (blockingMsg) {
          setTimeout(() => {
            audio.playOpossumPetSound();
            setTimeout(() => audio.speak(blockingMsg, prev.ttsLanguage), 1000);
            announceToScreenReader(blockingMsg);
          }, 0);
          return prev;
        }

        if (TriggerLogic.checkProximitySound({ ...prev, gridX: nextGridX, gridY: nextGridY })) {
          audio.playOpossumSound();
        }
        
        if (gridX === 8 && gridY === 15 && direction === 'North') {
          const msg = "You are entering the ramp to the porch. It is a narrow path with railings.";
          setTimeout(() => audio.speak(msg, prev.ttsLanguage), 0);
          return { ...prev, area: 'Ramp', rampStep: 1, lastTurnType: 'none' };
        }

        let hitBoundary = false;
        if ((direction === 'North' && gridY === 15) || 
            (direction === 'South' && gridY === 1) ||
            (direction === 'East' && gridX === 15) ||
            (direction === 'West' && gridX === 1)) {
          hitBoundary = true;
        } else {
          gridX = nextGridX;
          gridY = nextGridY;
        }

        if (hitBoundary) {
          let boundaryMsg = "Edge reached. You can turn left or right.";
          if (direction === 'South') boundaryMsg = "You reach the southern edge of the garden. The rock garden is 4 paces further south.";
          if (direction === 'East') boundaryMsg = "You reach the eastern edge. The Gardening Shack is just ahead.";
          setTimeout(() => audio.speak(boundaryMsg, prev.ttsLanguage), 0);
          return prev;
        }

        const msg = `Moving forward.`;
        announceToScreenReader(msg);
        checkSpecialAnnouncements(gridX, gridY, direction, area);
        return { ...prev, gridX, gridY, distance: prev.distance + 100, lastTurnType: 'none' };
      }

      if (area === 'Ramp') {
        if (direction === 'North') {
          if (rampStep < 3) {
            const nextStep = rampStep + 1;
            const msg = `Ramp step ${nextStep} of 3. Railings on both sides.`;
            setTimeout(() => audio.speak(msg, prev.ttsLanguage), 0);
            return { ...prev, rampStep: nextStep, lastTurnType: 'none' };
          } else {
            const msg = "You have reached the porch. It is a wide wooden area.";
            setTimeout(() => {
              audio.speak(msg, prev.ttsLanguage);
              setTimeout(() => {
                const question = "Do you want to ride an opossum?";
                audio.speak(question, prev.ttsLanguage);
                setGameState(p => ({ ...p, activeQuestion: 'ride_opossum' }));
              }, 1000);
            }, 0);
            return { ...prev, area: 'Porch', gridX: 7, gridY: 1, lastTurnType: 'none' };
          }
        } else if (direction === 'South') {
          if (rampStep > 1) {
            const nextStep = rampStep - 1;
            const msg = `Ramp step ${nextStep} of 3. Moving back towards the garden.`;
            setTimeout(() => audio.speak(msg, prev.ttsLanguage), 0);
            return { ...prev, rampStep: nextStep, lastTurnType: 'none' };
          } else {
            const msg = "You are back in the main garden.";
            setTimeout(() => audio.speak(msg, prev.ttsLanguage), 0);
            return { ...prev, area: 'Staging Garden', gridX: 8, gridY: 15, lastTurnType: 'none' };
          }
        } else {
          const msg = "You bump into the ramp railing.";
          setTimeout(() => audio.speak(msg, prev.ttsLanguage), 0);
          return prev;
        }
      }

      if (area === 'Porch') {
        let nextGridX = gridX;
        let nextGridY = gridY;
        switch (direction) {
          case 'North': nextGridY++; break;
          case 'South': nextGridY--; break;
          case 'East': nextGridX++; break;
          case 'West': nextGridX--; break;
        }
        
        nextGridX = Math.max(1, Math.min(13, nextGridX));
        nextGridY = Math.max(1, Math.min(9, nextGridY));

        const blockingMsg = BlockLogic.handleBlockingNotification(prev, { x: nextGridX, y: nextGridY }, direction, nextGridX, nextGridY);
        if (blockingMsg) {
          setTimeout(() => audio.speak(blockingMsg, prev.ttsLanguage), 0);
          return prev;
        }

        let hitBoundary = false;
        if (direction === 'South' && gridX === 7 && gridY === 1) {
          const msg = "You are entering the ramp to leave the porch.";
          setTimeout(() => audio.speak(msg, prev.ttsLanguage), 0);
          return { ...prev, area: 'Ramp', rampStep: 3, lastTurnType: 'none' };
        }

        if ((direction === 'North' && gridY === 9) || 
            (direction === 'South' && gridY === 1) ||
            (direction === 'East' && gridX === 13) ||
            (direction === 'West' && gridX === 1)) {
          hitBoundary = true;
        } else {
          gridX = nextGridX;
          gridY = nextGridY;
        }

        if (hitBoundary) {
          const msg = "Edge of porch reached. Railings prevent you from falling.";
          setTimeout(() => audio.speak(msg, prev.ttsLanguage), 0);
          return prev;
        }

        const msg = `Moving forward.`;
        announceToScreenReader(msg);
        return { ...prev, gridX, gridY, distance: prev.distance + 100, lastTurnType: 'none' };
      }

      return prev;
    });
  }, [gameState.isRidingOpossum, gameState.ttsLanguage]);

  const handleDownKey = useCallback(() => {
    setGameState(prev => {
      const { gridX, gridY, direction, area } = prev;
      let backX = gridX;
      let backY = gridY;
      switch (direction) {
        case 'North': backY--; break;
        case 'South': backY++; break;
        case 'East': backX--; break;
        case 'West': backX++; break;
      }
      
      if (area === 'Staging Garden') {
        if (backX < 1 || backX > 15 || backY < 1 || backY > 15) {
          audio.speak("Cannot go back further.", prev.ttsLanguage);
          return prev;
        }
        audio.speak("Backing up.", prev.ttsLanguage);
        return { ...prev, gridX: backX, gridY: backY, lastTurnType: 'none' };
      }
      
      if (area === 'Porch') {
        if (backX < 1 || backX > 13 || backY < 1 || backY > 9) {
          audio.speak("Cannot go back further.", prev.ttsLanguage);
          return prev;
        }
        audio.speak("Backing up.", prev.ttsLanguage);
        return { ...prev, gridX: backX, gridY: backY, lastTurnType: 'none' };
      }
      
      return prev;
    });
  }, []);

  const interact = useCallback(() => {
    const { gridX, gridY, direction, area, opossumGridX, opossumGridY, ttsLanguage, hasRefusedShare } = gameState;
    
    let frontX = gridX;
    let frontY = gridY;
    switch (direction) {
      case 'North': frontY++; break;
      case 'South': frontY--; break;
      case 'East': frontX++; break;
      case 'West': frontX--; break;
    }

    const isAtGirl = (gridX === opossumGridX && gridY === opossumGridY);
    const isFacingGirl = (frontX === opossumGridX && frontY === opossumGridY);

    if (hasRefusedShare && (isAtGirl || isFacingGirl)) {
      const msg = "Unfortunately, this girl can't share this opossum at this time. This girl is not sharing her because, you didn't share.";
      audio.speak(msg, ttsLanguage);
      announceToScreenReader(msg);
      return;
    }

    if ((area === 'Porch' || area === 'Staging Garden') && (isAtGirl || isFacingGirl)) {
      if (!gameState.hasFedOpossum) {
        audio.playOpossumPetSound();
        setTimeout(() => audio.speak("The girl strokes the opossum's head and feeds her a juicy red strawberry.", ttsLanguage), 1000);
        setGameState(prev => ({ ...prev, hasFedOpossum: true }));
      }
      const relX = (opossumGridX - gridX);
      const relY = (opossumGridY - gridY);
      audio.playInteractSound(relX, relY, 0);
      const intro = "You interact with the girl riding the opossum. ";
      const girlSpeech1 = "I'm just girl riding this beautiful opossum. Well, I fell in love with opossums during the times when I was a small child, not little kid because, a definition of a goat is a kid. Well, goats don't ride opossums! For the past years; I was an avid cowgirl who fulljoyed riding ponies, but our favorite owners who raise ponies for riding has to interchange land because, they planted over 450 trees as a way to ensure their fields are ready for use for the future. That's when an opossum asked me if I want to ride an opossum, and I've dreamed of riding these opossums, and I pretended an opossum is a pony. Scientifically, opossums keep mice and rat numbers in check, and they also keep tick numbers in check. I've built an opossum box before, and I've visited a zoo, and I've sat on a replica opossum to ride as an interactive statue. A zoo where I visited has typical sized opossums, until my wish list is granted.";
      const girlSpeech2 = "You are currently riding on this beautiful white rabbit, we don't call her a holy rabbit because, 'holy' is Babylonian language. She is not for breeding rabbits for meat, and she is not used as your source of meat. Rabbits don't chew cuds like cattle, goats, sheep, deer, moose, and bison. Opossums don't chew either, nor as rabbits! Feral pigs are causing problems with our ecosystem. If wolves and moutain lions eat these feral pigs... that can solve this problem. Even your dog can help too.";
      const opossumSpeech = "Tick tacos anyone? That applies to other opossums! This garden is a staging area of this level what you are currently on. This garden has a set of flowers for your rabbit to eat. When you allow this rabbit to eat any of these flowers; she can fuel up. We are next to a gap where an underground subway is running, this is important to reduce cars off the road. Even if you love using public transit; sometimes, a car may be needed,--if you are out in a country (for cars with diesel engines installed)! Thankfully, electric vehicles are being reconsidered. If you have a car, please slow down... that way; you can see other opossums. Having a car is about being on a steady pace, not going too fast and being on your phone and other things. There are places where cars can be used for racing at your local amusement establishments that are available.";
      const girlPetting = "That's right madam! People should slow down. And I've studied these animals for a long time, and I am still learning more about you.";
      
      audio.speak(intro + girlSpeech1, ttsLanguage);
      setTimeout(() => audio.speak(girlSpeech2, ttsLanguage), 15000);
      setTimeout(() => audio.speak(opossumSpeech, ttsLanguage), 30000);
      setTimeout(() => audio.speak(girlPetting, ttsLanguage), 45000);
      
      announceToScreenReader("The girl and her opossum share their wisdom with you.");
      return;
    }

    if (area === 'Porch') {
      if (direction === 'North' && gridX === 7 && gridY === 9) {
        audio.playInteractSound();
        const msg = "You are at the front door of the house. It's locked for now, but you can hear the faint sound of a radio inside.";
        audio.speak(msg, ttsLanguage);
        announceToScreenReader(msg);
        return;
      }

      const porchCorners = [[1,1], [13,1], [1,9], [13,9]];
      const isAtPorchFlower = porchCorners.some(([cx, cy]) => cx === gridX && cy === gridY);
      if (isAtPorchFlower) {
        audio.playInteractSound();
        audio.speak("A beautiful potted flower on the porch. The rabbit takes a nibble.", ttsLanguage);
        setGameState(prev => ({ ...prev, isPoweredUp: true }));
        return;
      }
    }

    if (area === 'Staging Garden') {
      const corners = [[1,1], [15,1], [1,15], [15,15]];
      const flowerAt = corners.find(([cx, cy]) => cx === gridX && cy === gridY);
      
      if (flowerAt) {
        audio.playInteractSound();
        audio.speak("The rabbit eats a flower. Power up! You are now faster and stronger.", ttsLanguage);
        setGameState(prev => ({ ...prev, isPoweredUp: true }));
        return;
      }

      if (gridX === 15 && direction === 'East') {
        const msg = "You are at the little shack for storing gardening tools. It smells of cedar and earth.";
        audio.speak(msg, ttsLanguage);
        announceToScreenReader(msg);
        return;
      }

      if (gridY === 1 && direction === 'South') {
        const msg = "You are looking at the rock garden surrounded by bushes. There is an opening to enter 4 paces south.";
        audio.speak(msg, ttsLanguage);
        announceToScreenReader(msg);
        return;
      }
    }
  }, [gameState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const code = e.code;
      const shift = e.shiftKey;

      if (key === 'y') {
        setGameState(prev => ChoiceLogic.handleChoiceY(prev));
        return;
      }
      if (key === 'n') {
        setGameState(prev => ChoiceLogic.handleChoiceN(prev));
        return;
      }

      if (key === 'i') {
        const { gridX, gridY, direction, area, hasRefusedShare } = gameState;
        
        if (hasRefusedShare && area === 'Porch' && gridX === 5 && gridY === 3) {
          const msg = "Unfortunately, this girl can't share this opossum at this time. This girl is not sharing her because, you didn't share.";
          audio.speak(msg, gameState.ttsLanguage);
          announceToScreenReader(msg);
          return;
        }

        if (area === 'Staging Garden' && BlockLogic.isGirlAt(gridX, gridY, area, gameState.hasSharedRabbit)) {
          setGameState(prev => ({ ...prev, isInteracting: true, activeQuestion: 'ride_opossum' }));
          const girlMsg = "I don't only arbitrarily ride an opossum. Would you like to ride an opossum?";
          const opossumMsg = "Sharing your rabbit what you are riding is very important! Being selfish is 'Babylonian chaos' and you should avoid being selfish. If you share your white rabbit; you can ride me. Also; the door to this house will open. Materialism has no love. Unfortunately, in the real world these hypocritic humans did NOT share what we expected to. That's extreme bigotry!!!";
          audio.speak(girlMsg, 'En_Rastafari');
          setTimeout(() => audio.speak(opossumMsg, 'EN_US'), 3000);
          return;
        }
        interact();
        return;
      }

      if (key === 'p') {
        if (gameState.isRidingOpossum) {
          audio.playOpossumPetSound();
          audio.speak("You pet the opossum. She makes a happy sound.", gameState.ttsLanguage);
        } else {
          audio.playPetSound();
          audio.speak("You pet the rabbit. She clucks happily.", gameState.ttsLanguage);
        }
        return;
      }

      if (shift) {
        if (key === 't') {
          setGameState(prev => {
            const nextEnabled = !prev.isTTSEnabled;
            const msg = nextEnabled ? "Text to Speech Enabled" : "Text to Speech Disabled";
            if (nextEnabled) audio.speak(msg, prev.ttsLanguage);
            announceToScreenReader(msg);
            return { ...prev, isTTSEnabled: nextEnabled };
          });
          return;
        }
        if (key === 'l') {
          audio.playMagicWandSound();
          const msg = "Fulljoying a rabbit ride? Sharing your rabbit what you are riding enables you to get opportunities. You can ride this opossum, and this girl can ride your rabbit. Not just this opossum will give you rides; you will fulljoy other things to do with her. Remember: You can always go back to riding a rabbit,--after you successfully ridden an opossum, and let a girl ride your rabbit in this large garden.";
          audio.speak(msg, gameState.ttsLanguage);
          announceToScreenReader(msg);
          return;
        }
        if (key === 'm') {
          const msg = "Need to share later? No problem!! You can always go back to a girl riding an opossum at any time. If you are ready; you can go back to her with a same sequence.";
          audio.speak(msg, gameState.ttsLanguage);
          announceToScreenReader(msg);
          return;
        }
        if (key === '{' || key === '[') {
          toggleTTSLanguage(-1);
          return;
        }
        if (key === '}' || key === ']') {
          toggleTTSLanguage(1);
          return;
        }
        if (key === '!') { setBitMode('64-bit'); return; }
        if (key === '@') { setBitMode('32-bit'); return; }
        if (key === '#') { setBitMode('16-bit'); return; }
        if (key === '$' || key === '4') { cycleBitMode(); return; }
        if (key === '*') { setBitMode('8-bit'); return; }
      }

      if (code === 'Space') {
        e.preventDefault();
        const { gridX, gridY, direction, area } = gameState;
        if (area === 'Staging Garden' && gridX === 7 && gridY === 7 && direction === 'South') {
          audio.playRabbitCluckingSound();
          audio.speak("A realistic sound of a rabbit clucking plays. The rabbit jumps.", gameState.ttsLanguage);
        }
        if (!gameState.isPlaying && !gameState.isGameOver) {
          startGame();
        } else if (gameState.isGameOver) {
          startGame();
        } else {
          jump();
        }
      } else if (code === 'ArrowUp') {
        if (!gameState.isPlaying && !gameState.isGameOver) {
          startGame();
        } else if (gameState.isGameOver) {
          startGame();
        } else {
          moveForward();
        }
      } else if (code === 'ArrowDown') {
        handleDownKey();
      } else if (code === 'ArrowLeft') {
        rotateDirection(-1);
      } else if (code === 'ArrowRight') {
        rotateDirection(1);
      } else if (key === 'a') {
        const now = Date.now();
        setGameState(prev => {
          const newCount = (now - prev.lastAKeyPressTime < 2000) ? prev.aKeyPressCount + 1 : 1;
          if (newCount === 1) {
            describeScene();
          } else if (newCount === 2) {
            const { gridX, gridY, area, hasSharedRabbit, direction } = prev;
            let isNearGirl = false;
            if (area === 'Porch') {
              isNearGirl = Math.abs(gridX - 5) <= 1 && Math.abs(gridY - 3) <= 1;
            } else if (area === 'Staging Garden') {
              for (let dx = -1; dx <= 1; dx++) {
                for (let dy = -1; dy <= 1; dy++) {
                  if (BlockLogic.isGirlAt(gridX + dx, gridY + dy, area, hasSharedRabbit)) {
                    isNearGirl = true;
                    break;
                  }
                }
                if (isNearGirl) break;
              }
            }
            if (isNearGirl) {
              const msg = GIRL_DESCRIPTION + " " + OPOSSUM_DESCRIPTION;
              audio.speak(msg, prev.ttsLanguage);
            } else {
              audio.speak("You are exploring the garden on your rabbit.", prev.ttsLanguage);
            }
          } else if (newCount === 3) {
            const p1 = "First possibility description: If you are at 7x5 (facing east); a realistic sound of a girl riding an opossum, hopping in place slowly, stops for 40 seconds, resuming hopping, and the loop continues. A realistic sound of an opossum plays as she stops hopping. If you turn right; a player riding a rabbit, along with a girl riding an opossum are both aligned. When you press the 'I' key; you have the following choices. you can have tea inside a house at the north, or you can go on an adventure? If you choose to go on an adventure; you leave the staging level. If you press the space key; a player riding a rabbit can still jump, she makes a realistic sound of a rabbit clucking. You can use the number keys on your keyboard,--applies to these main keys, not a numeric keypad. Each number represents a choice implemented. Useful if you prefer to use choices when playing this game.";
            audio.speak(p1, prev.ttsLanguage);
          }
          return { ...prev, aKeyPressCount: newCount, lastAKeyPressTime: now };
        });
      } else if (key === 'b') {
        announceDirection();
      } else if (key === 't') {
        toggleTTSEngine();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, jump, interact, moveForward, rotateDirection, describeScene, petRabbit, announceDirection, handleDownKey, toggleTTSEngine]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (time: number) => {
      ctx.fillStyle = TRUE_BLACK;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      if (gameState.isPOV) {
        ctx.save();
        const gradient = ctx.createRadialGradient(GAME_WIDTH / 2, GAME_HEIGHT / 2, 50, GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH);
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 16; i++) {
          ctx.beginPath();
          ctx.moveTo(GAME_WIDTH / 2, GAME_HEIGHT / 2);
          ctx.lineTo(i * (GAME_WIDTH / 15), GAME_HEIGHT);
          ctx.stroke();
        }

        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        for (let i = 0; i < 10; i++) {
          const px = (Math.sin(Date.now() / 500 + i) * 0.5 + 0.5) * GAME_WIDTH;
          const py = (Math.cos(Date.now() / 300 + i) * 0.5 + 0.5) * GAME_HEIGHT;
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        if (gameState.isRidingOpossum) {
          drawOpossum(ctx, GAME_WIDTH / 2, GAME_HEIGHT - 50);
        } else {
          drawRabbit(ctx, GAME_WIDTH / 2, GAME_HEIGHT - 50);
        }
        
        const { gridX, gridY, direction, area, hasSharedRabbit } = gameState;
        let frontX = gridX;
        let frontY = gridY;
        switch (direction) {
          case 'North': frontY++; break;
          case 'South': frontY--; break;
          case 'East': frontX++; break;
          case 'West': frontX--; break;
        }

        if (BlockLogic.isGirlAt(frontX, frontY, area, hasSharedRabbit)) {
          drawGirlOnOpossum(ctx, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 50);
        }

        ctx.restore();
      } else {
        ctx.fillStyle = '#1a2e1a';
        ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);

        if (gameState.isRidingOpossum) {
          drawOpossum(ctx, RABBIT_X, gameState.rabbitY);
          drawGirlOnRabbit(ctx, RABBIT_X, gameState.rabbitY);
        } else {
          drawRabbit(ctx, RABBIT_X, gameState.rabbitY);
          if (gameState.hasSharedRabbit) {
            drawGirlOnRabbit(ctx, RABBIT_X, gameState.rabbitY);
          }
        }

        if (gameState.showGirlOnOpossum && !gameState.isRidingOpossum) {
          drawGirlOnOpossum(ctx, 600, GROUND_Y);
        }
      }

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameState]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    audio.toggleMute();
  };

  if (showAd) {
    return (
      <RabbitRiderZionsInterstitialAds 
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
    <div className="min-h-screen bg-stone-900 text-stone-100 flex flex-col items-center p-4 font-sans selection:bg-emerald-500/30">
      <div className="max-w-4xl w-full space-y-8">
        <header className="flex justify-between items-center border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg border-2 border-yellow-400">
              <RabbitIcon className="text-white w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-emerald-500">Rabbit Rider <span className="text-yellow-400">Zion</span></h1>
              <p className="text-red-500 text-sm italic font-bold">Garden of Peace</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">Score</p>
              <p className="text-4xl font-mono font-bold text-yellow-400">{gameState.score}</p>
            </div>
            <button 
              onClick={toggleMute}
              className="p-3 rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX /> : <Volume2 />}
            </button>
          </div>
        </header>

        <main className="relative group">
          <div className="rounded-2xl overflow-hidden border-4 border-emerald-900 shadow-2xl bg-stone-950 aspect-[4/3] relative max-h-[80vh] mx-auto flex items-center justify-center">
            <canvas 
              ref={canvasRef} 
              width={GAME_WIDTH} 
              height={GAME_HEIGHT}
              className="w-full h-full object-contain image-render-pixelated"
              style={{ 
                filter: 'contrast(1.2) brightness(1.1)',
                backgroundColor: TRUE_BLACK 
              }}
            />
            
            <AnimatePresence>
              {!gameState.isPlaying && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-8 z-40"
                >
                  <h2 className="text-5xl font-bold mb-4 text-emerald-500">
                    {gameState.isGameOver ? (gameState.hasRefusedShare ? "Selfishness Leads to Babylon" : "Zion Awaits") : "Ride to Zion"}
                  </h2>
                  <div className="text-stone-300 max-w-md mb-8 text-lg space-y-4">
                    {gameState.isGameOver ? (
                      gameState.hasRefusedShare ? (
                        <div className="text-red-400 font-medium space-y-2">
                          <p>* Being selfish is associated with "Babylon chaos".</p>
                          <p>* Refusing to share is being stingy, and you're not being fair.</p>
                          <p>* This is what happens if you are being so stingy.</p>
                        </div>
                      ) : (
                        <p>{`You cleared ${gameState.score} crates of Babylon. Rise again, I-and-I.`}</p>
                      )
                    ) : (
                      <p>Ride the holy rabbit through the garden. Use Arrow Keys to navigate and Up to jump.</p>
                    )}
                  </div>
                  <button 
                    onClick={startGame}
                    className="group relative px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-bold text-xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-emerald-900/20"
                  >
                    <span className="flex items-center gap-2">
                      <Play className="fill-current" />
                      {gameState.isGameOver ? "RESTART MISSION" : "BEGIN JOURNEY"}
                    </span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="sr-only" aria-live="assertive" aria-atomic="true">
            {gameState.screenReaderText}
          </div>

          <div className="sr-only" aria-live="polite">
            {gameState.isGameOver ? `Game over. Score: ${gameState.score}` : `Current score: ${gameState.score}.`}
          </div>
        </main>

        <footer className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
          <div className="md:col-span-4 flex items-center gap-6 mb-4 text-[10px] font-bold uppercase tracking-widest text-stone-500">
            <a href="https://paypal.me" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
              <DollarSign className="w-3 h-3" />
              Support via PayPal
            </a>
            <a href="https://liberapay.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
              <Heart className="w-3 h-3" />
              Support via LiberaPay
            </a>
          </div>
          <div className="bg-stone-800/50 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 mb-2 text-emerald-400">
              <Compass className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Navigation</h3>
            </div>
            <p className="text-sm text-stone-400">Arrows to move/turn. Space to jump.</p>
          </div>
          <div className="bg-stone-800/50 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 mb-2 text-yellow-400">
              <Hand className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Interaction</h3>
            </div>
            <p className="text-sm text-stone-400">'I' to interact, 'P' to pet, 'A' for scene info.</p>
          </div>
          <div className="bg-stone-800/50 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 mb-2 text-blue-400">
              <Info className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">System</h3>
            </div>
            <p className="text-sm text-stone-400">'T' for engine, '[' / ']' for language.</p>
          </div>
          <div className="bg-stone-800/50 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 mb-2 text-red-400">
              <Zap className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Graphics</h3>
            </div>
            <p className="text-sm text-stone-400">'4' to cycle bit-depth modes.</p>
          </div>
        </footer>
        <div className="pt-4 flex justify-between items-center text-[8px] uppercase tracking-[0.2em] font-bold text-stone-600">
          <span>Babylon-Free Production</span>
          <span>GPL V3 | CC BY-SA 4.0</span>
        </div>
      </div>
    </div>
  );
}
