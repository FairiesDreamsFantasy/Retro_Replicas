import { GoogleGenAI } from '@google/genai';
import { systemIndexedDB, STORE_SETTINGS } from '../../../../Local_Storage/Indexed_DB/General';

export interface AIMeterMetrics {
  apiKeyMasked: string;
  hasKey: boolean;
  requestCount: number;
  totalTokensProcessed: number;
  lastLatencyMs: number;
  characterThroughput: number;
  bufferHealthPct: number;
  lastStatus: 'IDLE' | 'TESTING' | 'VERIFIED' | 'ERROR' | 'CLEARED';
  lastStatusMessage: string;
  timestamp: number;
}

const STORAGE_KEY_GEMINI_USER_KEY = 'user_custom_gemini_api_key';

class GeminiAIService {
  private activeKey: string = '';
  private metrics: AIMeterMetrics = {
    apiKeyMasked: 'NONE',
    hasKey: false,
    requestCount: 0,
    totalTokensProcessed: 0,
    lastLatencyMs: 0,
    characterThroughput: 0,
    bufferHealthPct: 100,
    lastStatus: 'IDLE',
    lastStatusMessage: 'Awaiting operator input.',
    timestamp: Date.now()
  };

  private listeners: Set<(metrics: AIMeterMetrics) => void> = new Set();

  constructor() {
    this.loadPersistedKey();
  }

  private async loadPersistedKey() {
    try {
      let saved = '';
      if (typeof window !== 'undefined') {
        saved = localStorage.getItem(STORAGE_KEY_GEMINI_USER_KEY) || '';
        if (!saved) {
          saved = await systemIndexedDB.getItem<string>(STORE_SETTINGS, STORAGE_KEY_GEMINI_USER_KEY) || '';
        }
      }
      if (saved) {
        this.setKey(saved, false);
      }
    } catch {
      // ignore
    }
  }

  getKey(): string {
    return this.activeKey || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY || '' : '');
  }

  isKeySet(): boolean {
    return !!this.getKey();
  }

  getMetrics(): AIMeterMetrics {
    return { ...this.metrics };
  }

  subscribe(listener: (metrics: AIMeterMetrics) => void): () => void {
    this.listeners.add(listener);
    listener(this.getMetrics());
    return () => this.listeners.delete(listener);
  }

  private notify() {
    const data = this.getMetrics();
    this.listeners.forEach(cb => cb(data));
  }

  setKey(key: string, persist = true) {
    const trimmed = key.trim();
    this.activeKey = trimmed;
    const hasKey = trimmed.length > 0;
    
    if (persist && typeof window !== 'undefined') {
      if (hasKey) {
        localStorage.setItem(STORAGE_KEY_GEMINI_USER_KEY, trimmed);
        systemIndexedDB.setItem(STORE_SETTINGS, STORAGE_KEY_GEMINI_USER_KEY, trimmed).catch(() => {});
      } else {
        localStorage.removeItem(STORAGE_KEY_GEMINI_USER_KEY);
        systemIndexedDB.removeItem(STORE_SETTINGS, STORAGE_KEY_GEMINI_USER_KEY).catch(() => {});
      }
    }

    const masked = hasKey 
      ? `${trimmed.substring(0, 4)}••••••••${trimmed.substring(trimmed.length - 4)}` 
      : 'NONE';

    this.metrics = {
      ...this.metrics,
      hasKey,
      apiKeyMasked: masked,
      lastStatus: hasKey ? 'VERIFIED' : 'CLEARED',
      lastStatusMessage: hasKey ? `Key installed (${trimmed.length} chars). Ready.` : 'Key cleared.',
      timestamp: Date.now()
    };

    this.notify();
  }

  clearKey() {
    this.setKey('', true);
  }

  async testKey(keyToTest?: string): Promise<{ success: boolean; latency: number; message: string }> {
    const key = (keyToTest || this.getKey()).trim();
    if (!key) {
      this.metrics = {
        ...this.metrics,
        lastStatus: 'ERROR',
        lastStatusMessage: 'Cannot test: API key field is empty.',
        timestamp: Date.now()
      };
      this.notify();
      return { success: false, latency: 0, message: 'API key is required.' };
    }

    const startTime = performance.now();
    this.metrics = {
      ...this.metrics,
      lastStatus: 'TESTING',
      lastStatusMessage: 'Transmitting diagnostic ping to Gemini API...',
      timestamp: Date.now()
    };
    this.notify();

    try {
      const ai = new GoogleGenAI({ apiKey: key });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'Ping: Return the single word "VERIFIED".'
      });

      const elapsed = Math.round(performance.now() - startTime);
      const text = response.text || '';
      const chars = text.length;
      const approxTokens = Math.max(1, Math.round(chars / 4));

      this.metrics = {
        ...this.metrics,
        hasKey: true,
        apiKeyMasked: `${key.substring(0, 4)}••••••••${key.substring(key.length - 4)}`,
        requestCount: this.metrics.requestCount + 1,
        totalTokensProcessed: this.metrics.totalTokensProcessed + approxTokens,
        lastLatencyMs: elapsed,
        characterThroughput: chars,
        bufferHealthPct: 100,
        lastStatus: 'VERIFIED',
        lastStatusMessage: `Verified in ${elapsed}ms. Response: "${text.trim()}"`,
        timestamp: Date.now()
      };
      this.notify();

      return {
        success: true,
        latency: elapsed,
        message: `Key certified active. Latency: ${elapsed}ms`
      };
    } catch (err: any) {
      const elapsed = Math.round(performance.now() - startTime);
      const errDetail = err?.message || String(err);
      this.metrics = {
        ...this.metrics,
        lastLatencyMs: elapsed,
        lastStatus: 'ERROR',
        lastStatusMessage: `Verification failed (${elapsed}ms): ${errDetail.slice(0, 80)}`,
        timestamp: Date.now()
      };
      this.notify();

      return {
        success: false,
        latency: elapsed,
        message: `Test failed: ${errDetail}`
      };
    }
  }
}

export const geminiAIService = new GeminiAIService();
