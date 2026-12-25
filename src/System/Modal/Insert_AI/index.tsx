import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Key, Check, Trash2, Play, Activity, Sparkles, Terminal } from 'lucide-react';
import { geminiAIService, AIMeterMetrics } from '../../AI/External/Gemini/General';
import { getScientificAsciiMeter } from './General';

export * from './General';

export interface InsertAIModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InsertAIModal: React.FC<InsertAIModalProps> = ({ isOpen, onClose }) => {
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [metrics, setMetrics] = useState<AIMeterMetrics>(geminiAIService.getMetrics());
  const [isTesting, setIsTesting] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    return geminiAIService.subscribe((m) => {
      setMetrics(m);
    });
  }, []);

  useEffect(() => {
    if (isOpen) {
      const current = geminiAIService.getKey();
      if (current) {
        setApiKeyInput(current);
      }
    }
  }, [isOpen]);

  const handleSetKey = () => {
    geminiAIService.setKey(apiKeyInput, true);
    setNotification('Key successfully registered and persisted.');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleClearKey = () => {
    setApiKeyInput('');
    geminiAIService.clearKey();
    setNotification('Key purged from memory and storage.');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleTestKey = async () => {
    setIsTesting(true);
    const result = await geminiAIService.testKey(apiKeyInput);
    setIsTesting(false);
    setNotification(result.message);
    setTimeout(() => setNotification(null), 4000);
  };

  if (!isOpen) return null;

  const asciiMeter = getScientificAsciiMeter(metrics, apiKeyInput.length);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-stone-950 border border-stone-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col font-sans"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-stone-900/70">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
                  <span>Insert AI Key Terminal</span>
                  <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30">
                    DIAGNOSTICS
                  </span>
                </h2>
                <p className="text-[11px] text-stone-400">Scientific key validator & real-time telemetry analyzer</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
            {/* Scientific Input Field */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-stone-400 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-stone-300 font-bold">
                  <Key className="w-3.5 h-3.5 text-cyan-400" />
                  SCIENTIFIC API KEY REGISTER (GEMINI / GOOGLE AI)
                </span>
                <span className="text-[10px] text-stone-500">
                  {apiKeyInput.length} CHARS ENTERED
                </span>
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="Enter AIzaSy..."
                  className="w-full bg-black border border-white/15 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm font-mono text-stone-100 placeholder-stone-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all"
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
              <p className="text-[11px] text-stone-500">
                Keys remain private to your local environment and are stored client-side in IndexedDB for sustainable screen-reader narration and intelligence.
              </p>
            </div>

            {/* Ultra-Scientific Text-Based Real-Time Meter */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>Real-Time Mathematical & Computational Telemetry Meter</span>
              </div>
              <div className="bg-black border border-white/10 rounded-xl p-3 overflow-x-auto">
                <pre className="text-[11px] font-mono text-emerald-400 leading-tight select-none">
                  {asciiMeter}
                </pre>
              </div>
            </div>

            {/* Notification Bar */}
            {notification && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-mono bg-cyan-950/40 border border-cyan-500/30 text-cyan-200 p-2.5 rounded-lg flex items-center gap-2"
              >
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>{notification}</span>
              </motion.div>
            )}

            {/* Action Buttons: Set, Clear, Test */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10 font-mono text-xs">
              <button
                onClick={handleSetKey}
                disabled={!apiKeyInput.trim()}
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:hover:bg-emerald-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-all active:scale-[0.98]"
              >
                <Check className="w-4 h-4" />
                <span>SET KEY</span>
              </button>

              <button
                onClick={handleTestKey}
                disabled={isTesting || !apiKeyInput.trim()}
                className="py-3 px-4 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:hover:bg-cyan-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/50 transition-all active:scale-[0.98]"
              >
                <Play className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
                <span>{isTesting ? 'TESTING...' : 'TEST'}</span>
              </button>

              <button
                onClick={handleClearKey}
                className="py-3 px-4 bg-stone-800 hover:bg-red-900/60 hover:text-red-300 text-stone-300 font-bold rounded-xl border border-white/10 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                <Trash2 className="w-4 h-4" />
                <span>CLEAR</span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
