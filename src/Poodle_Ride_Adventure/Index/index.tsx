import React from 'react';
import { POODLE_INDEX_MANIFEST, PoodleIndexManifestInfo } from './General';

export * from './General';

export const PoodleIndexCard: React.FC = () => {
  return (
    <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
      <div className="text-pink-400 font-bold mb-1">POODLE RIDE ADVENTURE MASTER INDEX</div>
      <div>Title: {POODLE_INDEX_MANIFEST.title}</div>
      <div>Version: {POODLE_INDEX_MANIFEST.version}</div>
      <div>Subsystems Count: {POODLE_INDEX_MANIFEST.subsystems.length}</div>
    </div>
  );
};
