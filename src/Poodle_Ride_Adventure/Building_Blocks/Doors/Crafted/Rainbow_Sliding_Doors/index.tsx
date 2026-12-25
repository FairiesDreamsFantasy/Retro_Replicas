import React from 'react';
import { motion } from 'motion/react';

export const RainbowSlidingDoor: React.FC<{ isOpen: boolean }> = ({ isOpen }) => {
  return (
    <div className="relative w-full h-full overflow-hidden flex">
      <motion.div
        initial={false}
        animate={{ x: isOpen ? '-100%' : '0%' }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="w-1/2 h-full bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 border-r border-white/20 shadow-xl"
      />
      <motion.div
        initial={false}
        animate={{ x: isOpen ? '100%' : '0%' }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="w-1/2 h-full bg-gradient-to-l from-blue-500 via-indigo-500 to-purple-500 border-l border-white/20 shadow-xl"
      />
    </div>
  );
};

export default RainbowSlidingDoor;
