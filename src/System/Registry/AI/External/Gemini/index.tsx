import React from 'react';
import { Bot } from 'lucide-react';
import { GEMINI_AI_REGISTRY_MODULE } from './General';

export * from './General';

export const GeminiAIRegistryCard: React.FC = () => {
  return (
    <div className="bg-stone-900/60 border border-white/10 rounded-xl p-4 text-xs font-mono space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-white font-bold">
          <Bot className="w-4 h-4 text-cyan-400" />
          <span>{GEMINI_AI_REGISTRY_MODULE.name}</span>
        </div>
        <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded">
          {GEMINI_AI_REGISTRY_MODULE.version}
        </span>
      </div>
      <p className="text-stone-400">{GEMINI_AI_REGISTRY_MODULE.description}</p>
      <div className="text-[11px] text-stone-500">Default Model: <span className="text-stone-300">{GEMINI_AI_REGISTRY_MODULE.model}</span></div>
    </div>
  );
};
