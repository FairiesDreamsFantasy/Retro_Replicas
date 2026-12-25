/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeminiSystem } from "../index";
import { SmartLevelConfig } from "../Smart_Levels";

export interface SmartArenaConfig {
  id: number;
  name: string;
  theme: string;
  levels: SmartLevelConfig[];
  hotspots: { x: number; y: number; type: string }[];
}

/**
 * Gemini-powered Smart Arena Generation.
 * Orchestrates multi-level campaigns with consistent themes and strategic hotspots.
 */
export class SmartArenas {
  private static arenaHistory: SmartArenaConfig[] = [];

  public static async generateArena(arenaId: number): Promise<SmartArenaConfig> {
    if (!GeminiSystem.isReady()) {
      return this.generateFallbackArena(arenaId);
    }

    try {
      const prompt = `Generate a high-fidelity game Arena for "Opossum Ride Adventure".
      Arena ID: ${arenaId}.
      
      Requirements:
      1. Create a unique theme (e.g., "Crystal Caverns", "Sky High City").
      2. Define 3 specific levels within this arena with increasing difficulty.
      3. Place 5 strategic hotspots (x: 0-2000, y: 0-1000) for items or events.
      
      Respond ONLY with a valid JSON object:
      {
        "name": "Arena Name",
        "theme": "Atmospheric Theme Description",
        "levels": [
          { "name": "Level 1 Name", "placeId": "cave|forest|plain|mountains|city", "gravity": 0.9, "windSpeed": 2, "mooseDensity": 0.4, "monkeyAggression": 0.2, "surfaceType": "stone", "visuals": { "fogDensity": 0.02, "skyColor": "#RRGGBB", "ambientLight": 0.8 } },
          { "name": "Level 2 Name", "placeId": "...", "gravity": 1.0, "windSpeed": 5, "mooseDensity": 0.6, "monkeyAggression": 0.4, "surfaceType": "...", "visuals": { ... } },
          { "name": "Level 3 Name", "placeId": "...", "gravity": 1.1, "windSpeed": 8, "mooseDensity": 0.8, "monkeyAggression": 0.6, "surfaceType": "...", "visuals": { ... } }
        ],
        "hotspots": [
          { "x": 500, "y": 300, "type": "energy_snack" },
          { "x": 1200, "y": 450, "type": "monkey_trap" }
        ]
      }`;

      const client = GeminiSystem.getClient();
      if (!client) throw new Error("Gemini not initialized");

      const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(text);

      const arena: SmartArenaConfig = {
        ...parsed,
        id: arenaId,
        levels: parsed.levels.map((l: any, i: number) => ({ ...l, id: (arenaId * 3) + i + 1 }))
      };

      this.arenaHistory.push(arena);
      return arena;
    } catch (error) {
      console.warn("Gemini Arena Generation Failed, using fallback:", error);
      return this.generateFallbackArena(arenaId);
    }
  }

  private static generateFallbackArena(id: number): SmartArenaConfig {
    return {
      id,
      name: `Arena ${id}: Wild Frontier`,
      theme: "Standard Wilderness",
      levels: [
        { id: (id * 3) + 1, name: "The Approach", placeId: "plain", gravity: 1.0, windSpeed: 2, mooseDensity: 0.3, monkeyAggression: 0.1, surfaceType: "grass", visuals: { fogDensity: 0.01, skyColor: "#87CEEB", ambientLight: 1.0 } },
        { id: (id * 3) + 2, name: "Deep Woods", placeId: "forest", gravity: 1.0, windSpeed: 0, mooseDensity: 0.5, monkeyAggression: 0.3, surfaceType: "mud", visuals: { fogDensity: 0.05, skyColor: "#228B22", ambientLight: 0.6 } },
        { id: (id * 3) + 3, name: "Mountain Peak", placeId: "mountains", gravity: 0.8, windSpeed: 10, mooseDensity: 0.7, monkeyAggression: 0.5, surfaceType: "snow", visuals: { fogDensity: 0.1, skyColor: "#E0F7FA", ambientLight: 0.8 } }
      ],
      hotspots: [
        { x: 400, y: 200, type: "bonus" },
        { x: 1500, y: 600, type: "danger" }
      ]
    };
  }
}
