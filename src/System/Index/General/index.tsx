import React from 'react';
import { SubsystemCategoryKey, SubsystemModuleInfo, getAllRegisteredModules } from '../../Registry';


export interface SystemRegistryItem {
  id: string;
  name: string;
  category: SubsystemCategoryKey | 'Sound' | 'Visuals' | 'Input' | 'Engine' | 'Accessibility';
  active: boolean;
  entryPoint?: string;
  version?: string;
}

export interface SystemIndexGeneralProps {
  items?: SystemRegistryItem[];
  onSelectCategory?: (category: string) => void;
  onSelectModule?: (moduleId: string) => void;
}

export const SystemRegistryList: React.FC<SystemIndexGeneralProps> = ({
  items,
  onSelectCategory,
  onSelectModule
}) => {
  const registered = items || getAllRegisteredModules().map(m => ({
    id: m.id,
    name: m.name,
    category: m.category,
    active: m.status === 'active',
    entryPoint: m.entryPoint,
    version: m.version
  }));

  return (
    <div className="bg-stone-900/80 border border-white/5 p-4 rounded-2xl space-y-3 text-xs">
      <div className="flex justify-between items-center">
        <div className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
          System Subsystem Index ({registered.length} Registered Units)
        </div>
        <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
          ALL SYSTEMS NOMINAL
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {registered.map(item => (
          <div
            key={item.id}
            onClick={() => {
              if (item.id && onSelectModule) onSelectModule(item.id);
              if (item.category && onSelectCategory) onSelectCategory(item.category);
            }}
            className="p-2.5 rounded-xl bg-stone-950/60 border border-white/5 flex justify-between items-center cursor-pointer hover:border-emerald-500/40 hover:bg-stone-950 transition-all group"
          >
            <div>
              <div className="text-stone-200 font-semibold group-hover:text-emerald-400 transition-colors">
                {item.name}
              </div>
              <div className="text-[10px] text-stone-500 font-mono">
                {item.category} {item.version ? `• ${item.version}` : ''}
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></span>
          </div>
        ))}
      </div>
    </div>
  );
};
