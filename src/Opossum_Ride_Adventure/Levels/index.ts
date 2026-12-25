/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameLevel } from "../types";

export function generateLevel(levelId: number): GameLevel {
  if (levelId === 0) {
    return {
      id: 0,
      name: "Floor Foyer",
      placeId: "floor_foyer",
      targetDistance: 2000, // 2000 ft boundaries
      tickDensity: 10, // Some light ticks in the foyer to keep it fun
      opponentFrequency: 0, // safe learning environment without moose collisions
      colorHue: 280 // Purple/Indigo palette
    };
  }

  const isPrimary = levelId <= 1000;
  
  // Custom naming patterns for primary levels and infinite endless levels
  let name = "";
  if (isPrimary) {
    if (levelId === 1) {
      name = "Garden of Beginnings";
    } else {
      const themes: Record<string, string[]> = {
        garden: ["Rose", "Ivy", "Fern", "Clover", "Hedge", "Orchard", "Lotus", "Tulip", "Myrtle", "Bramble"],
        cave: ["Mossy", "Limestone", "Grotto", "Crystal", "Basalt", "Shadow", "Stalactite", "Echo", "Granite", "Underworld"],
        plain: ["Switchgrass", "Prairie", "Meadow", "Valley", "Savannah", "Steppe", "Grassland", "Pampas", "Veldfire", "Loam"],
        mountains: ["Scree", "Granite", "Crag", "Glacier", "Summit", "Ridge", "Peak", "Basalt", "Volcanic", "Sub-Alpine"],
        stone_corridor: ["Dungeon", "Masonry", "Castle", "Vault", "Slab", "Corridor", "Passage", "Gallery", "Crypt", "Cloister"],
        forest: ["Birch", "Pine", "Redwood", "Mulch", "Dewy", "Autumn", "Canopy", "Thicket", "Boreal", "Grove"],
        city: ["Asphalt", "Neon", "Cyber", "Alley", "Slate", "Metropolitan", "Concrete", "Grid", "Downtown", "Expressway"],
        quarry: ["Pit", "Sand", "Excavating", "Granite", "Grit", "Gilded", "Quartz", "Clay", "Silt", "Crushed-Rock"],
        stone_room: ["Tapestry", "Chamber", "Relic", "Vault", "Palace", "Polished", "Sanctuary", "Marble", "Hearth", "Foyer-Inner"],
        generic: ["Lounge", "Hardwood", "Fireplace", "Manor", "Estate", "Cozy", "Parlor", "Chamber-Inner", "Vestibule", "Library"]
      };

      const descriptors: Record<string, string[]> = {
        garden: ["Runway", "Adventure", "Hedge-Way", "Terrace", "Foliage", "Scent", "Meadow-Trail", "Clover-Run", "Scented-Run", "Pathway"],
        cave: ["Grotto", "Cavern", "Fissure", "Chamber", "Vent-Shaft", "Shaft", "Abyss", "Gully", "Crevice", "Tunnel"],
        plain: ["Plain", "Switchgrass-Loam", "Prairie-Way", "Field", "Steppe-trail", "Loam-Run", "Meadow", "Breeze-Track", "Plains", "Runway"],
        mountains: ["Peak", "Ridge", "Summit", "Pass", "Scree-Slope", "Cliff", "Ascent", "Gorge", "Saddle", "High-Trail"],
        stone_corridor: ["Corridor", "Dungeon-Track", "Vault", "Passageway", "Slab-Way", "Gallery", "Crypt", "Dungeon", "Tunnel", "Hall"],
        forest: ["Birch-Way", "Canopy-Run", "Mulch-Track", "Forest", "Grove", "Pine-Trail", "Woodland", "Boreal-Run", "Leaves-Trail", "Canopy"],
        city: ["Alleyway", "Asphalt-Track", "Lane", "Neon-Alley", "Canyon", "Metropolitan-Way", "Asphalt-Block", "Grid-Run", "Block-Track", "Street"],
        quarry: ["Pit", "Quarry", "Excavation-Run", "Grit-Path", "Slopes", "Clay-Gully", "Sand-Track", "Quartz-Base", "Gravel-Road", "Pit-Way"],
        stone_room: ["Tapestry-Vault", "Chamber", "Vault", "Polished-Run", "Slate-Room", "Relic-Track", "Sanctuary", "Hall", "Hearth-Track", "Vault-Way"],
        generic: ["Lounge-Way", "Hardwood-Track", "Manor-Run", "Lounge", "Library-Loop", "Estate-Path", "Parlor-Track", "Cozy-Corner", "Vestibule", "Lounge-Run"]
      };

      const placeIds = ["garden", "cave", "plain", "mountains", "stone_corridor", "forest", "city", "quarry", "stone_room", "generic"];
      const placeId = placeIds[Math.floor((levelId - 1) / 5) % placeIds.length];

      const pThemes = themes[placeId] || themes.garden;
      const pDescs = descriptors[placeId] || descriptors.garden;

      const theme = pThemes[levelId % pThemes.length];
      const descriptor = pDescs[(levelId * 3) % pDescs.length];

      // Formulate place-appropriate name
      const capPlace = placeId.charAt(0).toUpperCase() + placeId.slice(1).replace("_", " ");
      name = `${theme} ${descriptor} (${capPlace} Level ${levelId})`;
    }
  } else {
    name = `Infinite Endless Mystery Land (Stage ${levelId})`;
  }

  // Calculate mathematically aligned properties representing level intensity:
  // Target distance in meters: shortened by 30% as requested by the user
  const targetDistance = Math.floor((1500 + levelId * 300) * 0.7);
  
  // Tick Density: average ticks count per 100 meters (keeps it fun! 8 to 20)
  const tickDensity = Math.min(25, 6 + (levelId % 8));

  // Opponent frequency (monkeys riding moose) per 100 meters
  const opponentFrequency = Math.min(5, 0.5 + (levelId * 0.15));

  // Dynamic aesthetic: rotate hue for beautiful, varied path boundaries
  const colorHue = (levelId * 73) % 360;

  // Cycle through all newly designed places and reverb profiles
  const placeIds = ["garden", "cave", "plain", "mountains", "stone_corridor", "forest", "city", "quarry", "stone_room", "generic"];
  const placeId = levelId === 0 ? "floor_foyer" : placeIds[Math.floor((levelId - 1) / 5) % placeIds.length];


  return {
    id: levelId,
    name,
    placeId,
    targetDistance,
    tickDensity,
    opponentFrequency,
    colorHue
  };
}
