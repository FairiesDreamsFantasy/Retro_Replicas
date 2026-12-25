import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Info, Zap, Github, Cpu, Sparkles } from 'lucide-react';
import {
  LandingHero,
  AdventureCard,
  RastafariIntegrityBanner,
  TechnicalFeaturesList,
  LicensingInformation
} from './General';

export * from './General';

export interface LandingPageProps {
  onSelectGame: (game: 'RabbitRideZion' | 'PoodleRideAdventure' | 'OpossumRideAdventure') => void;
  onOpenSystemHub: () => void;
  onOpenInsertAI?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onSelectGame,
  onOpenSystemHub,
  onOpenInsertAI
}) => {
  return (
    <div className="min-h-screen bg-[#050505] text-stone-100 flex flex-col items-center justify-center p-6 font-sans selection:bg-emerald-500/30 overflow-hidden">
      {/* Background Decorative Lighting Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-900/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-5xl w-full space-y-12 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <LandingHero onOpenInsertAI={onOpenInsertAI} />
        </motion.div>

        {/* Adventure Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            whileHover={{ y: -8 }}
          >
            <AdventureCard
              id="RabbitRideZion"
              title="Rabbit Ride Zion"
              category="Garden of Peace"
              version="v1.1"
              description="Ride a magnificent white rabbit through a lush, sacred garden. Optimized for accessibility, 64-bit logic, and spatial audio immersion."
              themeColor="emerald"
              onPlay={onSelectGame}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            whileHover={{ y: -8 }}
          >
            <AdventureCard
              id="PoodleRideAdventure"
              title="Poodle Ride"
              category="Adventure"
              version="v1.0"
              description="Experience the elegance of riding a giant white poodle through the vibrant streets and grand estates of Ghana and New Kinxton City."
              themeColor="pink"
              onPlay={onSelectGame}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            whileHover={{ y: -8 }}
          >
            <AdventureCard
              id="OpossumRideAdventure"
              title="Opossum Ride"
              category="High-Fidelity Adventure"
              version="v0.0.7"
              description="An elegant ride on an opossum. Experience diverse worlds from a rider's perspective (POV). Dodge moose, outrun monkeys, and enjoy a purely scientific experience."
              themeColor="lime"
              badgeText="NEW"
              onPlay={onSelectGame}
            />
          </motion.div>
        </div>

        {/* System & Ethos Specifications */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <RastafariIntegrityBanner />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <TechnicalFeaturesList />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <LicensingInformation />
          </motion.div>
        </div>

        {/* Modular Footer */}
        <footer className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-stone-500 text-[10px] font-bold uppercase tracking-widest">
          <div className="flex items-center gap-6 flex-wrap">
            <button
              onClick={onOpenSystemHub}
              className="hover:text-emerald-400 transition-colors flex items-center gap-2 text-stone-300 font-bold"
            >
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              64-Bit System Hub & Engine Matrix
            </button>
            {onOpenInsertAI && (
              <button
                onClick={onOpenInsertAI}
                className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-cyan-400 font-bold"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Insert AI
              </button>
            )}
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center gap-4 text-stone-500 ml-4">
              <span>© 2026 Fairies Dreams & Fantasy</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
