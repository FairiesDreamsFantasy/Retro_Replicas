export * from '../Gemini/General';

export interface ExternalAIRegistryCatalog {
  providers: string[];
  totalConnected: number;
}

export const EXTERNAL_AI_CATALOG: ExternalAIRegistryCatalog = {
  providers: ['Gemini'],
  totalConnected: 1
};
