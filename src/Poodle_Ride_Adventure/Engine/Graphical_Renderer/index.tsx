/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useCallback } from 'react';
import { RendererConfig, DEFAULT_RENDERER_CONFIG, CameraTransform, DEFAULT_CAMERA_TRANSFORM, calculatePerspectiveScale } from './General';

export * from './General';

export interface GraphicalRendererProps {
  config?: Partial<RendererConfig>;
  camera?: Partial<CameraTransform>;
  onRenderTick?: (ctx: CanvasRenderingContext2D, width: number, height: number, timeMs: number) => void;
  className?: string;
}

export const GraphicalRenderer: React.FC<GraphicalRendererProps> = ({
  config = {},
  camera = {},
  onRenderTick,
  className = "w-full h-full block"
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mergedConfig: RendererConfig = { ...DEFAULT_RENDERER_CONFIG, ...config };
  const mergedCamera: CameraTransform = { ...DEFAULT_CAMERA_TRANSFORM, ...camera };

  const renderLoopRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());

  const drawFrame = useCallback((currentTime: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const delta = currentTime - lastTimeRef.current;
    lastTimeRef.current = currentTime;

    // Clear canvas with deep matte black/stone background
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, width, height);

    // Save context for camera transformations
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(mergedCamera.zoom, mergedCamera.zoom);
    ctx.rotate(mergedCamera.roll);

    // Render perspective grid & coordinate markers
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    const gridSize = 64;
    for (let x = -width; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x - (mergedCamera.x % gridSize), -height);
      ctx.lineTo(x - (mergedCamera.x % gridSize), height);
      ctx.stroke();
    }
    for (let y = -height; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(-width, y - (mergedCamera.y % gridSize));
      ctx.lineTo(width, y - (mergedCamera.y % gridSize));
      ctx.stroke();
    }

    // Execute custom render callback if provided
    if (onRenderTick) {
      ctx.restore();
      onRenderTick(ctx, width, height, currentTime);
    } else {
      ctx.restore();
    }

    renderLoopRef.current = requestAnimationFrame(drawFrame);
  }, [mergedConfig, mergedCamera, onRenderTick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth || mergedConfig.viewportWidth;
        canvas.height = parent.clientHeight || mergedConfig.viewportHeight;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    renderLoopRef.current = requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (renderLoopRef.current) {
        cancelAnimationFrame(renderLoopRef.current);
      }
    };
  }, [drawFrame, mergedConfig]);

  return (
    <div className="relative overflow-hidden bg-black rounded-xl border border-stone-800 shadow-2xl">
      <canvas ref={canvasRef} className={className} />
      <div className="absolute bottom-2 right-2 px-2 py-1 bg-stone-900/85 border border-stone-700/50 rounded text-[10px] font-mono text-pink-400 pointer-events-none">
        Graphical Renderer Engine active ({mergedConfig.viewportWidth}x{mergedConfig.viewportHeight})
      </div>
    </div>
  );
};

export default GraphicalRenderer;
