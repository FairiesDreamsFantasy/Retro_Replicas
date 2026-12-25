/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import {
  OpossumCharacter,
  RiderCharacter,
  GameViewMode,
  KeyboardLayoutType,
  GameState,
  GameLevel,
  Opponent,
  TickItem,
  ObstacleItem
} from "../types";
import { getBindingsForLayout } from "../Keyboards";
import { generateLevel } from "../Levels";
import { INITIAL_PLACES } from "../Places";
import { speakWords, playProceduralSound, setSpeechEnabled, isSpeechEnabled } from "../utils/tts";
import { completeLevelSave } from "../utils/persistence";
import { MelissaOpossum, AshleyOpossum, AmaraQinOpossum, SaffronRoseOpossum, JalissaChinOpossum, ArdenRosieOpossum, JahmellaRoseOpossum, DagmarKoneReynoldsOpossum } from "../Characters/Opossums";
import { MonkeyCharacterModel } from "../Characters/Monkeys";
import { MooseCharacterModel } from "../Characters/Moose";
import { VirtualHardwareController, VirtualSysMetrics } from "../System/CPU";
import { ProceduralSoundSystem } from "../System/Sound";
import { VisualRenderingFilterEngine, VisualStateSettings, VisualPaletteType } from "../System/Visuals";
import {
  BehaviorAnalyzerView,
  HotspotVisualizerView,
  TrajectoryPredictorView,
  resolveMooseAndMonkeyBehavior,
  evaluateSmartChatter,
  SmartChatterState
} from "../System/InGame_AI";
import { GeminiSystem } from "../System/External_AI/Gemini";
import { SmartArenaConfig } from "../System/External_AI/Gemini/Smart_Arenas";
import { AIGeneratedLevel } from "../Levels/AI-Generated_Levels";
import { AIGeneratedPlace } from "../Places/AI-Generated_Places";

import {
  ChevronDown,
  ChevronUp,
  Settings
} from "lucide-react";

/**
 * Deterministically computes the course direction based on player progress (playerZ)
 * to avoid memory spikes and preserve zero-allocation safety.
 */
export function getCourseSegmentDirection(playerZ: number): { direction: string; milestoneText: string } {
  const progress = Math.round(playerZ);
  if (progress <= 80) {
    return { direction: "North", milestoneText: "" };
  } else if (progress <= 200) {
    return { direction: "East", milestoneText: "turned right via automated steering, now heading East" };
  } else if (progress <= 350) {
    return { direction: "North", milestoneText: "turned left via automated steering, now heading North" };
  } else if (progress <= 500) {
    return { direction: "West", milestoneText: "turned left via automated steering, now heading West" };
  } else if (progress <= 700) {
    return { direction: "North", milestoneText: "turned right via automated steering, now heading North" };
  } else if (progress <= 900) {
    return { direction: "East", milestoneText: "turned right via automated steering, now heading East" };
  } else if (progress <= 1100) {
    return { direction: "South", milestoneText: "turned right via automated steering, now heading South" };
  } else {
    return { direction: "North", milestoneText: "turned left via automated steering, now heading North" };
  }
}

/**
 * Dynamic helper to get level-appropriate edible item name
 */
export function getEdibleItemName(levelId: number): string {
  if (levelId === 0) return "ticks"; // Natural staple diet of opossums in Level 0
  
  // Custom organic food list for standard levels to keep it completely Babylon-Free!
  const foods = [
    "berries",    // level 1
    "acorns",     // level 2
    "walnuts",    // level 3
    "pecans",     // level 4
    "bananas",    // level 5
    "apples",     // level 6
    "cherries",   // level 7
    "carrots"     // level 8
  ];
  
  return foods[(levelId - 1) % foods.length] || "berries";
}

/**
 * Elegant function to render level-appropriate Babyl-free edible items
 */
