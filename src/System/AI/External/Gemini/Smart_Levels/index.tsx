/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeminiSystem } from "../index";

export interface SmartLevelConfig {
  id: number;
  name: string;
  placeId: string;
  gravity: number;
  windSpeed: number;
  mooseDensity: number;
  monkeyAggression: number;
  surfaceType: "grass" | "stone" | "snow" | "mud" | "wood";
  visuals: {
    fogDensity: number;
    skyColor: string;
    ambientLight: number;
  };
}

/**
 * Gemini-powered Smart Level Generation.
 * Dynamically constructs challenging environments while preserving crafted starting areas.
 */
export class SmartLevels {
  private static readonly CRAFTED_START_ID = 0; // Level 0 is the selection/start phase

  public static async generateNextLevel(previousLevel: SmartLevelConfig): Promise<SmartLevelConfig> {
    const nextId = previousLevel.id + 1;
    
    // Level 0 is the character selection area - it must ALWAYS lead to the first gameplay level
    // which is also a "crafted" starting area (Level 1).
    if (previousLevel.id === 0) {
      return this.getCraftedStartingLevel(1);
    }

    if (!GeminiSystem.isReady()) {
      return this.generateLocalFallback(nextId);
    }

    try {
      const prompt = `As a high-fidelity level designer for "Opossum Ride Adventure", generate a NEW level based on the previous one.
      Current Context: Level ${previousLevel.id} (${previousLevel.name}) at ${previousLevel.placeId}.
      
      Requirements:
      - The new level must increase in difficulty.
      - Ensure the "placeId" is one of: cave, forest, plain, mountains, city.
      - Surface types should match the environment.
      
      Respond ONLY with a valid JSON object:
      {
        "name": "Atmospheric Level Name",
        "placeId": "cave|forest|plain|mountains|city",
        "gravity": 0.8-1.5,
        "windSpeed": 0-15,
        "mooseDensity": 0.2-1.2,
        "monkeyAggression": 0.1-1.0,
        "surfaceType": "grass|stone|snow|mud|wood",
        "visuals": {
          "fogDensity": 0.01-0.1,
          "skyColor": "#RRGGBB",
          "ambientLight": 0.3-1.0
        }
      }`;

      const client = GeminiSystem.getClient();
      if (!client) throw new Error("Gemini not initialized");

      const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(text);

      return {
        ...parsed,
        id: nextId
      };
    } catch (error) {
      console.warn("Gemini Level Generation Failed, using fallback:", error);
      return this.generateLocalFallback(nextId);
    }
  }

  private static getCraftedStartingLevel(id: number): SmartLevelConfig {
    return {
      id,
      name: "The First Ride",
      placeId: "plain",
      gravity: 0.98,
      windSpeed: 2,
      mooseDensity: 0.3,
      monkeyAggression: 0.1,
      surfaceType: "grass",
      visuals: {
        fogDensity: 0.02,
        skyColor: "#87CEEB",
        ambientLight: 1.0
      }
    };
  }

  private static generateLocalFallback(id: number): SmartLevelConfig {
    const places = ["plain", "forest", "mountains", "cave"];
    const surfaces: ("grass" | "stone" | "snow" | "mud" | "wood")[] = ["grass", "stone", "snow"];
    
    return {
      id,
      name: `Wild Frontier ${id}`,
      placeId: places[id % places.length],
      gravity: 0.98 + (Math.random() * 0.2),
      windSpeed: Math.random() * 5,
      mooseDensity: 0.3 + (Math.random() * 0.4),
      monkeyAggression: 0.2 + (Math.random() * 0.5),
      surfaceType: surfaces[id % surfaces.length],
      visuals: {
        fogDensity: 0.05,
        skyColor: "#87CEEB",
        ambientLight: 0.8
      }
    };
  }
}
