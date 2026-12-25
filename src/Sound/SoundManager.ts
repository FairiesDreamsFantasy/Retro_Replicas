/**
 * Rabbit Rider: Zion Garden - Sound Manager
 * Located in src/Sound/SoundManager.ts
 */

import { GoogleGenAI } from "@google/genai";
import { TTSLanguage, BitMode } from "../types";
import { TTSManager } from "../services/tts/TTSManager";
import { PolyphonicSynthesizer } from "./Synthesizer";
import { getReverbProfile, synthesizeImpulseResponse, ReverbProfileConfig } from "../System/Sound/Reverb_Profiles";
import { playSlidingDoorOpen } from "./SFX/Category/Doors/Sliding_Door/Open";
import { playSlidingDoorShut } from "./SFX/Category/Doors/Sliding_Door/Shut";

export class SoundManager {
  private ctx: AudioContext;
  private masterGain: GainNode;
  private musicGain: GainNode;
  private sfxGain: GainNode;
  private ambientGain: GainNode;
  private ttsGain: GainNode;
  private reverbConvolver: ConvolverNode;
  private reverbWetGain: GainNode;
  private reverbDryGain: GainNode;
  private currentReverbProfileId: string = 'generic';
  private listener: AudioListener;
  private ai: GoogleGenAI;
  private musicInterval: any = null;
  private currentBitMode: BitMode = '64-bit';
  private ttsManager: TTSManager;
  private lastScheduledTime: number = 0;
  private amplificationFactor: number = 1.0;
  private bgmSynth: PolyphonicSynthesizer;
  private sfxSynth: PolyphonicSynthesizer;

  constructor(initialAmplification: number = 1.0) {
    this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.masterGain = this.ctx.createGain();
    
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();
    this.ambientGain = this.ctx.createGain();
    this.ttsGain = this.ctx.createGain();

    // Reverb Convolution Matrix
    this.reverbConvolver = this.ctx.createConvolver();
    this.reverbWetGain = this.ctx.createGain();
    this.reverbDryGain = this.ctx.createGain();

    this.reverbWetGain.gain.value = 0.25;
    this.reverbDryGain.gain.value = 0.90;

    // Connect sources to dry/wet reverb network
    this.musicGain.connect(this.reverbDryGain);
    this.sfxGain.connect(this.reverbDryGain);
    this.sfxGain.connect(this.reverbConvolver);
    this.reverbConvolver.connect(this.reverbWetGain);

    this.ambientGain.connect(this.reverbDryGain);
    this.ttsGain.connect(this.reverbDryGain);

    this.reverbDryGain.connect(this.masterGain);
    this.reverbWetGain.connect(this.masterGain);
    
    this.masterGain.connect(this.ctx.destination);

    // Initialize default reverb profile
    this.applyInitialReverbProfile('generic');


    // Polyphonic Synthesizer Engines for zero-spike sound rendering
    this.bgmSynth = new PolyphonicSynthesizer(this.ctx, this.musicGain, 16);
    this.sfxSynth = new PolyphonicSynthesizer(this.ctx, this.sfxGain, 24);

    // Spatial Audio: Listener
    this.listener = this.ctx.listener;
    if (this.listener.positionX) {
      this.listener.positionX.setValueAtTime(0, this.ctx.currentTime);
      this.listener.positionY.setValueAtTime(0, this.ctx.currentTime);
      this.listener.positionZ.setValueAtTime(0, this.ctx.currentTime);
      this.listener.forwardX.setValueAtTime(0, this.ctx.currentTime);
      this.listener.forwardY.setValueAtTime(0, this.ctx.currentTime);
      this.listener.forwardZ.setValueAtTime(-1, this.ctx.currentTime);
      this.listener.upX.setValueAtTime(0, this.ctx.currentTime);
      this.listener.upY.setValueAtTime(1, this.ctx.currentTime);
      this.listener.upZ.setValueAtTime(0, this.ctx.currentTime);
    } else {
      // Fallback for older browsers
      this.listener.setPosition(0, 0, 0);
      this.listener.setOrientation(0, 0, -1, 0, 1, 0);
    }

    // Set initial volumes using configured amplification factor
    this.amplificationFactor = initialAmplification;
    this.masterGain.gain.value = this.amplificationFactor;
    this.musicGain.gain.value = 0.5; 
    this.sfxGain.gain.value = 0.95; 
    this.ambientGain.gain.value = 0.85; 
    this.ttsGain.gain.value = 0.75; 

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    } else {
      console.warn("GEMINI_API_KEY is missing. AI features will be disabled.");
      // @ts-ignore
      this.ai = null;
    }
    
