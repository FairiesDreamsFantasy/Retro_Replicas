/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Triggers realistic low-frequency Moose sounds using the Web Audio API.
 * High-fidelity, organic procedural audio modeling of snorts, grunts, and bellows.
 * Employs dual nostril modeling, vocal chord frequency vibration modulation,
 * and double formant filters to ensure a deep chest/snout presence.
 * Upgraded with cache-aside buffer preservation and 32-voice active pooling.
 */

interface ActiveMooseVocalVoice {
  nodes: (OscillatorNode | AudioBufferSourceNode | BiquadFilterNode | GainNode)[];
  endTime: number;
}
let activeMooseVocalVoices: ActiveMooseVocalVoice[] = [];

function pruneMooseVoices(currentTime: number) {
  activeMooseVocalVoices = activeMooseVocalVoices.filter(v => {
    if (currentTime >= v.endTime) {
      v.nodes.forEach(node => {
        try { node.disconnect(); } catch (e) {}
      });
      return false;
    }
    return true;
  });
}

function enforceMooseVoiceLimit(currentTime: number) {
  pruneMooseVoices(currentTime);
  if (activeMooseVocalVoices.length >= 32) {
    const oldest = activeMooseVocalVoices.shift();
    if (oldest) {
      oldest.nodes.forEach(node => {
        try {
          if ('stop' in node) {
            node.stop();
          }
        } catch (e) {}
        try { node.disconnect(); } catch (e) {}
      });
    }
  }
}

