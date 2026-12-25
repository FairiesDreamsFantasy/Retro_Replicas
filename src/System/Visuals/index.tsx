import React from 'react';
export * from './General';
export * from './Animations';
export * from './Engine';
export * from './Resolution';

export interface VisualsFrameContainerProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
}

export const VisualsFrameContainer: React.FC<VisualsFrameContainerProps> = ({
  children,
  width = 640,
  height = 480
}) => {
  return (
    <div 
      className="relative rounded-2xl overflow-hidden border-2 border-pink-900/40 bg-black shadow-2xl"
      style={{ maxWidth: `${width}px`, aspectRatio: `${width}/${height}` }}
    >
      {children}
    </div>
  );
};
