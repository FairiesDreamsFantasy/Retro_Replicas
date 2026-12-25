import { ITTSEngine } from "./types";
import { NativeTTSEngine } from "./NativeTTSEngine";
import { GeminiTTSEngine } from "./GeminiTTSEngine";
import { WebSpeechTTSEngine } from "./WebSpeechTTSEngine";

/**
 * TTSManager manages multiple TTS engines and provides a unified interface.
 * It prioritizes the "onboard" engine to minimize network dependency.
 */
export class TTSManager implements ITTSEngine {
  private nativeEngine: NativeTTSEngine;
  private geminiEngine: GeminiTTSEngine | null = null;
  private webSpeechEngine: WebSpeechTTSEngine;
  private currentEngine: ITTSEngine;

  constructor(ctx: AudioContext, ttsGain: GainNode) {
    this.nativeEngine = new NativeTTSEngine();
    this.geminiEngine = new GeminiTTSEngine(ctx, ttsGain);
    this.webSpeechEngine = new WebSpeechTTSEngine();
    
    // Default to the "onboard" native engine
    this.currentEngine = this.nativeEngine;
  }

  isAvailable(): boolean {
    return this.nativeEngine.isAvailable() || this.webSpeechEngine.isAvailable();
  }

  /**
   * Switches to the specified engine.
   * @param type 'native' | 'gemini' | 'webspeech'
   */
  setEngine(type: 'native' | 'gemini' | 'webspeech') {
    if (type === 'gemini' && this.geminiEngine?.isAvailable()) {
      this.currentEngine = this.geminiEngine;
    } else if (type === 'webspeech' && this.webSpeechEngine.isAvailable()) {
      this.currentEngine = this.webSpeechEngine;
    } else {
      this.currentEngine = this.nativeEngine;
    }
  }

  async speak(text: string, language: string): Promise<void> {
    try {
      await this.currentEngine.speak(text, language);
    } catch (e) {
      const engineName = this.currentEngine.constructor.name;
      if (this.currentEngine !== this.nativeEngine) {
        console.warn(`TTS Engine ${engineName} failed, falling back to Native engine`, e);
        try {
          await this.nativeEngine.speak(text, language);
        } catch (fallbackError) {
          console.error("Native TTS engine also failed", fallbackError);
        }
      } else {
        console.error(`Native TTS engine failed`, e);
        // Try WebSpeech as a last resort (though likely to fail if Native failed)
        try {
          if (this.webSpeechEngine.isAvailable()) {
             await this.webSpeechEngine.speak(text, language);
          }
        } catch (wsError) {
          console.error("WebSpeech fallback also failed", wsError);
        }
      }
    }
  }

  stop(): void {
    this.nativeEngine.stop();
    this.geminiEngine?.stop();
    this.webSpeechEngine.stop();
  }
}
