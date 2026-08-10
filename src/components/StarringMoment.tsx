import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Star, Film, Flame } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface StarringMomentProps {
  herName: string;
  headline: string;
  statement: string;
}

export const StarringMoment: React.FC<StarringMomentProps> = ({
  herName,
  headline,
  statement,
}) => {
  return (
    <section id="starring-moment" className="relative py-32 px-4 w-full bg-slate-950 overflow-hidden text-center flex flex-col items-center justify-center min-h-screen">
      {/* Dramatic Cinema Spotlight Beams */}
      <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-b from-amber-400/15 via-rose-500/10 to-transparent blur-3xl pointer-events-none transform -rotate-12 animate-spotlight" />
      <div className="absolute top-0 right-1/4 w-1/2 h-full bg-gradient-to-b from-purple-500/15 via-pink-500/10 to-transparent blur-3xl pointer-events-none transform rotate-12 animate-spotlight" style={{ animationDelay: '6s' }} />

      {/* Cinematic Film Strip Marquee Accent */}
      <div className="relative z-10 mb-8 inline-flex items-center gap-3 px-5 py-2 rounded-full border border-amber-400/40 bg-amber-400/10 backdrop-blur-md text-amber-300 text-xs sm:text-sm font-sans-clean font-extrabold uppercase tracking-widest shadow-2xl shadow-amber-500/20">
        <Film className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '10s' }} />
        <span>Chapter V • The Main Character</span>
        <Film className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '10s' }} />
      </div>

      {/* Title Card Box */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="relative z-10 max-w-5xl mx-auto p-8 sm:p-16 rounded-3xl bg-slate-900/80 border-2 border-amber-400/40 shadow-[0_0_80px_rgba(251,191,36,0.15)] backdrop-blur-2xl"
      >
        {/* Decorative Corner Stars */}
        <div className="absolute top-4 left-4 text-amber-400 text-xl animate-pulse">★</div>
        <div className="absolute top-4 right-4 text-amber-400 text-xl animate-pulse">★</div>
        <div className="absolute bottom-4 left-4 text-amber-400 text-xl animate-pulse">★</div>
        <div className="absolute bottom-4 right-4 text-amber-400 text-xl animate-pulse">★</div>

        <p className="font-cinzel text-sm sm:text-base text-amber-300 tracking-[0.3em] uppercase font-bold mb-2">
          World Premiere • Starring You
        </p>

        {/* HER NAME IN LIGHTS */}
        <h2 className="font-cinzel text-5xl sm:text-7xl md:text-9xl font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-300 to-amber-100 drop-shadow-[0_0_35px_rgba(251,191,36,0.5)] tracking-wider my-4">
          {herName}
        </h2>

        {/* Powerful Caption Statement Box */}
        <div className="p-6 sm:p-10 rounded-2xl bg-slate-950/80 border border-amber-400/30 shadow-inner max-w-3xl mx-auto my-6">
          <p className="font-serif-display text-xl sm:text-3xl text-amber-200 leading-relaxed italic font-semibold">
            "{statement}"
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4 text-xs font-sans-clean font-bold uppercase tracking-widest text-amber-300/80">
          <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20">
            <Star className="w-3.5 h-3.5 fill-amber-400" /> Irreplaceable
          </span>
          <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-400/10 border border-rose-400/20 text-rose-300">
            <Flame className="w-3.5 h-3.5 fill-rose-400" /> Pure Sunshine
          </span>
          <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-400/10 border border-purple-400/20 text-purple-300">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Unmatched Energy
          </span>
        </div>
      </motion.div>
    </section>
  );
};
