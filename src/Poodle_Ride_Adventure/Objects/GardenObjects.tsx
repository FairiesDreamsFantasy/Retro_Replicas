import React from 'react';

export const drawTable = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) => {
  ctx.save();
  ctx.fillStyle = '#4b2e19';
  ctx.fillRect(x, y - 15 * scale, 40 * scale, 10 * scale);
  // Legs
  ctx.fillRect(x + 2 * scale, y - 5 * scale, 2 * scale, 5 * scale);
  ctx.fillRect(x + 36 * scale, y - 5 * scale, 2 * scale, 5 * scale);
  ctx.restore();
};

export const drawGoat = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) => {
  ctx.save();
  ctx.fillStyle = '#ffff00'; // Yellow goat
  ctx.fillRect(x, y - 30 * scale, 40 * scale, 20 * scale); // Body
  ctx.fillRect(x + 30 * scale, y - 45 * scale, 15 * scale, 15 * scale); // Head
  
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2 * scale;
  ctx.beginPath(); // Horns
  ctx.moveTo(x + 35 * scale, y - 45 * scale);
  ctx.lineTo(x + 30 * scale, y - 60 * scale);
  ctx.stroke();
  
  // Legs
  ctx.fillStyle = '#cccc00';
  ctx.fillRect(x + 5 * scale, y - 10 * scale, 5 * scale, 10 * scale);
  ctx.fillRect(x + 30 * scale, y - 10 * scale, 5 * scale, 10 * scale);
  ctx.restore();
};

export const drawBench = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) => {
  ctx.save();
  ctx.fillStyle = '#4b2e19';
  ctx.fillRect(x, y - 15 * scale, 60 * scale, 10 * scale);
  // Legs
  ctx.fillRect(x + 5 * scale, y - 5 * scale, 4 * scale, 5 * scale);
  ctx.fillRect(x + 51 * scale, y - 5 * scale, 4 * scale, 5 * scale);
  ctx.restore();
};

export const drawGirlRidingOpossum = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) => {
  ctx.save();
  // Opossum body
  ctx.fillStyle = '#888888';
  ctx.beginPath();
  ctx.ellipse(x, y - 15 * scale, Math.max(0, 25 * scale), Math.max(0, 15 * scale), 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Girl
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y - 35 * scale, Math.max(0, 10 * scale), 0, Math.PI * 2);
  ctx.fill();
  
  // Blue onesie
  ctx.fillStyle = '#0000ff';
  ctx.fillRect(x - 8 * scale, y - 25 * scale, 16 * scale, 15 * scale);
  ctx.restore();
};

export const drawFence = (ctx: CanvasRenderingContext2D, y: number, height: number, width: number, isNight: boolean) => {
  ctx.save();
  ctx.fillStyle = isNight ? '#222222' : '#555555';
  ctx.fillRect(0, y - height, width, height);
  
  // Fence posts
  ctx.strokeStyle = isNight ? '#111111' : '#333333';
  ctx.lineWidth = 2;
  for (let i = 0; i < width; i += 40) {
    ctx.beginPath();
    ctx.moveTo(i, y);
    ctx.lineTo(i, y - height);
    ctx.stroke();
  }
  ctx.restore();
};

export const drawSouthBarrier = (ctx: CanvasRenderingContext2D, y: number, height: number, width: number, isNight: boolean) => {
  ctx.save();
  ctx.fillStyle = isNight ? '#1a1a1a' : '#333333';
  ctx.fillRect(0, y - height, width, height);
  
  // Texture/Lines
  ctx.strokeStyle = isNight ? '#000000' : '#222222';
  ctx.lineWidth = 1;
  for (let i = 0; i < height; i += 20) {
    ctx.beginPath();
    ctx.moveTo(0, y - i);
    ctx.lineTo(width, y - i);
    ctx.stroke();
  }
  ctx.restore();
};

