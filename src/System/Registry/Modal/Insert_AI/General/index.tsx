export interface InsertAIModalRegistryInfo {
  id: string;
  name: string;
  version: string;
  path: string;
  supportedModels: string[];
  controls: string[];
}

export const INSERT_AI_MODAL_REGISTRY: InsertAIModalRegistryInfo = {
  id: 'reg_modal_insert_ai',
  name: 'Insert AI Diagnostics & Key Management Modal',
  version: 'v1.0.0',
  path: 'System/Modal/Insert_AI',
  supportedModels: ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.5-flash-preview-tts'],
  controls: ['Set', 'Clear', 'Test']
};
