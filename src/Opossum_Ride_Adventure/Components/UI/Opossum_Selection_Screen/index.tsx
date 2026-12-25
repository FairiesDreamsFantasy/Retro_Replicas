/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { OpossumCharacter, OpossumId } from "../../../types";
import { OPOSSUM_CHARACTERS } from "../../../Characters/Opossums";
import { ProceduralSoundSystem } from "../../../System/Sound";

interface OpossumSelectionProps {
  onSelectOpossum: (opossum: OpossumCharacter) => void;
  onBack: () => void;
}

export const OpossumSelection: React.FC<OpossumSelectionProps> = ({ onSelectOpossum, onBack }) => {
  const [selectedId, setSelectedId] = useState<OpossumId>(OpossumId.MELISSA);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const soundSystemRef = useRef(new ProceduralSoundSystem());

  const selectedOpossum = OPOSSUM_CHARACTERS.find((o) => o.id === selectedId) || OPOSSUM_CHARACTERS[0];

  // Procedural draw of the selected opossum in Opossum Selection Image Frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fixed presentation scale
    const width = canvas.width;
    const height = canvas.height;

    ctx.fillStyle = "#030712"; // Deep space grey/black
    ctx.fillRect(0, 0, width, height);

    // Grid lines for ultra-precision technical/artistic vibe
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 0.5;
    for (let x = 0; x < width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Outline or glow for focus
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Draw parameters
    const cx = width / 2;
    const cy = height / 2 + 10;
    const isAshley = selectedId === OpossumId.ASHLEY;
    const isArden = selectedId === OpossumId.ARDEN_ROSIE;
    const isJahmella = selectedId === OpossumId.JAHMELLA_ROSE;
    const isDagmar = selectedId === OpossumId.DAGMAR_KONE_REYNOLDS;

    // Body specs
    const bodyColor = isAshley ? "#eab308" : (isArden ? "#fff7ed" : (isJahmella ? "#f97316" : (isDagmar ? "#ffffff" : "#9ca3af"))); // Yellow vs Cream vs Orange vs White vs Light Gray
    const scaleFactor = (isJahmella || isDagmar) ? 1.1 : ((isAshley || isArden) ? 1.05 : 1.0);

    // Tail: Pink, curly, long
    ctx.strokeStyle = (isArden || isJahmella || isDagmar) ? "#db2777" : "#ffc0cb"; // Dark-Pink vs Pink
    ctx.lineWidth = (isJahmella || isDagmar ? 6.3 : (isArden ? 6.18 : 6)) * scaleFactor;
    ctx.beginPath();
    ctx.moveTo(cx - 70, cy + 5);
    // Spiral vector curve representing coiled pink tail
    ctx.bezierCurveTo(cx - 120, cy + 20, cx - 140, cy - 30, cx - 165, cy - 10);
    ctx.stroke();

    // Gold spiral design for Jahmella's tail
    if (isJahmella) {
      ctx.save();
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 12]);
      ctx.beginPath();
      ctx.moveTo(cx - 70, cy + 5);
      ctx.bezierCurveTo(cx - 120, cy + 20, cx - 140, cy - 30, cx - 165, cy - 10);
      ctx.stroke();
      ctx.restore();
    }

    // Body silhouette (oval)
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 80 * scaleFactor, 45 * scaleFactor, 0, 0, Math.PI * 2);
    ctx.fill();

    // Diamond Pattern Overlay for Dagmar
    if (isDagmar) {
      const diamondColors = [
        "#ffffff", "#ef4444", "#facc15", "#6b7280", "#c68e17", "#b87333", 
        "#fff7ed", "#000000", "#d1d5db", "#f5f5dc", "#c0c0c0", "#ff8c00", 
        "#ffc0cb", "#d2b48c"
      ];
      const step = 14;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 80 * scaleFactor, 45 * scaleFactor, 0, 0, Math.PI * 2);
      ctx.clip();
      for (let dx = -80; dx <= 80; dx += step) {
        for (let dy = -45; dy <= 45; dy += step) {
          const colorIdx = Math.abs(dx + dy) % diamondColors.length;
          ctx.fillStyle = diamondColors[colorIdx];
          ctx.strokeStyle = "#fbbf24"; // Gold
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx + dx, cy + dy - 5);
          ctx.lineTo(cx + dx + 5, cy + dy);
          ctx.lineTo(cx + dx, cy + dy + 5);
          ctx.lineTo(cx + dx - 5, cy + dy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Diamond Pattern Overlay for Arden-Rosie
    if (isArden) {
      const diamondColors = ["#ef4444", "#facc15", "#f472b6", "#fbbf24", "#6b7280", "#f97316", "#ffffff"];
      const step = 12;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 80 * scaleFactor, 45 * scaleFactor, 0, 0, Math.PI * 2);
      ctx.clip();
      for (let dx = -80; dx <= 80; dx += step) {
        for (let dy = -45; dy <= 45; dy += step) {
          const colorIdx = Math.abs(dx + dy) % diamondColors.length;
          ctx.fillStyle = diamondColors[colorIdx];
          ctx.strokeStyle = "#374151";
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(cx + dx, cy + dy - 4);
          ctx.lineTo(cx + dx + 4, cy + dy);
          ctx.lineTo(cx + dx, cy + dy + 4);
          ctx.lineTo(cx + dx - 4, cy + dy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // White Circles Pattern Overlay for Jahmella Rose
    if (isJahmella) {
      const step = 16;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 80 * scaleFactor, 45 * scaleFactor, 0, 0, Math.PI * 2);
      ctx.clip();
      for (let dx = -80; dx <= 80; dx += step) {
        for (let dy = -45; dy <= 45; dy += step) {
          const cx_p = cx + dx + (dy % step === 0 ? 8 : 0);
          const cy_p = cy + dy;
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#374151";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx_p, cy_p, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Fur highlights
    ctx.strokeStyle = isAshley ? "#ca8a04" : (isArden ? "#fff1e2" : (isJahmella ? "#ea580c" : (isDagmar ? "#f3f4f6" : "#6b7280")));
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 75 * scaleFactor, 40 * scaleFactor, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Neck placement
    const neckX = cx + 65 * scaleFactor;
    const neckY = cy - 20 * scaleFactor;

    // Head dimensions
    const headW = 40 * scaleFactor;
    const headH = (isAshley ? 36 : (isArden ? 40 : (isJahmella ? 45 : (isDagmar ? 44 : 35)))) * scaleFactor;

    // Head color
    ctx.fillStyle = isDagmar ? "#ffffff" : (isJahmella ? "#d2b48c" : (isArden ? "#ffedd5" : "#f3f4f6")); // White vs Tan vs Peach Face vs White facial fur standard
    ctx.beginPath();
    // Perched configuration depending on opossum identity
    if (selectedId === OpossumId.MELISSA || isArden || isJahmella || isDagmar) {
      // Perched high on neck
      ctx.ellipse(neckX, neckY - 10, headW, headH - 5, -0.1, 0, Math.PI * 2);
    } else {
      // Forward posture
      ctx.ellipse(neckX + 5, neckY, headW, headH - 5, 0.1, 0, Math.PI * 2);
    }
    ctx.fill();

    // Head patterns for Dagmar
    if (isDagmar) {
      ctx.fillStyle = "#fff7ed"; // Cream
      ctx.beginPath();
      ctx.ellipse(neckX - 10, neckY - 15, 8, 5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f97316"; // Red-orange
      ctx.beginPath();
      ctx.ellipse(neckX + 10, neckY - 15, 8, 5, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Peach face overlay for Dagmar
    if (isDagmar) {
       ctx.fillStyle = "#ffedd5"; // Peach
       ctx.beginPath();
       ctx.ellipse(neckX, neckY - 10, headW * 0.7, (headH - 5) * 0.7, -0.1, 0, Math.PI * 2);
       ctx.fill();
    }

    // Gold/Silver Earrings
    if (isArden) {
      ctx.strokeStyle = "#fbbf24"; // Gold
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(neckX - 25, neckY - 15, 5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (isJahmella) {
      ctx.strokeStyle = "#9ca3af"; // Silver
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(neckX - 25, neckY - 15, 7, 0, Math.PI * 2);
      ctx.stroke();
    } else if (isDagmar) {
      ctx.strokeStyle = "#b76e79"; // Red Gold
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(neckX - 28, neckY - 12, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(neckX + 28, neckY - 12, 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Dagmar Necklace
    if (isDagmar) {
      ctx.strokeStyle = "#fbbf24"; // Gold chain
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(neckX, neckY + 15, 30, 0, Math.PI, false);
      ctx.stroke();
      // Charm
      ctx.fillStyle = "#e5e7eb"; // White Gold
      ctx.beginPath();
      ctx.arc(neckX, neckY + 45, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nose (Pink tip, NO nostrils as specified!)
    ctx.fillStyle = isDagmar ? "#ffb6c1" : ((isArden || isJahmella) ? (isJahmella ? "#f97316" : "#db2777") : "#ffb6c1");
    const noseX = neckX + (selectedId === OpossumId.MELISSA || isArden || isJahmella || isDagmar ? 35 : 42) * scaleFactor;
    const noseY = neckY + (selectedId === OpossumId.MELISSA || isArden || isJahmella || isDagmar ? -12 : -2) * scaleFactor;
    ctx.beginPath();
    ctx.arc(noseX, noseY, 9, 0, Math.PI * 2);
    ctx.fill();

    // Inner Ears
    const earColor = isAshley ? "#dc2626" : (isArden ? "#db2777" : (isJahmella ? "#f97316" : (isDagmar ? "#ffb6c1" : "#ffb6c1"))); // Red-Orange vs Dark-Pink vs Red-Orange vs Pink
    const earX = neckX - 10 * scaleFactor;
    const earY = neckY - (selectedId === OpossumId.MELISSA || isArden || isJahmella || isDagmar ? 32 : 24) * scaleFactor;

    // Outer ears
    ctx.fillStyle = isDagmar ? "#fff7ed" : "#111827";
    ctx.beginPath();
    ctx.arc(earX, earY, 15 * (isDagmar ? 1.03 : 1), 0, Math.PI * 2);
    ctx.fill();

    // Inner details ear
    ctx.fillStyle = earColor;
    ctx.beginPath();
    ctx.arc(earX, earY, 10 * (isDagmar ? 1.03 : 1), 0, Math.PI * 2);
    ctx.fill();

    // Eye: Blue vs Light Green vs Light Blue vs Light Green vs Light Green
    const eyeColor = (isJahmella || isDagmar) ? "#86efac" : (isArden ? "#7dd3fc" : (isAshley ? "#4ade80" : "#3b82f6")); 
    const eyeX = neckX + 15 * scaleFactor;
    const eyeY = neckY - (selectedId === OpossumId.MELISSA || isArden || isJahmella || isDagmar ? 14 : 4) * scaleFactor;
    
    // Iris
    ctx.fillStyle = eyeColor;
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, 6.5, 0, Math.PI * 2);
    ctx.fill();
    // Pupil
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, 3, 0, Math.PI * 2);
    ctx.fill();
    // Sparkle
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(eyeX - 1.5, eyeY - 1.5, 1, 0, Math.PI * 2);
    ctx.fill();

    // Little feet claw details
    ctx.strokeStyle = "#ffb6c1";
    ctx.lineWidth = 4;
    ctx.beginPath();
    // Front foot
    ctx.moveTo(cx + 40, cy + 30);
    ctx.lineTo(cx + 45, cy + 55);
    // Rear foot
    ctx.moveTo(cx - 40, cy + 30);
    ctx.lineTo(cx - 42, cy + 55);
    ctx.stroke();

    // Title / Text info overlay drawing
    ctx.fillStyle = "#22c55e";
    ctx.font = "bold 13px 'JetBrains Mono', monospace";
    ctx.fillText(`${selectedOpossum.name.toUpperCase()} (Gender: ${selectedOpossum.gender})`, 25, 33);
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#a3e635";
    ctx.fillText(`Width: ${selectedOpossum.width} in`, 25, 50);
    ctx.fillText(`Length: ${selectedOpossum.length} in`, 25, 65);
    ctx.fillText(`Head Height: ${selectedOpossum.headHeight} in`, 25, 80);
    ctx.fillText(`Colors: ${selectedOpossum.color} body, ${selectedOpossum.innerEarColor} ears`, 25, 95);

  }, [selectedId, selectedOpossum]);

  const selectOpossum = (id: OpossumId) => {
    setSelectedId(id);
    soundSystemRef.current.playOpossumChatter(false, id);
  };

  const startRiding = () => {
    soundSystemRef.current.playOpossumChatter(false, selectedOpossum.id);
    onSelectOpossum(selectedOpossum);
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-sans flex flex-col p-4 md:p-8">
      {/* HEADER SECTION MATCHING SPEC */}
      <header className="mb-6 flex justify-between items-center border-b border-green-800 pb-4">
        <h2 className="text-2xl md:text-3.5xl font-extrabold uppercase text-green-300">
          Pick An Opossum To Ride
        </h2>
        <button
          onClick={onBack}
          className="text-xs bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded"
        >
          &lt; Go Back
        </button>
      </header>

      <main className="flex-grow max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* PARAGRAPH INFO */}
        <div className="md:col-span-12">
          <p className="text-green-300 text-sm md:text-base leading-relaxed font-sans mb-1">
            Each opossum is unique, so... choose wisely.
          </p>
        </div>

        {/* IMAGE FRAME FOR DISPLAY */}
        <div className="md:col-span-7 flex flex-col gap-4">
          <div
            id="Image_Frame"
            className="w-full h-[320px] bg-black border border-green-800 rounded relative overflow-hidden shadow-[inset_0_0_15px_rgba(0,250,0,0.15)]"
          >
            <canvas
              ref={canvasRef}
              width={540}
              height={318}
              className="w-full h-full block"
            />
          </div>

          {/* CHOOSE OPOSSUM GRID BUTTONS */}
          <div className="grid grid-cols-2 gap-4" id="Opossum_Selection_Grid">
            {OPOSSUM_CHARACTERS.map((op) => (
              <button
                key={op.id}
                onClick={() => selectOpossum(op.id)}
                className={`cursor-pointer border p-4 rounded text-left transition duration-150 flex flex-col ${
                  selectedId === op.id
                    ? "bg-green-950/80 border-green-400 text-green-100 shadow-[0_0_12px_rgba(34,197,94,0.3)]"
                    : "bg-zinc-950 border-green-900 text-green-600 hover:border-green-600 hover:text-green-300"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-lg">{op.name}</span>
                  <span className="text-[10px] font-mono bg-green-900/60 px-1.5 py-0.5 rounded text-green-200">
                    {op.gender}
                  </span>
                </div>
                <span className="text-xs font-mono opacity-80">
                  {op.width} W &times; {op.length} L
                </span>
                <span className="text-xs mt-1 italic block truncate">
                  {op.color} Fur, {op.eyeColor} Eyes
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* DESCRIPTION SIDE PANEL */}
        <div className="md:col-span-5 bg-zinc-950 border border-green-900 p-6 rounded flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight text-green-300 border-b border-green-900 pb-2">
              Opossum Description
            </h2>
            
            <div className="text-sm text-green-400 space-y-3 leading-relaxed">
              <p className="font-semibold text-green-200">
                Meet {selectedOpossum.name}:
              </p>
              <p>
                {selectedOpossum.description}
              </p>
              <p>
                She features a body length of {selectedOpossum.length} inches representing absolute scale, with a shoulder width of {selectedOpossum.width} inches and a registered shoulder height of {selectedOpossum.shoulderHeight}. Perfect spacing accommodates rider heights of up to 5 feet and 4 inches comfortably.
              </p>
              <div className="bg-black/60 p-3 rounded border border-green-950 font-mono text-[11px] space-y-1 text-green-500">
                <p>&bull; Body width: {selectedOpossum.width} inches</p>
                <p>&bull; Shoulder height: {selectedOpossum.shoulderHeight}</p>
                <p>&bull; Head height: {selectedOpossum.headHeight} inches</p>
                <p>&bull; Eye color: {selectedOpossum.eyeColor}</p>
                <p>&bull; Inner ear detail: {selectedOpossum.innerEarColor}</p>
                <p>&bull; Tail Color: {selectedOpossum.tailColor}</p>
                <p>&bull; Pose: {selectedOpossum.headOrientation}</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={startRiding}
              className="cursor-pointer w-full bg-green-500 hover:bg-green-400 text-black font-extrabold uppercase tracking-widest py-3.5 rounded-md shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all text-base filter drop-shadow-[0_0_8px_rgba(34,197,94,0.2)] hover:scale-[1.01] active:translate-y-0.5"
            >
              Ride Now
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