// Low frequency thud/grunt with vocal chord vibration modeling (ultra-realistic)
function playMooseLowGrunt(ctx: AudioContext, destination: AudioNode) {
  const now = ctx.currentTime;
  const duration = 0.45;
  const endTime = now + duration;
  enforceMooseVoiceLimit(now);

  const osc = ctx.createOscillator();
  const subOsc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Create an LFO to modulate amplitude, simulating heavy vocal fold vibration
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(35, now); // 35Hz vibration rate
  lfoGain.gain.setValueAtTime(0.4, now); // Modulation depth

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(75, now);
  osc.frequency.linearRampToValueAtTime(32, now + duration);

  subOsc.type = "sine";
  subOsc.frequency.setValueAtTime(37.5, now);
  subOsc.frequency.linearRampToValueAtTime(16, now + duration);

  // Deep nasal throat filter
  const lpf = ctx.createBiquadFilter();
  lpf.type = "lowpass";
  lpf.frequency.setValueAtTime(140, now);
  lpf.Q.setValueAtTime(5, now);

  gain.gain.setValueAtTime(0.001, now);
  // Gained by 3% from 0.2814 -> 0.289842
  gain.gain.linearRampToValueAtTime(0.289842, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  lfo.connect(lfoGain);
  lfoGain.connect(gain.gain); // Modulate final output gain for gravel vibrato

  osc.connect(lpf);
  subOsc.connect(lpf);
  lpf.connect(gain);
  gain.connect(destination);

  lfo.start(now);
  osc.start(now);
  subOsc.start(now);

  lfo.stop(endTime);
  osc.stop(endTime);
  subOsc.stop(endTime);

  activeMooseVocalVoices.push({
    nodes: [osc, subOsc, lfo, lpf, gain, lfoGain],
    endTime
  });
}

// Snort sound: Parallel dual-nostril bandpass white noise burst
let globalMooseSnortBuffer: AudioBuffer | null = null;

function playMooseSnort(ctx: AudioContext, destination: AudioNode) {
  const now = ctx.currentTime;
  const duration = 0.48;
  const endTime = now + duration;
  enforceMooseVoiceLimit(now);

  if (!globalMooseSnortBuffer) {
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate); // Stereo Snort
    const dataL = buffer.getChannelData(0);
    const dataR = buffer.getChannelData(1);

    // Generate white noise with organic nasal fluctuation
    for (let i = 0; i < bufferSize; i++) {
      const fraction = i / bufferSize;
      const fluctuation = 1.0 + Math.sin(fraction * Math.PI * 18) * 0.25;
      const sample = (Math.random() * 2 - 1) * fluctuation;
      dataL[i] = sample;
      dataR[i] = sample;
    }
    globalMooseSnortBuffer = buffer;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = globalMooseSnortBuffer;

  // Dual-nostril parallel resonance filters (Formant 1 & Formant 2)
  const bpfLeftNostril = ctx.createBiquadFilter();
  bpfLeftNostril.type = "bandpass";
  bpfLeftNostril.frequency.setValueAtTime(360, now);
  bpfLeftNostril.frequency.exponentialRampToValueAtTime(120, now + duration);
  bpfLeftNostril.Q.setValueAtTime(2.2, now);

  const bpfRightNostril = ctx.createBiquadFilter();
  bpfRightNostril.type = "bandpass";
  bpfRightNostril.frequency.setValueAtTime(510, now);
  bpfRightNostril.frequency.exponentialRampToValueAtTime(180, now + duration);
  bpfRightNostril.Q.setValueAtTime(1.8, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  // Gained by 3% from 0.23027 -> 0.2371781
  gain.gain.linearRampToValueAtTime(0.2371781, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  noise.connect(bpfLeftNostril);
  noise.connect(bpfRightNostril);
  
  bpfLeftNostril.connect(gain);
  bpfRightNostril.connect(gain);
  gain.connect(destination);

  noise.start(now);
  noise.stop(endTime);

  activeMooseVocalVoices.push({
    nodes: [noise, bpfLeftNostril, bpfRightNostril, gain],
    endTime
  });
}

// Wailing organic Moo/Bellow with mouth shape formant filtering
function playMooseMoo(ctx: AudioContext, destination: AudioNode) {
  const now = ctx.currentTime;
  const duration = 0.75;
  const endTime = now + duration;
  enforceMooseVoiceLimit(now);

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const subHarmonic = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = "sawtooth";
  osc1.frequency.setValueAtTime(98, now);
  osc1.frequency.linearRampToValueAtTime(82, now + duration * 0.3);
  osc1.frequency.linearRampToValueAtTime(68, now + duration);

  osc2.type = "sawtooth";
  osc2.frequency.setValueAtTime(99.4, now); // Detuned for rich throat phasing
  osc2.frequency.linearRampToValueAtTime(83.2, now + duration * 0.3);
  osc2.frequency.linearRampToValueAtTime(69.1, now + duration);

  subHarmonic.type = "triangle";
  subHarmonic.frequency.setValueAtTime(49, now);
  subHarmonic.frequency.linearRampToValueAtTime(34, now + duration);

  // Formant lowpass filter representing massive vocal chest cavity
  const formant1 = ctx.createBiquadFilter();
  formant1.type = "lowpass";
  formant1.frequency.setValueAtTime(280, now);
  formant1.frequency.exponentialRampToValueAtTime(140, now + duration);
  formant1.Q.setValueAtTime(4.0, now);

  const formant2 = ctx.createBiquadFilter();
  formant2.type = "bandpass";
  formant2.frequency.setValueAtTime(750, now);
  formant2.Q.setValueAtTime(2.0, now);

  gain.gain.setValueAtTime(0.001, now);
  // Gained by 3% from 0.30702 -> 0.3162306
  gain.gain.linearRampToValueAtTime(0.3162306, now + 0.18);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc1.connect(formant1);
  osc2.connect(formant1);
  subHarmonic.connect(formant2);

  formant1.connect(gain);
  formant2.connect(gain);
  gain.connect(destination);

  osc1.start(now);
  osc2.start(now);
  subHarmonic.start(now);

  osc1.stop(endTime);
  osc2.stop(endTime);
  subHarmonic.stop(endTime);

  activeMooseVocalVoices.push({
    nodes: [osc1, osc2, subHarmonic, formant1, formant2, gain],
    endTime
  });
}

export function playMooseVocalSound(
  ctx: AudioContext,
  type: "snort" | "grunt" | "moo",
  destination: AudioNode = ctx.destination
) {
  if (type === "snort") {
    playMooseSnort(ctx, destination);
  } else if (type === "grunt") {
    playMooseLowGrunt(ctx, destination);
  } else {
    playMooseMoo(ctx, destination);
  }
}
