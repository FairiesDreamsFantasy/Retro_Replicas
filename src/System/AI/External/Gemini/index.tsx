import React, { useState, useEffect } from 'react';
import { Bot } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { geminiAIService, AIMeterMetrics } from './General';
import { SmartLevels } from "./Smart_Levels";
import { SmartLeaderboard } from "./Smart_Leaderboard";
import { SmartSky } from "./Smart_Sky";
import { SmartPathSurface } from "./Smart_Path_Surface";
import { SmartArenas } from "./Smart_Arenas";

export * from './General';
export * from "./Smart_Levels";
export * from "./Smart_Leaderboard";
export * from "./Smart_Sky";
export * from "./Smart_Path_Surface";
export * from "./Smart_Arenas";

export interface GeminiConfig {
  apiKey: string;
  strength: "Light" | "Medium" | "Heavy";
  cloudTTS: boolean;
  smartVisuals: boolean;
  smartMP3: boolean;
}

class GeminiManager {
  private ai: any = null;
  private config: GeminiConfig | null = null;
  private callCount: number = 0;
  private readonly MAX_QUOTA = 100;

  public async initialize(config: GeminiConfig): Promise<boolean> {
    try {
      this.config = config;
      this.ai = new GoogleGenAI({ 
        apiKey: config.apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      geminiAIService.setKey(config.apiKey);
      console.log("Gemini Subsystem: Scientific Refinement Initialized in System/AI/External/Gemini.");
      return true;
    } catch (error) {
      console.error("Gemini Initialization Failed:", error);
      return false;
    }
  }

  public updateFunctionManifest(functions: any[]) {
    if (!this.ai || !this.config) return;
    console.log("Gemini: Updating Scientific Function Manifest...");
  }

  public setSmartTTS(enabled: boolean) {
    if (this.config) this.config.cloudTTS = enabled;
    console.log(`Gemini Smart TTS: ${enabled ? "ENABLED" : "DISABLED"}`);
  }

  public setSmartMP3(enabled: boolean) {
    if (this.config) this.config.smartMP3 = enabled;
    console.log(`Gemini Smart MP3: ${enabled ? "ENABLED" : "DISABLED"}`);
  }

  public async resolveScientificReaction(context: {
    mooseName: string;
    monkeyName: string;
    environment: string;
    isOpossumEvent: boolean;
  }): Promise<number> {
    if (!this.ai || !this.config) {
      return Math.floor(Math.random() * 6);
    }

    try {
      console.log(`Gemini: Resolving scientific reaction for ${context.mooseName}...`);
      
      const prompt = `As a scientific AI game controller for "Opossum Ride Adventure", determine an unpredictable reaction for an opponent.
      Context: Moose "${context.mooseName}", Monkey "${context.monkeyName}", Environment "${context.environment}".
      Trigger: ${context.isOpossumEvent ? "Opossum Chatter Event" : "Proximity Hotspot"}.
      
      Respond ONLY with a single integer between 0 and 5:
      0: Agile Evasion (Monkey swings/leaps)
      1: Aggressive Bucking (Moose tosses rider)
      2: Furious Charge (Targeted aggression)
      3: Intimidating Display (Hackles up, head down)
      4: Territorial Dispute (Fighting another moose)
      5: Environmental Interaction (Echo reaction/Halt)`;

      const model = this.ai.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().trim();
      const reactionIndex = parseInt(text);

      if (isNaN(reactionIndex) || reactionIndex < 0 || reactionIndex > 5) {
        return Math.floor(Math.random() * 6);
      }

      return reactionIndex;
    } catch (error) {
      console.error("Gemini Reaction Resolution Failed:", error);
      return Math.floor(Math.random() * 6);
    }
  }

  public isReady(): boolean {
    return !!this.ai && (!!this.config?.apiKey || geminiAIService.isKeySet());
  }

  public getConfig(): GeminiConfig | null {
    return this.config;
  }

  public getClient(): any {
    this.incrementQuota();
    return this.ai;
  }

  private incrementQuota() {
    this.callCount++;
  }

  public getQuotaStatus(): { current: number; max: number; percent: number } {
    const current = Math.max(0, this.MAX_QUOTA - this.callCount);
    return {
      current,
      max: this.MAX_QUOTA,
      percent: (current / this.MAX_QUOTA) * 100
    };
  }

  public readonly Levels = SmartLevels;
  public readonly Leaderboard = SmartLeaderboard;
  public readonly Sky = SmartSky;
  public readonly PathSurface = SmartPathSurface;
  public readonly Arenas = SmartArenas;
}

export const GeminiSystem = new GeminiManager();

export const GeminiAIView: React.FC = () => {
  const [metrics, setMetrics] = useState<AIMeterMetrics>(geminiAIService.getMetrics());

  useEffect(() => {
    return geminiAIService.subscribe(setMetrics);
  }, []);

  return (
    <div className="bg-stone-900/60 border border-white/10 rounded-xl p-4 text-xs font-mono space-y-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-cyan-400 font-bold">
          <Bot className="w-4 h-4" />
          <span>Gemini External Intelligence Interface</span>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
          metrics.hasKey ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'bg-stone-800 text-stone-500'
        }`}>
          {metrics.hasKey ? 'CONNECTED' : 'UNINITIALIZED'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-stone-300">
        <div className="bg-black/40 p-2 rounded border border-white/5">
          <div className="text-[9px] text-stone-500 uppercase">Key Status</div>
          <div className="font-bold truncate">{metrics.apiKeyMasked}</div>
        </div>
        <div className="bg-black/40 p-2 rounded border border-white/5">
          <div className="text-[9px] text-stone-500 uppercase">Latency</div>
          <div className="font-bold">{metrics.lastLatencyMs > 0 ? `${metrics.lastLatencyMs} ms` : '—'}</div>
        </div>
        <div className="bg-black/40 p-2 rounded border border-white/5">
          <div className="text-[9px] text-stone-500 uppercase">Requests</div>
          <div className="font-bold">{metrics.requestCount}</div>
        </div>
        <div className="bg-black/40 p-2 rounded border border-white/5">
          <div className="text-[9px] text-stone-500 uppercase">Tokens Processed</div>
          <div className="font-bold">{metrics.totalTokensProcessed}</div>
        </div>
      </div>
    </div>
  );
};
