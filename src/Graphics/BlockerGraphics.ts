/**
 * BlockerGraphics.ts
 * Custom drawing functions for the Windows Blocker screen.
 */

export const drawPinkOpossum = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Body (Pink)
  ctx.fillStyle = '#FFB6C1';
  ctx.beginPath();
  ctx.ellipse(0, 0, 40, 60, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.beginPath();
  ctx.ellipse(0, -50, 30, 30, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cinderella Gown (Blue-ish White)
  ctx.fillStyle = '#F0F8FF';
  ctx.beginPath();
  ctx.moveTo(-45, 20);
  ctx.bezierCurveTo(-60, 80, 60, 80, 45, 20);
  ctx.closePath();
  ctx.fill();

  // Blue Apron
  ctx.fillStyle = '#87CEEB';
  ctx.fillRect(-20, 10, 40, 30);

  // Tiara (Gold)
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.moveTo(-15, -75);
  ctx.lineTo(0, -90);
  ctx.lineTo(15, -75);
  ctx.closePath();
  ctx.fill();

  // Gem (Diamond)
  ctx.fillStyle = '#00FFFF';
  ctx.beginPath();
  ctx.moveTo(0, -85);
  ctx.lineTo(5, -80);
  ctx.lineTo(0, -75);
  ctx.lineTo(-5, -80);
  ctx.closePath();
  ctx.fill();

  // Nose (Pink)
  ctx.fillStyle = '#FF69B4';
  ctx.beginPath();
  ctx.arc(0, -45, 5, 0, Math.PI * 2);
  ctx.fill();

  // Eyes (Blue)
  ctx.fillStyle = '#0000FF';
  ctx.beginPath();
  ctx.arc(-10, -55, 3, 0, Math.PI * 2);
  ctx.arc(10, -55, 3, 0, Math.PI * 2);
  ctx.fill();

  // Card
  ctx.fillStyle = '#020202';
  ctx.fillRect(20, -20, 40, 25);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1;
  ctx.strokeRect(20, -20, 40, 25);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 4px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Fairies Dreams', 40, -12);
  ctx.fillText('& Fantasy', 40, -6);

  ctx.restore();
};

export const drawBlackGirl = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Skin (Peach/Brown)
  ctx.fillStyle = '#8B4513';
  ctx.beginPath();
  ctx.ellipse(0, -50, 25, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pink Gown
  ctx.fillStyle = '#FFC0CB';
  ctx.beginPath();
  ctx.moveTo(-40, 10);
  ctx.bezierCurveTo(-50, 70, 50, 70, 40, 10);
  ctx.closePath();
  ctx.fill();

  // Tiara (Silver)
  ctx.fillStyle = '#C0C0C0';
  ctx.beginPath();
  ctx.moveTo(-12, -72);
  ctx.lineTo(0, -85);
  ctx.lineTo(12, -72);
  ctx.closePath();
  ctx.fill();

  // Linux Handheld
  ctx.fillStyle = '#333333';
  ctx.fillRect(15, -10, 30, 20);
  ctx.fillStyle = '#00FF00';
  ctx.fillRect(18, -7, 24, 14);
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 3px sans-serif';
  ctx.fillText('Switch to', 30, -2);
  ctx.fillText('Linux!', 30, 3);

  ctx.restore();
};

export const drawWhiteMouse = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Fur (White)
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(0, 0, 35, 55, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.beginPath();
  ctx.ellipse(0, -45, 25, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.fillStyle = '#FFC0CB';
  ctx.beginPath();
  ctx.ellipse(-20, -60, 10, 15, -0.5, 0, Math.PI * 2);
  ctx.ellipse(20, -60, 10, 15, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-20, -60, 7, 12, -0.5, 0, Math.PI * 2);
  ctx.ellipse(20, -60, 7, 12, 0.5, 0, Math.PI * 2);
  ctx.fill();

  // Gown
  ctx.fillStyle = '#F5F5F5';
  ctx.beginPath();
  ctx.moveTo(-40, 15);
  ctx.bezierCurveTo(-50, 75, 50, 75, 40, 15);
  ctx.closePath();
  ctx.fill();

  // Pink Apron with Flowers
  ctx.fillStyle = '#FFB6C1';
  ctx.fillRect(-15, 10, 30, 25);
  ctx.fillStyle = '#FF0000';
  ctx.beginPath();
  ctx.arc(-5, 15, 2, 0, Math.PI * 2);
  ctx.arc(5, 25, 2, 0, Math.PI * 2);
  ctx.fill();

  // Green Boots
  ctx.fillStyle = '#008000';
  ctx.fillRect(-20, 55, 15, 10);
  ctx.fillRect(5, 55, 15, 10);

  // Cart
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(30, 20, 60, 40);
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(45, 65, 8, 0, Math.PI * 2);
  ctx.arc(75, 65, 8, 0, Math.PI * 2);
  ctx.fill();

  // Windows PCs (Bottom)
  ctx.fillStyle = '#CCCCCC';
  ctx.fillRect(35, 45, 15, 10);
  ctx.fillStyle = '#0000FF';
  ctx.fillRect(37, 47, 11, 6);

  // Linux PCs (Top)
  ctx.fillStyle = '#333333';
  ctx.fillRect(35, 25, 15, 10);
  ctx.fillStyle = '#FFFF00';
  ctx.fillRect(37, 27, 11, 6);

  ctx.restore();
};

export const drawBlackManOnPoodle = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Poodle (White)
  ctx.fillStyle = '#FFFFFF';
  // Legs
  ctx.fillRect(-20, 20, 5, 40);
  ctx.fillRect(15, 20, 5, 40);
  // Body
  ctx.beginPath();
  ctx.ellipse(0, 0, 40, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head
  ctx.beginPath();
  ctx.ellipse(30, -30, 20, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Tail
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-35, -10);
  ctx.lineTo(-50, -30);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-50, -30, 8, 0, Math.PI * 2);
  ctx.fill();

  // Red Collar
  ctx.fillStyle = '#FF0000';
  ctx.fillRect(15, -20, 20, 5);

  // Man (Black)
  ctx.fillStyle = '#3D2B1F';
  ctx.beginPath();
  ctx.ellipse(0, -35, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -65, 12, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // FreeDOS Computer
  ctx.fillStyle = '#D3D3D3';
  ctx.fillRect(60, 0, 40, 30);
  ctx.fillStyle = '#000000';
  ctx.fillRect(65, 5, 30, 20);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 4px monospace';
  ctx.fillText('C:\\>FreeDOS', 68, 15);

  // Foxes
  ctx.fillStyle = '#FF4500';
  // Fox 1
  ctx.beginPath();
  ctx.ellipse(70, 40, 8, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Fox 2
  ctx.beginPath();
  ctx.ellipse(90, 40, 8, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

export const drawFemaleWhitePoodle = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1, frame: number = 0) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const bounce = Math.sin(frame * 0.1) * 5;

  // Poodle (White)
  ctx.fillStyle = '#FFFFFF';
  
  // Legs with bounce
  const legOffset = Math.sin(frame * 0.2) * 10;
  ctx.fillRect(-20, 20 + legOffset, 8, 40 - legOffset);
  ctx.fillRect(15, 20 - legOffset, 8, 40 + legOffset);
  
  // Body
  ctx.beginPath();
  ctx.ellipse(0, bounce, 50, 35, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Head
  ctx.beginPath();
  ctx.ellipse(40, -40 + bounce, 25, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Fluffy Ears
  ctx.beginPath();
  ctx.ellipse(30, -40 + bounce, 15, 25, 0.2, 0, Math.PI * 2);
  ctx.ellipse(50, -40 + bounce, 15, 25, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Tail
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-45, -10 + bounce);
  ctx.lineTo(-65, -40 + bounce);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-65, -40 + bounce, 12, 0, Math.PI * 2);
  ctx.fill();

  // Pink Bow (Female)
  ctx.fillStyle = '#FF69B4';
  ctx.beginPath();
  ctx.arc(40, -65 + bounce, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(30, -70 + bounce, 20, 10);

  // Player (Riding)
  ctx.fillStyle = '#3D2B1F';
  ctx.beginPath();
  ctx.ellipse(0, -50 + bounce, 15, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -85 + bounce, 12, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

export const drawGirlOnJackOpossum = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1, frame: number = 0) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const bounce = Math.cos(frame * 0.1) * 4;

  // Opossum (Grey/White)
  ctx.fillStyle = '#E0E0E0';
  ctx.beginPath();
  ctx.ellipse(0, bounce, 45, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Head
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(35, -20 + bounce, 20, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Pink Nose
  ctx.fillStyle = '#FFC0CB';
  ctx.beginPath();
  ctx.arc(55, -20 + bounce, 4, 0, Math.PI * 2);
  ctx.fill();

  // Girl (Riding)
  ctx.fillStyle = '#8B4513';
  ctx.beginPath();
  ctx.ellipse(0, -40 + bounce, 12, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -70 + bounce, 10, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Pink Dress
  ctx.fillStyle = '#FFB6C1';
  ctx.fillRect(-15, -35 + bounce, 30, 20);

  ctx.restore();
};

export const drawBabylonianMan = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1, frame: number = 0) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const walk = Math.sin(frame * 0.1) * 10;

  // Skin (White)
  ctx.fillStyle = '#FFE4C4';
  ctx.beginPath();
  ctx.ellipse(0, -80, 15, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Suit (Babylonian Style - Greedy look)
  ctx.fillStyle = '#2F4F4F';
  ctx.fillRect(-20, -65, 40, 60);
  
  // Legs
  ctx.fillStyle = '#000000';
  ctx.fillRect(-15 + walk, -5, 10, 40);
  ctx.fillRect(5 - walk, -5, 10, 40);

  // Greedy Expression (Angry)
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-5, -85);
  ctx.lineTo(-10, -88);
  ctx.moveTo(5, -85);
  ctx.lineTo(10, -88);
  ctx.stroke();

  ctx.restore();
};

export const drawManRunningFromRedRabbit = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1, frame: number = 0) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const run = Math.sin(frame * 0.3) * 20;

  // Man Running
  ctx.save();
  ctx.translate(run, 0);
  ctx.fillStyle = '#FFE4C4';
  ctx.beginPath();
  ctx.ellipse(0, -80, 15, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8B0000';
  ctx.fillRect(-15, -65, 30, 50);
  ctx.fillStyle = '#000000';
  ctx.fillRect(-10 + run/2, -15, 8, 30);
  ctx.fillRect(2 - run/2, -15, 8, 30);
  ctx.restore();

  // Red Rabbit Chasing
  ctx.save();
  ctx.translate(-100 + run * 0.5, 0);
  ctx.fillStyle = '#FF0000';
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(25, -15, 15, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  // Ears
  ctx.fillRect(15, -40, 5, 25);
  ctx.fillRect(25, -40, 5, 25);
  ctx.restore();

  ctx.restore();
};

export const drawOpossumEatingRabbit = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number = 1, frame: number = 0) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // White Opossum
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(0, 0, 50, 35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(40, -10, 25, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gray Cottontail Rabbit (Being eaten)
  ctx.save();
  ctx.translate(50, 0);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#808080';
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
};
