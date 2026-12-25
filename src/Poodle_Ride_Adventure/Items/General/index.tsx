export interface AdventureItem {
  id: string;
  name: string;
  type: 'accessory' | 'key' | 'treat' | 'artifact';
  description: string;
}

export const POODLE_ADVENTURE_ITEMS: AdventureItem[] = [
  { id: 'tiara_gold', name: 'Golden Tiara with Rubies', type: 'accessory', description: 'Gleaming tiara with red rubies and a deep purple velvet cap.' },
  { id: 'collar_diamonds', name: 'Pink Diamond Collar', type: 'accessory', description: 'Pink leather collar studded with horizontal white diamonds.' },
  { id: 'poodle_treat', name: 'Gourmet Biscuit', type: 'treat', description: 'Crunchy biscuit rewarded for elegant jumping maneuvers.' },
  { id: 'garden_key', name: 'Rainbow Gate Key', type: 'key', description: 'Crystal key unlocking access to the south observation tracks.' }
];
