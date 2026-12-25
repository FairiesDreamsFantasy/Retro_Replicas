export * from '../External/General';

export interface AISubsystemMetadata {
  engineType: 'Hybrid' | 'External' | 'ClientSpeech';
  clientTTSPriority: boolean;
  activeProvider: string;
}

export const AI_SUBSYSTEM_META: AISubsystemMetadata = {
  engineType: 'Hybrid',
  clientTTSPriority: true,
  activeProvider: 'gemini'
};
