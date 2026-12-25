import React from "react";

/**
 * Pixelations Module
 * Implements intentional resolution reduction and grid-snapping effects
 * for retro and low-fidelity artistic styles.
 */
export const PixelationSystem = {
  snapToGrid: (value: number, gridSize: number) => {
    return Math.floor(value / gridSize) * gridSize;
  }
};

export const PixelatedContainer: React.FC<{
  children: React.ReactNode;
  pixelSize?: number;
}> = ({ children, pixelSize = 4 }) => {
  // Uses CSS image-rendering to maintain sharp edges when scaled
  return (
    <div 
      className="system-pixelated-container"
      style={{ 
        imageRendering: "pixelated",
        overflow: "hidden"
      }}
    >
      {children}
    </div>
  );
};
