/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeminiSystem } from "../index";

export interface SkyState {
  timeOfDay: number; // 0-24
  cycle: "Dawn" | "Day" | "Dusk" | "Night";
  ambientIntensity: number;
  skyColor: string;
  fogColor: string;
}

/**
 * Real-time Day/Night Cycle and Atmospheric Controller.
 * Synchronizes game visuals with realistic temporal patterns.
 */
export class SmartSky {
  public static getCurrentState(): SkyState {
    const now = new Date();
    const hour = now.getHours();
    const minutes = now.getMinutes();
    const timeOfDay = hour + (minutes / 60);

    let cycle: SkyState["cycle"] = "Day";
    let ambient = 1.0;
    let sky = "#87CEEB";
    let fog = "#FFFFFF";

    if (timeOfDay >= 5 && timeOfDay < 8) {
      cycle = "Dawn";
      ambient = 0.6 + (timeOfDay - 5) * 0.13;
      sky = "#FFDAB9";
      fog = "#FFCCAA";
    } else if (timeOfDay >= 8 && timeOfDay < 18) {
      cycle = "Day";
      ambient = 1.0;
      sky = "#87CEEB";
      fog = "#EEEEEE";
    } else if (timeOfDay >= 18 && timeOfDay < 21) {
      cycle = "Dusk";
      ambient = 1.0 - (timeOfDay - 18) * 0.16;
      sky = "#FF4500";
      fog = "#AA3300";
    } else {
      cycle = "Night";
      ambient = 0.2;
      sky = "#000033";
      fog = "#000011";
    }

    return {
      timeOfDay: hour,
      cycle,
      ambientIntensity: ambient,
      skyColor: sky,
      fogColor: fog
    };
  }

  public static async getDynamicAtmosphere(context: string): Promise<string> {
    if (!GeminiSystem.isReady()) return "Standard Atmosphere";

    try {
      const state = this.getCurrentState();
      const prompt = `Describe the visual atmosphere of "Opossum Ride Adventure" at ${state.timeOfDay}:00 (${state.cycle}) in a ${context} environment. Keep it short and evocative.`;
      
      const client = GeminiSystem.getClient();
      if (client) {
        const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text().trim();
      }
    } catch (e) {}
    return "Standard Atmosphere";
  }
}
