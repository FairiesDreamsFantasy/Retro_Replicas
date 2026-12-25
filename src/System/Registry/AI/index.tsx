import React from 'react';
import { Bot } from 'lucide-react';
import { ExternalAIRegistryView } from './External';

export * from './General';
export * from './External';

export const AIRegistryView: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-white/10">
        <Bot className="w-5 h-5 text-cyan-400" />
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
          Registry: AI & Intelligence Modules
        </h3>
      </div>
      <ExternalAIRegistryView />
    </div>
  );
};
