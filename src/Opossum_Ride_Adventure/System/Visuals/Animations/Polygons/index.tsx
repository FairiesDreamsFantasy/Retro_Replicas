import React from "react";

/**
 * Polygons Animation Module
 * Specialized in rendering and animating vector-based shapes, 
 * dynamic meshes, and faceted geometric objects.
 */
export interface Point {
  x: number;
  y: number;
}

export const PolygonSystem = {
  createRegularPolygon: (sides: number, radius: number, centerX: number, centerY: number): Point[] => {
    const points: Point[] = [];
    for (let i = 0; i < sides; i++) {
      const angle = (i * 2 * Math.PI) / sides;
      points.push({
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      });
    }
    return points;
  }
};

export const PolygonRenderer: React.FC<{
  points: Point[];
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}> = ({ points, fill = "transparent", stroke = "currentColor", strokeWidth = 1 }) => {
  const pathData = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(" ") + " Z"
    : "";

  return (
    <svg className="system-polygon-svg" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <path d={pathData} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
    </svg>
  );
};