export const drawSubwayTrain = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, width: number) => {
  ctx.save();
  ctx.translate(x, y);
  const carWidth = 300 * scale;
  const carHeight = 60 * scale;
  
  for (let i = 0; i < 4; i++) {
    const cx = i * (carWidth + 10 * scale);
    // Car Body
    ctx.fillStyle = '#880000'; // Upper red
    ctx.fillRect(cx, 0, carWidth, carHeight * 0.3);
    ctx.fillStyle = '#ffd700'; // Middle gold
    ctx.fillRect(cx, carHeight * 0.3, carWidth, carHeight * 0.1);
    ctx.fillStyle = '#006400'; // Lower green
    ctx.fillRect(cx, carHeight * 0.4, carWidth, carHeight * 0.6);
    
    // Solar Panels on top
    ctx.fillStyle = '#222222';
    ctx.fillRect(cx + 10 * scale, -5 * scale, carWidth - 20 * scale, 5 * scale);
    
    // Doors (NTT style)
    ctx.fillStyle = '#444444';
    ctx.fillRect(cx + 50 * scale, carHeight * 0.2, 40 * scale, carHeight * 0.7);
    ctx.fillRect(cx + 210 * scale, carHeight * 0.2, 40 * scale, carHeight * 0.7);
    
    // Windows & Passengers
    ctx.fillStyle = '#111111';
    ctx.fillRect(cx + 100 * scale, carHeight * 0.2, 100 * scale, carHeight * 0.4);
    
    // Line Number (Line 7)
    ctx.fillStyle = '#ffffff';
    ctx.font = `${10 * scale}px sans-serif`;
    ctx.fillText("Line 7", cx + 5 * scale, carHeight * 0.5);
  }
  ctx.restore();
};

export const drawRailwayTracks = (ctx: CanvasRenderingContext2D, y: number, scale: number, width: number) => {
  ctx.save();
  ctx.strokeStyle = '#555555';
  ctx.lineWidth = 2 * scale;
  for (let i = -10; i < 20; i++) {
    const tx = i * (width / 10);
    ctx.beginPath();
    ctx.moveTo(tx, y);
    ctx.lineTo(tx, y + 20 * scale);
    ctx.stroke();
  }
  ctx.restore();
};

export const drawDoors = (
  ctx: CanvasRenderingContext2D, 
  isNorth: boolean, 
  z: number, 
  GAME_WIDTH: number, 
  GAME_HEIGHT: number,
  horizon: number
) => {
  if (z <= 0) return;

  const scale = 20 / (z + 5); 
  const doorWidth = 800 * scale;
  const doorHeight = 550 * scale;
  const centerX = GAME_WIDTH / 2;
  const floorY = horizon + (1 / (z + 0.1)) * 500;
  const actualDoorY = floorY - doorHeight;

  ctx.save();
  
  // Brass Frame
  ctx.strokeStyle = '#d4af37'; // Metallic Brass
  ctx.lineWidth = 12 * scale;
  
  // Rainbow Glass Gradient
  const gradient = ctx.createLinearGradient(centerX - doorWidth/2, 0, centerX + doorWidth/2, 0);
  gradient.addColorStop(0, '#ff0000');
  gradient.addColorStop(0.16, '#ff7f00');
  gradient.addColorStop(0.33, '#ffff00');
  gradient.addColorStop(0.5, '#00ff00');
  gradient.addColorStop(0.66, '#0000ff');
  gradient.addColorStop(0.83, '#4b0082');
  gradient.addColorStop(1, '#9400d3');
  
  ctx.fillStyle = gradient;
  ctx.globalAlpha = 0.4;

  if (isNorth) {
    // Shut North Doors (Centered)
    ctx.fillRect(centerX - doorWidth/2, actualDoorY, doorWidth, doorHeight);
    ctx.strokeRect(centerX - doorWidth/2, actualDoorY, doorWidth, doorHeight);
    // Middle line (Double door split)
    ctx.beginPath();
    ctx.moveTo(centerX, actualDoorY);
    ctx.lineTo(centerX, floorY);
    ctx.stroke();
    
    // Decorative metal cross-bars
    ctx.lineWidth = 4 * scale;
    ctx.strokeRect(centerX - doorWidth/2 + 20*scale, actualDoorY + 20*scale, doorWidth - 40*scale, doorHeight - 40*scale);
  } else {
    // Open South Doors
    const openOffset = doorWidth * 0.4;
    // Left door
    ctx.fillRect(centerX - doorWidth/2 - openOffset, actualDoorY, doorWidth/2, doorHeight);
    ctx.strokeRect(centerX - doorWidth/2 - openOffset, actualDoorY, doorWidth/2, doorHeight);
    // Right door
    ctx.fillRect(centerX + doorWidth/2 + openOffset - doorWidth/2, actualDoorY, doorWidth/2, doorHeight);
    ctx.strokeRect(centerX + doorWidth/2 + openOffset - doorWidth/2, actualDoorY, doorWidth/2, doorHeight);
  }

  ctx.restore();
};

