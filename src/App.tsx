import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cpu, X, Bot, Database, Sparkles } from 'lucide-react';
import RabbitRideZion from './Rabbit_Ride_Zion/RabbitRideZion';
import PoodleRideAdventure from './Poodle_Ride_Adventure/PoodleRideAdventure';
import OpossumRideAdventure from './Opossum_Ride_Adventure';
import {
  LandingPage,
  SystemGeneralOverview,
  SystemIndexView,
  SystemRegistryView,
  SystemEngineView,
  AccessibilitySystemView,
  KeyboardsAndControllersView,
  Sound64BitMasterView,
  SurroundSoundEngineView,
  ReverbProfileMatrix,
  ResolutionSystemView,
  AnimationsPipelineView
} from './System';
import { AISystemView } from './System/AI';
import { LocalStorageSystemView } from './System/Local_Storage';
import { InsertAIModal } from './System/Modal/Insert_AI';

type AppState = 'Launcher' | 'RabbitRideZion' | 'PoodleRideAdventure' | 'OpossumRideAdventure';

export default function App() {
  const [view, setView] = useState<AppState>('Launcher');
  const [showSystemHub, setShowSystemHub] = useState(false);
  const [showInsertAIModal, setShowInsertAIModal] = useState(false);
  const [activeSystemTab, setActiveSystemTab] = useState<'overview' | 'registry' | 'sound' | 'visuals' | 'input' | 'engine' | 'accessibility' | 'ai' | 'storage'>('overview');

  const handleViewChange = (newView: AppState) => {
    setView(newView);
  };

  if (view === 'RabbitRideZion') {
    return (
      <div className="relative">
        <button 
          onClick={() => setView('Launcher')}
          className="absolute top-4 left-4 z-50 px-4 py-2 bg-black/50 hover:bg-black/80 text-white rounded-lg backdrop-blur-sm border border-white/10 transition-all text-xs uppercase tracking-widest font-bold"
        >
          Back to Collection
        </button>
        <RabbitRideZion />
      </div>
    );
  }

  if (view === 'PoodleRideAdventure') {
    return (
      <div className="relative">
        <button 
          onClick={() => setView('Launcher')}
          className="absolute top-4 left-4 z-50 px-4 py-2 bg-black/50 hover:bg-black/80 text-white rounded-lg backdrop-blur-sm border border-white/10 transition-all text-xs uppercase tracking-widest font-bold"
        >
          Back to Collection
        </button>
        <PoodleRideAdventure />
      </div>
    );
  }

  if (view === 'OpossumRideAdventure') {
    return (
      <div className="relative">
        <button 
          onClick={() => setView('Launcher')}
          className="absolute top-4 left-4 z-50 px-4 py-2 bg-black/50 hover:bg-black/80 text-white rounded-lg backdrop-blur-sm border border-white/10 transition-all text-xs uppercase tracking-widest font-bold"
        >
          Back to Collection
        </button>
        <OpossumRideAdventure />
      </div>
    );
  }

  return (
    <>
      <LandingPage
        onSelectGame={(game) => handleViewChange(game)}
        onOpenSystemHub={() => setShowSystemHub(true)}
        onOpenInsertAI={() => setShowInsertAIModal(true)}
      />

      {/* Insert AI Modal */}
      <InsertAIModal
        isOpen={showInsertAIModal}
        onClose={() => setShowInsertAIModal(false)}
      />

      {/* System Architecture & Diagnostics Modal */}
      <AnimatePresence>
        {showSystemHub && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-stone-950 border border-stone-800 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-stone-900/60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white tracking-wide">64-Bit Modular System Hub & Architecture</h2>
                    <p className="text-[11px] text-stone-400">Zero-Spike Core Subsystems • Polyphonic Synthesizers • Spatial Audio Matrix</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSystemHub(false)}
                  className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Subsystem Navigation Tabs */}
              <div className="flex border-b border-white/5 px-6 bg-stone-900/30 overflow-x-auto gap-2 py-2 text-xs font-mono">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'registry', label: 'Registry Matrix' },
                  { id: 'ai', label: 'AI Matrix' },
                  { id: 'storage', label: 'Local Storage' },
                  { id: 'sound', label: 'Sound & Reverb Profiles' },
                  { id: 'visuals', label: 'Visuals & Shaders' },
                  { id: 'input', label: 'Keyboards & Controllers' },
                  { id: 'engine', label: 'System Engine' },
                  { id: 'accessibility', label: 'Accessibility' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSystemTab(tab.id as any)}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      activeSystemTab === tab.id
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'text-stone-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
                {activeSystemTab === 'overview' && (
                  <div className="space-y-6">
                    <SystemGeneralOverview />
                    <SystemIndexView onSelectCategory={() => setActiveSystemTab('registry')} />
                  </div>
                )}
                {activeSystemTab === 'registry' && (
                  <div className="space-y-6">
                    <SystemRegistryView />
                  </div>
                )}
                {activeSystemTab === 'ai' && (
                  <div className="space-y-6">
                    <div className="flex justify-end">
                      <button
                        onClick={() => setShowInsertAIModal(true)}
                        className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs rounded-lg flex items-center gap-1.5 font-bold shadow-md"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>OPEN INSERT AI TERMINAL</span>
                      </button>
                    </div>
                    <AISystemView />
                  </div>
                )}
                {activeSystemTab === 'storage' && (
                  <div className="space-y-6">
                    <LocalStorageSystemView />
                  </div>
                )}
                {activeSystemTab === 'sound' && (
                  <div className="space-y-6">
                    <Sound64BitMasterView />
                    <SurroundSoundEngineView />
                    <div className="p-4 bg-stone-900/40 border border-white/5 rounded-2xl">
                      <ReverbProfileMatrix />
                    </div>
                  </div>
                )}
                {activeSystemTab === 'visuals' && (
                  <div className="space-y-6">
                    <ResolutionSystemView />
                    <AnimationsPipelineView />
                  </div>
                )}
                {activeSystemTab === 'input' && (
                  <div className="space-y-6">
                    <KeyboardsAndControllersView />
                  </div>
                )}
                {activeSystemTab === 'engine' && (
                  <div className="space-y-6">
                    <SystemEngineView />
                  </div>
                )}
                {activeSystemTab === 'accessibility' && (
                  <div className="space-y-6">
                    <AccessibilitySystemView />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
