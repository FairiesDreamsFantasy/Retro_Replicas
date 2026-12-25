export interface GeminiAIRegistryModule {
  id: string;
  name: string;
  version: string;
  model: string;
  category: string;
  description: string;
}

export const GEMINI_AI_REGISTRY_MODULE: GeminiAIRegistryModule = {
  id: 'reg_ai_external_gemini',
  name: 'Gemini External Model Connector',
  version: 'v2.5.0',
  model: 'gemini-2.5-flash',
  category: 'External/Gemini',
  description: 'Connects to Gemini API for high-fidelity speech synthesis, spatial descriptions, and intelligence.'
};