    this.ttsManager = new TTSManager(this.ctx, this.ttsGain);
    this.ttsManager.setEngine('native');
  }

  async init() {
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  updateListenerPosition(x: number, y: number, z: number) {
    if (this.listener.positionX) {
      this.listener.positionX.setValueAtTime(x, this.ctx.currentTime);
      this.listener.positionY.setValueAtTime(y, this.ctx.currentTime);
      this.listener.positionZ.setValueAtTime(z, this.ctx.currentTime);
    } else {
      this.listener.setPosition(x, y, z);
    }
  }

  private createPanner(x: number, y: number, z: number): PannerNode {
    const panner = this.ctx.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'exponential';
    panner.refDistance = 1;
    panner.maxDistance = 1000;
    panner.rolloffFactor = 1;
    panner.coneInnerAngle = 360;
    panner.coneOuterAngle = 0;
    panner.coneOuterGain = 0;

    if (panner.positionX) {
      panner.positionX.setValueAtTime(x, this.ctx.currentTime);
      panner.positionY.setValueAtTime(y, this.ctx.currentTime);
      panner.positionZ.setValueAtTime(z, this.ctx.currentTime);
    } else {
      panner.setPosition(x, y, z);
    }
    return panner;
  }

  setBitMode(mode: BitMode) {
    this.currentBitMode = mode;
  }

  setAmplification(boostFactor: number) {
    this.amplificationFactor = boostFactor;
    this.masterGain.gain.setValueAtTime(this.amplificationFactor, this.ctx.currentTime);
  }

  getAmplification(): number {
    return this.amplificationFactor;
  }

  setSFXVolume(vol: number) {
    this.sfxGain.gain.setValueAtTime(vol, this.ctx.currentTime);
  }

  getSFXVolume(): number {
    return this.sfxGain.gain.value;
  }

  setAmbientVolume(vol: number) {
    this.ambientGain.gain.setValueAtTime(vol, this.ctx.currentTime);
  }

  getAmbientVolume(): number {
    return this.ambientGain.gain.value;
  }

  private applyInitialReverbProfile(profileId: string) {
    try {
      const profile = getReverbProfile(profileId);
      if (profile) {
        this.reverbConvolver.buffer = profile.generateImpulseResponse(this.ctx);
        this.reverbWetGain.gain.value = profile.config.wetLevel;
        this.reverbDryGain.gain.value = profile.config.dryLevel;
        this.currentReverbProfileId = profile.config.id;
      }
    } catch (e) {
      console.warn('Reverb buffer generation deferred:', e);
    }
  }

  setReverbProfile(profileIdOrConfig: string | ReverbProfileConfig) {
    try {
      let config: ReverbProfileConfig;
      if (typeof profileIdOrConfig === 'string') {
        const profile = getReverbProfile(profileIdOrConfig);
        config = profile.config;
      } else {
        config = profileIdOrConfig;
      }

      const impulse = synthesizeImpulseResponse(this.ctx, config);
      this.reverbConvolver.buffer = impulse;
      this.reverbWetGain.gain.setValueAtTime(config.wetLevel, this.ctx.currentTime);
      this.reverbDryGain.gain.setValueAtTime(config.dryLevel, this.ctx.currentTime);
      this.currentReverbProfileId = config.id;
    } catch (e) {
      console.warn('Failed to switch reverb profile:', e);
    }
  }

  getReverbProfileId(): string {
    return this.currentReverbProfileId;
  }

  getBGMSynth(): PolyphonicSynthesizer {

    return this.bgmSynth;
  }

  getSFXSynth(): PolyphonicSynthesizer {
    return this.sfxSynth;
  }

  playPolyphonicAmbientChord() {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    // E.g., C Major / A Minor polyphonic chord for background ambiance
    const freqs = [261.63, 329.63, 392.00, 523.25];
    freqs.forEach((freq, idx) => {
      this.bgmSynth.playPolyNote({
        frequency: freq,
        type: 'sine',
        gain: 0.05,
        attack: 0.5,
        decay: 1.0,
        sustain: 0.7,
        release: 1.5,
        pan: (idx / (freqs.length - 1)) * 1.6 - 0.8
      });
    });
  }

  setVolume(volume: number) {
    this.masterGain.gain.setValueAtTime(volume * this.amplificationFactor, this.ctx.currentTime);
  }

  private duckMusic(duration: number) {
    const now = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
    this.musicGain.gain.exponentialRampToValueAtTime(0.1, now + 0.1);
    this.musicGain.gain.setValueAtTime(0.1, now + duration);
    this.musicGain.gain.exponentialRampToValueAtTime(0.5, now + duration + 0.5);
  }

  // SFX from src/Sound/Sound_Effects
  async playSlidingDoorOpen(x: number = 0, y: number = 0, z: number = 0) {
    const panner = this.createPanner(x, y, z);
    panner.connect(this.sfxGain);
    playSlidingDoorOpen(this.ctx, panner);
  }

  async playSlidingDoorShut(x: number = 0, y: number = 0, z: number = 0) {
    const panner = this.createPanner(x, y, z);
    panner.connect(this.sfxGain);
    playSlidingDoorShut(this.ctx, panner);
  }

  async playDoorShut(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(100, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.2);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + 0.2);
  }

  async playOpossumVocal(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    // Non-8-bit vocal sound (using sine/triangle mix)
    for (let i = 0; i < 2; i++) {
      const time = now + i * 0.15;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const panner = this.createPanner(x, y, z);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, time);
      osc.frequency.exponentialRampToValueAtTime(1200, time + 0.1);
      gain.gain.setValueAtTime(0.05, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
      
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(this.sfxGain);
      
      osc.start(time);
      osc.stop(time + 0.1);
    }
  }

  async playRabbitGrunt(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.3);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + 0.3);
  }

  async playOpossumHiss(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.5, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2000, now);
    
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    noise.start();
    noise.stop(now + 0.5);
  }

  async playPoodleThump(x: number = 0, y: number = 0, z: number = 0) {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    // A more realistic "thump" using a combination of a low-frequency oscillator and filtered noise
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(50, now);
    osc.frequency.exponentialRampToValueAtTime(20, now + 0.2);
    
    // Amplified by 20% (0.44 -> 0.528)
    gain.gain.setValueAtTime(0.528, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + 0.2);

    // Add a bit of "impact" noise - Amplified by 20% (0.055 -> 0.066)
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.1, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.setValueAtTime(200, now);
    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.066, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(panner);
    noise.start();
  }

  async playPoodleForward(
    area: 'Foyer' | 'Garden' | 'Porch' | 'West_Blue_Carpeted_Playground' | 'East_White_Carpeted_Playground' = 'Foyer',
    x: number = 0,
    y: number = 0,
    z: number = 0
  ) {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    
    if (area === 'Garden' || area === 'West_Blue_Carpeted_Playground' || area === 'East_White_Carpeted_Playground') {
      // Softer, grass or carpeted step
      const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.2, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(area === 'Garden' ? 400 : 600, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.1056, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.createPanner(x, y, z)).connect(this.sfxGain);
      noise.start();
    } else {
      // Harder "thump" for the foyer floor
      this.playPoodleThump(x, y, z);
    }
    
    // Add a subtle "jingle" or "rustle" of fur/collar - Amplified by 20% (0.033 -> 0.0396)
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.15, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(3000, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0396, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.createPanner(x, y, z)).connect(this.sfxGain);
    noise.start();
  }

  async playOpossumHunt(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    // Realistic opossum hiss and rustle (not 8-bit) - hunting vermin
    const duration = 2.0;
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * duration, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      // Varying intensity for rustling
      const rustle = Math.sin(i * 0.01) * 0.5 + 0.5;
      output[i] = (Math.random() * 2 - 1) * rustle * (1 - i / noiseBuffer.length);
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3000, now);
    filter.Q.setValueAtTime(2, now);
    
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    noise.start();
    
    // Add a sharp hiss
    const hissOsc = this.ctx.createOscillator();
    const hissGain = this.ctx.createGain();
    hissOsc.type = 'triangle';
    hissOsc.frequency.setValueAtTime(5000, now);
    hissGain.gain.setValueAtTime(0.005, now);
    hissGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    hissOsc.connect(hissGain);
    hissGain.connect(panner);
    hissOsc.start();
    hissOsc.stop(now + 0.3);
  }

  async playAmbientChimes(x: number = 0, y: number = 0, z: number = 0) {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    const frequencies = [1200, 1500, 1800, 2100];
    const freq = frequencies[Math.floor(Math.random() * frequencies.length)];
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.ambientGain);
    
    osc.start();
    osc.stop(now + 2.5);
  }

  async playAmbientStreet(x: number = 0, y: number = 0, z: number = 0) {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 2.5, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, now);
    
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.ambientGain);
    
    noise.start();
    noise.stop(now + 2.5);
  }

  async playSubwayPass(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const duration = 6; // Longer for realism
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * duration, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(150, now);
    filter.frequency.exponentialRampToValueAtTime(80, now + duration);
    
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    // Doppler-like effect with gain and panning
    // Increased volume from 0.1 to 0.4
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.4, now + duration * 0.4);
    gain.gain.linearRampToValueAtTime(0.4, now + duration * 0.6);
    gain.gain.linearRampToValueAtTime(0, now + duration);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.ambientGain);
    
    noise.start();
    noise.stop(now + duration);

    // Add a low rumble
    const rumble = this.ctx.createOscillator();
    const rumbleGain = this.ctx.createGain();
    rumble.type = 'sine';
    rumble.frequency.setValueAtTime(40, now);
    rumbleGain.gain.setValueAtTime(0, now);
    rumbleGain.gain.linearRampToValueAtTime(0.2, now + duration * 0.4); // Increased from 0.05
    rumbleGain.gain.linearRampToValueAtTime(0, now + duration);
    rumble.connect(rumbleGain);
    rumbleGain.connect(panner);
    rumble.start();
    rumble.stop(now + duration);
  }

  async playWindInBushes(x: number = 0, y: number = 0, z: number = 0) {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 3, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, now);
    filter.Q.setValueAtTime(1, now);
    
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 1.5);
    gain.gain.linearRampToValueAtTime(0, now + 3);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.ambientGain);
    
    noise.start();
    noise.stop(now + 3);
  }

  async playGoatMunch(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    // Realistic munching sound (not 8-bit)
    for (let i = 0; i < 4; i++) {
      const time = now + i * 0.3;
      
      // The "crunch" using filtered noise
      const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.08, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let j = 0; j < noiseBuffer.length; j++) output[j] = Math.random() * 2 - 1;
      
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, time);
      filter.Q.setValueAtTime(2, time);
      
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.04, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
      
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.createPanner(x, y, z)).connect(this.sfxGain);
      noise.start(time);
    }
  }

  async playGoatSound(isLong: boolean = false, x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const duration = isLong ? 1.5 : 0.6;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(250, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + duration);
    
    // Formant-like filtering for "baaa" sound
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1000, now);
    filter.Q.setValueAtTime(5, now);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + duration);
  }

  async playPoodleBark(x: number = 0, y: number = 0, z: number = 0) {
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    // Realistic Miniature/Toy poodle bark: Multi-layered sharp "yip"
    const createYip = (delay: number, pitch: number, volume: number, isEcho: boolean = false) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const panner = this.createPanner(x, y, z);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(pitch, now + delay);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.7, now + delay + 0.08);
      
      // Start non-zero for Web Audio exponential ramp safety
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.linearRampToValueAtTime(isEcho ? volume * 0.5 : volume, now + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.08);
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(pitch, now + delay);
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(panner);
      panner.connect(this.sfxGain);
      
      osc.start(now + delay);
      osc.stop(now + delay + 0.08);
    };

    // Main bark - Amplified by 20% (0.11 -> 0.132, 0.088 -> 0.1056)
    createYip(0, 900, 0.132);
    createYip(0.01, 850, 0.1056);

    // Echoes - Amplified by 20% (0.044 -> 0.0528, 0.022 -> 0.0264)
    createYip(0.15, 900, 0.0528, true);
    createYip(0.3, 900, 0.0264, true);
  }

  async playStartSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.5);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + 0.5);
  }

  async playJumpSound(x: number = 0, y: number = 0, z: number = 0) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    switch (this.currentBitMode) {
      case '8-bit': osc.type = 'square'; break;
      case '16-bit': osc.type = 'sawtooth'; break;
      case '32-bit': osc.type = 'triangle'; break;
      case '64-bit': osc.type = 'sine'; break;
    }

    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  async playForwardSound(x: number = 0, y: number = 0, z: number = 0) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = (this.currentBitMode === '8-bit' || this.currentBitMode === '16-bit') ? 'square' : 'triangle';
    osc.frequency.setValueAtTime(200, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(250, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  async playPetSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    // Realistic petting sound: soft friction/rustle - Amplified by 20% (0.05 -> 0.06)
    const duration = 0.4;
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * duration, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + duration);
    
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    noise.start();
    noise.stop(now + duration);
  }

  async playRailwayRumble(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const duration = 3.0;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(40, now);
    osc.frequency.exponentialRampToValueAtTime(35, now + duration);
    
    gain.gain.setValueAtTime(0.02, now);
    gain.gain.linearRampToValueAtTime(0.03, now + duration / 2);
    gain.gain.linearRampToValueAtTime(0.01, now + duration);
    
    osc.connect(gain);
    gain.connect(this.createPanner(x, y, z)).connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + duration);
  }

  async playCollarGraspSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    // Metallic jingle for collar - Amplified by 20% (0.02 -> 0.024)
    const frequencies = [2000, 2500, 3000];
    frequencies.forEach(f => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.024, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(this.createPanner(x, y, z)).connect(this.sfxGain);
      osc.start();
      osc.stop(now + 0.1);
    });
  }

  async playDefaultGraspSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    // Soft fabric/hand movement sound - Amplified by 20% (0.03 -> 0.036)
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.1, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(500, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.036, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.createPanner(x, y, z)).connect(this.sfxGain);
    noise.start();
  }

  async playOpossumSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const count = this.currentBitMode === '8-bit' ? 3 : 6;
    for (let i = 0; i < count; i++) {
      const time = now + i * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const panner = this.createPanner(x, y, z);
      
      osc.type = (this.currentBitMode === '8-bit' || this.currentBitMode === '16-bit') ? 'square' : 'sawtooth';
      osc.frequency.setValueAtTime(1200, time);
      osc.frequency.exponentialRampToValueAtTime(400, time + 0.04);
      gain.gain.setValueAtTime(0.03, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
      
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(this.sfxGain);
      
      osc.start(time);
      osc.stop(time + 0.04);
    }
  }

  async playInteractSound(x: number = 0, y: number = 0, z: number = 0) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  async playOpossumMoveSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.1);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + 0.1);
  }

  async playOpossumJumpSound(x: number = 0, y: number = 0, z: number = 0) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  async playOpossumPetSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.3);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + 0.3);
  }

  async playMagicWandSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    for (let i = 0; i < 10; i++) {
      const time = now + i * 0.05;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const panner = this.createPanner(x, y, z);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000 + i * 200, time);
      gain.gain.setValueAtTime(0.05, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
      
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(this.sfxGain);
      
      osc.start(time);
      osc.stop(time + 0.1);
    }
  }

  async playPointDing(count: number = 1, x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const gPitch = 392.00; // G4
    for (let i = 0; i < count; i++) {
      const time = now + i * 0.2;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const panner = this.createPanner(x, y, z);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(gPitch, time);
      gain.gain.setValueAtTime(0.2, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
      
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(this.sfxGain);
      
      osc.start(time);
      osc.stop(time + 0.3);
    }
  }

  async playNoInteractionSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(100, now);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.1);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(now + 0.1);
  }

  async playRabbitCluckingSound(x: number = 0, y: number = 0, z: number = 0) {
    const now = this.ctx.currentTime;
    const count = 5;
    for (let i = 0; i < count; i++) {
      const time = now + i * 0.15;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const panner = this.createPanner(x, y, z);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, time);
      osc.frequency.exponentialRampToValueAtTime(100, time + 0.05);
      gain.gain.setValueAtTime(0.05, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
      
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(this.sfxGain);
      
      osc.start(time);
      osc.stop(time + 0.05);
    }
  }

  async playCollisionSound(x: number = 0, y: number = 0, z: number = 0) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = (this.currentBitMode === '8-bit' || this.currentBitMode === '16-bit') ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(40, this.ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  async playPassSound(x: number = 0, y: number = 0, z: number = 0) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = (this.currentBitMode === '8-bit' || this.currentBitMode === '16-bit') ? 'square' : 'sine';
    osc.frequency.setValueAtTime(880, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1320, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  async playProximityBeep(distance: number, x: number = 0, y: number = 0, z: number = 0) {
    const freq = 300 + (800 - distance) * 0.5;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.createPanner(x, y, z);
    
    osc.type = (this.currentBitMode === '8-bit' || this.currentBitMode === '16-bit') ? 'square' : 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    const volume = Math.max(0.01, (800 - distance) / 800 * 0.2);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.sfxGain);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  async speak(text: string, language: TTSLanguage = 'EN_US') {
    this.duckMusic(5); 
    await this.ttsManager.speak(text, language);
  }

  setTTSEngine(type: 'native' | 'gemini') {
    this.ttsManager.setEngine(type);
  }

  toggleMute() {
    const now = this.ctx.currentTime;
    const currentVol = this.masterGain.gain.value;
    this.masterGain.gain.setValueAtTime(currentVol, now);
    this.masterGain.gain.linearRampToValueAtTime(currentVol > 0 ? 0 : 1, now + 0.1);
  }

  // Background Music from src/Sound/Back_Music
  startAmbientGarden() {
    // Ambient logic...
  }

  startReggae() {
    if (this.musicInterval) return;
    const tempo = 120;
    const beatTime = 60 / tempo;
    this.lastScheduledTime = this.ctx.currentTime;
    
    const playBass = (time: number, freq: number) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = this.currentBitMode === '8-bit' ? 'square' : 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.2, time);
      gain.gain.exponentialRampToValueAtTime(0.01, time + beatTime * 0.8);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + beatTime * 0.8);
    };

    const schedule = () => {
      while (this.lastScheduledTime < this.ctx.currentTime + 0.5) {
        playBass(this.lastScheduledTime, 55);
        this.lastScheduledTime += beatTime * 4;
      }
    };
    this.musicInterval = setInterval(schedule, 100);
  }

  stopReggae() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}
