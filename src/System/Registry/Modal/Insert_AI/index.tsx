import React from 'react';
import { Bot } from 'lucide-react';
import { INSERT_AI_MODAL_REGISTRY } from './General';

export * from './General';

export const InsertAIModalRegistryCard: React.FC = () => {
  return (
    <div className="bg-stone-900/60 border border-white/10 rounded-xl p-4 text-xs font-mono space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-white font-bold">
          <Bot className="w-4 h-4 text-cyan-400" />
          <span>{INSERT_AI_MODAL_REGISTRY.name}</span>
        </div>
        <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded">
          {INSERT_AI_MODAL_REGISTRY.version}
        </span>
      </div>
      <div className="text-stone-400">Controls: <span className="text-stone-200">{INSERT_AI_MODAL_REGISTRY.controls.join(', ')}</span></div>
      <div className="text-stone-400">Target Path: <span className="text-stone-200">{INSERT_AI_MODAL_REGISTRY.path}</span></div>
    </div>
  );
};
