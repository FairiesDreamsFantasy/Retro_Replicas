import React from 'react';
import { Volume2, VolumeX, Rabbit as DogIcon, Keyboard } from 'lucide-react';
export * from '../Keyboards_and_Controllers/General';

interface HeaderProps {
  isMuted: boolean;
  onToggleMute: () => void;
  keyboardLayout?: 'Cedella' | 'Arden_Denis';
  onToggleKeyboardLayout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  isMuted, 
  onToggleMute, 
  keyboardLayout = 'Cedella', 
  onToggleKeyboardLayout 
}) => {
  return (
    <header className="flex flex-wrap justify-between items-center border-b border-white/10 pb-6 gap-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center border-2 border-white">
          <DogIcon className="text-white w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-pink-500">Poodle Ride Adventure</h1>
          <p className="text-stone-500 text-sm italic">Proposed Project - Coming Soon</p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        {onToggleKeyboardLayout && (
          <button 
            onClick={onToggleKeyboardLayout}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 border border-white/10 text-xs font-mono text-stone-200 transition-colors shadow-sm"
            aria-label="Toggle Keyboard Layout"
            title="Toggle between Cédella (Original Arrow Keys) and Arden Denis (ASDW) Layouts"
          >
            <Keyboard className="w-4 h-4 text-pink-400" />
            <span>Layout:</span>
            <span className={keyboardLayout === 'Cedella' ? 'text-pink-400 font-bold' : 'text-sky-400 font-bold'}>
              {keyboardLayout === 'Cedella' ? 'Cédella (Arrows)' : 'Arden Denis (ASDW)'}
            </span>
          </button>
        )}

        <button 
          onClick={onToggleMute}
          className="p-3 rounded-full bg-stone-800 hover:bg-stone-700 transition-colors border border-white/10"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-5 h-5 text-stone-400" /> : <Volume2 className="w-5 h-5 text-pink-400" />}
        </button>
      </div>
    </header>
  );
};

interface FooterProps {
  area: string;
}

export const Footer: React.FC<FooterProps> = ({ area }) => {
  return (
    <>
      <footer className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-white/10">
        <div className="bg-stone-900 p-4 rounded-xl border border-white/5">
          <h3 className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-2">Controls</h3>
          <p className="text-sm text-stone-400">Arrows / ASDW to move. Space to jump. 'S' / 'O' / 'B' to bark. Shift-1 for bark notifications.</p>
        </div>
        <div className="bg-stone-900 p-4 rounded-xl border border-white/5">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Trivia</h3>
          <p className="text-sm text-stone-400">Inspired by Disney's older CGI animation format.</p>
        </div>
      </footer>
      <div className="pt-4 flex justify-between items-center text-[8px] uppercase tracking-[0.2em] font-bold text-stone-600">
        <span>Babylon-Free Production</span>
        <span>GPL V3 | CC BY-SA 4.0</span>
      </div>
    </>
  );
};

interface ChoiceInterfaceProps {
  choices: string[] | null;
  onSelectChoice: (index: number, choiceText: string) => void;
}

export const ChoiceInterface: React.FC<ChoiceInterfaceProps> = ({ choices, onSelectChoice }) => {
  if (!choices) return null;

  return (
    <div className="bg-stone-950 border border-white/5 p-6 rounded-2xl space-y-4">
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-500">Touch Interface / Multiple Choice</h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto">
        {choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => onSelectChoice(index, choice)}
            className="aspect-square flex items-center justify-center bg-stone-900 border-2 border-white/5 rounded-2xl text-2xl font-black text-white hover:bg-white hover:text-black hover:border-white transition-all active:scale-95 shadow-lg"
            aria-label={`Option ${index + 1}: ${choice}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};
