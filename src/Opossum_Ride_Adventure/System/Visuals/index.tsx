/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./Animations/3-D";
export * from "./Animations/2-D";
export * from "./Animations/Polygons";
export * from "./Animations/Dot_Matrix";
export * from "./Animations/Geometry";
export * from "./Animations/Hybrid_Mixer_Layers";
export * from "./Pixelations";
export * from "./Text";
export * from "./Grayscale";
export * from "./Colors";
export * from "./Resolution";
export * from "./HD";
export * from "./SD";

/**
 * Visual Display Configuration & Retro Filters System
 * Supports 2-D/3-D coordinate translation, polygon/wireframe styles,
 * pixelation rendering downsampling, and color palette post-processing.
 */

export type VisualPaletteType = "full-color" | "grayscale" | "phosphor-green" | "cyberpunk-amber";

export interface VisualStateSettings {
  is3D: boolean; // 3-D Perspective vs 2-D Top-Down Blueprint map
  pixelationBlockSize: number; // 1 = High Definition, 4 = Retro Pixelated, 8 = Extreme Blocky
  palette: VisualPaletteType;
  useWireframePolygons: boolean; // Draw filled polygons vs retro vector outlines
}

export class VisualRenderingFilterEngine {
  /**
   * Applies custom pixelation and palette color filtering directly on a CanvasRenderingContext2D
   */
  public applyPostFilters(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    settings: VisualStateSettings
  ) {
    if (settings.palette === "full-color" && settings.pixelationBlockSize <= 1) {
      return; // No processing needed
    }

    try {
      const imgData = ctx.getImageData(0, 0, width, height);
      const data = imgData.data;

      // 1. Optional Pixelation (Downsample block size)
      if (settings.pixelationBlockSize > 1) {
        const blockSize = settings.pixelationBlockSize;
        for (let y = 0; y < height; y += blockSize) {
          for (let x = 0; x < width; x += blockSize) {
            // Find starting index of block
            const idx = (y * width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];

            // Fill all pixels in block with first pixel's color
            for (let by = 0; by < blockSize && y + by < height; by++) {
              for (let bx = 0; bx < blockSize && x + bx < width; bx++) {
                const bIdx = ((y + by) * width + (x + bx)) * 4;
                data[bIdx] = r;
                data[bIdx + 1] = g;
                data[bIdx + 2] = b;
                data[bIdx + 3] = a;
              }
            }
          }
        }
      }

      // 2. Color Palette filters
      if (settings.palette !== "full-color") {
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // Compute grayscale luminance
          const gray = 0.299 * r + 0.587 * g + 0.114 * b;

          if (settings.palette === "grayscale") {
            data[i] = gray;
            data[i + 1] = gray;
            data[i + 2] = gray;
          } else if (settings.palette === "phosphor-green") {
            // Simulated monochrome CRT monitor
            data[i] = 0;
            data[i + 1] = gray * 1.1; // Bright green glow
            data[i + 2] = 0;
          } else if (settings.palette === "cyberpunk-amber") {
            // Amber CRT monitor palette
            data[i] = gray * 1.2;
            data[i + 1] = gray * 0.75;
            data[i + 2] = gray * 0.1;
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);

      // 3. Optional Overlay retro CRT scanlines or Grid
      if (settings.palette !== "full-color") {
        ctx.strokeStyle = "rgba(0, 0, 0, 0.12)";
        ctx.lineWidth = 1;
        for (let y = 0; y < height; y += 4) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }
    } catch (e) {
      console.warn("Post-rendering filters failed relative to browser security constraints", e);
    }
  }

  /**
   * Projects a 3-D virtual space coordinate [x, y, z] onto 2-D coordinates [px, py]
   */
  public project3D(
    wx: number, // world X (-6 left, 0 center, 6 right)
    wy: number, // world Y (0 is ground, height goes positive)
    wz: number, // world Z (distance ahead)
    cameraX: number,
    cameraY: number,
    cameraZ: number,
    focalLength: number,
    width: number,
    height: number,
    horizonY: number
  ) {
    const relZ = wz - cameraZ;
    if (relZ <= 0.5) {
      return { x: 0, y: 0, visible: false, scale: 0 };
    }

    const scale = focalLength / relZ;
    const px = width / 2 + (wx - cameraX) * scale;
    const py = horizonY + (cameraY - wy) * scale;

    return {
      x: px,
      y: py,
      visible: px >= -50 && px <= width + 50 && py >= -50 && py <= height + 50,
      scale
    };
  }
}
