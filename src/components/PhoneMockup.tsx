import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { phoneScreens } from '../data/mockData';

const PhoneMockup: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="relative">
      <motion.div
        className="absolute -inset-4 rounded-[3rem] bg-gradient-to-r from-[#00C9FF]/20 to-[#92FE9D]/20 blur-2xl"
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div
        className="relative w-[260px] sm:w-[280px] h-[520px] sm:h-[560px] rounded-[3rem] border-[6px] border-[#1a1f35] bg-[#0d1225] shadow-2xl shadow-black/50 overflow-hidden"
        whileHover={{ rotateY: 5, rotateX: -5 }}
        transition={{ type: 'spring', stiffness: 300 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#0d1225] rounded-b-2xl z-20" />

        <div className="absolute top-3 left-0 right-0 flex justify-between px-8 z-20 text-white/60 text-[10px] font-medium">
          <span>9:41</span>
          <div className="flex gap-1 items-center">
            <span className="w-4 h-2 border border-white/60 rounded-sm" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 pt-12"
          >
            <img
              src={phoneScreens[active].image}
              alt={phoneScreens[active].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1225] via-transparent to-transparent" />
            <div className="absolute bottom-20 left-0 right-0 px-6">
              <p className="text-white font-semibold text-lg">{phoneScreens[active].title}</p>
              <p className="text-white/50 text-sm">Interface utilisateur</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
          {phoneScreens.map((screen, i) => (
            <button
              key={screen.id}
              type="button"
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? 'w-8 bg-[#40E0D0]' : 'w-1.5 bg-white/30'
              }`}
              aria-label={screen.title}
            />
          ))}
        </div>

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/30 rounded-full z-20" />
      </motion.div>

      <motion.div
        className="absolute -right-4 sm:-right-8 top-1/4 px-3 py-2 rounded-xl bg-[#007BFF]/90 backdrop-blur text-white text-xs font-medium shadow-lg"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
      >
        Push active
      </motion.div>

      <motion.div
        className="absolute -left-4 sm:-left-8 bottom-1/3 px-3 py-2 rounded-xl bg-[#7B1FA2]/90 backdrop-blur text-white text-xs font-medium shadow-lg"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      >
        Auth securisee
      </motion.div>
    </div>
  );
};

export default PhoneMockup;
