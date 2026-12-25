export * from '../Gemini/General';

export interface ExternalAIProviderConfig {
  providerId: 'gemini' | 'custom_external';
  name: string;
  endpoint: string;
  defaultModel: string;
  supportsTTS: boolean;
  supportsStreaming: boolean;
}

export const EXTERNAL_AI_PROVIDERS: ExternalAIProviderConfig[] = [
  {
    providerId: 'gemini',
    name: 'Google Gemini AI Engine',
    endpoint: 'https://generativelanguage.googleapis.com',
    defaultModel: 'gemini-2.5-flash',
    supportsTTS: true,
    supportsStreaming: true
  }
];
