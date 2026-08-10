import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MapPin, Camera, RotateCw, Heart, Eye } from 'lucide-react';
import { MemoryItem } from '../types';
import { soundEngine } from '../utils/soundEngine';

interface MemoryTimelineProps {
  memories: MemoryItem[];
  herName: string;
  onUploadPhotoForMemory: (memoryId: string) => void;
}

export const MemoryTimeline: React.FC<MemoryTimelineProps> = ({
  memories,
  herName,
  onUploadPhotoForMemory,
}) => {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<string>(memories[0]?.id || '');

  const toggleFlip = (id: string) => {
    soundEngine.playSparkle();
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="memory-timeline" className="relative py-24 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-sans-clean font-semibold uppercase tracking-widest mb-3"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Chapter II • Memory Lane</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-cinzel text-3xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-200 to-pink-300 mb-4"
        >
          Who You Are To Us
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif-display text-base sm:text-xl text-slate-300 max-w-2xl mx-auto italic"
        >
          A timeline of golden moments, unforgettable laughs, and core memories with {herName}.
        </motion.p>
      </div>

      {/* Memory Timeline Container */}
      <div className="relative">
        {/* Central Vertical Timeline Spine for Desktop */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-500/10 via-amber-400/40 to-rose-500/10" />

        <div className="space-y-12 md:space-y-24">
          {memories.map((mem, idx) => {
            const isEven = idx % 2 === 0;
            const isFlipped = flippedCards[mem.id];

            return (
              <motion.div
                key={mem.id}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Memory Card Side */}
                <div className="w-full md:w-1/2">
                  <div className="group relative perspective-1000">
                    {/* Frame Container */}
                    <div
                      className={`relative w-full min-h-[380px] rounded-3xl p-6 transition-all duration-700 transform-style-3d bg-slate-900/90 border border-slate-800 hover:border-rose-500/40 shadow-2xl shadow-slate-950 ${
                        isFlipped ? '[transform:rotateY(180deg)]' : ''
                      }`}
                    >
                      {/* FRONT OF CARD */}
                      <div className="w-full h-full flex flex-col justify-between">
                        {/* Polaroid / Photo Slot Frame */}
                        <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner group-hover:shadow-rose-500/10 transition-shadow">
                          {mem.imageUrl ? (
                            <img
                              src={mem.imageUrl}
                              alt={mem.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${mem.fallbackGradient} p-6 flex flex-col items-center justify-center text-center relative overflow-hidden`}>
                              {/* Soft overlay pattern */}
                              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                              
                              <Heart className="w-12 h-12 text-white/80 mb-3 animate-pulse" />
                              <span className="font-sans-clean font-bold text-white text-base tracking-wide drop-shadow-md">
                                {mem.title}
                              </span>
                              <span className="text-xs text-white/80 mt-1 font-mono bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                                [PHOTO PLACEHOLDER]
                              </span>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onUploadPhotoForMemory(mem.id);
                                }}
                                className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-sans-clean font-medium transition-colors cursor-pointer"
                              >
                                <Camera className="w-3.5 h-3.5" />
                                <span>Upload Photo for {mem.title.split(':')[0]}</span>
                              </button>
                            </div>
                          )}

                          {/* Year Badge */}
                          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-rose-300 font-sans-clean text-xs font-bold">
                            {mem.yearTag}
                          </div>

                          {/* Location Tag */}
                          {mem.location && (
                            <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-200 text-xs font-sans-clean">
                              <MapPin className="w-3 h-3 text-amber-400" />
                              <span>{mem.location}</span>
                            </div>
                          )}
                        </div>

                        {/* Title and Short Caption Preview */}
                        <div className="mt-4 flex items-center justify-between gap-4">
                          <div>
                            <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-rose-100">
                              {mem.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-400 line-clamp-1 mt-1 font-sans-clean">
                              {mem.caption}
                            </p>
                          </div>

                          <button
                            onClick={() => toggleFlip(mem.id)}
                            className="shrink-0 p-2.5 rounded-full bg-slate-800 hover:bg-rose-500/20 hover:text-rose-300 text-slate-300 transition-colors cursor-pointer"
                            title="Flip to read memory caption"
                          >
                            <RotateCw className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* BACK OF CARD (CAPTION REVEAL) */}
                      <div className="absolute inset-0 w-full h-full rounded-3xl p-6 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-rose-500/30 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden]">
                        <div>
                          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                            <span className="text-xs font-mono text-rose-400 uppercase tracking-widest">
                              {mem.yearTag} • Memory Details
                            </span>
                            <button
                              onClick={() => toggleFlip(mem.id)}
                              className="text-xs text-slate-400 hover:text-rose-300 flex items-center gap-1"
                            >
                              <RotateCw className="w-3.5 h-3.5" /> Back
                            </button>
                          </div>

                          <h4 className="font-serif-display text-xl text-amber-200 font-bold mt-4 mb-2">
                            {mem.title}
                          </h4>

                          <p className="font-serif-display text-base text-slate-200 italic leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 my-3">
                            "{mem.caption}"
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-400 font-sans-clean pt-3 border-t border-slate-800">
                          <span>Dedicated to {herName}</span>
                          <button
                            onClick={() => onUploadPhotoForMemory(mem.id)}
                            className="text-rose-400 hover:underline flex items-center gap-1"
                          >
                            <Camera className="w-3.5 h-3.5" /> Change Photo
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Timeline Node Dot */}
                <div className="hidden md:flex shrink-0 w-12 h-12 rounded-full bg-slate-900 border-2 border-rose-500/80 items-center justify-center text-rose-300 shadow-lg shadow-rose-500/20 z-10">
                  <Sparkles className="w-5 h-5 text-amber-300" />
                </div>

                {/* Opposite Decorative Side */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <div className={`p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm ${
                    isEven ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                    <span className="text-rose-400 font-mono text-xs font-semibold uppercase tracking-widest">
                      {mem.yearTag}
                    </span>
                    <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-slate-100 mt-1 mb-2">
                      {mem.title}
                    </h3>
                    <p className="font-sans-clean text-sm text-slate-300 leading-relaxed">
                      {mem.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
