import { GoogleGenAI, Modality } from "@google/genai";
import { ITTSEngine } from "./types";

/**
 * GeminiTTSEngine uses the cloud-based Gemini API for high-quality speech.
 * This is "network-dependent" but provides superior quality.
 */
export class GeminiTTSEngine implements ITTSEngine {
  private ai: GoogleGenAI;
  private ctx: AudioContext;
  private ttsGain: GainNode;

  constructor(ctx: AudioContext, ttsGain: GainNode) {
    this.ctx = ctx;
    this.ttsGain = ttsGain;
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    } else {
      // @ts-ignore
      this.ai = null;
    }
  }

  isAvailable(): boolean {
    return !!process.env.GEMINI_API_KEY;
  }

  async speak(text: string, language: string): Promise<void> {
    if (!this.isAvailable()) {
      throw new Error("Gemini API key not found");
    }

    let accentPrompt = "";
    let voiceName = "Kore"; // Default female voice

    if (language.includes("Japanese")) {
      accentPrompt = "with a Japanese accent (English JP)";
    } else if (language.includes("Rastafarian")) {
      accentPrompt = "with a Rastafarian accent";
    } else {
      accentPrompt = "with a US accent";
    }

    const response = await this.ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say in a friendly, descriptive female voice ${accentPrompt}: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const audioData = Uint8Array.from(atob(base64Audio), c => c.charCodeAt(0)).buffer;
      const buffer = await this.ctx.decodeAudioData(audioData);
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(this.ttsGain);
      source.start();
      
      // Wait for audio to finish
      return new Promise((resolve) => {
        source.onended = () => resolve();
      });
    } else {
      throw new Error("No audio data in response");
    }
  }

  stop(): void {
    // Gemini speech is played via AudioContext, stopping it requires tracking the source.
    // For now, we'll let it finish or duck it.
  }
}
