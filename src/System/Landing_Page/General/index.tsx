import { Rabbit, Dog, Squirrel, ShieldCheck, Zap, Info, Cpu, Sparkles, Volume2, Gamepad2, Eye } from 'lucide-react';

export interface LandingHeroProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  onOpenInsertAI?: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  title = "Retro Replicas",
  subtitle = "A curated selection of immersive, accessible, and high-fidelity 64-bit adventure experiences.",
  badge = "Fairies Dreams & Fantasy",
  onOpenInsertAI
}) => {
  return (
    <header className="text-center space-y-4">
      <div className="flex items-center justify-center gap-3">
        <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold text-stone-500">
          {badge}
        </div>
        {onOpenInsertAI && (
          <button
            onClick={onOpenInsertAI}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[10px] uppercase tracking-[0.2em] font-bold rounded-full transition-all shadow-sm active:scale-95 cursor-pointer font-mono"
            aria-label="Open Insert AI Modal"
          >
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>Insert AI</span>
          </button>
        )}
      </div>
      <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic text-stone-100">
        {title.split(' ')[0]} <span className="text-emerald-500">{title.split(' ').slice(1).join(' ')}</span>
      </h1>
      <p className="text-stone-400 max-w-2xl mx-auto text-lg">
        {subtitle}
      </p>
    </header>
  );
};

export interface AdventureCardProps {
  id: 'RabbitRideZion' | 'PoodleRideAdventure' | 'OpossumRideAdventure';
  title: string;
  category: string;
  version: string;
  description: string;
  themeColor: 'emerald' | 'pink' | 'lime';
  onPlay: (id: 'RabbitRideZion' | 'PoodleRideAdventure' | 'OpossumRideAdventure') => void;
  badgeText?: string;
}

export const AdventureCard: React.FC<AdventureCardProps> = ({
  id,
  title,
  category,
  version,
  description,
  themeColor,
  onPlay,
  badgeText
}) => {
  const isEmerald = themeColor === 'emerald';
  const isPink = themeColor === 'pink';
  const isLime = themeColor === 'lime';

  return (
    <div
      className={`group relative bg-stone-900/40 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl transition-all ${
        isEmerald ? 'hover:border-emerald-500/50' : isPink ? 'hover:border-pink-500/50' : 'hover:border-lime-500/50'
      }`}
    >
      <div className={`aspect-[16/9] ${isEmerald ? 'bg-emerald-950/30' : isPink ? 'bg-pink-950/30' : 'bg-lime-950/30'} flex items-center justify-center relative overflow-hidden`}>
        {isEmerald && (
          <Rabbit className="w-32 h-32 text-emerald-500/20 group-hover:scale-110 transition-transform duration-500" />
        )}
        {isPink && (
          <Dog className="w-32 h-32 text-pink-500/20 group-hover:scale-110 transition-transform duration-500" />
        )}
        {isLime && (
          <Squirrel className="w-32 h-32 text-lime-500/20 group-hover:scale-110 transition-transform duration-500" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 to-transparent opacity-60" />
        {badgeText && (
          <div className={`absolute top-4 right-4 px-3 py-1 ${isLime ? 'bg-lime-600' : 'bg-pink-600'} text-white text-[10px] font-bold rounded-full shadow-lg`}>
            {badgeText}
          </div>
        )}
      </div>
      <div className="p-8 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-white">{title}</h2>
            <p className={`${isEmerald ? 'text-emerald-500' : isPink ? 'text-pink-500' : 'text-lime-500'} text-xs font-bold uppercase tracking-widest`}>
              {category}
            </p>
          </div>
          <span
            className={`px-2 py-1 ${
              isEmerald
                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                : isPink
                ? 'bg-pink-500/10 text-pink-500 border-pink-500/20'
                : 'bg-lime-500/10 text-lime-500 border-lime-500/20'
            } text-[10px] font-bold rounded border`}
          >
            {version}
          </span>
        </div>
        <p className="text-stone-400 text-sm leading-relaxed">{description}</p>
        <button
          onClick={() => onPlay(id)}
          className={`w-full py-4 ${
            isEmerald
              ? 'bg-emerald-600 hover:bg-emerald-500 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]'
              : isPink
              ? 'bg-pink-600 hover:bg-pink-500 group-hover:shadow-[0_0_30_rgba(219,39,119,0.3)]'
              : 'bg-lime-600 hover:bg-lime-500 group-hover:shadow-[0_0_30px_rgba(132,204,22,0.3)]'
          } text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2`}
        >
          PLAY NOW
        </button>
      </div>
    </div>
  );
};

export const RastafariIntegrityBanner: React.FC = () => {
  return (
    <div className="bg-stone-900/20 border border-white/5 p-6 rounded-2xl space-y-3">
      <div className="flex items-center gap-2 text-emerald-500">
        <ShieldCheck className="w-4 h-4" />
        <h3 className="text-[10px] font-bold uppercase tracking-widest">Rastafari Statement</h3>
      </div>
      <p className="text-stone-400 text-[11px] leading-relaxed italic">
        "This collection is a <span className="text-emerald-400 font-bold">Babylon-Free</span> production. We stand for peace, love, and the upliftment of all people. Materialism has no love. We reject the systemic chaos of Babylon. <span className="text-red-400/80">This game is not suitable for sex offenders.</span>"
      </p>
    </div>
  );
};

export const TechnicalFeaturesList: React.FC = () => {
  return (
    <div className="bg-stone-900/20 border border-white/5 p-6 rounded-2xl space-y-3">
      <div className="flex items-center gap-2 text-blue-500">
        <Zap className="w-4 h-4" />
        <h3 className="text-[10px] font-bold uppercase tracking-widest">Technical Specs</h3>
      </div>
      <ul className="text-stone-400 text-[11px] space-y-1 list-disc list-inside">
        <li>64-Bit Precision Architecture</li>
        <li>High-Fidelity Polyphonic Spatial Audio</li>
        <li>Advanced Perspective Projection Pipeline</li>
        <li>Full Screen Reader & Accessibility Bus</li>
      </ul>
    </div>
  );
};

export const LicensingInformation: React.FC = () => {
  return (
    <div className="bg-stone-900/20 border border-white/5 p-6 rounded-2xl space-y-3">
      <div className="flex items-center gap-2 text-pink-500">
        <Info className="w-4 h-4" />
        <h3 className="text-[10px] font-bold uppercase tracking-widest">Licensing</h3>
      </div>
      <div className="text-stone-400 text-[11px] space-y-2">
        <p>Licensed under <span className="text-white">GNU GPL v3.0</span></p>
        <p>Creative Commons <span className="text-white">Attribution-ShareAlike 4.0</span> International License</p>
      </div>
    </div>
  );
};
