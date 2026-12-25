/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Procedural Synthesized Sound System
 * Standardizes beautiful, resource-conserving, offline-friendly sound effects.
 */

export * from "./BGM";
export * from "./BGM/Synthesizer";
export * from "./SFX/Synthesizer";
export * from "./HD";
export * from "./BGM/HD";
export * from "./SFX/HD";

import { RetroPolySynthesizer } from "./Synthesizer";
import { DedicatedSFXSynthesizer } from "./SFX";
import { playMelissaElegantChatter } from "../../Characters/Opossums/Melissa_Opossum/Sounds/Elegant_Chatter";
import { playAshleyElegantChatter } from "../../Characters/Opossums/Ashley_Opossum/Sounds/Elegant_Chatter";
import { playAmaraElegantChatter } from "../../Characters/Opossums/Amara_Qin/Sounds/Elegant_Chatter";
import { playSaffronElegantChatter } from "../../Characters/Opossums/Saffron_Rose/Sounds/Elegant_Chatter";
import { playJalissaElegantChatter } from "../../Characters/Opossums/Jalissa_Chin/Sounds/Elegant_Chatter";
import { playArdenRosieElegantChatter } from "../../Characters/Opossums/Arden-Rosie_Kone-Reynolds/Sounds/Elegant_Chatter";
import { playJahmellaElegantChatter } from "../../Characters/Opossums/Jahmella_Rose/Sounds/Elegant_Chatter";
import { playDagmarElegantChatter } from "../../Characters/Opossums/Dagmar_Kone-Reynolds/Sounds/Elegant_Chatter";
import { getSharedAudioContext } from "../../utils/tts";

// Modular Reverb Profile Imports
import { HallwayReverbProfile } from "./Reverb_Profile/Hallway";
import { CaveReverbProfile } from "./Reverb_Profile/Cave";
import { MountainsReverbProfile } from "./Reverb_Profile/Mountains";
import { StoneCorridorReverbProfile } from "./Reverb_Profile/Stone_Corridor";
import { ForestReverbProfile } from "./Reverb_Profile/Forest";
import { CityReverbProfile } from "./Reverb_Nation/City";
import { QuarryReverbProfile } from "./Reverb_Profile/Quarry";
import { StoneRoomReverbProfile } from "./Reverb_Profile/Stone_Room";
import { GenericReverbProfile } from "./Reverb_Profile/Generic";
import { ArenaReverbProfile } from "./Reverb_Profile/Arena";
import { CarpetedHallwayReverbProfile } from "./Reverb_Profile/Carpeted_Hallway";
import { HangerReverbProfile } from "./Reverb_Profile/Hanger";
import { AlleyReverbProfile } from "./Reverb_Profile/Alley";
import { NoEffectReverbProfile } from "./Reverb_Profile/No_Effect";

import { SmartPathSurface } from "../External_AI/Gemini/Smart_Path_Surface";
import { SmartSky } from "../External_AI/Gemini/Smart_Sky";

import { MooseCharacterModel } from "../../Characters/Moose";

export class ProceduralSoundSystem {
  private ctx: AudioContext | null = null;
  private synth: RetroPolySynthesizer;
  private sfxSynth: DedicatedSFXSynthesizer;
  private placeId: string = "garden";

  // Scientific Reverb Registry
  private profiles = {
    hallway: new HallwayReverbProfile(),
    cave: new CaveReverbProfile(),
    mountains: new MountainsReverbProfile(),
    stone_corridor: new StoneCorridorReverbProfile(),
    forest: new ForestReverbProfile(),
    city: new CityReverbProfile(),
    quarry: new QuarryReverbProfile(),
    stone_room: new StoneRoomReverbProfile(),
    generic: new GenericReverbProfile(),
    arena: new ArenaReverbProfile(),
    carpeted_hallway: new CarpetedHallwayReverbProfile(),
    hanger: new HangerReverbProfile(),
    alley: new AlleyReverbProfile(),
    no_effect: new NoEffectReverbProfile(),
  };

  private dspBitDepth: string = "64-bit";
  private activeMonkeyVoices: { source: OscillatorNode; gainNode: GainNode; endTime: number }[] = [];

