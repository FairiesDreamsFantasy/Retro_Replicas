/**
 * Rabbit Rider: Zion Garden - Pixel Renderer
 * Handles dynamic rendering of pixels via rows and columns.
 */

export type PixelColor = string; // hex or rgba
export type PixelGrid = PixelColor[][];

export class PixelRenderer {
  /**
   * Renders a grid of pixels to a canvas context.
   * @param ctx The canvas 2D context
   * @param grid The 2D array of colors
   * @param x Starting X position
   * @param y Starting Y position
   * @param pixelSize Size of each "pixel" in screen pixels
   */
  static render(
    ctx: CanvasRenderingContext2D,
    grid: PixelGrid,
    x: number,
    y: number,
    pixelSize: number = 4
  ) {
    grid.forEach((row, rowIndex) => {
      row.forEach((color, colIndex) => {
        if (color !== 'transparent' && color !== null) {
          ctx.fillStyle = color;
          ctx.fillRect(
            x + colIndex * pixelSize,
            y + rowIndex * pixelSize,
            pixelSize,
            pixelSize
          );
        }
      });
    });
  }

  /**
   * Creates a blank pixel grid.
   */
  static createGrid(rows: number, cols: number, defaultColor: PixelColor = 'transparent'): PixelGrid {
    return Array.from({ length: rows }, () => Array(cols).fill(defaultColor));
  }
}
