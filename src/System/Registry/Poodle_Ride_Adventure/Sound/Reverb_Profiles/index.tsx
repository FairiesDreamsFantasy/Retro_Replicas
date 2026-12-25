import React, { useState } from 'react';

export * from './General';
export * from './No_Effect';
export * from './Generic';
export * from './Hallway';
export * from './Hallway/Carpeted';
export * from './Living_Room';
export * from './Bathroom';
export * from './Stone_Room';
export * from './Stone_Corridor';
export * from './Cave';
export * from './Alley';
export * from './Forest';
export * from './City';
export * from './Plain';
export * from './Mountains';
export * from './Quarry';
export * from './Parking_Lot';
export * from './Sewer_Pipe';
export * from './Hanger';
export * from './Arena';
export * from './_Wildcard_';

import { ReverbProfileConfig, ReverbProfileDefinition, ReverbProfileCard } from './General';
import { NoEffectProfile } from './No_Effect';
import { GenericProfile } from './Generic';
import { HallwayProfile } from './Hallway';
import { CarpetedHallwayProfile } from './Hallway/Carpeted';
import { LivingRoomProfile } from './Living_Room';
import { BathroomProfile } from './Bathroom';
import { StoneRoomProfile } from './Stone_Room';
import { StoneCorridorProfile } from './Stone_Corridor';
import { CaveProfile } from './Cave';
import { AlleyProfile } from './Alley';
import { ForestProfile } from './Forest';
import { CityProfile } from './City';
import { PlainProfile } from './Plain';
import { MountainsProfile } from './Mountains';
import { QuarryProfile } from './Quarry';
import { ParkingLotProfile } from './Parking_Lot';
import { SewerPipeProfile } from './Sewer_Pipe';
import { HangerProfile } from './Hanger';
import { ArenaProfile } from './Arena';
import { WildcardProfile, WildcardReverbInspector } from './_Wildcard_';

export const ALL_REVERB_PROFILES: ReverbProfileDefinition[] = [
  NoEffectProfile,
  GenericProfile,
  HallwayProfile,
  CarpetedHallwayProfile,
  LivingRoomProfile,
  BathroomProfile,
  StoneRoomProfile,
  StoneCorridorProfile,
  CaveProfile,
  AlleyProfile,
  ForestProfile,
  CityProfile,
  PlainProfile,
  MountainsProfile,
  QuarryProfile,
  ParkingLotProfile,
  SewerPipeProfile,
  HangerProfile,
  ArenaProfile,
  WildcardProfile
];

export const REVERB_PROFILE_MAP: Record<string, ReverbProfileDefinition> = {
  no_effect: NoEffectProfile,
  generic: GenericProfile,
  hallway: HallwayProfile,
  hallway_carpeted: CarpetedHallwayProfile,
  living_room: LivingRoomProfile,
  bathroom: BathroomProfile,
  stone_room: StoneRoomProfile,
  stone_corridor: StoneCorridorProfile,
  cave: CaveProfile,
  alley: AlleyProfile,
  forest: ForestProfile,
  city: CityProfile,
  plain: PlainProfile,
  mountains: MountainsProfile,
  quarry: QuarryProfile,
  parking_lot: ParkingLotProfile,
  sewer_pipe: SewerPipeProfile,
  hanger: HangerProfile,
  arena: ArenaProfile,
  _wildcard_: WildcardProfile
};

export function getReverbProfile(id: string): ReverbProfileDefinition {
  return REVERB_PROFILE_MAP[id] || GenericProfile;
}

export interface ReverbProfileMatrixProps {
  selectedProfileId?: string;
  onSelectProfile?: (profile: ReverbProfileConfig) => void;
}

export const ReverbProfileMatrix: React.FC<ReverbProfileMatrixProps> = ({
  selectedProfileId = 'generic',
  onSelectProfile
}) => {
  const [activeId, setActiveId] = useState<string>(selectedProfileId);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', 'Indoor', 'Outdoor', 'Enclosed', 'Special', 'Dynamic'];

  const filteredProfiles = ALL_REVERB_PROFILES.filter(p => {
    if (categoryFilter === 'All') return true;
    return p.config.category === categoryFilter;
  });

  const handleSelect = (profile: ReverbProfileConfig) => {
    setActiveId(profile.id);
    onSelectProfile?.(profile);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center flex-wrap gap-2">
        <div className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
          Acoustic Space Reverb Matrix ({ALL_REVERB_PROFILES.length} Profiles)
        </div>
        <div className="flex gap-1 overflow-x-auto pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider transition-colors ${
                categoryFilter === cat
                  ? 'bg-emerald-500 text-stone-950'
                  : 'bg-stone-900 text-stone-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
        {filteredProfiles.map(p => (
          <ReverbProfileCard
            key={p.config.id}
            profile={p.config}
            isActive={activeId === p.config.id}
            onSelect={() => handleSelect(p.config)}
          />
        ))}
      </div>

      {activeId === '_wildcard_' && (
        <WildcardReverbInspector onApplyCustomConfig={handleSelect} />
      )}
    </div>
  );
};