export function drawEdibleItem(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  radius: number,
  levelId: number,
  wireframe: boolean,
  isTick: boolean = false
) {
  const itemType = isTick ? "ticks" : getEdibleItemName(levelId);
  ctx.save();
  ctx.lineWidth = 1;

  switch (itemType) {
    case "ticks":
      ctx.fillStyle = "#86efac";
      ctx.strokeStyle = "#22c55e";
      ctx.beginPath();
      ctx.arc(px, py - radius, radius, 0, Math.PI * 2);
      if (wireframe) {
        ctx.stroke();
      } else {
        ctx.fill();
        ctx.stroke();
      }
      break;
    case "berries":
      ctx.fillStyle = "#ef4444";
      ctx.strokeStyle = "#b91c1c";
      ctx.beginPath();
      ctx.arc(px, py - radius, radius, 0, Math.PI * 2);
      if (wireframe) {
        ctx.stroke();
      } else {
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px - radius * 0.3, py - radius * 1.2, radius * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
      }
      break;
    case "acorns":
      if (wireframe) {
        ctx.strokeStyle = "#d97706";
        ctx.strokeRect(px - radius, py - radius * 2, radius * 2, radius * 2);
      } else {
        ctx.fillStyle = "#d97706";
        ctx.beginPath();
        ctx.ellipse(px, py - radius * 0.8, radius, radius * 1.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#78350f";
        ctx.beginPath();
        ctx.arc(px, py - radius * 1.5, radius * 1.1, Math.PI, 0);
        ctx.fill();
      }
      break;
    case "walnuts":
    case "pecans":
      ctx.fillStyle = "#b45309";
      ctx.strokeStyle = "#451a03";
      ctx.beginPath();
      ctx.ellipse(px, py - radius, radius * 1.3, radius * 0.9, Math.PI / 4, 0, Math.PI * 2);
      if (wireframe) {
        ctx.stroke();
      } else {
        ctx.fill();
        ctx.stroke();
      }
      break;
    case "bananas":
      ctx.strokeStyle = "#eab308";
      ctx.lineWidth = Math.max(1.8, radius * 0.6);
      ctx.beginPath();
      ctx.arc(px + radius * 0.3, py - radius, radius * 1.2, Math.PI * 0.3, Math.PI * 1.2);
      ctx.stroke();
      if (!wireframe) {
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.arc(px - radius * 0.8, py - radius * 0.8, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    case "apples":
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(px, py - radius, radius, 0, Math.PI * 2);
      if (wireframe) {
        ctx.strokeStyle = "#b91c1c";
        ctx.stroke();
      } else {
        ctx.fill();
        ctx.strokeStyle = "#16a34a";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(px, py - radius * 2);
        ctx.quadraticCurveTo(px + 3, py - radius * 2.5, px + 5, py - radius * 2.2);
        ctx.stroke();
      }
      break;
    case "cherries":
      if (wireframe) {
        ctx.strokeStyle = "#f43f5e";
        ctx.beginPath();
        ctx.arc(px - radius * 0.5, py - radius, radius * 0.6, 0, Math.PI * 2);
        ctx.arc(px + radius * 0.5, py - radius, radius * 0.6, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#e11d48";
        ctx.beginPath();
        ctx.arc(px - radius * 0.5, py - radius * 0.8, radius * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px + radius * 0.5, py - radius * 0.6, radius * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#15803d";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - radius * 0.5, py - radius * 0.82);
        ctx.lineTo(px, py - radius * 1.8);
        ctx.lineTo(px + radius * 0.5, py - radius * 0.62);
        ctx.stroke();
      }
      break;
    case "carrots":
      if (wireframe) {
        ctx.strokeStyle = "#f97316";
        ctx.beginPath();
        ctx.moveTo(px - radius, py - radius * 1.5);
        ctx.lineTo(px + radius, py - radius * 1.5);
        ctx.lineTo(px, py);
        ctx.closePath();
        ctx.stroke();
      } else {
        ctx.fillStyle = "#ea580c";
        ctx.beginPath();
        ctx.moveTo(px - radius * 0.9, py - radius * 1.5);
        ctx.lineTo(px + radius * 0.9, py - radius * 1.5);
        ctx.lineTo(px, py);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(px - 1, py - radius * 1.8, 3, 3);
      }
      break;
    default:
      ctx.fillStyle = "#86efac";
      ctx.beginPath();
      ctx.arc(px, py - radius, radius, 0, Math.PI * 2);
      if (wireframe) ctx.stroke(); else ctx.fill();
      break;
  }

  ctx.restore();
}

interface PlayAreaProps {
  selectedOpossum: OpossumCharacter;
  defaultRider: RiderCharacter;
  onExitGame: () => void;
}

export const PlayArea: React.FC<PlayAreaProps> = ({
  selectedOpossum,
  defaultRider,
  onExitGame
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Keyboard and Setup Configuration states
  const [layout, setLayout] = useState<KeyboardLayoutType>(KeyboardLayoutType.CEDELLA);
  const [currentLevelId, setCurrentLevelId] = useState<number>(0);
  const [currentLevel, setCurrentLevel] = useState<GameLevel>(generateLevel(0));
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [chatterNotifications, setChatterNotifications] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<GameViewMode>(GameViewMode.RIDER);
  const [showFeed, setShowFeed] = useState<boolean>(false);
  const [showVisualHUD, setShowVisualHUD] = useState<boolean>(false);

  // Modern Level 0 Manor Foyer Positioning states
  const [foyerX, setFoyerX] = useState<number>(1000);
  const [foyerY, setFoyerY] = useState<number>(1000);
  const [foyerDirection, setFoyerDirection] = useState<string>("North");

  // System class instances as persistent refs
  const cpuControllerRef = useRef(new VirtualHardwareController());
  const soundSystemRef = useRef(new ProceduralSoundSystem());
  const filterEngineRef = useRef(new VisualRenderingFilterEngine());

  // Active Visual modifiers and Performance virtualization states
  const [pixelation, setPixelation] = useState<number>(4); // Default to SD (Standard Definition retro grid: 4), 1 = Clear, 8 = Heavy Arcade
  const [palette, setPalette] = useState<VisualPaletteType>("full-color");
  const [is3D, setIs3D] = useState<boolean>(true); // 3-D Perspective vs 2-D Top-Down design
  const [wireframe, setWireframe] = useState<boolean>(false); // Filled vs Polygon Wireframe/Outline only
  const [sysMetrics, setSysMetrics] = useState<VirtualSysMetrics>({
    virtualCpuUsage: 4,
    ramAllocatedMb: 12.6,
    garbageCollectionCycles: 0,
    coreTemperatureCelsius: 38.2,
    activeVirtualCores: 4,
    engineHz: 60
  });

  // Track exact distance traveled to play rhythmic, realistic surface footsteps
  const lastFootstepZRef = useRef<number>(0);
  
  // Game metrics scores
  const [score, setScore] = useState<number>(0);
  const [ticksEaten, setTicksEaten] = useState<number>(0);
  const [isImperial, setIsImperial] = useState<boolean>(false);
  const [playerZ, setPlayerZ] = useState<number>(0); // player position along track in meters
  const [currentArena, setCurrentArena] = useState<SmartArenaConfig | null>(null);
  const [isAiGenerating, setIsAiGenerating] = useState<boolean>(false);

  // Helper Measured_Distance_Value to make system modular and dynamic
  const Measured_Distance_Value = (meters: number): string => {
    if (isImperial || stateRef.current.isImperial) {
      const feet = Math.round(meters * 3.28084);
      return `${feet} ft`;
    }
    return `${Math.round(meters)} m`;
  };

  const Measured_Speed_Value = (ms: number): string => {
    if (isImperial || stateRef.current.isImperial) {
      const mph = (ms * 2.23694).toFixed(1);
      return `${mph} mph`;
    }
    const kmh = (ms * 3.6).toFixed(1);
    return `${kmh} km/h`;
  };

  const [playerLane, setPlayerLane] = useState<number>(0); // -1 (left), 0 (center), 1 (right)
  const [visualLaneX, setVisualLaneX] = useState<number>(0); // smooth lane transition target
  const [playerY, setPlayerY] = useState<number>(0); // jump height
  const [isJumping, setIsJumping] = useState<boolean>(false);
  const [jumpProgress, setJumpProgress] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(0); // current movement speed
  const [statusMessage, setStatusMessage] = useState<string>("Ready! [64-bit Synthesis Engine Active] Ride your opossum along the garden trail.");

  // Game assets/entities generated per level
  const [ticks, setTicks] = useState<TickItem[]>([]);
  const [obstacles, setObstacles] = useState<ObstacleItem[]>([]);
  const [opponents, setOpponents] = useState<Opponent[]>([]);

  // Refs for real-time loops to bypass render latency
  const stateRef = useRef({
    playerZ: 0,
    playerLane: 0,
    visualLaneX: 0,
    playerY: 0,
    isJumping: false,
    jumpProgress: 0,
    speed: 0,
    score: 0,
    ticksEaten: 0,
    isImperial: false,
    chatterNotifications: false,
    viewMode: GameViewMode.RIDER,
    lastTime: 0,
    isGameOver: false,
    isPlaying: true, // Synced with isPlaying state for high-precision loop access
    cruiseSpeed: 0, // Target cruise speed in mph
    scannedOpponentId: -1,
    opponentTimer: 0,
    isPressingForward: false,
    isPressingBackward: false,
    chatterPulse: 0,
    chatterText: "",
    foyerX: 1000,
    foyerY: 1000,
    foyerDirection: "North",
    currentLevelId: 0,
    doorOpenProgress: 0,
    doorsOpen: false,
    announcedZone: "foyer"
  });

  // Keep refs updated for high-precision access without keyboard unbind spikes
  const opponentsRef = useRef(opponents);
  const selectedOpossumRef = useRef(selectedOpossum);
  const ticksRef = useRef(ticks);
  const obstaclesRef = useRef(obstacles);
  const defaultRiderRef = useRef(defaultRider);
  const currentLevelRef = useRef(currentLevel);
  const lastRenderedZRef = useRef<number>(0);
  const smartChatterStateRef = useRef<SmartChatterState>({
    lastChatterTime: 0
  });

  useEffect(() => {
    opponentsRef.current = opponents;
  }, [opponents]);

  useEffect(() => {
    selectedOpossumRef.current = selectedOpossum;
  }, [selectedOpossum]);

  useEffect(() => {
    ticksRef.current = ticks;
  }, [ticks]);

  useEffect(() => {
    obstaclesRef.current = obstacles;
  }, [obstacles]);

  useEffect(() => {
    defaultRiderRef.current = defaultRider;
  }, [defaultRider]);

  useEffect(() => {
    currentLevelRef.current = currentLevel;
  }, [currentLevel]);

  useEffect(() => {
    stateRef.current.chatterNotifications = chatterNotifications;
    stateRef.current.viewMode = viewMode;
  }, [chatterNotifications, viewMode]);

  const [activeVisualPref, setActiveVisualPref] = useState<string>("Auto Sense 2-D/3-D");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const handleVisualPrefChange = (pref: string) => {
    setActiveVisualPref(pref);
    if (pref === "Auto Sense 2-D/3-D") {
      setIs3D(true);
      setPixelation(1);
      setPalette("full-color");
      setWireframe(false);
      speakWords("Visual Preset: Auto Sense 2-D/3-D");
    } else if (pref === "2-D") {
      setIs3D(false);
      setWireframe(false);
      speakWords("Visual Preset: 2-D Blueprints");
    } else if (pref === "Simulated 3-D") {
      setIs3D(true);
      setWireframe(true);
      speakWords("Visual Preset: Simulated 3-D Wireframe");
    } else if (pref === "Vintage 3-D") {
      setIs3D(true);
      setPixelation(4);
      setPalette("cyberpunk-amber");
      setWireframe(false);
      speakWords("Visual Preset: Vintage 3-D Amber CRT");
    } else if (pref === "3-D+") {
      setIs3D(true);
      setPixelation(1);
      setPalette("full-color");
      setWireframe(false);
      speakWords("Visual Preset: 3-D Plus High Definition");
    } else if (pref === "Super 3-D") {
      setIs3D(true);
      setPixelation(1);
      setPalette("phosphor-green");
      setWireframe(false);
      speakWords("Visual Preset: Super 3-D Phosphor Core");
    }
  };

  const handleLayoutChange = (lay: KeyboardLayoutType) => {
    setLayout(lay);
    speakWords(`Active controller set to ${lay === KeyboardLayoutType.CEDELLA ? "Cedella" : "Arden Denis"} layout`);
  };

  // Helper to apply scientific reactions (Extracted to avoid duplication)
  const applyScientificReaction = (
    opp: Opponent, 
    reactionRoll: number, 
    nameStr: string, 
    isForest: boolean, 
    isCave: boolean, 
    isPlain: boolean, 
    isMountain: boolean, 
    levelId: number,
    opossumScaleFactor: string
  ) => {
    switch (reactionRoll) {
      case 0:
        // Monkeys swinging from trees (EXCLUSIVELY Forest)
        if (isForest) {
          opp.monkeyBehavior = "climbing";
          opp.mooseState = "trampling";
          speakWords(`Whoa! A wild monkey expertly swings down from the thick forest canopy and lands onto ${nameStr || "the moose"}'s back rodeo-style!${opossumScaleFactor}`);
        } else {
          // Fallback for non-forest: jumping
          opp.monkeyBehavior = "jumping";
          opp.mooseState = "charging";
          speakWords(`A wild monkey leaps excitedly onto ${nameStr || "the moose"}'s back!`);
        }
        break;
      case 1:
        // Moose bucking a monkey off its back
        opp.mooseState = "trampling";
        opp.monkeyBehavior = "tossed";
        soundSystemRef.current.playImpactCrash();
        speakWords(`Unpredictable reaction! ${nameStr} starts bucking wildly, tossing its monkey rider off its back!${opossumScaleFactor}`);
        break;
      case 2:
        // Monkeys teasing with treats (EXCLUSIVELY Cave)
        if (isCave) {
          opp.mooseState = "crashed";
          opp.monkeyBehavior = "wall_running";
          speakWords(`Inside the cave, a monkey teases ${nameStr} with its favorite treats! The moose charges in a fury, but the monkey runs up the walls! ${nameStr} crashes violently into the stone wall!`);
        } else {
          opp.isCharging = true;
          opp.speed = 15;
          opp.mooseState = "charging_wildly";
          speakWords(`Watch out! ${nameStr} gets defense-provoked and starts charging aggressively towards wild monkeys!`);
        }
        break;
      case 3:
        // Moose has their hackles up
        opp.isCharging = true;
        opp.speed = 16;
        opp.mooseState = "charging_wildly";
        speakWords(`With hackles up and head held down, ${nameStr} charges at a cluster of monkey riders!${opossumScaleFactor}`);
        break;
      case 4:
        // Moose fighting (Plain, Mountains, Forest, Cold places)
        const canFight = isPlain || isMountain || isForest || levelId === 5; 
        if (canFight && opp.mooseType === "Bull") {
          opp.mooseState = "ramming";
          opp.speed = 0; // locked in a fight
          speakWords(`Critical reaction! Two massive bulls, including ${nameStr}, lock horns and fight unexpectedly in this habitat!`);
        } else {
          opp.mooseState = "snorting";
          speakWords(`The wild cow moose ${nameStr || "she"} snorts warningly, raising her ears high!`);
        }
        break;
      case 5:
        // Cave specific: Echo reaction
        if (isCave) {
          opp.mooseState = "charging_wildly";
          opp.speed = 22;
          speakWords(`The sound of movement echoes loudly in the cave! ${nameStr} reacts suddenly with unpredictable movement, charging at the shadows!`);
        } else {
          opp.mooseState = "idle";
          speakWords(`${nameStr} halts and watches the horizon carefully.`);
        }
        break;
    }
  };

  const triggerChatter = () => {
    // Update Smart Chatter refractory state to ensure manual/auto chatter resets the temporal pattern
    smartChatterStateRef.current.lastChatterTime = stateRef.current.lastTime / 1000;

    // Play high-fidelity chatter sound effect
    soundSystemRef.current.playOpossumChatter(false, selectedOpossumRef.current.id);

    // Set visual chattering state
    stateRef.current.chatterPulse = 1.0;
    stateRef.current.chatterText = "♪ Chitter Chirp! ♪";
    setStatusMessage("Opossum: ♪ Chitter Chirp! (Happy Chatter) ♪");

    // Special obstacle crash logic: Mountains, Forests, Plains (aka plain/plains), and level 4 & 5 of the Garden
    const isAtGarden4or5 = currentLevelRef.current.placeId === "garden" && (currentLevelRef.current.id === 4 || currentLevelRef.current.id === 5);
    const isValidCrashEnvironment = currentLevelRef.current.placeId === "mountains" || currentLevelRef.current.placeId === "forest" || currentLevelRef.current.placeId === "plain" || currentLevelRef.current.placeId === "plains" || isAtGarden4or5;
    const obstacleAhead = obstaclesRef.current.find(
      (obs) => obs.lane === stateRef.current.playerLane && obs.z > stateRef.current.playerZ && obs.z < stateRef.current.playerZ + 80 && (obs.type === "fence" || obs.type === "rock")
    );

    if (isValidCrashEnvironment && obstacleAhead) {
      let crashedMooseCount = 0;
      setOpponents((prev) =>
        prev.map((opp) => {
          const distance = Math.abs(opp.z - stateRef.current.playerZ);
          if (distance < 120 && opp.mooseState !== "crashed" && crashedMooseCount < 3) {
            crashedMooseCount++;

            const nameStr = opp.isWildMoose ? `An unnamed wild ${opp.mooseType}` : opp.mooseName;
            setTimeout(() => {
              soundSystemRef.current.playMooseVocal("grunt");
              speakWords(`Watch out! The charging moose ${nameStr} attempts to charge at the player, but crashes violently with a loud, pain-filled groan into the adjacent ${obstacleAhead.type}!`);
            }, crashedMooseCount * 1200);

            return {
              ...opp,
              isCharging: false,
              speed: 0,
              mooseState: "crashed",
              monkeyBehavior: "tossed"
            };
          }
          return opp;
        })
      );

      if (crashedMooseCount > 0) {
        setStatusMessage(`Opossum chatter triggered safety barrier crash! ${crashedMooseCount} moose hit the ${obstacleAhead.type}!`);
        return; // Skip normal hotspot warnings when a crash is handled
      }
    }

    // Determine if near a Moose. Active hotspots in forest, mountains, plain, cave, stage 4 levels, or 300 feet end zone of garden arena!
    const isAtGardenEndZone = currentLevelRef.current.placeId === "garden" && stateRef.current.playerZ >= (currentLevelRef.current.targetDistance - 91.44);
    const isHotspotEnvironment = currentLevelRef.current.id === 4 || currentLevelRef.current.placeId === "mountains" || currentLevelRef.current.placeId === "forest" || currentLevelRef.current.placeId === "plain" || currentLevelRef.current.placeId === "plains" || currentLevelRef.current.placeId === "cave" || isAtGardenEndZone;
    if (isHotspotEnvironment) {
      let nearMoose = false;
      setOpponents((prev) =>
        prev.map((opp) => {
          const distance = Math.abs(opp.z - stateRef.current.playerZ);
          const proximityLimit = 80; // 80 meters large proximity hotspot
          if (distance < proximityLimit && !opp.isCharging) {
            nearMoose = true;

            const isBull = opp.mooseType === "Bull";

            const nameStr = opp.isWildMoose ? `An unnamed wild ${opp.mooseType}` : opp.mooseName;
            const isCave = currentLevelRef.current.placeId === "cave";
            const isForest = currentLevelRef.current.placeId === "forest";
            const isPlain = currentLevelRef.current.placeId === "plain" || currentLevelRef.current.placeId === "plains";
            const isMountain = currentLevelRef.current.placeId === "mountains";
            const opossumScaleFactor = " Due to the large scale of this crafted opossum, the moose misidentifies it as a wolf or wild dog enemy! ";

            // External Scientific AI Resolution
            if (GeminiSystem.isReady()) {
              GeminiSystem.resolveScientificReaction({
                mooseName: nameStr,
                monkeyName: opp.monkeyName || "Wild Monkey",
                environment: currentLevelRef.current.placeId,
                isOpossumEvent: true
              }).then((resolvedIndex) => {
                setOpponents(prev => prev.map(o => {
                  if (o.id === opp.id) {
                    applyScientificReaction(o, resolvedIndex, nameStr, isForest, isCave, isPlain, isMountain, currentLevelRef.current.id, opossumScaleFactor);
                  }
                  return o;
                }));
              });
              return { ...opp, isCharging: true }; // Trigger charge state immediately
            }

            // High-fidelity Markov-Ethology behavior simulation with opossum chatter factor
            const behaviorState = resolveMooseAndMonkeyBehavior(Math.random(), isBull, currentLevelRef.current.placeId, true);

            let monkeyBehavior: any = "riding_normally";
            let mooseStateEnum: any = "charging";

            if (behaviorState.mooseState === "bucking" || behaviorState.aggressionFactor >= 0.8) {
              monkeyBehavior = "tossed";
              mooseStateEnum = "tossing_rider";
            } else if (behaviorState.mooseState === "crashed") {
              monkeyBehavior = "wall_running";
              mooseStateEnum = "crashed";
            } else if (behaviorState.mooseState === "ramming") {
              monkeyBehavior = "teasing";
              mooseStateEnum = "ramming";
            } else if (behaviorState.mooseState === "charging_wildly") {
              monkeyBehavior = "teasing";
              mooseStateEnum = "charging_wildly";
            } else if (behaviorState.monkeyState === "chasing") {
              monkeyBehavior = "chasing";
              mooseStateEnum = "charging";
            } else if (behaviorState.monkeyState === "jumping") {
              monkeyBehavior = "jumping";
              mooseStateEnum = "charging";
            } else if (behaviorState.mooseState === "snorting") {
              mooseStateEnum = "snorting";
            } else if (behaviorState.mooseState === "bellowing") {
              mooseStateEnum = "bellowing";
            } else if (behaviorState.mooseState === "mooing") {
              mooseStateEnum = "mooing";
            }

            const speedMultiplier = isBull ? 32 : 26;

            // Voice synthesis vocal triggers
            if (behaviorState.mooseState === "snorting") {
              soundSystemRef.current.playMooseVocal("snort");
            } else if (behaviorState.mooseState === "crashed") {
              soundSystemRef.current.playMooseVocal("grunt");
            } else {
              soundSystemRef.current.playMooseVocal("grunt");
            }

            const actionExplanation = behaviorState.actionText;
            const tossedText = monkeyBehavior === "tossed" ? `The wild monkey ${opp.monkeyName || "rider"} is thrown off and tossed wildly into the air!` : "";

            const talkText = opp.isWildMoose
              ? `Watch out! An unnamed wild ${isBull ? "Bull" : "Cow"} Moose is charging unpredictably nearby! ${actionExplanation} ${tossedText}`
              : `Watch out! The ${isBull ? "Bull" : "Cow"} Moose ${opp.mooseName} is unpredictable! ${actionExplanation} ${tossedText}`;
            speakWords(talkText);
            setStatusMessage(`Moose behavior warning: ${opp.isWildMoose ? "Wild Moose" : opp.mooseName} status - ${behaviorState.mooseState.toUpperCase()}!`);

            return {
              ...opp,
              isCharging: true,
              speed: speedMultiplier,
              mooseState: mooseStateEnum,
              monkeyBehavior: monkeyBehavior
            };
          }
          return opp;
        })
      );

      if (nearMoose && (stateRef.current.chatterNotifications || chatterNotifications)) {
        const opossumName = selectedOpossumRef.current?.name || "Opossum";
        speakWords(`${opossumName} chattered at a large proximity hotspot containing wild unpredictability. ${opossumName} chatters elegantly.`);
      }
    } else {
      if (stateRef.current.chatterNotifications || chatterNotifications) {
        const opossumName = selectedOpossumRef.current?.name || "Opossum";
        speakWords(`${opossumName} chatters elegantly.`);
      }
      setStatusMessage("No hotspots on this level. Chatter has no charging effect.");
    }
  };

  // Synchronize current place ID with the Sound System
  useEffect(() => {
    if (soundSystemRef.current) {
      soundSystemRef.current.setPlaceId(currentLevel.placeId);
    }
  }, [currentLevel]);

  // Level Setup Spawner
  const startLevel = async (levelId: number) => {
    // Reset edible items count for each level cleanly
    setTicksEaten(0);
    stateRef.current.ticksEaten = 0;

    let levelObj: any;
    
    // AI Arena Generation Logic
    if (levelId > 0 && GeminiSystem.isReady()) {
      setIsAiGenerating(true);
      try {
        // If we are at the start of a new 3-level arena block, generate a new arena
        const arenaId = Math.floor((levelId - 1) / 3);
        const levelInArena = (levelId - 1) % 3;
        
        let arena = currentArena;
        if (!arena || arena.id !== arenaId) {
          arena = await GeminiSystem.Arenas.generateArena(arenaId);
          setCurrentArena(arena);
        }
        
        const aiLevel = arena.levels[levelInArena];
        levelObj = {
          ...aiLevel,
          targetDistance: (1500 + levelId * 300) * 0.7, // Keep length calculation consistent
          tickDensity: 6 + (levelId % 8),
          opponentFrequency: 0.5 + (levelId * 0.15),
          colorHue: (levelId * 73) % 360
        };
      } catch (e) {
        console.error("AI Level Generation Failed, falling back to local:", e);
        levelObj = generateLevel(levelId);
      }
      setIsAiGenerating(false);
    } else {
      levelObj = generateLevel(levelId);
    }

    setCurrentLevel(levelObj);
    setCurrentLevelId(levelId);
    stateRef.current.currentLevelId = levelId;
    
    // Spawn Ticks evenly along the track length
    const spawnedTicks: any[] = [];
    const placeCheck = INITIAL_PLACES[levelObj.placeId] || INITIAL_PLACES.garden;
    if (!placeCheck.tickFree) {
      if (levelId === 0) {
        // Spawn 15 scattered ticks in the 2D floor foyer
        for (let i = 0; i < 15; i++) {
          spawnedTicks.push({
            id: i,
            x: Math.round(150 + Math.random() * 1700),
            y: Math.round(150 + Math.random() * 1700),
            collected: false,
            isTick: true
          });
        }
      } else {
        const ticksCount = Math.floor((levelObj.targetDistance / 100) * levelObj.tickDensity);
        for (let i = 0; i < ticksCount; i++) {
          const isTick = Math.random() < 0.2; // Occasional edible tick alongside treats
          spawnedTicks.push({
            id: i,
            z: 40 + (i * (levelObj.targetDistance - 50)) / ticksCount + (Math.random() * 10 - 5),
            lane: Math.floor(Math.random() * 3) - 1, // -1, 0, 1
            collected: false,
            isTick
          });
        }
      }
    }

    // Spawn Obstacles (rocks, fences, garden plants)
    // We enforce 300 feet (91.44 meters) "No Obstacles" buffer zones at both the start and end of each course.
    const spawnedObstacles: ObstacleItem[] = [];
    const bufferMinZ = 91.44; // 300 feet start buffer
    if (levelId > 0) {
      const bufferMaxZ = levelObj.targetDistance - 91.44; // 300 feet end buffer
      if (levelId <= 20) {
        // Easier levels (1 to 20) space obstacles at least 500 feet (152.4 meters) apart
        const spacingMeters = 152.4; // 500 feet spacing precisely
        const obstaclesCount = Math.floor((levelObj.targetDistance - 60) / spacingMeters);
        for (let i = 0; i < obstaclesCount; i++) {
          const spawnZ = 80 + i * spacingMeters + (Math.random() * 10 - 5);
          if (spawnZ >= bufferMinZ && spawnZ <= bufferMaxZ) {
            let oType: "fence" | "rock" | "garden_plant" = "rock";
            if (levelObj.placeId === "garden") {
              oType = i % 2 === 0 ? "fence" : "garden_plant";
            } else if (levelObj.placeId === "cave") {
              oType = "rock";
            } else {
              oType = i % 2 === 0 ? "fence" : "rock";
            }
            
            spawnedObstacles.push({
              id: i,
              type: oType,
              z: spawnZ, // spaced at least 500 feet
              lane: Math.floor(Math.random() * 3) - 1,
              width: oType === "fence" ? 2.5 : 1.5,
              height: oType === "fence" ? 1.4 : 1.0
            });
          }
        }
      } else {
        const obstaclesCount = Math.floor(levelObj.targetDistance / 45);
        for (let i = 0; i < obstaclesCount; i++) {
          const spawnZ = 60 + i * 45 + (Math.random() * 8 - 4);
          if (spawnZ >= bufferMinZ && spawnZ <= bufferMaxZ) {
            let oType: "fence" | "rock" | "garden_plant" = "rock";
            if (levelObj.placeId === "garden") {
              oType = i % 2 === 0 ? "fence" : "garden_plant";
            } else if (levelObj.placeId === "cave") {
              oType = "rock";
            } else {
              oType = i % 2 === 0 ? "fence" : "rock";
            }
            
            spawnedObstacles.push({
              id: i,
              type: oType,
              z: spawnZ,
              lane: Math.floor(Math.random() * 3) - 1,
              width: oType === "fence" ? 2.5 : 1.5,
              height: oType === "fence" ? 1.4 : 1.0
            });
          }
        }
      }
    }

    // Spawn oppositions: Monkey riding Moose
    const spawnedOpponents: Opponent[] = [];
    const MONKEY_BABYLON_NAMES = [
      "Colt", "Judas", "Demas", "Gehazi", "Ananias", "Sapphira", 
      "SimonMagus", "Balaam", "Achan", "Caiaphas", "Felix", 
      "Pilate", "Absalom", "Esau", "Nabal", "Delilah"
    ];
    const MOOSE_BABYLON_NAMES = [
      "Rebecca", "Darrell", "Payton", "Omarosa", "Ethan", "Susanna-Belili", "Angelica", "Inquisition", "Simony", "Indulgence", "Tribute", "Mammon", 
      "Sanhedrin", "Gomorrah", "Sodom", "Talent", "BabylonianGold", 
      "PharaohHoof", "Beelzebub", "HerodTax", "GoldenCalf", "ThirtySilvers"
    ];

    if (levelId > 0) {
      const oppCount = Math.floor((levelObj.targetDistance / 100) * levelObj.opponentFrequency);
      for (let i = 0; i < oppCount; i++) {
        const mooseNameRaw = MOOSE_BABYLON_NAMES[i % MOOSE_BABYLON_NAMES.length];
        const isRebecca = mooseNameRaw === "Rebecca";
        const isDarrell = mooseNameRaw === "Darrell";
        const isPayton = mooseNameRaw === "Payton";
        const isOmarosa = mooseNameRaw === "Omarosa";
        const isEthan = mooseNameRaw === "Ethan";
        const isSusanna = mooseNameRaw === "Susanna-Belili";
        const isAngelica = mooseNameRaw === "Angelica";
        
        // 45% of standard spawns are designated as wild nameless moose
        const isWildMoose = (i % 3 === 2 && !isRebecca && !isDarrell && !isPayton && !isOmarosa && !isEthan && !isSusanna && !isAngelica);
        
        let mooseName = isWildMoose ? "" : mooseNameRaw;

        // Angelica Rules:
        // 1. Not in garden, cave, plains, mountains
        const restrictedArenas = ["garden", "cave", "plain", "plains", "mountains"];
        if (isAngelica && (restrictedArenas.includes(levelObj.placeId))) {
          mooseName = "Wild Cow Moose"; // Replace her if in restricted arena
        }

        const monkeyGender = (isRebecca || isDarrell || isPayton || isOmarosa || isEthan || isSusanna || isAngelica || isWildMoose) ? "Male" : (i % 2 === 0 ? "Female" : "Male");
        
        let mooseType: "Bull" | "Cow" = "Cow";
        if (isEthan || isDarrell || isPayton) {
          mooseType = "Bull";
        } else if (isOmarosa || isRebecca || isSusanna || isAngelica) {
          mooseType = "Cow";
        } else {
          mooseType = monkeyGender === "Female" ? "Bull" : "Cow";
        }
        
        const monkeyName = (isWildMoose || (isAngelica && selectedOpossumRef.current.id === "amara_qin")) ? "" : MONKEY_BABYLON_NAMES[i % MONKEY_BABYLON_NAMES.length];
        const isAlreadyCharging = isWildMoose && (Math.random() < 0.45);
        
        const finalIsAngelica = mooseName === "Angelica";

        spawnedOpponents.push({
          id: i,
          z: 80 + i * 90 + (Math.random() * 20 - 10),
          lane: finalIsAngelica && selectedOpossumRef.current.id === "amara_qin" ? 1 : Math.floor(Math.random() * 3) - 1, // Angelica cleans right side (lane 1) if Amara rides
          monkeyGender,
          mooseType,
          monkeyName,
          mooseName,
          speed: finalIsAngelica ? (selectedOpossumRef.current.id === "amara_qin" ? 0 : 4) : (isAlreadyCharging ? (10 + Math.random() * 6) : (5 + Math.random() * 4)),
          isCharging: finalIsAngelica ? false : isAlreadyCharging,
          hasCharged: finalIsAngelica, // Angelica doesn't charge
          width: 2.2,
          height: 2.6,
          isAngelica: finalIsAngelica,
          isCleaning: finalIsAngelica && selectedOpossumRef.current.id === "amara_qin",
          isRiddenByMonkey: finalIsAngelica && selectedOpossumRef.current.id !== "amara_qin",
          isWildMoose
        });
      }
    }

    setTicks(spawnedTicks);
    setObstacles(spawnedObstacles);
    setOpponents(spawnedOpponents);

    // Reset player positioning
    setPlayerZ(0);
    setPlayerLane(0);
    setVisualLaneX(0);
    setPlayerY(0);
    setIsJumping(false);
    setJumpProgress(0);
    setSpeed(0);

    stateRef.current.playerZ = 0;
    stateRef.current.playerLane = 0;
    stateRef.current.visualLaneX = 0;
    stateRef.current.playerY = 0;
    stateRef.current.isJumping = false;
    stateRef.current.jumpProgress = 0;
    stateRef.current.speed = 0;
    stateRef.current.isGameOver = false;
    stateRef.current.isPressingForward = false;
    stateRef.current.isPressingBackward = false;

    if (levelId === 0) {
      stateRef.current.foyerX = 1000;
      stateRef.current.foyerY = 1000;
      stateRef.current.foyerDirection = "North";
      stateRef.current.doorOpenProgress = 0;
      stateRef.current.doorsOpen = false;
      stateRef.current.announcedZone = "foyer";
      setFoyerX(1000);
      setFoyerY(1000);
      setFoyerDirection("North");

      speakWords(`Entering Level 0: ${levelObj.name}. Surface: Orange and purple ceramic tile floor. Reverb profile: Hallway. Gentle glow. You are spawned at position 1000, 1000, riding ${selectedOpossum.name}. Use arrow keys to navigate and rotate.`);
      setStatusMessage(`Entering Stage 0: ${levelObj.name}`);
    } else {
      // Speak stage enter with precise surface and reverb profile definitions rather than static placeholder values
      const reverbProfileName = placeCheck.id === "cave" ? "Cave" : (placeCheck.id === "garden" ? "Plain" : placeCheck.id.charAt(0).toUpperCase() + placeCheck.id.slice(1).replace("_", " "));
      speakWords(`Entering Level ${levelId}: ${levelObj.name}. Target distance ${Measured_Distance_Value(levelObj.targetDistance)}. Surface: ${placeCheck.surfaceType}. Reverb profile: ${reverbProfileName}. Begin riding!`);
      setStatusMessage(`Entering Stage ${levelId}: ${levelObj.name}`);
    }
  };

  // Launch initial level on start representing Level 0 spawning
  useEffect(() => {
    startLevel(0);
  }, []);

  // Keyboard Event Handlers based on Cedella / Arden Denis mappings
  const keyHistoryRef = useRef<{ key: string; timestamp: number }[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const selectedOpossum = selectedOpossumRef.current;
      const currentLevel = currentLevelRef.current;

      // Pressing the Control (Ctrl) key globally at any stage must instantly stop/cancel all active speech-synthesis announcements (window.speechSynthesis.cancel())
      if (e.key === "Control" || e.ctrlKey) {
        if (typeof window !== "undefined" && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
        if (e.key === "Control") {
          return; // Suppress further default handling of raw Control key press
        }
      }

      // Toggle Measurement Unit with Keyboard key "4"
      if (e.key === "4") {
        const nextVal = !stateRef.current.isImperial;
        stateRef.current.isImperial = nextVal;
        setIsImperial(nextVal);
        speakWords(`Measurement unit set to ${nextVal ? "Imperial (feet)" : "Metric (meters)"}`);
        setStatusMessage(`Unit: ${nextVal ? "Imperial (ft)" : "Metric (m)"}`);
        return;
      }

      // Cruise Control handling - separate from layout bindings to ensure precise intervals
      const isCedella = layout === KeyboardLayoutType.CEDELLA;
      const isArden = layout === KeyboardLayoutType.ARDEN_DENIS;

      if (stateRef.current.isPlaying && !stateRef.current.isGameOver) {
        if ((isCedella && e.key === "]") || (isArden && e.key === "i")) {
          stateRef.current.cruiseSpeed = Math.min(30, stateRef.current.cruiseSpeed + 5);
          const speedLabel = Measured_Speed_Value(stateRef.current.cruiseSpeed / 2.23694);
          speakWords(`Cruise control increased to ${speedLabel}`);
          setStatusMessage(`Cruise: ${speedLabel}`);
          return;
        }
        if ((isCedella && e.key === "[") || (isArden && e.key === "k")) {
          stateRef.current.cruiseSpeed = Math.max(0, stateRef.current.cruiseSpeed - 5);
          const speedLabel = Measured_Speed_Value(stateRef.current.cruiseSpeed / 2.23694);
          speakWords(`Cruise control decreased to ${speedLabel}`);
          setStatusMessage(`Cruise: ${speedLabel}`);
          return;
        }
        if (isCedella && e.key === "0") {
          stateRef.current.cruiseSpeed = 0;
          speakWords("Cruise control stopped");
          setStatusMessage("Cruise: OFF");
          return;
        }
      }

      // Prevent scrolling defaults except inside forms/lists
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      // Track triple 'a' or triple 'u' keypresses (case-insensitive) for coordinate announcement
      const pressedKey = e.key.toLowerCase();
      if (pressedKey === "a" || pressedKey === "u") {
        const now = Date.now();
        const recent = keyHistoryRef.current.filter((item) => item.key === pressedKey && now - item.timestamp < 1200);
        recent.push({ key: pressedKey, timestamp: now });
        keyHistoryRef.current = [
          ...keyHistoryRef.current.filter((item) => item.key !== pressedKey),
          ...recent
        ];

        if (recent.length >= 3) {
          keyHistoryRef.current = keyHistoryRef.current.filter((item) => item.key !== pressedKey); // Clear
          const lId = stateRef.current.currentLevelId;
          const px = Math.round(stateRef.current.foyerX);
          const py = Math.round(stateRef.current.foyerY);
          const pz = Math.round(stateRef.current.playerZ);
          
          if (lId === 0) {
            speakWords(`You are at position ${px}, ${py} of the floor foyer, facing ${stateRef.current.foyerDirection}.`);
          } else {
            const currentPlace = INITIAL_PLACES[currentLevel.placeId] || INITIAL_PLACES.garden;
            const segment = getCourseSegmentDirection(stateRef.current.playerZ);
            speakWords(`You are at ${Measured_Distance_Value(stateRef.current.playerZ)} of ${currentPlace.name} via a course path, facing ${segment.direction.toLowerCase()}.`);
          }
          return;
        }
      }

      // Track "Shift-Z-Z" to toggle TTS on/off
      if (e.key === "Z" && e.shiftKey) {
        const now = Date.now();
        const recentZ = keyHistoryRef.current.filter(
          (item) => item.key === "Z" && now - item.timestamp < 1000
        );
        recentZ.push({ key: "Z", timestamp: now });
        
        // Update general history to keep recent entries clean
        keyHistoryRef.current = [
          ...keyHistoryRef.current.filter((item) => item.key !== "Z"),
          { key: "Z", timestamp: now }
        ];

        if (recentZ.length >= 2) {
          keyHistoryRef.current = keyHistoryRef.current.filter((item) => item.key !== "Z");
          const nextTts = !isSpeechEnabled();
          setSpeechEnabled(nextTts);
          
          if (nextTts) {
            speakWords("Text to speech enabled");
            setStatusMessage("Text to speech enabled (Shift-Z-Z)");
          } else {
            // Force a quick final alert before disabling
            setSpeechEnabled(true);
            speakWords("Text to speech disabled");
            setSpeechEnabled(false);
            setStatusMessage("Text to speech disabled (Shift-Z-Z)");
          }
          return;
        }
      }

      const activeBindings = getBindingsForLayout(layout);
      const isShift1 = (e.key === "1" || e.key === "!") && (e.shiftKey || e.key === "!");
      const isShift2 = (e.key === "2" || e.key === "@") && e.shiftKey;
      const isShift7 = (e.key === "7" || e.key === "&") && e.shiftKey;
      
      // Look up match
      const binding = activeBindings.find((b) => {
        if (isShift1) return b.action === "toggle_chatter_notify";
        if (isShift2) return b.action === "toggle_feed";
        if (isShift7) return b.action === "pause_resume";
        return b.key === e.key && (b.shiftKey ? e.shiftKey : true);
      });

      if (!binding) return;

      switch (binding.action) {
        case "strafe_left": {
          if (!stateRef.current.isPlaying) break;
          if (stateRef.current.currentLevelId === 0) {
            const dirs = ["North", "East", "South", "West"];
            const idx = dirs.indexOf(stateRef.current.foyerDirection);
            const nextIdx = (idx + 3) % 4; // Counter-clockwise turn
            const nextDir = dirs[nextIdx];
            stateRef.current.foyerDirection = nextDir;
            setFoyerDirection(nextDir);
            speakWords(nextDir); // Announce the compass direction turned to
            setStatusMessage(`Facing: ${nextDir}`);
          } else {
            // ALGORITHM: If a course requires strafing, turning is disabled.
            const nextLane = Math.max(-1, stateRef.current.playerLane - 1);
            if (nextLane !== stateRef.current.playerLane) {
              stateRef.current.playerLane = nextLane;
              setPlayerLane(nextLane);
            }
          }
          break;
        }
        case "strafe_right": {
          if (!stateRef.current.isPlaying) break;
          if (stateRef.current.currentLevelId === 0) {
            const dirs = ["North", "East", "South", "West"];
            const idx = dirs.indexOf(stateRef.current.foyerDirection);
            const nextIdx = (idx + 1) % 4; // Clockwise turn
            const nextDir = dirs[nextIdx];
            stateRef.current.foyerDirection = nextDir;
            setFoyerDirection(nextDir);
            speakWords(nextDir); // Announce the compass direction turned to
            setStatusMessage(`Facing: ${nextDir}`);
          } else {
            // ALGORITHM: If a course requires strafing, turning is disabled.
            const nextLane = Math.min(1, stateRef.current.playerLane + 1);
            if (nextLane !== stateRef.current.playerLane) {
              stateRef.current.playerLane = nextLane;
              setPlayerLane(nextLane);
            }
          }
          break;
        }
        case "move_forward": {
          if (!stateRef.current.isPlaying) break;
          stateRef.current.isPressingForward = true;
          break;
        }
        case "move_reverse": {
          if (!stateRef.current.isPlaying) break;
          stateRef.current.isPressingBackward = true;
          break;
        }
        case "jump": {
          if (!stateRef.current.isPlaying) break;
          // Scientific jump logic: if the key is held down (e.repeat is true) and we are already in the air,
          // do not reset the jump in mid-air. This avoids rapidly repeating jumping/shaking, while allowing
          // press-and-hold to naturally trigger a new jump as soon as the landing is completed.
          // Physical multi-taps (e.repeat is false) still trigger zero-latency overrides.
          if (e.repeat && stateRef.current.isJumping) {
            break;
          }

          // Play swoosh and jump sound immediately on every keypress for zero-latency feedback
          playProceduralSound("jump");
          soundSystemRef.current.playJumpSwoosh();

          // Reset jumpProgress to 0 to support both single presses and rapid multi-tap chain jumping seamlessly
          stateRef.current.isJumping = true;
          stateRef.current.jumpProgress = 0;
          setIsJumping(true);
          break;
        }
        case "chatter": {
          triggerChatter();
          break;
        }
        case "announce_rider": {
          speakWords(
            `You are riding ${selectedOpossumRef.current.name}, a ${selectedOpossumRef.current.gender} opossum. She has a shoulder height of ${selectedOpossumRef.current.shoulderHeight}. She is ${selectedOpossumRef.current.width} inches wide and ${selectedOpossumRef.current.length} inches long. Hair: ${selectedOpossumRef.current.color}. Tail: ${selectedOpossumRef.current.tailColor}. Head orientation is ${selectedOpossumRef.current.headOrientation}.`
          );
          break;
        }
        case "announce_hud": {
          const lId = stateRef.current.currentLevelId;
          const pz = stateRef.current.playerZ;
          const limit = currentLevelRef.current.targetDistance;
          const scoreVal = stateRef.current.score;
          const ticksVal = stateRef.current.ticksEaten;
          const itemLabel = getEdibleItemName(lId);
          
          let aiText = "";
          if (GeminiSystem.isReady()) {
            const quota = GeminiSystem.getQuotaStatus();
            aiText = ` AI provider status: ${quota.current} of ${quota.max} scientific units remaining.`;
          }
          
          speakWords(`HUD profile: Level ${lId}. Distance equals ${Measured_Distance_Value(pz)} of ${Measured_Distance_Value(limit)}. Speed is ${Measured_Speed_Value(stateRef.current.speed)}. Score is ${scoreVal}. ${itemLabel} collected is ${ticksVal}.${aiText}`);
          break;
        }
        case "toggle_view": {
          const nextMode =
            stateRef.current.viewMode === GameViewMode.RIDER
              ? GameViewMode.POV
              : GameViewMode.RIDER;
          stateRef.current.viewMode = nextMode;
          setViewMode(nextMode);
          speakWords(`Toggled to ${nextMode === GameViewMode.POV ? "First person POV" : "Third Person Rider View"}`);
          break;
        }
        case "scan_opponents": {
          // Find nearest opponent
          let nearestOpp: Opponent | null = null;
          let minDistance = Infinity;
          opponentsRef.current.forEach((opp) => {
            const distance = opp.z - stateRef.current.playerZ;
            if (distance > 0 && distance < minDistance) {
              minDistance = distance;
              nearestOpp = opp;
            }
          });

          if (nearestOpp) {
            const castOpp = nearestOpp as Opponent;
            const direction = castOpp.lane === -1 ? "left lane" : (castOpp.lane === 1 ? "right lane" : "center lane");
            if (castOpp.isCharging) {
              speakWords(
                `Scan reports: Nearest opponent is wild charging moose ${castOpp.mooseName} in the ${direction}, ${Measured_Distance_Value(minDistance)} ahead.`
              );
            } else {
              speakWords(
                `Scan reports: Nearest opponent is monkey ${castOpp.monkeyName} riding moose ${castOpp.mooseName} in the ${direction}, ${Measured_Distance_Value(minDistance)} ahead.`
              );
            }
          } else {
            speakWords("No opponents detected in immediate vicinity.");
          }
          break;
        }
        case "toggle_chatter_notify": {
          const nextVal = !stateRef.current.chatterNotifications;
          stateRef.current.chatterNotifications = nextVal;
          setChatterNotifications(nextVal);
          const msg = nextVal
            ? "Chatter notifications ON"
            : "Chatter notifications OFF";
          speakWords(msg);
          setStatusMessage(msg);
          break;
        }
        case "pause_resume": {
          setIsPlaying((prev) => {
            const next = !prev;
            stateRef.current.isPlaying = next;
            if (!next) {
              stateRef.current.isPressingForward = false;
              stateRef.current.isPressingBackward = false;
            }
            speakWords(next ? "Game Resumed" : "Game Paused");
            return next;
          });
          break;
        }
        case "toggle_feed": {
          setShowFeed((p) => {
            const next = !p;
            speakWords(next ? "Live feed log visible" : "Live feed log hidden");
            return next;
          });
          break;
        }
        default:
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const activeBindings = getBindingsForLayout(layout);
      const binding = activeBindings.find((b) => b.key === e.key);
      if (!binding) return;

      if (binding.action === "move_forward") {
        stateRef.current.isPressingForward = false;
      } else if (binding.action === "move_reverse") {
        stateRef.current.isPressingBackward = false;
      }
    };

    const handleBlur = () => {
      stateRef.current.isPressingForward = false;
      stateRef.current.isPressingBackward = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [layout]);

  // Main High-Precision Physics Game Loop & Render Loop
  useEffect(() => {
    let animationFrameId: number;
    let frameRateCounter = 0;

    const gameLoop = (timestamp: number) => {
      const selectedOpossum = selectedOpossumRef.current;
      const defaultRider = defaultRiderRef.current;
      const currentLevel = currentLevelRef.current;
      const localOpponents = opponentsRef.current;
      const localTicks = ticksRef.current;
      const localObstacles = obstaclesRef.current;

      if (!stateRef.current.lastTime) {
        stateRef.current.lastTime = timestamp;
      }
      const delta = (timestamp - stateRef.current.lastTime) / 1000;
      stateRef.current.lastTime = timestamp;

      if (!stateRef.current.isGameOver && stateRef.current.isPlaying) {
        // [SMART CHATTER]
        // Scientifically tuned automated chatter algorithm to ensure craftsmanship and avoid overwhelming the player
        const isHotspotEnv = currentLevel.placeId === "cave" || currentLevel.placeId === "plain" || currentLevel.placeId === "plains" || currentLevel.placeId === "forest" || currentLevel.placeId === "mountains";
        const gameTimeSeconds = timestamp / 1000;
        
        if (evaluateSmartChatter(gameTimeSeconds, smartChatterStateRef.current, isHotspotEnv, delta)) {
          triggerChatter();
        }
      }

      const canvas = canvasRef.current;
      if (!canvas) {
        animationFrameId = requestAnimationFrame(gameLoop);
        return;
      }

      // Safe virtual CPU clock cycles computation throttled to avoid memory spikes
      frameRateCounter++;
      if (frameRateCounter % 12 === 0) {
        const fps = delta > 0 ? Math.min(120, 1 / delta) : 60;
        const isHighLoadStatus = Math.abs(stateRef.current.speed) > 8 || stateRef.current.isJumping;
        cpuControllerRef.current.updateCycles(fps, isHighLoadStatus);
      }

      // Physics logic
      if (stateRef.current.isPlaying && !stateRef.current.isGameOver) {
        // Apply manual movement logic with hold key controls
        if (stateRef.current.currentLevelId === 0) {
          // Non-course paths: immediate deceleration/stops when keys are released
          if (stateRef.current.isPressingForward) {
            stateRef.current.speed = Math.min(8, stateRef.current.speed + delta * 12);
          } else if (stateRef.current.isPressingBackward) {
            stateRef.current.speed = Math.max(-3, stateRef.current.speed - delta * 12);
          } else {
            // Apply cruise control speed (converted from mph to m/s) if no keys pressed
            const cruiseTarget = stateRef.current.cruiseSpeed / 2.23694;
            if (stateRef.current.speed < cruiseTarget) {
              stateRef.current.speed = Math.min(cruiseTarget, stateRef.current.speed + delta * 6);
            } else if (stateRef.current.speed > cruiseTarget) {
              stateRef.current.speed = Math.max(cruiseTarget, stateRef.current.speed - delta * 12);
            } else {
              stateRef.current.speed = cruiseTarget;
            }
          }
        } else {
          // Course paths: realistic glide deceleration when releasing forward, immediate stop when releasing reverse
          if (stateRef.current.isPressingForward) {
            stateRef.current.speed = Math.min(8, stateRef.current.speed + delta * 12);
          } else if (stateRef.current.isPressingBackward) {
            stateRef.current.speed = Math.max(-3, stateRef.current.speed - delta * 12);
          } else {
            // Apply cruise control speed if no keys pressed
            const cruiseTarget = stateRef.current.cruiseSpeed / 2.23694;
            if (stateRef.current.speed < cruiseTarget) {
              stateRef.current.speed = Math.min(cruiseTarget, stateRef.current.speed + delta * 6);
            } else {
              if (stateRef.current.speed > cruiseTarget) {
                stateRef.current.speed = Math.max(cruiseTarget, stateRef.current.speed - delta * 30);
              }
            }
          }
        }
        setSpeed(stateRef.current.speed);

        if (stateRef.current.currentLevelId === 0) {
          // ==================== LEVEL 0 FOYER & PORCH MOVEMENT ====================
          const speedFactor = 16; // scalar factor
          const dPos = stateRef.current.speed * delta * speedFactor;

          let targetX = stateRef.current.foyerX;
          let targetY = stateRef.current.foyerY;

          if (stateRef.current.foyerDirection === "North") {
            targetY += dPos;
          } else if (stateRef.current.foyerDirection === "South") {
            targetY -= dPos;
          } else if (stateRef.current.foyerDirection === "East") {
            targetX += dPos;
          } else if (stateRef.current.foyerDirection === "West") {
            targetX -= dPos;
          }

          // Sliding doors trigger and animation updates
          const isNearDoors = Math.abs(stateRef.current.foyerY - 2000) <= 60 && stateRef.current.foyerX >= 975 && stateRef.current.foyerX <= 1025;
          if (isNearDoors !== stateRef.current.doorsOpen) {
            stateRef.current.doorsOpen = isNearDoors;
            if (isNearDoors) {
              speakWords("The brass double doors slide open smoothly, revealing the glass-paneled open-air porch.");
              soundSystemRef.current.playSlidingDoors(true);
            } else {
              speakWords("The brass double doors slide shut.");
              soundSystemRef.current.playSlidingDoors(false);
            }
          }

          // Smoothly animate sliding doors progress
          const targetProgress = stateRef.current.doorsOpen ? 1.0 : 0.0;
          stateRef.current.doorOpenProgress += (targetProgress - stateRef.current.doorOpenProgress) * Math.min(1.0, delta * 8);

          let collided = false;
          let collWall = "";

          // Bound clamp X in coordinates [0, 2000]
          if (targetX < 0) {
            targetX = 0;
            collided = true;
            collWall = "West Wall";
          } else if (targetX > 2000) {
            targetX = 2000;
            collided = true;
            collWall = "East Wall";
          }

          // Bound clamp Y below 0 (South Wall of Foyer)
          if (targetY < 0) {
            targetY = 0;
            collided = true;
            collWall = "South Wall";
          }

          // Partition crossing check at Y = 2000:
          // Player moving from Foyer (inside) to Porch (outside)
          if (stateRef.current.foyerY <= 2000 && targetY > 2000) {
            // Can only pass if within double doors width [990, 1010]
            if (targetX >= 990 && targetX <= 1010) {
              // Allowed to pass
            } else {
              targetY = 2000;
              collided = true;
              collWall = "North Wall";
            }
          }

          // Player moving from Porch (outside) back to Foyer (inside)
          if (stateRef.current.foyerY > 2000 && targetY < 2000) {
            if (targetX >= 990 && targetX <= 1010) {
              // Allowed to pass
            } else {
              targetY = 2000;
              collided = true;
              collWall = "Porch South Wall";
            }
          }

          // Outer north edge of expanded porch clamp (Y = 2100)
          if (targetY > 2100) {
            targetY = 2100;
          }

          // Single-time speech zone announcement when crossing zones
          if (targetY > 2000 && stateRef.current.announcedZone === "foyer") {
            stateRef.current.announcedZone = "porch";
            speakWords("Stepping onto the Expanded Porch. It is 2000 feet wide, 100 feet deep, styled with wooden decking. The north part of the porch is always open-air!");
            setStatusMessage("Expanded Porch: 2000 feet wide, 100 feet deep");
          } else if (targetY <= 2000 && stateRef.current.announcedZone === "porch") {
            stateRef.current.announcedZone = "foyer";
            speakWords("Returning to the Floor Foyer.");
            setStatusMessage("Floor Foyer: 2000 feet by 2000 feet");
          }

          stateRef.current.foyerX = targetX;
          stateRef.current.foyerY = targetY;

          if (collided && Math.abs(stateRef.current.speed) > 1.2) {
            // bounce player slightly on boundary collision
            stateRef.current.speed = -stateRef.current.speed * 0.35;
            setSpeed(stateRef.current.speed);
            playProceduralSound("crash");
            soundSystemRef.current.playImpactCrash();
            setStatusMessage(`Bumped into the ${collWall}!`);
          }

          setFoyerX(Math.round(stateRef.current.foyerX));
          setFoyerY(Math.round(stateRef.current.foyerY));

          // Also simulate playerZ for rhythm footstep synthesizer/odometer
          stateRef.current.playerZ += Math.abs(stateRef.current.speed) * delta;
          const roundedFoyerZ = Math.round(stateRef.current.playerZ);
          if (lastRenderedZRef.current !== roundedFoyerZ) {
            lastRenderedZRef.current = roundedFoyerZ;
            setPlayerZ(roundedFoyerZ);
          }

          // Footstep ticking on ceramic tile or wooden porch decking
          const stepDeltaZ = stateRef.current.playerZ - lastFootstepZRef.current;
          const trotStrideFrequency = 3.4;
          if (Math.abs(stepDeltaZ) >= trotStrideFrequency && Math.abs(stateRef.current.speed) > 0.1) {
            lastFootstepZRef.current = stateRef.current.playerZ;
            const surfaceName = stateRef.current.foyerY > 2000 ? "wooden decking" : "orange and purple ceramic tile floor";
            soundSystemRef.current.playFootstep(surfaceName);
          }

          // Foyer Ticks collision check
          localTicks.forEach((tick: any) => {
            if (!tick.collected) {
              const tx = tick.x ?? 1000;
              const ty = tick.y ?? 1000;
              const distance = Math.sqrt(
                Math.pow(tx - stateRef.current.foyerX, 2) + Math.pow(ty - stateRef.current.foyerY, 2)
              );
              if (distance < 55) { // collision radius
                tick.collected = true;
                playProceduralSound("tick");
                soundSystemRef.current.playTickChime();
                setTicks([...localTicks]);
                stateRef.current.ticksEaten += 1;
                stateRef.current.score += 50;
                setTicksEaten(stateRef.current.ticksEaten);
                setScore(stateRef.current.score);
              }
            }
          });

          // Level transition check: Crossing North Wall of Porch Y >= 2100 exits foyer to level 1
          if (stateRef.current.foyerY >= 2100) {
            stateRef.current.isGameOver = true;
            speakWords("Leaving the Expanded Porch, entering Level 1: Garden of Beginnings stage! Ride along!");
            setStatusMessage("Leaving porch, entering Level 1!");
            setTimeout(() => {
              startLevel(1);
            }, 3500);
          }

        } else {
          // ==================== STANDARD RACE/COURSE MOVEMENT ====================
          // Smooth slide visual lane X coordinate towards target playerLane
          const targetX = stateRef.current.playerLane * 4; // visual spacing
          const xDiff = targetX - stateRef.current.visualLaneX;
          stateRef.current.visualLaneX += xDiff * Math.min(1, delta * 15);

          // Jump physical parabola
          if (stateRef.current.isJumping) {
            stateRef.current.jumpProgress += delta * 2;
            if (stateRef.current.jumpProgress >= Math.PI) {
              stateRef.current.isJumping = false;
              stateRef.current.playerY = 0;
              setIsJumping(false);
            } else {
              stateRef.current.playerY = Math.sin(stateRef.current.jumpProgress) * 3;
            }
            setPlayerY(stateRef.current.playerY);
          }

          // Decay chatter pulse
          if (stateRef.current.chatterPulse > 0) {
            stateRef.current.chatterPulse -= delta * 2.2;
            if (stateRef.current.chatterPulse < 0) stateRef.current.chatterPulse = 0;
          }

          // Advance progress position
          stateRef.current.playerZ = Math.max(0, stateRef.current.playerZ + stateRef.current.speed * delta);
          const roundedRaceZ = Math.round(stateRef.current.playerZ);
          if (lastRenderedZRef.current !== roundedRaceZ) {
            lastRenderedZRef.current = roundedRaceZ;
            setPlayerZ(roundedRaceZ);
          }

          // Compute current course segment index and play automated steering announcements
          const currentZ = stateRef.current.playerZ;
          let segmentIdx = 0;
          let turnMsg = "";
          
          if (currentZ <= 80) {
            segmentIdx = 0;
          } else if (currentZ <= 200) {
            segmentIdx = 1;
            turnMsg = "Turned right via automated steering, now heading East.";
          } else if (currentZ <= 350) {
            segmentIdx = 2;
            turnMsg = "Turned left via automated steering, now heading North.";
          } else if (currentZ <= 500) {
            segmentIdx = 3;
            turnMsg = "Turned left via automated steering, now heading West.";
          } else if (currentZ <= 700) {
            segmentIdx = 4;
            turnMsg = "Turned right via automated steering, now heading North.";
          } else if (currentZ <= 900) {
            segmentIdx = 5;
            turnMsg = "Turned right via automated steering, now heading East.";
          } else if (currentZ <= 1100) {
            segmentIdx = 6;
            turnMsg = "Turned right via automated steering, now heading South.";
          } else {
            segmentIdx = 7;
            turnMsg = "Turned left via automated steering, now heading North.";
          }

          if (stateRef.current.lastAnnouncedSegmentIdx === undefined) {
            stateRef.current.lastAnnouncedSegmentIdx = 0;
          }

          if (segmentIdx !== stateRef.current.lastAnnouncedSegmentIdx) {
            stateRef.current.lastAnnouncedSegmentIdx = segmentIdx;
            if (turnMsg) {
              speakWords(turnMsg);
              setStatusMessage(turnMsg);
            }
          }

          // Rhythmic footstep synthesizer
          const currentPlace = INITIAL_PLACES[currentLevel.placeId] || INITIAL_PLACES.garden;
          const stepDeltaZ = stateRef.current.playerZ - lastFootstepZRef.current;
          const trotStrideFrequency = 3.4;
          if (Math.abs(stepDeltaZ) >= trotStrideFrequency && Math.abs(stateRef.current.speed) > 0.1) {
            lastFootstepZRef.current = stateRef.current.playerZ;
            soundSystemRef.current.playFootstep(currentPlace.surfaceType);
          }

          // Move opponents
          localOpponents.forEach((opp) => {
            if (opp.isAngelica) {
              if (opp.isCleaning) {
                // Angelica is on community service, cleaning the side of the road
                opp.speed = 0;
                opp.lane = 1; // Always right side
              } else if (opp.isRiddenByMonkey) {
                // Monkey riding Angelica towards a circus
                const isCityCircus = currentLevel.placeId === "city" && selectedOpossumRef.current.id !== "amara_qin";
                if (isCityCircus) {
                  // Maintain lead slightly ahead of the player
                  const targetZ = stateRef.current.playerZ + 60;
                  if (opp.z < targetZ) opp.z += 10 * delta;
                  else if (opp.z > targetZ + 10) opp.z -= 10 * delta;
                  opp.speed = Math.abs(stateRef.current.speed);
                } else {
                  opp.z += (opp.speed * 0.2) * delta;
                }
              } else {
                opp.z += (opp.speed * 0.2) * delta;
              }
            } else if (opp.isCharging) {
              opp.z -= opp.speed * delta;
            } else {
              opp.z += (opp.speed * 0.2) * delta;
            }

            // High-fidelity named moose click hoofbeats and named monkey vocalizations
            const oppDistance = Math.abs(opp.z - stateRef.current.playerZ);
            if (oppDistance < 120) { // audibly near the player
              if (opp.lastHoofstepZ === undefined) {
                opp.lastHoofstepZ = opp.z;
              }
              const deltaHoofZ = Math.abs(opp.z - opp.lastHoofstepZ);
              const hoofStride = opp.isCharging ? 2.5 : 4.0;
              if (deltaHoofZ >= hoofStride) {
                opp.lastHoofstepZ = opp.z;
                soundSystemRef.current.playMooseHoofClick(opp.mooseName, opp.mooseType, oppDistance);
              }

              // Occasionally trigger customized screeches and snorts
              if (Math.random() < delta * 0.12) {
                const vocalChoice = Math.random() > 0.5 ? "monkey" : "moose";
                if (vocalChoice === "monkey") {
                  soundSystemRef.current.playMonkeyVocalForOpponent(opp, oppDistance);
                } else {
                  soundSystemRef.current.playMooseVocalForOpponent(opp, oppDistance);
                }
              }
            }

            // [MACHNE LEARNING VARIANT] 
            // Check collision with non-organic obstacles (rock or fence) or garden plants
            localObstacles.forEach((obs) => {
              const obsDist = Math.abs(opp.z - obs.z);
              if (obsDist < 3.0 && opp.lane === obs.lane && obs.z > -100) {
                if (obs.type === "garden_plant") {
                  // Moose knock down garden plants
                  obs.z = -9999; // Stomped/knocked down
                  soundSystemRef.current.playImpactCrash();
                  const nameStr = opp.mooseName || (opp.mooseType === "Bull" ? "Wild Bull Moose" : "Wild Cow Moose");
                  if (oppDistance < 80) {
                    speakWords(`${nameStr} stomped and knocked down a garden plant!`);
                  }
                } else {
                  // Non-organic obstacles: fence or rock
                  const actionRoll = Math.random();
                  const nameStr = opp.mooseName || (opp.mooseType === "Bull" ? "Wild Bull Moose" : "Wild Cow Moose");
                  
                  if (actionRoll < 0.25) {
                    // Try to swerve to another lane to avoid
                    const oldLane = opp.lane;
                    const possibleLanes = [-1, 0, 1].filter(l => l !== oldLane);
                    opp.lane = possibleLanes[Math.floor(Math.random() * possibleLanes.length)];
                    if (oppDistance < 80) {
                      speakWords(`${nameStr} swerved swiftly to another lane to avoid a ${obs.type}!`);
                    }
                  } else if (actionRoll < 0.50 && obs.type === "rock") {
                    // Attempt to go over rocks (only rocks)
                    if (oppDistance < 80) {
                      speakWords(`${nameStr} elegantly bounded and leaped right over a rock obstacle!`);
                    }
                    // Bypass it
                    opp.z += (opp.isCharging ? -4.0 : 4.0);
                  } else if (actionRoll < 0.75) {
                    // Moose crashes!
                    opp.speed = 0; // stop
                    opp.isCharging = false;
                    
                    const monkeyHangsOn = Math.random() > 0.5;
                    const monkeyStr = opp.monkeyName ? `Monkey ${opp.monkeyName}` : "A monkey";
                    
                    if (monkeyHangsOn) {
                      if (oppDistance < 80) {
                        speakWords(`${nameStr} crashed hard into a ${obs.type}! ${monkeyStr} screeched and managed to hang on tight!`);
                      }
                    } else {
                      opp.monkeyBehavior = "tossed";
                      if (oppDistance < 80) {
                        speakWords(`${nameStr} crashed into a ${obs.type}! ${monkeyStr} got thrown off and tossed wildly into the air!`);
                      }
                    }
                    
                    if (obs.type === "fence") {
                      obs.z = -9999; // destroy fence
                    } else {
                      opp.lane = opp.lane === 1 ? 0 : 1; // slide off the rock
                    }
                  } else {
                    // Charges at it and crashes or knocks down fence
                    if (obs.type === "fence") {
                      obs.z = -9999; // destroy fence
                      if (oppDistance < 80) {
                        speakWords(`${nameStr} charged directly into the wooden fence, knocking it down completely!`);
                      }
                    } else {
                      // Solid rock crash
                      opp.isCharging = false;
                      opp.speed = 0;
                      if (oppDistance < 80) {
                        speakWords(`${nameStr} charged at the solid rock, but crashed and stopped in its tracks!`);
                      }
                    }
                  }
                }
              }
            });

            // [UNPREDICTABLE MOOSE CHARGE & MACHINE LEARNING REFINEMENTS]
            if (opp.isAngelica) return; // Angelica doesn't charge

            const isMooseFreePlace = currentLevel.placeId === "floor_foyer" || currentLevel.placeId === "stone_corridor" || currentLevel.placeId === "stone_room" || currentLevel.placeId === "generic";
            // Check for endless hotspots in specific arenas
            const hasEndlessHotspots = currentLevel.placeId === "cave" || currentLevel.placeId === "plain" || currentLevel.placeId === "plains" || currentLevel.placeId === "forest" || currentLevel.placeId === "mountains";
            
            const randomThreshold = hasEndlessHotspots ? delta * 0.12 : delta * 0.04;
            
            if (!isMooseFreePlace && oppDistance < 90 && !opp.hasCharged && Math.random() < randomThreshold) {
              opp.hasCharged = true; // Trigger once per opponent encounter
              const nameStr = opp.mooseName || (opp.mooseType === "Bull" ? "Wild Bull Moose" : "Wild Cow Moose");
              const isCave = currentLevel.placeId === "cave";
              const isForest = currentLevel.placeId === "forest";
              const isPlain = currentLevel.placeId === "plain" || currentLevel.placeId === "plains";
              const isMountain = currentLevel.placeId === "mountains";
              
              // Scientific factor: misidentification due to opossum size
              const opossumScaleFactor = " Due to the large scale of this crafted opossum, the moose misidentifies it as a wolf or wild dog enemy! ";

              // Resolution: Local Scientific Random vs External Scientific AI
              let reactionRoll = Math.floor(Math.random() * 6);
              
              if (GeminiSystem.isReady()) {
                // Trigger External AI reaction asynchronously
                GeminiSystem.resolveScientificReaction({
                  mooseName: nameStr,
                  monkeyName: opp.monkeyName || "Wild Monkey",
                  environment: currentLevel.placeId,
                  isOpossumEvent: false
                }).then((resolvedIndex) => {
                  // Re-apply the reaction to the opponent if the game is still running
                  setOpponents(prev => prev.map(o => {
                    if (o.id === opp.id) {
                      // Apply the AI's scientific decision
                      applyScientificReaction(o, resolvedIndex, nameStr, isForest, isCave, isPlain, isMountain, currentLevel.id, opossumScaleFactor);
                    }
                    return o;
                  }));
                });
                return; // Wait for AI response
              }

              applyScientificReaction(opp, reactionRoll, nameStr, isForest, isCave, isPlain, isMountain, currentLevel.id, opossumScaleFactor);
            }
          });

          // Ticks collision check
          localTicks.forEach((tick) => {
            if (!tick.collected) {
              const distance = Math.abs(tick.z - stateRef.current.playerZ);
              if (distance < 2.5 && tick.lane === stateRef.current.playerLane) {
                tick.collected = true;
                playProceduralSound("tick");
                soundSystemRef.current.playTickChime();
                setTicks([...localTicks]);
                stateRef.current.ticksEaten += 1;
                stateRef.current.score += 50;
                setTicksEaten(stateRef.current.ticksEaten);
                setScore(stateRef.current.score);
              }
            }
          });

          // Obstacles collision check
          localObstacles.forEach((obs) => {
            const distance = Math.abs(obs.z - stateRef.current.playerZ);
            if (distance < 1.8 && obs.lane === stateRef.current.playerLane) {
              const savesWithJump = stateRef.current.playerY > 0.8 && (obs.type === "fence" || obs.type === "garden_plant");
              if (!savesWithJump) {
                playProceduralSound("crash");
                soundSystemRef.current.playImpactCrash();
                stateRef.current.speed = -3;
                stateRef.current.score = Math.max(0, stateRef.current.score - 20);
                stateRef.current.playerZ -= 4;
                speakWords(`Crash! Hit ${obs.type.replace("_", " ")}! Jump or strafe lanes to avoid.`, true);
                setStatusMessage(`Ouch! Hit a ${obs.type}`);
              }
            }
          });

          // Moose/monkey Opponents collision check
          localOpponents.forEach((opp) => {
            const distance = Math.abs(opp.z - stateRef.current.playerZ);
            if (distance < 2.5 && opp.lane === stateRef.current.playerLane) {
              playProceduralSound("crash");
              soundSystemRef.current.playMooseChargeTrample();
              stateRef.current.speed = -6;
              stateRef.current.score = Math.max(0, stateRef.current.score - 100);
              stateRef.current.playerZ -= 6;
              if (opp.isWildMoose) {
                speakWords(`Ouch! Trampled by raw charging unnamed ${opp.mooseType === "Bull" ? "Bull" : "Cow"} Wild Moose!`, true);
                setStatusMessage(`Dodge charging wild moose!`);
              } else if (opp.isCharging) {
                speakWords(`Ouch! Trampled by raw charging ${opp.mooseType === "Bull" ? "Bull" : "Cow"} Moose ${opp.mooseName}!`, true);
                if (opp.mooseName === "Rebecca") {
                  setStatusMessage(`Dodge charging white cow Rebecca!`);
                } else {
                  setStatusMessage(`Dodge charging wild moose!`);
                }
              } else {
                speakWords(`Ouch! Trampled by ${opp.monkeyGender} monkey riding a malicious ${opp.mooseType} moose ${opp.mooseName}!`, true);
                setStatusMessage(`Dodge charging monkeys riding moose!`);
              }
            }
          });

          // Check level objective finish line reached
          if (stateRef.current.playerZ >= currentLevel.targetDistance) {
            stateRef.current.isGameOver = true;
            // Record level progression in IndexedDB & Local Storage offline
            completeLevelSave(currentLevelId, stateRef.current.ticksEaten).catch((err) => {
              console.warn("Could not save level progression:", err);
            });
            speakWords(`Level complete! You safely completed Stage ${currentLevelId}: ${currentLevel.name}! Got ${stateRef.current.ticksEaten} ${getEdibleItemName(currentLevelId)}.`);
            setStatusMessage("Stage Accomplished!");
            setTimeout(() => {
              const nextStage = currentLevelId + 1;
              startLevel(nextStage);
            }, 3500);
          }
        }
      }

      // Drawing calculations
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas with deep Ultra-Black configuration as strictly specified
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, width, height);

        // Core visual switcher: 3-D Perspective vs 2-D Top-Down grid
        if (is3D) {
          const horizonY = height * 0.45; // horizon point 45% down
          const focalLength = 320; // mathematical 3D lens perspective

          if (currentLevel.id === 0) {
            // ==================== LEVEL 0 FOYER 3D PERSPECTIVE RENDERING ====================
            // Draw indigo sky backdrop above horizon
            ctx.fillStyle = "#1e1b4b"; // Indigo sky
            ctx.fillRect(0, 0, width, horizonY);

            // Draw yellow stars
            ctx.fillStyle = "#fef08a";
            for (let i = 0; i < 24; i++) {
              const sx = (i * 79 + 42) % width;
              const sy = (i * 37 + 15) % (horizonY - 10);
              ctx.beginPath();
              ctx.arc(sx, sy, (i % 2 === 0 ? 1 : 2), 0, Math.PI * 2);
              ctx.fill();
            }

            // Draw shadow tree silhouettes along horizon line
            ctx.fillStyle = "#022c22"; // Very dark shadow trees
            for (let i = 0; i < width; i += 75) {
              const tx = i;
              const ty = horizonY;
              ctx.beginPath();
              ctx.moveTo(tx - 25, ty);
              ctx.lineTo(tx, ty - 25);
              ctx.lineTo(tx + 25, ty);
              ctx.closePath();
              ctx.fill();
            }

            // Draw horizontal green horizon separating wall line
            ctx.strokeStyle = "#22c55e"; // bright green horizon wall boundary
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(0, horizonY);
            ctx.lineTo(width, horizonY);
            ctx.stroke();

            // Restore the original pure perspective grid view of the Foyer floor (orange & purple tiles)
            ctx.strokeStyle = "rgba(139, 92, 246, 0.45)";
            ctx.lineWidth = 1;
            const floorHeight = height - horizonY;
            const lineCount = 12;
            for (let i = 0; i <= lineCount; i++) {
              const ratio = Math.pow(i / lineCount, 2.5);
              const py = horizonY + ratio * floorHeight;
              
              // Draw checker bands
              if (i < lineCount) {
                const nextRatio = Math.pow((i + 1) / lineCount, 2.5);
                const nextPy = horizonY + nextRatio * floorHeight;
                ctx.fillStyle = (i % 2 === 0) ? "rgba(249, 115, 22, 0.2)" : "rgba(124, 58, 237, 0.2)"; // Orange and Purple
                ctx.fillRect(0, py, width, nextPy - py);
              }

              ctx.beginPath();
              ctx.moveTo(0, py);
              ctx.lineTo(width, py);
              ctx.stroke();
            }

            // Diagonal rays for perspective tile grids
            const centerX = width / 2;
            const rayCount = 16;
            for (let i = -rayCount / 2; i <= rayCount / 2; i++) {
              const targetX = centerX + i * (width / (rayCount / 4.5));
              ctx.strokeStyle = "rgba(249, 115, 22, 0.3)";
              ctx.beginPath();
              ctx.moveTo(centerX, horizonY);
              ctx.lineTo(targetX, height);
              ctx.stroke();
            }

            // ==================== RENDERING 3D PERSPECTIVE PORCH & SLIDING DOORS ====================
            // Double brass sliding doors are located at Y = 2000, X = 990 to 1010.
            const foyerStateX = stateRef.current.foyerX;
            const foyerStateY = stateRef.current.foyerY;

            const project3D = (gx: number, gy: number, verticalOffset = 0) => {
              const dx = gx - foyerStateX;
              const dy = gy - foyerStateY;
              const relativeYRatio = (dy + 1000) / 2000;
              const depthScale = 0.5 + relativeYRatio * 0.5;
              const fx = centerX + dx * (0.35 * depthScale);
              const fy = horizonY + (1 - relativeYRatio) * floorHeight;
              return { x: fx, y: fy - verticalOffset * depthScale, scale: depthScale };
            };

            // 1. Draw Expanded Porch Floordeck (Y = 2000 to Y = 2100)
            const pLT = project3D(0, 2100);
            const pRT = project3D(2000, 2100);
            const pRB = project3D(2000, 2000);
            const pLB = project3D(0, 2000);

            // Draw porch deck wood if it is visible
            if (pLB.y > horizonY && pLT.y < height) {
              ctx.fillStyle = "#7c2d12"; // Warm rich brown wood deck floor base
              ctx.beginPath();
              ctx.moveTo(pLB.x, pLB.y);
              ctx.lineTo(pRB.x, pRB.y);
              ctx.lineTo(pRT.x, pRT.y);
              ctx.lineTo(pLT.x, pLT.y);
              ctx.closePath();
              ctx.fill();

              // Draw beautiful wood planks on porch
              ctx.strokeStyle = "rgba(251, 146, 60, 0.25)";
              ctx.lineWidth = 2;
              for (let pxVal = 0; pxVal <= 2000; pxVal += 100) {
                const ptB = project3D(pxVal, 2000);
                const ptT = project3D(pxVal, 2100);
                ctx.beginPath();
                ctx.moveTo(ptB.x, ptB.y);
                ctx.lineTo(ptT.x, ptT.y);
                ctx.stroke();
              }
            }

            // 2. Draw North Wall segments at Y = 2000
            const wallH = 180; // height
            const wL_B_L = project3D(0, 2000);
            const wL_B_R = project3D(990, 2000);
            const wR_B_L = project3D(1010, 2000);
            const wR_B_R = project3D(2000, 2000);

            const wL_T_L = project3D(0, 2000, wallH);
            const wL_T_R = project3D(990, 2000, wallH);
            const wR_T_L = project3D(1010, 2000, wallH);
            const wR_T_R = project3D(2000, 2000, wallH);

            // Left Segment
            ctx.fillStyle = "#1e293b"; // Elegant dark slate wall color
            ctx.beginPath();
            ctx.moveTo(wL_B_L.x, wL_B_L.y);
            ctx.lineTo(wL_B_R.x, wL_B_R.y);
            ctx.lineTo(wL_T_R.x, wL_T_R.y);
            ctx.lineTo(wL_T_L.x, wL_T_L.y);
            ctx.closePath();
            ctx.fill();

            // Right segment
            ctx.beginPath();
            ctx.moveTo(wR_B_L.x, wR_B_L.y);
            ctx.lineTo(wR_B_R.x, wR_B_R.y);
            ctx.lineTo(wR_T_R.x, wR_T_R.y);
            ctx.lineTo(wR_T_L.x, wR_T_L.y);
            ctx.closePath();
            ctx.fill();

            // Outline profile
            ctx.strokeStyle = "#475569";
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // 3. Draw Double sliding brass doors at Y = 2000, between X = 990 & 1010
            const dHeight = 150; // 15 feet high
            const doorOpening = stateRef.current.doorOpenProgress; // 0 to 1
            const dL_base = wL_B_R;
            const dR_base = wR_B_L;
            const doorwayW = dR_base.x - dL_base.x;
            const singleDoorW = doorwayW / 2;
            const doorOffset = singleDoorW * doorOpening;

            // Left brass door profile
            const dL_L_X = dL_base.x - doorOffset;
            const dL_R_X = (dL_base.x + singleDoorW) - doorOffset;
            const dL_Y_B = dL_base.y;
            const dL_Y_T = dL_base.y - dHeight * dL_base.scale;

            ctx.fillStyle = "#d97706"; // Raw polished brass color
            ctx.fillRect(dL_L_X, dL_Y_T, dL_R_X - dL_L_X, dL_Y_B - dL_Y_T);
            ctx.strokeStyle = "#fbbf24"; // Shiny brass border line
            ctx.lineWidth = Math.max(1, 2.5 * dL_base.scale);
            ctx.strokeRect(dL_L_X, dL_Y_T, dL_R_X - dL_L_X, dL_Y_B - dL_Y_T);

            // Left door glass window upper portion
            const glassMargin_L = (dL_R_X - dL_L_X) * 0.15;
            const glassW_L = (dL_R_X - dL_L_X) * 0.7;
            const glassH_L = (dL_Y_B - dL_Y_T) * 0.53;
            ctx.fillStyle = "rgba(186, 230, 253, 0.55)"; 
            ctx.fillRect(dL_L_X + glassMargin_L, dL_Y_T + glassMargin_L, glassW_L, glassH_L);
            ctx.strokeStyle = "#38bdf8";
            ctx.strokeRect(dL_L_X + glassMargin_L, dL_Y_T + glassMargin_L, glassW_L, glassH_L);

            // Right brass door profile
            const dR_L_X = (dL_base.x + singleDoorW) + doorOffset;
            const dR_R_X = dR_base.x + doorOffset;
            const dR_Y_B = dR_base.y;
            const dR_Y_T = dR_base.y - dHeight * dR_base.scale;

            ctx.fillStyle = "#d97706"; // Brass
            ctx.fillRect(dR_L_X, dR_Y_T, dR_R_X - dR_L_X, dR_Y_B - dR_Y_T);
            ctx.strokeStyle = "#fbbf24";
            ctx.strokeRect(dR_L_X, dR_Y_T, dR_R_X - dR_L_X, dR_Y_B - dR_Y_T);

            // Right door glass window upper portion
            const glassMargin_R = (dR_R_X - dR_L_X) * 0.15;
            const glassW_R = (dR_R_X - dR_L_X) * 0.7;
            const glassH_R = (dR_Y_B - dR_Y_T) * 0.53;
            ctx.fillStyle = "rgba(186, 230, 253, 0.55)";
            ctx.fillRect(dR_L_X + glassMargin_R, dR_Y_T + glassMargin_R, glassW_R, glassH_R);
            ctx.strokeStyle = "#38bdf8";
            ctx.strokeRect(dR_L_X + glassMargin_R, dR_Y_T + glassMargin_R, glassW_R, glassH_R);

            // Draw original pure wall markers
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 11px monospace";
            ctx.fillText("SOUTH WALL Marker: Y = 0 FT", 15, height - 15);
            ctx.fillText("NORTH WALL Marker: Y = 2000 FT", 15, horizonY + 20);
            ctx.fillText("WEST WALL Marker: X = 0 FT", 15, height / 2);
            ctx.fillText("EAST WALL Marker: X = 2000 FT", width - 195, height / 2);

            // Draw foyer ticks (collectibles) in 3D perspective
            localTicks.forEach((tick: any) => {
              if (tick.collected) return;
              const dx = tick.x - stateRef.current.foyerX;
              const dy = tick.y - stateRef.current.foyerY;
              
              // Project relative 2D positions
              const relativeYRatio = (dy + 1000) / 2000;
              const depthScale = 0.5 + relativeYRatio * 0.5;
              const fx = centerX + dx * (0.35 * depthScale);
              const fy = horizonY + (1 - relativeYRatio) * floorHeight;

              if (fy > horizonY && fy < height && fx > 0 && fx < width) {
                const radius = Math.max(3, 8 * (1 - relativeYRatio));
                drawEdibleItem(ctx, fx, fy, radius, 0, wireframe, tick.isTick);
              }
            });

            // Draw player/rider under POV or RIDER view modes (riding on the opossum's back)
            if (viewMode === GameViewMode.RIDER) {
              const px = width / 2;
              const py = height - 100;

              const isAshley = selectedOpossum.id === "ashley";
              const isAmara = selectedOpossum.id === "amara_qin";
              const isSaffron = selectedOpossum.id === "saffron_rose";
              const isJalissa = selectedOpossum.id === "jalissa_chin";
              if (isAshley) {
                AshleyOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (isAmara) {
                AmaraQinOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (isSaffron) {
                SaffronRoseOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (isJalissa) {
                JalissaChinOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else {
                MelissaOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              }

              // Fairy-Rider rider sprite perched safely on top
              ctx.fillStyle = "#2563eb";
              ctx.beginPath();
              ctx.ellipse(px, py - 12, 10, 16, 0, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "#1d4ed8";
              ctx.fillRect(px - 8, py - 35, 16, 15);

              ctx.fillStyle = defaultRider.skinColor;
              ctx.beginPath();
              ctx.arc(px, py - 43, 7.5, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "#000000";
              ctx.beginPath();
              ctx.arc(px, py - 47, 8, Math.PI, Math.PI * 2);
              ctx.fill();

              // Molded/fused legs of the 5'4" rider merging into the opossum's fur base (rather than blocky black rectangles)
              const isArden = selectedOpossum.id === "arden_rosie";
              const isJahmella = selectedOpossum.id === "jahmella_rose";
              const isDagmar = selectedOpossum.id === "dagmar_kone_reynolds";
              const furColor = isAshley ? "#facc15" : (isArden ? "#fff7ed" : (isJahmella ? "#f97316" : (isDagmar ? "#ffffff" : "#9ca3af")));
              ctx.fillStyle = furColor;
              // Left leg
              ctx.beginPath();
              ctx.ellipse(px - 11, py - 6, 7, 11, Math.PI / 10, 0, Math.PI * 2);
              ctx.fill();
              // Left foot boot blended smoothly into the fur base
              ctx.fillStyle = isAshley ? "#eab308" : (isArden ? "#fff1e2" : (isJahmella ? "#ea580c" : (isDagmar ? "#f3f4f6" : "#6a7280"))); // Slightly darker matching shade for depth
              ctx.beginPath();
              ctx.ellipse(px - 14, py + 4, 6, 4, 0, 0, Math.PI * 2);
              ctx.fill();

              // Right leg
              ctx.fillStyle = furColor;
              ctx.beginPath();
              ctx.ellipse(px + 11, py - 6, 7, 11, -Math.PI / 10, 0, Math.PI * 2);
              ctx.fill();
              // Right foot boot blended smoothly into the fur base
              ctx.fillStyle = isAshley ? "#eab308" : (isArden ? "#fff1e2" : (isJahmella ? "#ea580c" : "#6a7280"));
              ctx.beginPath();
              ctx.ellipse(px + 14, py + 4, 6, 4, 0, 0, Math.PI * 2);
              ctx.fill();
            } else if (viewMode === GameViewMode.POV) {
              // Draw head, ears, and nose peaking up at the bottom center of the screen
              const px = width / 2;
              const py = height + 10;
              const isAshley = selectedOpossum.id === "ashley";
              const isArden = selectedOpossum.id === "arden_rosie";
              const isJahmella = selectedOpossum.id === "jahmella_rose";
              const furColor = isAshley ? "#facc15" : (isArden ? "#fff7ed" : (isJahmella ? "#f97316" : "#9ca3af"));
              const strokeColor = isAshley ? "#eab308" : (isArden ? "#fff1e2" : (isJahmella ? "#ea580c" : "#6b7280"));
              
              ctx.save();
              
              // Draw the rider's legs molded into the opossum's fur, clinging on the sides in a fused appearance
              ctx.fillStyle = furColor;
              ctx.strokeStyle = strokeColor;
              ctx.lineWidth = 4;
              
              // Left leg hugging side of opossum body
              ctx.beginPath();
              ctx.ellipse(px - 44, py + 22, 18, 38, -Math.PI / 9, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              // Right leg hugging side of opossum body
              ctx.beginPath();
              ctx.ellipse(px + 44, py + 22, 18, 38, Math.PI / 9, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              if (isAshley) {
                // Draw ears
                ctx.fillStyle = "#111827";
                ctx.beginPath();
                ctx.arc(px - 14, py - 18, 9, 0, Math.PI * 2);
                ctx.arc(px + 14, py - 18, 9, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#e11d48";
                ctx.beginPath();
                ctx.arc(px - 14, py - 18, 6, 0, Math.PI * 2);
                ctx.arc(px + 14, py - 18, 6, 0, Math.PI * 2);
                ctx.fill();

                // Head
                ctx.fillStyle = "#facc15"; // Ashley body yellow
                ctx.beginPath();
                ctx.ellipse(px, py, 30, 25, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#f9fafb"; // Head white snout
                ctx.beginPath();
                ctx.ellipse(px, py - 10, 22, 16, 0, 0, Math.PI * 2);
                ctx.fill();

                // Nose pink tip
                ctx.fillStyle = "#ffb6c1";
                ctx.beginPath();
                ctx.arc(px, py - 20, 5, 0, Math.PI * 2);
                ctx.fill();
              } else {
                // Melissa drawing
                // Draw ears
                ctx.fillStyle = "#4b5563";
                ctx.beginPath();
                ctx.arc(px - 12, py - 16, 8, 0, Math.PI * 2);
                ctx.arc(px + 12, py - 16, 8, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#fda4af"; // Pink inner ears
                ctx.beginPath();
                ctx.arc(px - 12, py - 16, 5, 0, Math.PI * 2);
                ctx.arc(px + 12, py - 16, 5, 0, Math.PI * 2);
                ctx.fill();

                // Head
                ctx.fillStyle = "#9ca3af"; // Melissa grey body
                ctx.beginPath();
                ctx.ellipse(px, py, 28, 22, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#ffffff"; // Head white snout
                ctx.beginPath();
                ctx.ellipse(px, py - 8, 20, 14, 0, 0, Math.PI * 2);
                ctx.fill();

                // Nose pink tip
                ctx.fillStyle = "#fda4af";
                ctx.beginPath();
                ctx.arc(px, py - 18, 5, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.restore();
            }

          } else {
            // ==================== COURSE/STANDARD LEVEL 3D PERSPECTIVE ====================
            // Camera settings based on viewpoint
            const cameraX = stateRef.current.visualLaneX;
            const cameraY = viewMode === GameViewMode.POV ? 2.5 : 5.5; 
            const cameraZ = viewMode === GameViewMode.POV ? stateRef.current.playerZ : stateRef.current.playerZ - 14;

            // Stars / garden fireflies
            ctx.fillStyle = wireframe ? "rgba(74, 222, 128, 0.3)" : "#4ade80";
            for (let i = 0; i < 30; i++) {
              const fx = ((i * 123 + 20) % width);
              const fy = ((i * 456) % (horizonY));
              ctx.beginPath();
              ctx.arc(fx, fy, 1, 0, Math.PI * 2);
              ctx.fill();
            }

            // Fence posts on track edges projected mathematically
            ctx.strokeStyle = "#166534";
            ctx.lineWidth = 1.5;
            for (let zPost = Math.floor(cameraZ / 15) * 15; zPost < cameraZ + 150; zPost += 15) {
              const relZ = zPost - cameraZ;
              if (relZ <= 1) continue;

              const proj = filterEngineRef.current.project3D(
                -7, 0, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY
              );
              const projTop = filterEngineRef.current.project3D(
                -7, 3, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY
              );

              const projR = filterEngineRef.current.project3D(
                7, 0, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY
              );
              const projRTop = filterEngineRef.current.project3D(
                7, 3, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY
              );

              if (proj.visible && projTop.visible) {
                ctx.beginPath();
                ctx.moveTo(proj.x, proj.y);
                ctx.lineTo(projTop.x, projTop.y);
                ctx.stroke();
              }
              if (projR.visible && projRTop.visible) {
                ctx.beginPath();
                ctx.moveTo(projR.x, projR.y);
                ctx.lineTo(projRTop.x, projRTop.y);
                ctx.stroke();
              }
            }

            // Draw Lane dividers extending perspective-wise
            ctx.strokeStyle = wireframe ? "#22c55e" : "#15803d";
            ctx.lineWidth = 2;
            const leftLimitX = -6;
            const rightLimitX = 6;
            const trackLanesLines = [leftLimitX, -2, 2, rightLimitX];
            trackLanesLines.forEach((laneLine) => {
              ctx.beginPath();
              for (let relZ = 2; relZ < 150; relZ += 10) {
                const proj = filterEngineRef.current.project3D(
                  laneLine, 0, cameraZ + relZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY
                );
                if (relZ === 2) ctx.moveTo(proj.x, proj.y);
                else ctx.lineTo(proj.x, proj.y);
              }
              ctx.stroke();
            });

            // Horizontal grid guides
            ctx.strokeStyle = "rgba(34, 197, 94, 0.4)";
            ctx.lineWidth = 1;
            const segmentLen = 12;
            for (let segZ = Math.floor(cameraZ / segmentLen) * segmentLen; segZ < cameraZ + 150; segZ += segmentLen) {
              const relZ = segZ - cameraZ;
              if (relZ <= 1) continue;
              const projL = filterEngineRef.current.project3D(leftLimitX, 0, segZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
              const projR = filterEngineRef.current.project3D(rightLimitX, 0, segZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
              if (projL.visible && projR.visible) {
                ctx.beginPath();
                ctx.moveTo(projL.x, projL.y);
                ctx.lineTo(projR.x, projR.y);
                ctx.stroke();
              }
            }

            // Draw Ticks (Collectibles)
            localTicks.forEach((tick) => {
              if (tick.collected) return;
              const relZ = tick.z - cameraZ;
              if (relZ < 1 || relZ > 160) return;

              const proj = filterEngineRef.current.project3D(tick.lane * 4, 0, tick.z, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
              if (!proj.visible) return;

              const radius = Math.max(3, 8 * proj.scale * 0.15); // Enhanced visibility
              drawEdibleItem(ctx, proj.x, proj.y, radius, currentLevelId, wireframe, tick.isTick);
            });

            // Draw Obstacles (3D projected)
            localObstacles.forEach((obs) => {
              const relZ = obs.z - cameraZ;
              if (relZ < 1 || relZ > 160) return;

              const proj = filterEngineRef.current.project3D(obs.lane * 4, 0, obs.z, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
              if (!proj.visible) return;

              const ow = obs.width * 20 * proj.scale * 0.15;
              const oh = obs.height * 20 * proj.scale * 0.15;

              if (wireframe) {
                ctx.strokeStyle = "#4ade80";
                ctx.lineWidth = 1;
                ctx.strokeRect(proj.x - ow / 2, proj.y - oh, ow, oh);
                return;
              }

              if (obs.type === "fence") {
                ctx.fillStyle = "#7c2d12"; // Wood brown
                ctx.fillRect(proj.x - ow / 2, proj.y - oh, ow, oh * 0.25);
                ctx.fillRect(proj.x - ow / 2.5, proj.y - oh, ow * 0.15, oh);
                ctx.fillRect(proj.x + ow / 4, proj.y - oh, ow * 0.15, oh);
                ctx.strokeStyle = "#b45309";
                ctx.strokeRect(proj.x - ow / 2, proj.y - oh, ow, oh * 0.25);
              } else if (obs.type === "rock") {
                ctx.fillStyle = "#4b5563"; // slate gray
                ctx.beginPath();
                ctx.moveTo(proj.x - ow / 2, proj.y);
                ctx.lineTo(proj.x - ow / 3, proj.y - oh);
                ctx.lineTo(proj.x + ow / 3, proj.y - oh * 0.9);
                ctx.lineTo(proj.x + ow / 2, proj.y);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = "#9ca3af";
                ctx.stroke();
              } else {
                ctx.fillStyle = "#15803d";
                ctx.beginPath();
                ctx.arc(proj.x, proj.y - oh * 0.5, oh * 0.5, 0, Math.PI * 2);
                ctx.arc(proj.x - ow * 0.3, proj.y - oh * 0.4, oh * 0.4, 0, Math.PI * 2);
                ctx.arc(proj.x + ow * 0.3, proj.y - oh * 0.4, oh * 0.4, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#ef4444";
                ctx.beginPath();
                ctx.arc(proj.x, proj.y - oh * 0.6, 2.5, 0, Math.PI * 2);
                ctx.fill();
              }
            });

            // Draw Opponents (Monkeys riding Moose 3D projected)
            localOpponents.forEach((opp) => {
              const relZ = opp.z - cameraZ;
              if (relZ < 1 || relZ > 160) return;

              const proj = filterEngineRef.current.project3D(opp.lane * 4, 0, opp.z, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
              if (!proj.visible) return;

              const ow = opp.width * 20 * proj.scale * 0.15;
              const oh = opp.height * 20 * proj.scale * 0.15;

              if (wireframe) {
                MooseCharacterModel.drawPolygons(ctx, proj.x, proj.y, ow, oh);
                return;
              }

              // Use our modular high-fidelity Moose drawing engine
              const isBull = opp.mooseType === "Bull";
              // Rebecca is a white cow moose:
              const colorOverride = opp.mooseName === "Rebecca" ? "#ffffff" : (opp.isWildMoose ? "#522510" : undefined);
              
              if (opp.mooseName === "Omarosa") {
                MooseCharacterModel.Omarosa.draw3D(ctx, proj.x, proj.y, ow, oh);
              } else if (opp.mooseName === "Ethan") {
                MooseCharacterModel.Ethan.draw3D(ctx, proj.x, proj.y, ow, oh);
              } else if (opp.mooseName === "Darrell") {
                MooseCharacterModel.Darrell.draw3D(ctx, proj.x, proj.y, ow, oh);
              } else if (opp.mooseName === "Payton") {
                MooseCharacterModel.Payton.draw3D(ctx, proj.x, proj.y, ow, oh);
              } else if (opp.mooseName === "Susanna-Belili") {
                MooseCharacterModel.Susanna.draw3D(ctx, proj.x, proj.y, ow, oh);
              } else if (opp.mooseName === "Angelica") {
                MooseCharacterModel.Angelica.draw3D(ctx, proj.x, proj.y, ow, oh, !!opp.isCleaning);
              } else if (opp.isWildMoose || opp.mooseName === "Rebecca") {
                // Designed for mass use with Babylonian 3-D method that uses extreme shortcuts:
                MooseCharacterModel.drawExtreme3D(ctx, proj.x, proj.y, ow, oh, isBull, colorOverride);
              } else {
                MooseCharacterModel.draw3D(ctx, proj.x, proj.y, ow, oh, isBull, colorOverride);
              }

              // Use our modular high-fidelity Monkey drawing engine
              // Rule: Wild moose and charging moose do not have monkeys riding them, unless they are tossed / thrown!
              const isFemale = opp.monkeyGender === "Female";
              if (opp.monkeyBehavior === "tossed") {
                // Animate flying/thrown monkey!
                const tossTime = (Date.now() / 1000) % 2; // cyclic loop for visual falling/flying animation
                const hoverY = -Math.sin(tossTime * Math.PI) * oh * 1.5; // fly upwards in air
                const hoverX = (tossTime - 0.5) * ow * 2; // fly sideways
                MonkeyCharacterModel.draw3D(ctx, proj.x + hoverX, proj.y + hoverY, ow, oh, isFemale, opp.monkeyName);
              } else if (!opp.isCharging && !opp.isWildMoose) {
                MonkeyCharacterModel.draw3D(ctx, proj.x, proj.y, ow, oh, isFemale, opp.monkeyName);
              }

              // Render name tag above the characters: eg "Mammon on SystemBull"
              const textScale = Math.max(9, 11 * proj.scale * 0.15);
              if (proj.scale > 0.1 && !opp.isWildMoose) {
                ctx.save();
                ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
                ctx.fillRect(proj.x - ow * 0.75, proj.y - oh - 22, ow * 1.5, 14);
                ctx.strokeStyle = isFemale ? "#f472b6" : "#60a5fa";
                ctx.lineWidth = 1;
                ctx.strokeRect(proj.x - ow * 0.75, proj.y - oh - 22, ow * 1.5, 14);
                
                ctx.fillStyle = "#ffffff";
                ctx.font = `bold ${textScale}px monospace`;
                ctx.textAlign = "center";
                
                if (opp.isCharging) {
                  let subtext = `${opp.mooseName} (Wild)`;
                  if (opp.mooseName === "Rebecca") {
                    subtext = "Rebecca (Wild Cow)";
                  } else if (opp.mooseName === "Omarosa") {
                    subtext = "Omarosa (Wild Cow)";
                  } else if (opp.mooseName === "Ethan") {
                    subtext = "Ethan (Wild Bull)";
                  } else if (opp.mooseName === "Darrell") {
                    subtext = "Darrell (Wild Bull)";
                  } else if (opp.mooseName === "Payton") {
                    subtext = "Payton (Wild Bull)";
                  }
                  ctx.fillText(subtext, proj.x, proj.y - oh - 11);
                } else {
                  ctx.fillText(`${opp.monkeyName} on ${opp.mooseName}`, proj.x, proj.y - oh - 11);
                }
                ctx.restore();
              }

              if (opp.isCharging) {
                ctx.fillStyle = "#ef4444";
                ctx.font = `bold ${Math.max(10, 14 * proj.scale * 0.15)}px sans-serif`;
                ctx.fillText("CHARGED!", proj.x - ow / 2, proj.y - oh - 5);
              }
            });

            // Draw player Opossum (in RIDER 3rd person behind view or POV head peaking)
            if (viewMode === GameViewMode.RIDER) {
              const playerRelativeZ = 14;
              const scale = focalLength / playerRelativeZ;
              const px = width / 2;
              const py = height - 35 - stateRef.current.playerY * scale * 0.4;

              const isAshley = selectedOpossum.id === "ashley";
              const isArden = selectedOpossum.id === "arden_rosie";
              const isJahmella = selectedOpossum.id === "jahmella_rose";
              const isDagmar = selectedOpossum.id === "dagmar_kone_reynolds";
              const isAmara = selectedOpossum.id === "amara_qin";
              const isSaffron = selectedOpossum.id === "saffron_rose";
              const pWidth = isSaffron ? 48 : (selectedOpossum.id === "jalissa_chin" || isArden ? 38 : (isJahmella || isDagmar ? 40 : (isAshley ? 45 : 40)));

              if (wireframe) {
                if (isAshley) {
                  AshleyOpossum.drawPolygons(ctx, px, py, pWidth);
                } else if (isAmara) {
                  AmaraQinOpossum.drawPolygons(ctx, px, py, pWidth);
                } else if (isSaffron) {
                  SaffronRoseOpossum.drawPolygons(ctx, px, py, pWidth);
                } else if (selectedOpossum.id === "jalissa_chin") {
                  JalissaChinOpossum.drawPolygons(ctx, px, py, pWidth);
                } else if (isArden) {
                  ArdenRosieOpossum.drawPolygons(ctx, px, py, pWidth);
                } else if (isJahmella) {
                  JahmellaRoseOpossum.drawPolygons(ctx, px, py, pWidth);
                } else if (isDagmar) {
                  DagmarKoneReynoldsOpossum.drawPolygons(ctx, px, py, pWidth);
                } else {
                  MelissaOpossum.drawPolygons(ctx, px, py, pWidth);
                }
                return;
              }

              if (isAshley) {
                AshleyOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (isAmara) {
                AmaraQinOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (isSaffron) {
                SaffronRoseOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (selectedOpossum.id === "jalissa_chin") {
                JalissaChinOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (isArden) {
                ArdenRosieOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (isJahmella) {
                JahmellaRoseOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else if (isDagmar) {
                DagmarKoneReynoldsOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              } else {
                MelissaOpossum.draw3D(ctx, px, py, width, height, selectedOpossum);
              }

              // Rider (Fairy-Rider)
              ctx.fillStyle = "#2563eb";
              ctx.beginPath();
              ctx.ellipse(px, py - 12, 10, 16, 0, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "#1d4ed8";
              ctx.fillRect(px - 8, py - 35, 16, 15);

              ctx.fillStyle = defaultRider.skinColor;
              ctx.beginPath();
              ctx.arc(px, py - 43, 7.5, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "#000000";
              ctx.beginPath();
              ctx.arc(px, py - 47, 8, Math.PI, Math.PI * 2);
              ctx.fill();

              // Molded/fused legs of the 5'4" rider merging into the opossum's fur base (rather than blocky black rectangles)
              const furColor = isAshley ? "#facc15" : (isArden ? "#fff7ed" : (isJahmella ? "#f97316" : (isDagmar ? "#ffffff" : "#9ca3af")));
              ctx.fillStyle = furColor;
              // Left leg
              ctx.beginPath();
              ctx.ellipse(px - 11, py - 6, 7, 11, Math.PI / 10, 0, Math.PI * 2);
              ctx.fill();
              // Left foot boot blended smoothly into the fur base
              ctx.fillStyle = isAshley ? "#eab308" : (isArden ? "#fff1e2" : (isJahmella ? "#ea580c" : (isDagmar ? "#f3f4f6" : "#6a7280"))); // Slightly darker matching shade for depth
              ctx.beginPath();
              ctx.ellipse(px - 14, py + 4, 6, 4, 0, 0, Math.PI * 2);
              ctx.fill();

              // Right leg
              ctx.fillStyle = furColor;
              ctx.beginPath();
              ctx.ellipse(px + 11, py - 6, 7, 11, -Math.PI / 10, 0, Math.PI * 2);
              ctx.fill();
              // Right foot boot blended smoothly into the fur base
              ctx.fillStyle = isAshley ? "#eab308" : (isArden ? "#fff1e2" : (isJahmella ? "#ea580c" : (isDagmar ? "#f3f4f6" : "#6a7280")));
              ctx.beginPath();
              ctx.ellipse(px + 14, py + 4, 6, 4, 0, 0, Math.PI * 2);
              ctx.fill();
            } else if (viewMode === GameViewMode.POV) {
              const px = width / 2;
              const py = height + 10;
              const isAshley = selectedOpossum.id === "ashley";
              const isArden = selectedOpossum.id === "arden_rosie";
              const isJahmella = selectedOpossum.id === "jahmella_rose";
              const isDagmar = selectedOpossum.id === "dagmar_kone_reynolds";
              const furColor = isAshley ? "#facc15" : (isArden ? "#fff7ed" : (isJahmella ? "#f97316" : (isDagmar ? "#ffffff" : "#9ca3af")));
              const strokeColor = isAshley ? "#eab308" : (isArden ? "#fff1e2" : (isJahmella ? "#ea580c" : (isDagmar ? "#f3f4f6" : "#6b7280")));

              ctx.save();

              // Draw the rider's legs molded into the opossum's fur, clinging on the sides in a fused appearance
              ctx.fillStyle = furColor;
              ctx.strokeStyle = strokeColor;
              ctx.lineWidth = 4;

              // Left leg hugging side of opossum body
              ctx.beginPath();
              ctx.ellipse(px - 44, py + 22, 18, 38, -Math.PI / 9, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              // Right leg hugging side of opossum body
              ctx.beginPath();
              ctx.ellipse(px + 44, py + 22, 18, 38, Math.PI / 9, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              if (isAshley) {
                // Draw ears
                ctx.fillStyle = "#111827";
                ctx.beginPath();
                ctx.arc(px - 14, py - 18, 9, 0, Math.PI * 2);
                ctx.arc(px + 14, py - 18, 9, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#e11d48";
                ctx.beginPath();
                ctx.arc(px - 14, py - 18, 6, 0, Math.PI * 2);
                ctx.arc(px + 14, py - 18, 6, 0, Math.PI * 2);
                ctx.fill();

                // Head
                ctx.fillStyle = "#facc15"; // Ashley body yellow
                ctx.beginPath();
                ctx.ellipse(px, py, 30, 25, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#f9fafb"; // Head white snout
                ctx.beginPath();
                ctx.ellipse(px, py - 10, 22, 16, 0, 0, Math.PI * 2);
                ctx.fill();

                // Nose pink tip
                ctx.fillStyle = "#ffb6c1";
                ctx.beginPath();
                ctx.arc(px, py - 20, 5, 0, Math.PI * 2);
                ctx.fill();
              } else {
                // Melissa drawing
                // Draw ears
                ctx.fillStyle = "#4b5563";
                ctx.beginPath();
                ctx.arc(px - 12, py - 16, 8, 0, Math.PI * 2);
                ctx.arc(px + 12, py - 16, 8, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#fda4af"; // Pink inner ears
                ctx.beginPath();
                ctx.arc(px - 12, py - 16, 5, 0, Math.PI * 2);
                ctx.arc(px + 12, py - 16, 5, 0, Math.PI * 2);
                ctx.fill();

                // Head
                ctx.fillStyle = "#9ca3af"; // Melissa grey body
                ctx.beginPath();
                ctx.ellipse(px, py, 28, 22, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#ffffff"; // Head white snout
                ctx.beginPath();
                ctx.ellipse(px, py - 8, 20, 14, 0, 0, Math.PI * 2);
                ctx.fill();

                // Nose pink tip
                ctx.fillStyle = "#fda4af";
                ctx.beginPath();
                ctx.arc(px, py - 18, 5, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.restore();
            }
          }
        } else {
          // Alternative 2-D Top-Down Orthographic Blueprint map renderer
          if (currentLevel.id === 0) {
            // ==================== LEVEL 0 FOYER 2D BLUEPRINT VIEW ====================
            const sideMargin = Math.min(width, height) * 0.08;
            const roomSize = Math.min(width, height) - sideMargin * 2;
            const startX = (width - roomSize) / 2;
            const startY = (height - roomSize) / 2;

            // Projection functions
            const mapX = (gx: number) => startX + (gx / 2000) * roomSize;
            const mapY = (gy: number) => startY + (1 - gy / 2100) * roomSize;

            ctx.fillStyle = "#0f172a"; // Deep slate blueprint bg
            ctx.fillRect(startX, startY, roomSize, roomSize);

            // 1. Draw Foyer Interior (Y = 0 to 2000) with tiles
            const foyY0 = mapY(0);
            const foyY2000 = mapY(2000);
            const foyH = foyY0 - foyY2000;

            ctx.fillStyle = "#1e1b4b"; // Indigo Foyer interior base
            ctx.fillRect(startX, foyY2000, roomSize, foyH);

            // Draw orange and purple tiles inside foyer
            const tilesOnSide = 10;
            const tileW = roomSize / tilesOnSide;
            const tileH = foyH / tilesOnSide;
            for (let tx = 0; tx < tilesOnSide; tx++) {
              for (let ty = 0; ty < tilesOnSide; ty++) {
                ctx.fillStyle = ((tx + ty) % 2 === 0) ? "rgba(249, 115, 22, 0.08)" : "rgba(124, 58, 237, 0.08)";
                ctx.fillRect(startX + tx * tileW, foyY2000 + ty * tileH, tileW, tileH);
              }
            }

            // Draw tile grid lines inside foyer
            ctx.strokeStyle = "rgba(139, 92, 246, 0.2)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let i = 0; i <= tilesOnSide; i++) {
              // Verticals inside foyer segment
              ctx.moveTo(startX + i * tileW, foyY2000);
              ctx.lineTo(startX + i * tileW, foyY0);
              // Horizontals
              ctx.moveTo(startX, foyY2000 + i * tileH);
              ctx.lineTo(startX + roomSize, foyY2000 + i * tileH);
            }
            ctx.stroke();

            // 2. Draw Expanded Porch (Y = 2000 to 2100)
            const porY2100 = mapY(2100);
            const porH = foyY2000 - porY2100;

            ctx.fillStyle = "#7c2d12"; // Warm rich brown wood deck floor
            ctx.fillRect(startX, porY2100, roomSize, porH);

            // Draw beautiful wood deck lines horizontally
            ctx.strokeStyle = "rgba(251, 146, 60, 0.25)";
            ctx.lineWidth = 1;
            const deckLinesCount = 3;
            const deckLineH = porH / deckLinesCount;
            ctx.beginPath();
            for (let i = 1; i < deckLinesCount; i++) {
              ctx.moveTo(startX, porY2100 + i * deckLineH);
              ctx.lineTo(startX + roomSize, porY2100 + i * deckLineH);
            }
            ctx.stroke();

            // 3. Draw North partition Wall segments at Y = 2000 with Double Sliding doors
            ctx.strokeStyle = "#475569"; // wall outlines
            ctx.lineWidth = 4;

            const wallX990 = mapX(990);
            const wallX1010 = mapX(1010);

            // Left North Wall segment: X = 0 to 990
            ctx.beginPath();
            ctx.moveTo(startX, foyY2000);
            ctx.lineTo(wallX990, foyY2000);
            ctx.stroke();

            // Right North Wall segment: X = 1010 to 2000
            ctx.beginPath();
            ctx.moveTo(wallX1010, foyY2000);
            ctx.lineTo(startX + roomSize, foyY2000);
            ctx.stroke();

            // Outer walls borders of foyer and porch
            ctx.strokeStyle = "#a855f7"; // Royal purple boundary for enclosed sides
            ctx.lineWidth = 4;
            // West border (Y=0 to 2100)
            ctx.beginPath();
            ctx.moveTo(startX, foyY0);
            ctx.lineTo(startX, porY2100);
            ctx.stroke();
            // East border (Y=0 to 2100)
            ctx.beginPath();
            ctx.moveTo(startX + roomSize, foyY0);
            ctx.lineTo(startX + roomSize, porY2100);
            ctx.stroke();
            // South border (Y=0, X=0 to 2000)
            ctx.beginPath();
            ctx.moveTo(startX, foyY0);
            ctx.lineTo(startX + roomSize, foyY0);
            ctx.stroke();

            // North border at Y=2100 is "always open", let's draw it in high-contrast green dotted line
            ctx.strokeStyle = "#22c55e"; // open boundary indication
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(startX, porY2100);
            ctx.lineTo(startX + roomSize, porY2100);
            ctx.stroke();
            ctx.setLineDash([]); // restore solid line

            // 4. Draw sliding doors in 2D blueprint view at Y = 2000
            const doorOpening2D = stateRef.current.doorOpenProgress;
            const doorW = wallX1010 - wallX990;
            const halfDoorW = doorW / 2;
            const slideOffset2D = halfDoorW * doorOpening2D;

            ctx.lineWidth = 3;
            // Left door leaf (slides left)
            ctx.strokeStyle = "#fbbf24"; // Brass highlight
            ctx.beginPath();
            ctx.moveTo(wallX990 - slideOffset2D, foyY2000);
            ctx.lineTo((wallX990 + halfDoorW) - slideOffset2D, foyY2000);
            ctx.stroke();

            // Right door leaf (slides right)
            ctx.beginPath();
            ctx.moveTo((wallX990 + halfDoorW) + slideOffset2D, foyY2000);
            ctx.lineTo(wallX1010 + slideOffset2D, foyY2000);
            ctx.stroke();

            // Label text for Doors and Porch
            ctx.fillStyle = "#fbbf24";
            ctx.font = "bold 9px monospace";
            ctx.fillText("BRASS SLIDING DOORS", wallX990 - 35, foyY2000 - 15);
            ctx.fillStyle = "#fb923c";
            ctx.fillText("EXPANDED PORCH (ALWAYS OPEN NORTH)", startX + 15, porY2100 + 15);

            // Draw footstep markers or level markers
            ctx.fillStyle = "#9ca3af";
            ctx.font = "8px monospace";
            for (let val = 0; val <= 2000; val += 200) {
              const pos = mapX(val);
              // South (Y=0)
              ctx.fillText(`${val}ft`, pos - 10, foyY0 + 12);
              // Partition (Y=2000)
              ctx.fillText(`${val}ft`, pos - 10, foyY2000 - 4);
            }

            // Draw ticks projected inside foyer/porch
            localTicks.forEach((tick: any) => {
              if (tick.collected) return;
              const tx = mapX(tick.x);
              const ty = mapY(tick.y);
              drawEdibleItem(ctx, tx, ty, 5, 0, wireframe, tick.isTick);
            });

            // Draw player position projected
            const pScaleX = mapX(stateRef.current.foyerX);
            const pScaleY = mapY(stateRef.current.foyerY);

            // Draw direction vector arrow
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(pScaleX, pScaleY);
            if (stateRef.current.foyerDirection === "North") {
              ctx.lineTo(pScaleX, pScaleY - 20);
            } else if (stateRef.current.foyerDirection === "South") {
              ctx.lineTo(pScaleX, pScaleY + 20);
            } else if (stateRef.current.foyerDirection === "East") {
              ctx.lineTo(pScaleX + 20, pScaleY);
            } else if (stateRef.current.foyerDirection === "West") {
              ctx.lineTo(pScaleX - 20, pScaleY);
            }
            ctx.stroke();

            // Draw standard 2D opossum
            const isAshley = selectedOpossum.id === "ashley";
            const isAmara = selectedOpossum.id === "amara_qin";
            const isSaffron = selectedOpossum.id === "saffron_rose";
            if (isAshley) {
              AshleyOpossum.draw2D(ctx, pScaleX, pScaleY, selectedOpossum);
            } else if (isAmara) {
              AmaraQinOpossum.draw2D(ctx, pScaleX, pScaleY, selectedOpossum);
            } else if (isSaffron) {
              SaffronRoseOpossum.draw2D(ctx, pScaleX, pScaleY, selectedOpossum);
            } else if (selectedOpossum.id === "jalissa_chin") {
              JalissaChinOpossum.draw2D(ctx, pScaleX, pScaleY, selectedOpossum);
            } else if (selectedOpossum.id === "jahmella_rose") {
              JahmellaRoseOpossum.draw2D(ctx, pScaleX, pScaleY, selectedOpossum);
            } else if (selectedOpossum.id === "dagmar_kone_reynolds") {
              DagmarKoneReynoldsOpossum.draw2D(ctx, pScaleX, pScaleY, selectedOpossum);
            } else {
              MelissaOpossum.draw2D(ctx, pScaleX, pScaleY, selectedOpossum);
            }

            // Draw dot for rider
            ctx.fillStyle = defaultRider.skinColor;
            ctx.beginPath();
            ctx.arc(pScaleX, pScaleY, 6, 0, Math.PI * 2);
            ctx.fill();

          } else {
            // ==================== COURSE/STANDARD LEVEL 2D WORLD VIEW ====================
            const roadWidth = 180;
            const roadCenter = width / 2;

            // Draw the physical layout tracks & lane bounds
            ctx.strokeStyle = wireframe ? "#22c55e" : "#1e3a1e";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(roadCenter - roadWidth / 2, 0);
            ctx.lineTo(roadCenter - roadWidth / 2, height);
            ctx.moveTo(roadCenter + roadWidth / 2, 0);
            ctx.lineTo(roadCenter + roadWidth / 2, height);
            ctx.stroke();

            // Lane dividing tracks
            ctx.strokeStyle = wireframe ? "rgba(34, 197, 94, 0.4)" : "#15803d";
            ctx.lineWidth = 1;
            ctx.setLineDash([10, 12]);
            ctx.beginPath();
            ctx.moveTo(roadCenter - roadWidth / 6, 0);
            ctx.lineTo(roadCenter - roadWidth / 6, height);
            ctx.moveTo(roadCenter + roadWidth / 6, 0);
            ctx.lineTo(roadCenter + roadWidth / 6, height);
            ctx.stroke();
            ctx.setLineDash([]);

            // Scrolling grid threads representing Virtual Machine virtualization Clock
            ctx.strokeStyle = "rgba(21, 128, 61, 0.15)";
            ctx.lineWidth = 1;
            const gridOffset = (stateRef.current.playerZ * 3) % 40;
            for (let gy = gridOffset; gy < height; gy += 40) {
              ctx.beginPath();
              ctx.moveTo(roadCenter - roadWidth / 2, gy);
              ctx.lineTo(roadCenter + roadWidth / 2, gy);
              ctx.stroke();
            }

            // Top-down ticks rendering
            localTicks.forEach((tick) => {
              if (tick.collected) return;
              const screenY = height - ((tick.z - stateRef.current.playerZ) * 8) - 100;
              if (screenY < -10 || screenY > height + 10) return;

              const screenX = roadCenter + tick.lane * (roadWidth / 3);
              drawEdibleItem(ctx, screenX, screenY, 6, currentLevelId, wireframe, tick.isTick);
            });

            // Top-down obstacles rendering
            localObstacles.forEach((obs) => {
              const screenY = height - ((obs.z - stateRef.current.playerZ) * 8) - 100;
              if (screenY < -20 || screenY > height + 20) return;

              const screenX = roadCenter + obs.lane * (roadWidth / 3);
              if (wireframe) {
                ctx.strokeStyle = "#4ade80";
                ctx.strokeRect(screenX - 10, screenY - 5, 20, 10);
              } else {
                ctx.fillStyle = obs.type === "fence" ? "#d97706" : (obs.type === "rock" ? "#6b7280" : "#16a34a");
                ctx.fillRect(screenX - 12, screenY - 6, 24, 12);
              }
            });

            // Top-down opponents
            localOpponents.forEach((opp) => {
              const screenY = height - ((opp.z - stateRef.current.playerZ) * 8) - 100;
              if (screenY < -25 || screenY > height + 25) return;

              const screenX = roadCenter + opp.lane * (roadWidth / 3);
              if (wireframe) {
                ctx.strokeStyle = opp.mooseName === "Angelica" ? "#fde047" : "#f43f5e";
                ctx.strokeRect(screenX - 14, screenY - 14, 28, 28);
              } else {
                ctx.fillStyle = opp.mooseName === "Angelica" ? (opp.isCleaning ? "#fde047" : "#ffffff") : "#ef4444";
                ctx.fillRect(screenX - 14, screenY - 14, 28, 28);
                ctx.fillStyle = opp.mooseName === "Angelica" ? "#000" : "#fff";
                ctx.font = "8px monospace";
                ctx.fillText(opp.mooseName === "Angelica" ? "A" : opp.mooseType[0], screenX - 3, screenY + 3);
              }
            });

            // Top-down Player representation (at bottom)
            const plX = roadCenter + stateRef.current.visualLaneX * (roadWidth / 12);
            const plY = height - 100 - stateRef.current.playerY * 4;

            const isAshley = selectedOpossum.id === "ashley";
            const isAmara = selectedOpossum.id === "amara_qin";
            const isSaffron = selectedOpossum.id === "saffron_rose";
            if (isAshley) {
              AshleyOpossum.draw2D(ctx, plX, plY, selectedOpossum);
            } else if (isAmara) {
              AmaraQinOpossum.draw2D(ctx, plX, plY, selectedOpossum);
            } else if (isSaffron) {
              SaffronRoseOpossum.draw2D(ctx, plX, plY, selectedOpossum);
            } else if (selectedOpossum.id === "jalissa_chin") {
              JalissaChinOpossum.draw2D(ctx, plX, plY, selectedOpossum);
            } else if (selectedOpossum.id === "jahmella_rose") {
              JahmellaRoseOpossum.draw2D(ctx, plX, plY, selectedOpossum);
            } else if (selectedOpossum.id === "dagmar_kone_reynolds") {
              DagmarKoneReynoldsOpossum.draw2D(ctx, plX, plY, selectedOpossum);
            } else {
              MelissaOpossum.draw2D(ctx, plX, plY, selectedOpossum);
            }

            ctx.fillStyle = defaultRider.skinColor;
            ctx.beginPath();
            ctx.arc(plX, plY, 7, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#ffb6c1";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(plX, plY + 25);
            ctx.quadraticCurveTo(plX - 15, plY + 40, plX - 5, plY + 45);
            ctx.stroke();
          }
        }

        // Apply visual custom filters (Pixelation, Grayscale, Color post-processing)
        filterEngineRef.current.applyPostFilters(ctx, width, height, {
          is3D,
          pixelationBlockSize: pixelation,
          palette,
          useWireframePolygons: wireframe
        });
      }

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, viewMode, currentLevelId, is3D, pixelation, palette, wireframe]);

  return (
    <div className="min-h-screen bg-black text-green-400 font-sans flex flex-col p-4 md:p-8">
      {/* PLAY AREA HEADER SECTION */}
      <header className="mb-4 flex flex-col md:flex-row items-center justify-between border-b border-green-800 pb-3 gap-3">
        <h1>
          <a
            href=""
            className="text-2xl md:text-3xl font-extrabold tracking-tight text-green-300 uppercase hover:text-white transition"
          >
            Opossum Ride<br />Adventure
          </a>
        </h1>
      </header>

      {/* PLAY AREA MAIN */}
      <main className="flex-grow max-w-5xl mx-auto w-full flex flex-col gap-4">
        
        {/* Style block for permanent landscape orientation constraints */}
        <style dangerouslySetInnerHTML={{__html: `
          @media (orientation: portrait) {
            #Game_Canvas_Container {
              width: 100vw !important;
              height: 47.6vw !important; /* Preserves exact 840:400 (2.1:1) landscape geometry */
              transform: none !important;
              margin: 0 auto !important;
            }
          }
        `}} />

        {/* Dynamic Premium Menu_Bar above the canvas element */}
        <div id="Menu_Bar" className="flex flex-col bg-zinc-950 border border-green-900 rounded-md shadow-lg overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 p-3 border-b border-green-900/30">
            <div className="flex flex-wrap items-center gap-2 md:gap-4">
              {/* Visual Preferences Toggle */}
              <button
                onClick={() => setActiveMenu(activeMenu === 'visual' ? null : 'visual')}
                aria-pressed={activeMenu === 'visual'}
                className={`flex items-center gap-2 text-[10px] font-mono uppercase font-bold px-3 py-1.5 rounded transition ${activeMenu === 'visual' ? 'bg-green-900 text-white' : 'text-green-500 hover:bg-green-950'}`}
              >
                Visual Settings {activeMenu === 'visual' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>

              {/* Layout Toggle */}
              <button
                onClick={() => setActiveMenu(activeMenu === 'layout' ? null : 'layout')}
                aria-pressed={activeMenu === 'layout'}
                className={`flex items-center gap-2 text-[10px] font-mono uppercase font-bold px-3 py-1.5 rounded transition ${activeMenu === 'layout' ? 'bg-green-900 text-white' : 'text-green-500 hover:bg-green-950'}`}
              >
                Layout {activeMenu === 'layout' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>

              {/* Palette Toggle */}
              <button
                onClick={() => setActiveMenu(activeMenu === 'palette' ? null : 'palette')}
                aria-pressed={activeMenu === 'palette'}
                className={`flex items-center gap-2 text-[10px] font-mono uppercase font-bold px-3 py-1.5 rounded transition ${activeMenu === 'palette' ? 'bg-green-900 text-white' : 'text-green-500 hover:bg-green-950'}`}
              >
                Palette {activeMenu === 'palette' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>

              {/* Pixels Toggle */}
              <button
                onClick={() => setActiveMenu(activeMenu === 'pixels' ? null : 'pixels')}
                aria-pressed={activeMenu === 'pixels'}
                className={`flex items-center gap-2 text-[10px] font-mono uppercase font-bold px-3 py-1.5 rounded transition ${activeMenu === 'pixels' ? 'bg-green-900 text-white' : 'text-green-500 hover:bg-green-950'}`}
              >
                Pixels {activeMenu === 'pixels' ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            </div>
            
            <div className="flex items-center gap-2 px-2 py-1 bg-green-950/40 rounded border border-green-900/20">
              <Settings size={12} className="text-green-700" />
              <span className="text-[9px] font-mono text-green-800 uppercase font-bold tracking-widest">Opossum Ride Control v4.0</span>
            </div>
          </div>

          {/* Sub-menu Dropdowns */}
          {activeMenu && (
            <div className="bg-black/60 p-3 flex flex-wrap gap-2 border-t border-green-900/20">
              {activeMenu === 'visual' && ["Auto Sense 2-D/3-D", "2-D", "Simulated 3-D", "Vintage 3-D", "3-D+", "Super 3-D"].map(opt => (
                <button
                  key={opt}
                  onClick={() => handleVisualPrefChange(opt)}
                  aria-pressed={activeVisualPref === opt}
                  className={`text-[10px] font-mono px-3 py-1.5 rounded border transition ${activeVisualPref === opt ? 'bg-green-900 text-white border-green-500 font-bold' : 'bg-zinc-900/50 text-green-400 border-green-900/50 hover:border-green-600 hover:text-green-200'}`}
                >
                  {opt}
                </button>
              ))}
              
              {activeMenu === 'layout' && [
                { id: KeyboardLayoutType.CEDELLA, label: "Cedella" },
                { id: KeyboardLayoutType.ARDEN_DENIS, label: "Arden Denis" }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => handleLayoutChange(opt.id)}
                  aria-pressed={layout === opt.id}
                  className={`text-[10px] font-mono px-3 py-1.5 rounded border transition ${layout === opt.id ? 'bg-green-900 text-white border-green-500 font-bold' : 'bg-zinc-900/50 text-green-400 border-green-900/50 hover:border-green-600 hover:text-green-200'}`}
                >
                  {opt.label} Keyboard
                </button>
              ))}

              {activeMenu === 'palette' && [
                { id: "full-color", label: "Full RGB Color" },
                { id: "grayscale", label: "Grayscale" },
                { id: "phosphor-green", label: "Matrix Green" },
                { id: "cyberpunk-amber", label: "Cyberpunk Amber" }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => {
                    const nextVal = opt.id as VisualPaletteType;
                    setPalette(nextVal);
                    speakWords(`Applied ${opt.label} palette`);
                  }}
                  aria-pressed={palette === opt.id}
                  className={`text-[10px] font-mono px-3 py-1.5 rounded border transition ${palette === opt.id ? 'bg-green-900 text-white border-green-500 font-bold' : 'bg-zinc-900/50 text-green-400 border-green-900/50 hover:border-green-600 hover:text-green-200'}`}
                >
                  {opt.label}
                </button>
              ))}

              {activeMenu === 'pixels' && [
                { id: 1, label: "Clear (1x1 HD)" },
                { id: 4, label: "Grid (4x4 MD)" },
                { id: 8, label: "Arcade (8x8 Heavy)" }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setPixelation(opt.id);
                    speakWords(`Pixel setting set to block size ${opt.id}`);
                  }}
                  aria-pressed={pixelation === opt.id}
                  className={`text-[10px] font-mono px-3 py-1.5 rounded border transition ${pixelation === opt.id ? 'bg-green-900 text-white border-green-500 font-bold' : 'bg-zinc-900/50 text-green-400 border-green-900/50 hover:border-green-600 hover:text-green-200'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Quick Action buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                const nextView = viewMode === GameViewMode.RIDER ? GameViewMode.POV : GameViewMode.RIDER;
                setViewMode(nextView);
                stateRef.current.viewMode = nextView;
                speakWords(`Toggled to ${nextView === GameViewMode.POV ? "POV" : "Rider View"}`);
              }}
              className="cursor-pointer bg-green-950/80 hover:bg-green-900 border border-green-800 text-green-300 hover:text-white text-[10px] font-mono px-3 py-1.5 rounded uppercase transition font-bold"
            >
              Toggle View (&quot;T&quot;)
            </button>
            <button
              onClick={() => {
                const nextVal = !is3D;
                setIs3D(nextVal);
                speakWords(`Switched projection mechanism to ${nextVal ? "3-D Perspective" : "2-D Top-Down Blueprints"}`);
              }}
              className={`cursor-pointer bg-green-950/80 hover:bg-green-900 border text-[10px] font-mono px-3 py-1.5 rounded uppercase font-bold transition ${
                is3D ? "border-green-500 text-white bg-green-900" : "border-green-800 text-green-400"
              }`}
            >
              PROJECTION: {is3D ? "3-D" : "2-D"}
            </button>
            <button
              onClick={() => {
                const nextVal = !wireframe;
                setWireframe(nextVal);
                speakWords(nextVal ? "Render wireframe vectors" : "Render filled solid polygons");
              }}
              className={`cursor-pointer bg-green-950/80 hover:bg-green-900 border text-[10px] font-mono px-3 py-1.5 rounded uppercase font-bold transition ${
                wireframe ? "border-green-500 text-white bg-green-900" : "border-green-800 text-green-400"
              }`}
            >
              MESH: {wireframe ? "WIREFRAME" : "SOLID"}
            </button>
            <button
              onClick={() => {
                const nextVal = !chatterNotifications;
                setChatterNotifications(nextVal);
                speakWords(`Chatter alerts ${nextVal ? "enabled" : "disabled"}`);
              }}
              className={`cursor-pointer border text-[10px] font-mono px-3 py-1.5 rounded uppercase transition ${
                chatterNotifications
                  ? "bg-green-900 text-white border-green-500 font-bold"
                  : "bg-green-950/80 border-green-800 text-green-400 hover:text-white"
              }`}
            >
              ALERTS: {chatterNotifications ? "ON" : "OFF"}
            </button>
            <button
              onClick={() => {
                setShowFeed((p) => {
                  const next = !p;
                  speakWords(next ? "Live feed log visible" : "Live feed log hidden");
                  return next;
                });
              }}
              className={`cursor-pointer border text-[10px] font-mono px-3 py-1.5 rounded uppercase transition font-bold ${
                showFeed
                  ? "bg-green-900 text-white border-green-500"
                  : "bg-green-950/80 border-green-800 text-green-400 hover:text-white"
              }`}
            >
              FEED: {showFeed ? "ON" : "OFF"}
            </button>
            <button
              onClick={() => {
                setShowVisualHUD((p) => {
                  const next = !p;
                  speakWords(next ? "Visual HUD enabled" : "Visual HUD disabled");
                  return next;
                });
              }}
              className={`cursor-pointer border text-[10px] font-mono px-3 py-1.5 rounded uppercase transition font-bold ${
                showVisualHUD
                  ? "bg-red-600 text-white border-red-400"
                  : "bg-indigo-700 border-indigo-500 text-white hover:bg-indigo-600"
              }`}
            >
              <b>VISUAL HUD: {showVisualHUD ? "ON" : "OFF"}</b>
            </button>
          </div>
        </div>

        {/* HUD display housed in its own div container placed after the menu bar */}
        <div id="HUD_Container" className="w-full flex justify-end">
          <div id="Dashboard_Panel" className="flex flex-wrap items-center gap-4 bg-zinc-950/80 px-4 py-2 rounded-md border border-green-900 text-xs md:text-sm font-mono text-green-300 w-full md:w-auto shadow-md">
            <div>
              LEVEL: <span className="text-white font-bold">{currentLevelId}</span>
            </div>
            <div className="border-l border-green-900 h-4" />
            <div>
              DISTANCE: <span className="text-white font-bold">{Measured_Distance_Value(playerZ)} / {Measured_Distance_Value(currentLevel.targetDistance)}</span>
            </div>
            <div className="border-l border-green-900 h-4" />
            <div>
              SCORE: <span className="text-white font-bold">{score}</span>
            </div>
            <div className="border-l border-green-900 h-4" />
            <div>
              {getEdibleItemName(currentLevelId).toUpperCase()}: <span className="text-green-200 font-bold">{ticksEaten}</span>
            </div>
            
            {GeminiSystem.isReady() && (
              <>
                <div className="border-l border-green-900 h-4" />
                <div className="flex items-center gap-2">
                  <span className="text-[10px]">AI_QUOTA:</span>
                  <div className="w-16 h-2 bg-green-950 border border-green-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 transition-all duration-500" 
                      style={{ width: `${GeminiSystem.getQuotaStatus().percent}%` }}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Border-width 5% Gray border as requested by templates */}
        <div
          id="Game_Canvas_Container"
          style={{
            borderWidth: "12px", // Represents custom scale frame
            borderColor: "LightGray",
            backgroundColor: "#000000",
            textAlign: "center",
            display: "block",
            borderRadius: "6px"
          }}
          className="relative overflow-hidden w-full h-[380px] md:h-[420px]"
        >
          <canvas
            ref={canvasRef}
            width={840}
            height={400}
            style={{
              backgroundColor: "#000000",
              display: "block",
              textAlign: "center",
              borderColor: "#000000",
              width: "100%",
              height: "100%",
              filter: isAiGenerating ? "blur(4px) grayscale(50%)" : "none"
            }}
            aria-label="Opossum Ride Adventure Game View"
            role="img"
          />

          {currentArena && !isAiGenerating && (
            <AIGeneratedPlace arena={currentArena} />
          )}

          {currentLevel && currentLevel.id > 0 && GeminiSystem.isReady() && !isAiGenerating && (
            <div className="absolute inset-0 pointer-events-none mix-blend-overlay">
               <AIGeneratedLevel config={currentLevel as any} />
            </div>
          )}

          {isAiGenerating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-50">
              <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-green-500 font-mono text-xs animate-pulse uppercase tracking-widest">Generating Scientific Arena...</p>
            </div>
          )}

          {/* Quick HUD labels on screen */}
          {showVisualHUD && (
            <>
              <div className="absolute top-3 left-3 flex flex-col gap-1 bg-black/75 border border-green-900 px-3 py-1.5 rounded text-left text-[10px] font-mono text-green-500">
                <p>RIDER: {defaultRider.name || "UNNAMED"} ({defaultRider.height})</p>
                <p>OPOSSUM: {selectedOpossum.name} ({selectedOpossum.gender})</p>
                <p>POSTURE: {selectedOpossum.headOrientation}</p>
              </div>

              <div className="absolute top-3 right-3 bg-black/75 border border-green-900 px-3 py-1.5 rounded text-right text-[10px] font-mono text-green-500">
                <p>PLACE: {(INITIAL_PLACES[currentLevel.placeId] || INITIAL_PLACES.garden).name}</p>
                <p>SURFACE: {(INITIAL_PLACES[currentLevel.placeId] || INITIAL_PLACES.garden).surfaceType}</p>
                <p>SOUNDTRACK: {(INITIAL_PLACES[currentLevel.placeId] || INITIAL_PLACES.garden).footstepSound}</p>
              </div>
            </>
          )}

          {!isPlaying && (
            <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center border border-green-900">
              <p className="text-3xl font-extrabold text-green-300 uppercase tracking-widest animate-pulse filter drop-shadow-[0_0_8px_rgba(0,250,0,0.4)]">
                Game Paused
              </p>
              <p className="text-xs text-green-600 mt-2 font-mono">
                Press Shift+7 / &amp; to resume riding.
              </p>
            </div>
          )}
        </div>

        {/* CONTROLLER BAR & MESSAGES */}
        {showFeed && (
          <div className="w-full flex flex-col gap-4">
            <div className="bg-zinc-950 border border-green-900 rounded p-4 flex flex-col justify-between w-full shadow-lg">
              <div>
                <p className="text-xs text-green-500 font-mono uppercase mb-1 font-bold tracking-wider">&bull; Live Feed Alerts &amp; System Log</p>
                <p className="text-sm text-green-200 font-mono bg-black/60 p-2.5 rounded border border-green-950 min-h-[44px]">
                  {statusMessage}
                </p>
              </div>

              <div className="mt-4 text-[10px] text-zinc-500 font-mono flex items-center justify-between">
                <span>Live alerts parsed in high-fidelity directly from character coordinates and landscape interactions. All alerts are vocally synthesized when enabled.</span>
                <span className="text-green-800 text-[9px] uppercase font-bold tracking-wider">Opossum Ride System Online &bull; 64-bit DSP Synthesis</span>
              </div>
            </div>

            {/* COMPACT BENTO OF MATHEMATICAL INGAME_AI PREDICTORS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <BehaviorAnalyzerView isBull={opponents.some((o) => o.mooseType === "Bull")} />
              <HotspotVisualizerView 
                playerZ={playerZ} 
                opponentZ={opponents[0] ? opponents[0].z : (playerZ + 50)} 
              />
              <TrajectoryPredictorView 
                playerZ={playerZ} 
                playerSpeed={Math.abs(stateRef.current.speed)} 
                opponentZ={opponents[0] ? opponents[0].z : (playerZ + 50)} 
                opponentSpeed={opponents[0] ? (opponents[0].isCharging ? opponents[0].speed : opponents[0].speed * 0.2) : 0} 
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
