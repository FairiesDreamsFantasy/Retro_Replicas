import React from "react";

/**
 * 2-D Animation Module
 * Manages sprite-based animations, flat translations, and parallax background 
 * layer positioning.
 */
export const TwoDAnimationSystem = {
  calculateParallax: (offset: number, speed: number) => {
    return offset * speed;
  },
  
  lerp: (start: number, end: number, t: number) => {
    return start * (1 - t) + end * t;
  }
};

export const TwoDLayer: React.FC<{ 
  children: React.ReactNode;
  x?: number;
  y?: number;
  opacity?: number;
}> = ({ children, x = 0, y = 0, opacity = 1 }) => {
  return (
    <div 
      className="system-2d-layer" 
      style={{ 
        transform: `translate(${x}px, ${y}px)`,
        opacity 
      }}
    >
      {children}
    </div>
  );
};
