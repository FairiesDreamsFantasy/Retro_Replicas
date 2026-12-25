import React from 'react';
import { POODLE_TIARA_INFO, renderPoodleTiara } from './General';

export * from './General';

export const PoodleTiaraCard: React.FC = () => (
  <div className="text-xs font-mono text-pink-300">Tiara: {POODLE_TIARA_INFO.color} ({POODLE_TIARA_INFO.gemShape} gem)</div>
);
