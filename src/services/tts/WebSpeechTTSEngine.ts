import { ITTSEngine } from "./types";

/**
 * WebSpeechTTSEngine is a wrapper around the browser's SpeechSynthesis API.
 * It provides a fallback if other engines are unavailable.
 */
export class WebSpeechTTSEngine implements ITTSEngine {
  private synth: SpeechSynthesis;

  constructor() {
    this.synth = window.speechSynthesis;
  }

  isAvailable(): boolean {
    return !!this.synth;
  }

  async speak(text: string, language: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.isAvailable()) {
        reject(new Error("Web Speech API not available"));
        return;
      }

      this.stop();

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Simple language mapping
      switch (language) {
        case 'Japanese': utterance.lang = 'ja-JP'; break;
        case 'En_Rastafari': utterance.lang = 'en-GB'; break;
        default: utterance.lang = 'en-US'; break;
      }

      utterance.onend = () => resolve();
      utterance.onerror = (e) => reject(e);

      this.synth.speak(utterance);
    });
  }

  stop(): void {
    if (this.isAvailable()) {
      this.synth.cancel();
    }
  }
}