export const drawPoodlePOV = (
  ctx: CanvasRenderingContext2D, 
  GAME_WIDTH: number, 
  GAME_HEIGHT: number, 
  isJumping: boolean, 
  isLeaning: boolean,
  isGraspingCollar: boolean
) => {
  ctx.save();
  const centerX = GAME_WIDTH / 2;
  const centerY = GAME_HEIGHT - 100 + (isJumping ? -50 : 0) + (isLeaning ? 50 : 0);

  // Poodle Head
  ctx.fillStyle = '#ffffff';
  // Neck
  ctx.fillRect(centerX - 30, centerY - 150, 60, 100);
  // Head
  ctx.beginPath();
  ctx.arc(centerX, centerY - 180, 50, 0, Math.PI * 2);
  ctx.fill();
  
  // Long hair
  ctx.fillStyle = '#f0f0f0';
  ctx.beginPath();
  ctx.moveTo(centerX - 50, centerY - 200);
  ctx.lineTo(centerX - 70, centerY - 150);
  ctx.lineTo(centerX - 50, centerY - 100);
  ctx.lineTo(centerX - 30, centerY - 150);
  ctx.closePath();
  ctx.fill();
  
  ctx.beginPath();
  ctx.moveTo(centerX + 50, centerY - 200);
  ctx.lineTo(centerX + 70, centerY - 150);
  ctx.lineTo(centerX + 50, centerY - 100);
  ctx.lineTo(centerX + 30, centerY - 150);
  ctx.closePath();
  ctx.fill();

  // Tiara
  ctx.fillStyle = '#ff69b4';
  ctx.beginPath();
  ctx.moveTo(centerX - 30, centerY - 220);
  ctx.lineTo(centerX, centerY - 250);
  ctx.lineTo(centerX + 30, centerY - 220);
  ctx.fill();
  // Heart gem
  ctx.fillStyle = '#ff0000';
  ctx.beginPath();
  ctx.arc(centerX, centerY - 230, 5, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#0000ff';
  ctx.beginPath();
  ctx.arc(centerX - 15, centerY - 190, 5, 0, Math.PI * 2);
  ctx.arc(centerX + 15, centerY - 190, 5, 0, Math.PI * 2);
  ctx.fill();

  // Pink button nose
  ctx.fillStyle = '#ffb6c1';
  ctx.beginPath();
  ctx.ellipse(centerX, centerY - 175, 8, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pink Collar with white diamonds
  ctx.fillStyle = '#ff69b4';
  ctx.fillRect(centerX - 35, centerY - 100, 70, 20);
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(centerX - 25 + i * 20, centerY - 90);
    ctx.lineTo(centerX - 20 + i * 20, centerY - 95);
    ctx.lineTo(centerX - 15 + i * 20, centerY - 90);
    ctx.lineTo(centerX - 20 + i * 20, centerY - 85);
    ctx.closePath();
    ctx.fill();
  }

  // Rider (Hands/Arms in POV)
  ctx.fillStyle = '#3b2219'; // Black character skin tone
  
  // Grasping collar logic
  const handY = isGraspingCollar ? centerY - 100 : centerY + 50;
  ctx.fillRect(centerX - 100, handY, 40, 100);
  ctx.fillRect(centerX + 60, handY, 40, 100);
  
  // Blue onesie sleeves
  ctx.fillStyle = '#0000ff';
  ctx.fillRect(centerX - 110, handY + 50, 60, 150);
  ctx.fillRect(centerX + 50, handY + 50, 60, 150);

  ctx.restore();
};