  private pruneMonkeyVoices(currentTime: number) {
    this.activeMonkeyVoices = this.activeMonkeyVoices.filter(v => {
      if (currentTime >= v.endTime) {
        try { v.source.disconnect(); } catch (e) {}
        try { v.gainNode.disconnect(); } catch (e) {}
        return false;
      }
      return true;
    });
  }

  // Persistent nodes to completely eliminate memory spikes and CPU allocations
  private masterGainNode: GainNode | null = null;
  private drySubmix: GainNode | null = null;
  private wetSubmix: GainNode | null = null;
  private convolverNode: ConvolverNode | null = null;
  private sharedSubmixInput: GainNode | null = null;
  private sharedDirectInput: GainNode | null = null;

  constructor() {
    this.synth = new RetroPolySynthesizer();
    this.sfxSynth = new DedicatedSFXSynthesizer();
    
    // Periodically update audio parameters based on the atmospheric cycle
    if (typeof window !== "undefined") {
      setInterval(() => this.updateAtmospherics(), 30000); // Every 30 seconds
    }
  }

  public setPlaceId(placeId: string) {
    if (this.placeId === placeId) return;
    this.placeId = placeId;
    
    const skyState = SmartSky.getCurrentState();
    console.log(`Sound System: Environment Shift to ${placeId}. Sky Cycle: ${skyState.cycle}`);

    const context = this.initContext();
    if (context && this.convolverNode) {
      const buffer = this.getBufferForPlace(context);
      if (buffer) {
        // Scientific cross-fade via buffer swapping
        this.convolverNode.buffer = buffer;
      }
    }
  }

  /**
   * Periodically updates audio parameters based on atmospheric cycles.
   */
  public updateAtmospherics() {
    const sky = SmartSky.getCurrentState();
    const context = this.initContext();
    if (!context || !this.masterGainNode) return;

    // Dampen overall volume slightly at night for "Scientific Quietness"
    const targetMaster = sky.cycle === "Night" ? 0.75 : 1.0;
    this.masterGainNode.gain.setTargetAtTime(targetMaster, context.currentTime, 2.0);
  }

  private initContext(): AudioContext | null {
    return getSharedAudioContext();
  }

