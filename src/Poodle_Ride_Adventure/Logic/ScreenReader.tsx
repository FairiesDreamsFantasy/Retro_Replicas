import React, { memo } from 'react';

interface ScreenReaderProps {
  text: string;
}

/**
 * A lightweight screen reader component that uses ARIA live regions.
 * Memoized to prevent unnecessary re-renders.
 */
export const ScreenReader = memo(({ text }: ScreenReaderProps) => {
  return (
    <div 
      style={{
        position: 'absolute',
        width: '1px',
        height: '1px',
        padding: '0',
        margin: '-1px',
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        whiteSpace: 'nowrap',
        border: '0',
      }}
      role="status" 
      aria-live="polite" 
      aria-atomic="true"
    >
      {text}
    </div>
  );
});

ScreenReader.displayName = 'ScreenReader';
