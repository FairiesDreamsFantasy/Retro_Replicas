/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { SmartArenaConfig } from "../../System/External_AI/Gemini/Smart_Arenas";

/**
 * Visual wrapper for AI-generated arenas/places.
 * Maps high-level arena themes to visual components.
 */
export const AIGeneratedPlace: React.FC<{ arena: SmartArenaConfig }> = ({ arena }) => {
  return (
    <div id={`ai-arena-${arena.id}`} className="absolute inset-0 z-0">
      {/* Decorative Arena Elements based on theme */}
      <div className="absolute top-10 right-10 text-right opacity-20 font-serif italic text-4xl">
        {arena.theme}
      </div>
      
      {/* Hotspots visualizers (debug/scientific view) */}
      {arena.hotspots.map((spot, i) => (
        <div 
          key={i}
          className="absolute w-8 h-8 rounded-full border-2 border-dashed border-white/30 flex items-center justify-center text-[8px] font-mono text-white/50"
          style={{ left: spot.x, top: spot.y }}
        >
          {spot.type.charAt(0).toUpperCase()}
        </div>
      ))}
    </div>
  );
};