  /**
   * Scientifically initialize persistent node structures exactly once per context to prevent memory spikes
   */
  private initAudioGraph(context: AudioContext) {
    if (this.ctx === context && this.masterGainNode) {
      return;
    }
    this.ctx = context;

    try {
      // Create master peak limiter to scientifically handle wave superposition of multiple blended voices
      const compressor = context.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-2.0, context.currentTime); // -2dB threshold
      compressor.knee.setValueAtTime(8.0, context.currentTime);       // soft knee coupling
      compressor.ratio.setValueAtTime(12.0, context.currentTime);     // 12:1 compression limit ratio
      compressor.attack.setValueAtTime(0.003, context.currentTime);   // rapid 3ms attack to protect against clipping transients
      compressor.release.setValueAtTime(0.12, context.currentTime);   // smooth release to retain transparency
      compressor.connect(context.destination);

      // 1. Create a Master volume of 1.265 (+15% amplified from 1.10 as requested)
      this.masterGainNode = context.createGain();
      this.masterGainNode.gain.setValueAtTime(1.265, context.currentTime);
      this.masterGainNode.connect(compressor);

      // 2. Create standard Dry submix
      this.drySubmix = context.createGain();
      this.drySubmix.gain.setValueAtTime(1.0, context.currentTime);
      this.drySubmix.connect(this.masterGainNode);

      // 3. Create persistent reverb/convolution channel
      this.convolverNode = context.createConvolver();
      this.convolverNode.buffer = this.profiles.hallway.getOrCreateImpulseResponse(context);

      this.wetSubmix = context.createGain();
      this.wetSubmix.gain.setValueAtTime(0.486, context.currentTime); // 0.4226 * 1.15 = 0.486 amplified ambient background

      this.convolverNode.connect(this.wetSubmix);
      this.wetSubmix.connect(this.masterGainNode);

      // 4. Create pre-allocated routing input junctions to completely prevent real-time heap generation
      this.sharedSubmixInput = context.createGain();
      this.sharedSubmixInput.gain.setValueAtTime(1.0, context.currentTime);
      this.sharedSubmixInput.connect(this.drySubmix);
      this.sharedSubmixInput.connect(this.convolverNode);

      this.sharedDirectInput = context.createGain();
      this.sharedDirectInput.gain.setValueAtTime(1.0, context.currentTime);
      this.sharedDirectInput.connect(this.masterGainNode);
    } catch (err) {
      console.warn("Could not warm up persistent audio submix channels:", err);
    }
  }

  /**
   * Helper to retrieve procedurally synthesised impulse response depending on current placeId.
   */
  private getBufferForPlace(context: AudioContext): AudioBuffer | null {
    const pid = this.placeId.toLowerCase();
    
    if (pid === "floor_foyer" || pid.includes("hallway")) {
      return this.profiles.hallway.getOrCreateImpulseResponse(context);
    } else if (pid.includes("cave")) {
      return this.profiles.cave.getOrCreateImpulseResponse(context);
    } else if (pid.includes("plain")) {
      return this.profiles.generic.getOrCreateImpulseResponse(context);
    } else if (pid.includes("mountain")) {
      return this.profiles.mountains.getOrCreateImpulseResponse(context);
    } else if (pid.includes("corridor")) {
      return this.profiles.stone_corridor.getOrCreateImpulseResponse(context);
    } else if (pid.includes("forest")) {
      return this.profiles.forest.getOrCreateImpulseResponse(context);
    } else if (pid === "garden" || pid === "porch") {
      return this.profiles.generic.getOrCreateImpulseResponse(context);
    } else if (pid.includes("city")) {
      return this.profiles.city.getOrCreateImpulseResponse(context);
    } else if (pid.includes("quarry")) {
      return this.profiles.quarry.getOrCreateImpulseResponse(context);
    } else if (pid.includes("stone")) {
      return this.profiles.stone_room.getOrCreateImpulseResponse(context);
    } else if (pid.includes("arena")) {
      return this.profiles.arena.getOrCreateImpulseResponse(context);
    } else if (pid.includes("carpet")) {
      return this.profiles.carpeted_hallway.getOrCreateImpulseResponse(context);
    } else if (pid.includes("hanger")) {
      return this.profiles.hanger.getOrCreateImpulseResponse(context);
    } else if (pid.includes("alley")) {
      return this.profiles.alley.getOrCreateImpulseResponse(context);
    } else if (pid.includes("none")) {
      return this.profiles.no_effect.getOrCreateImpulseResponse(context);
    } else {
      return this.profiles.generic.getOrCreateImpulseResponse(context);
    }
  }

  /**
   * Route signals into either standard dry destination or the dynamic convolver submix.
   * Leverages pre-allocated persistent submix routes to avoid recreating convolvers & gain nodes (near-zero garbage collection overhead).
   */
  private getSharedDestination(context: AudioContext, mix = 0.3675): AudioNode {
    this.initAudioGraph(context);

    if (this.drySubmix && this.convolverNode && this.wetSubmix && this.sharedSubmixInput) {
      // Near-zero garbage collection buffer swapping
      const targetBuffer = this.getBufferForPlace(context);
      if (this.convolverNode.buffer !== targetBuffer) {
        this.convolverNode.buffer = targetBuffer;
      }

      // Dynamically adjust the mix coefficients without allocating new nodes
      this.drySubmix.gain.setValueAtTime(1 - mix, context.currentTime);
      this.wetSubmix.gain.setValueAtTime(mix, context.currentTime);

      return this.sharedSubmixInput;
    }

    // Default: route to pre-allocated direct input channel to maximize performance
    if (this.sharedDirectInput) {
      return this.sharedDirectInput;
    }
    return this.masterGainNode || context.destination;
  }

  /**
   * Synthesize an elegant "crunchy light gravel trot" step (Soil & Gravel) using dedicated SFX synthesizer
   */
  public playFootstep(surfaceType: string) {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.3675);
      this.sfxSynth.playFootstep(context, destNode, surfaceType);
    } catch (e) {
      console.warn("Could not play procedural footstep from SFX synth:", e);
    }
  }

  /**
   * Sound effect for successful Tick gobble (Refined via Square channel wave synthesis)
   */
  public playTickChime() {
    const context = this.initContext();
    if (context && context.state !== "suspended") {
      const dest = this.getSharedDestination(context, 0.35);
      this.sfxSynth.playTickChime(context, dest);
    }
  }

  /**
   * Sound effect for typical happy, chirpy opossum chatter vocalization (16-voice polyphonic)
   */
  public playOpossumChatter(isRetro = false, characterId?: string) {
    const context = this.initContext();
    if (context && context.state !== "suspended") {
      const dest = this.getSharedDestination(context, 0.45);
      if (characterId === "melissa") {
        playMelissaElegantChatter(context, isRetro, dest);
        return;
      } else if (characterId === "ashley") {
        playAshleyElegantChatter(context, isRetro, dest);
        return;
      } else if (characterId === "amara_qin") {
        playAmaraElegantChatter(context, isRetro, dest);
        return;
      } else if (characterId === "saffron_rose") {
        playSaffronElegantChatter(context, isRetro, dest);
        return;
      } else if (characterId === "jalissa_chin") {
        playJalissaElegantChatter(context, isRetro, dest);
        return;
      } else if (characterId === "arden_rosie") {
        playArdenRosieElegantChatter(context, isRetro, dest);
        return;
      } else if (characterId === "jahmella_rose") {
        playJahmellaElegantChatter(context, isRetro, dest);
        return;
      } else if (characterId === "dagmar_kone_reynolds") {
        playDagmarElegantChatter(context, isRetro, dest);
        return;
      }
      this.synth.triggerOpossumHappyChatter(isRetro, dest);
    }
  }

  /**
   * Sound effect for jump swoosh
   */
  public playJumpSwoosh() {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.3);
      this.sfxSynth.playJumpSwoosh(context, destNode);
    } catch (err) {
      console.warn("Could not play jump swoosh from SFX synth:", err);
    }
  }

  /**
   * Sound effect for crash/impact
   */
  public playImpactCrash() {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.45);
      this.sfxSynth.playImpactCrash(context, destNode);
    } catch (err) {
      console.warn("Could not play crash impact from SFX synth:", err);
    }
  }

  /**
   * Sound effect for Moose Charge crash/trample
   */
  public playMooseChargeTrample() {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.45);
      this.sfxSynth.playMooseChargeTrample(context, destNode);
    } catch (err) {
      console.warn("Could not play moose charge trample from SFX synth:", err);
    }
  }

  /**
   * Play high-precision cloven hoofed feet clicks for a specific named moose, spatialized by distance.
   */
  public playMooseHoofClick(mooseName: string, mooseType: "Bull" | "Cow", distance: number) {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.4);
      this.sfxSynth.playMooseHoofClick(context, destNode, mooseName, mooseType, distance);
    } catch (err) {
      console.warn("Could not play moose hoof click:", err);
    }
  }

  /**
   * Play unique monkey screech/vocalization individualized via opponent Name & Gender.
   */
  public playMonkeyVocalForOpponent(opp: any, distance: number) {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.35);
      this.sfxSynth.playMonkeyVocalForOpponent(context, destNode, opp.monkeyName, opp.monkeyGender, distance);
    } catch (err) {
      console.warn("Could not play named monkey vocal:", err);
    }
  }

  /**
   * Play unique moose vocal snort/grunt individualized via opponent Name & Type.
   */
  public playMooseVocalForOpponent(opp: any, distance: number) {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.4);
      this.sfxSynth.playMooseVocalForOpponent(context, destNode, opp.mooseName, opp.mooseType, distance);
    } catch (err) {
      console.warn("Could not play named moose vocal:", err);
    }
  }

  /**
   * Play procedural, high-fidelity moose vocalization (snort, grunt, or moo)
   */
  public playMooseVocal(type: 'snort' | 'grunt' | 'moo') {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.4);
      MooseCharacterModel.playSound(context, type, destNode);
    } catch (err) {
      console.warn("Could not play moose vocal:", err);
    }
  }

  /**
   * Procedural sound of sliding double brass doors with pneumatic/friction hiss and a distinct click!
   */
  public playSlidingDoors(open: boolean) {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      // Amplified by 15% (0.4 * 1.15 = 0.46) for foyer and porch locations as requested
      const destNode = this.getSharedDestination(context, 0.46);
      this.sfxSynth.playSlidingDoors(context, destNode, open);
    } catch (e) {
      console.warn("Could not play sliding doors sound:", e);
    }
  }

  /**
   * Play procedural, ultra-realistic monkey rider vocalizations (screech or chatter)
   * Built using cross-modulating oscillators (FM synthesis) and high-density formant bandpasses.
   */
  public playMonkeyVocal(type: "screech" | "chatter") {
    const context = this.initContext();
    if (!context || context.state === "suspended") return;
    try {
      const destNode = this.getSharedDestination(context, 0.35);
      const now = context.currentTime;
      this.pruneMonkeyVoices(now);

      // FM modulator oscillator at high-frequency vibration
      const modulator = context.createOscillator();
      const modGain = context.createGain();

      // Main carrier oscillator
      const carrier = context.createOscillator();
      const sfxGain = context.createGain();

      // Formant vocal tube bandpass filter
      const formantFilter = context.createBiquadFilter();
      formantFilter.type = "bandpass";

      modulator.connect(modGain);
      modGain.connect(carrier.frequency);
      carrier.connect(formantFilter);
      formantFilter.connect(sfxGain);
      sfxGain.connect(destNode);

      if (type === "screech") {
        const duration = 0.45;
        const endTime = now + duration;

        // High squeal modulation
        modulator.frequency.setValueAtTime(140, now);
        modulator.frequency.linearRampToValueAtTime(320, now + duration);
        modGain.gain.setValueAtTime(350, now); // FM depth

        carrier.type = "triangle";
        carrier.frequency.setValueAtTime(600, now);
        carrier.frequency.exponentialRampToValueAtTime(1100, now + 0.15);
        carrier.frequency.exponentialRampToValueAtTime(550, now + duration);

        formantFilter.frequency.setValueAtTime(950, now);
        formantFilter.frequency.exponentialRampToValueAtTime(1800, now + 0.15);
        formantFilter.frequency.exponentialRampToValueAtTime(900, now + duration);
        formantFilter.Q.setValueAtTime(3.5, now);

        sfxGain.gain.setValueAtTime(0.001, now);
        sfxGain.gain.linearRampToValueAtTime(0.138, now + 0.05);
        sfxGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        modulator.start(now);
        carrier.start(now);
        modulator.stop(endTime);
        carrier.stop(endTime);

        this.activeMonkeyVoices.push({
          source: carrier,
          gainNode: sfxGain,
          endTime
        });
      } else {
        // Chatter / rapid clicking chirps
        const duration = 0.35;
        const endTime = now + duration;

        modulator.frequency.setValueAtTime(250, now);
        modGain.gain.setValueAtTime(100, now);

        carrier.type = "sine";
        carrier.frequency.setValueAtTime(800, now);
        carrier.frequency.linearRampToValueAtTime(1200, now + duration);

        formantFilter.frequency.setValueAtTime(1500, now);
        formantFilter.Q.setValueAtTime(4.0, now);

        // Rapid amplitude modulation
        sfxGain.gain.setValueAtTime(0.001, now);
        const clicks = 5;
        for (let j = 0; j < clicks; j++) {
          const clickTime = now + (j * duration) / clicks;
          sfxGain.gain.setValueAtTime(0.092, clickTime);
          sfxGain.gain.setValueAtTime(0.00575, clickTime + duration / (clicks * 2));
        }
        sfxGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        modulator.start(now);
        carrier.start(now);
        modulator.stop(endTime);
        carrier.stop(endTime);

        this.activeMonkeyVoices.push({
          source: carrier,
          gainNode: sfxGain,
          endTime
        });
      }
    } catch (err) {
      console.warn("Could not play monkey vocal:", err);
    }
  }
}
