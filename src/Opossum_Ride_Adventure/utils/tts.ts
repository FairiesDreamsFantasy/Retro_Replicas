/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let speechEnabled = true;

/**
 * Shared AudioContext singleton across the application to prevent audio port / context leaks that crash screen-readers.
 */
let globalAudioContext: AudioContext | null = null;

export function getSharedAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!globalAudioContext) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      globalAudioContext = new AudioContextClass();
    }
  }
  if (globalAudioContext && globalAudioContext.state === "suspended") {
    globalAudioContext.resume().catch(() => {});
  }
  return globalAudioContext;
}

/**
 * Trigger text-to-speech announcement safely using Web Speech API
 */
const recentUtterances: Record<string, number> = {};
let lastSpokenTime = 0;

export function speakWords(words: string, interrupt = true) {
  if (!speechEnabled) return;
  if (typeof window === "undefined" || !window.speechSynthesis) {
    console.warn("Speech synthesis not supported in this client environment.", words);
    return;
  }

  const now = Date.now();

  // Safeguard 1: Ignore identical messages repeated within 3.0 seconds
  // (prevents collision feedback loops from crashing browser's audio threads)
  const lastTimeForText = recentUtterances[words] || 0;
  if (now - lastTimeForText < 3000) {
    return; 
  }

  // Safeguard 2: Enforce a master global voice spacing limit of 300ms 
  // (prevents speech overlaps, rapid cancels, or heavy sound thrashing which crash local screen readers)
  if (now - lastSpokenTime < 300) {
    return;
  }

  try {
    recentUtterances[words] = now;
    lastSpokenTime = now;

    if (interrupt) {
      window.speechSynthesis.cancel();
    }
    
    // Safeguard 3: The "speech-synthesis-cancel-gap" pattern (50ms gap).
    // Avoids immediate subsequent speak call which causes NVDA/JAWS/Chrome speech engines to freeze or crash.
    setTimeout(() => {
      try {
        if (!speechEnabled) return;
        const utterance = new SpeechSynthesisUtterance(words);
        // Use standard rate so speech is clear and distinct
        utterance.rate = 1.1;
        utterance.pitch = 0.95; // A nice natural pitch
        window.speechSynthesis.speak(utterance);
      } catch (innerErr) {
        console.error("Speech synthesis speak exception:", innerErr);
      }
    }, interrupt ? 50 : 0);

  } catch (err) {
    console.error("Speech synthesis failed gracefully:", err);
  }
}

interface ActiveTtsVoice {
  nodes: (OscillatorNode | GainNode)[];
  endTime: number;
}
let activeTtsVoices: ActiveTtsVoice[] = [];

function pruneTtsVoices(currentTime: number) {
  activeTtsVoices = activeTtsVoices.filter(v => {
    if (currentTime >= v.endTime) {
      v.nodes.forEach(node => {
        try { node.disconnect(); } catch (e) {}
      });
      return false;
    }
    return true;
  });
}

function enforceTtsVoiceLimit(currentTime: number) {
  pruneTtsVoices(currentTime);
  if (activeTtsVoices.length >= 32) {
    const oldest = activeTtsVoices.shift();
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

/**
 * Play procedural synthesized chime sound using Web Audio API (completely native, web-native fallback)
 */
export function playProceduralSound(type: "tick" | "chatter" | "jump" | "crash", isRetro = false) {
  const ctx = getSharedAudioContext();
  if (!ctx || ctx.state === "suspended") return;

  try {
    const now = ctx.currentTime;
    enforceTtsVoiceLimit(now);

    if (type === "chatter") {
      // Typical opossum chatter high-fidelity sequences
      const chirpCount = 6;
      const spacing = 0.08;
      const duration = 0.04;
      const maxVolume = 0.18; // Restored original full-bodied audio level to prevent low volume issues
      const waveType = isRetro ? "square" : "sawtooth";

      for (let i = 0; i < chirpCount; i++) {
        const startTime = now + i * spacing;
        const endTime = startTime + duration;

        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();

        subOsc.type = waveType;
        subOsc.frequency.setValueAtTime(1200, startTime);
        subOsc.frequency.exponentialRampToValueAtTime(400, endTime);

        // Volume strictly controlled with max gain of 0.03 connected through sfxGain to avoid transients
        subGain.gain.setValueAtTime(maxVolume, startTime);
        subGain.gain.exponentialRampToValueAtTime(0.0001, endTime);

        subOsc.connect(subGain);
        subGain.connect(ctx.destination);

        subOsc.start(startTime);
        subOsc.stop(endTime);

        activeTtsVoices.push({
          nodes: [subOsc, subGain],
          endTime
        });
      }
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "tick") {
        // Short clear tick digest chime
        osc.type = "sine";
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        
        const endTime = now + 0.1;
        osc.start(now);
        osc.stop(endTime);

        activeTtsVoices.push({
          nodes: [osc, gain],
          endTime
        });
      } else if (type === "jump") {
        // Swoosh climbing frequency jump
        osc.type = "sine";
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(360, now + 0.3);
        gain.gain.setValueAtTime(0.229, now); // Amplified by 6% as requested (from 0.216)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.32);
        
        const endTime = now + 0.35;
        osc.start(now);
        osc.stop(endTime);

        activeTtsVoices.push({
          nodes: [osc, gain],
          endTime
        });
      } else if (type === "crash") {
        // Low rumble impact
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(30, now + 0.4);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        
        const endTime = now + 0.5;
        osc.start(now);
        osc.stop(endTime);

        activeTtsVoices.push({
          nodes: [osc, gain],
          endTime
        });
      }
    }
  } catch (err) {
    console.warn("Web Audio API not allowed yet, click required.", err);
  }
}

export function setSpeechEnabled(enabled: boolean) {
  speechEnabled = enabled;
}

export function isSpeechEnabled() {
  return speechEnabled;
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Control") {
      stopSpeaking();
    }
  });
}
