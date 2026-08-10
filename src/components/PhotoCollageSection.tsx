import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Image as ImageIcon, Sparkles, Upload, X, ZoomIn, ChevronLeft, ChevronRight, Grid, LayoutGrid, Film, Heart, Download } from 'lucide-react';
import { MemoryItem, AppConfig } from '../types';
import { soundEngine } from '../utils/soundEngine';

interface PhotoCollageSectionProps {
  memories: MemoryItem[];
  appConfig: AppConfig;
  onUpdateMemoryPhoto: (memoryId: string, photoUrl: string) => void;
  onOpenPersonalize: () => void;
}

export const PhotoCollageSection: React.FC<PhotoCollageSectionProps> = ({
  memories,
  appConfig,
  onUpdateMemoryPhoto,
  onOpenPersonalize,
}) => {
  const [activeLayout, setActiveLayout] = useState<'grid' | 'polaroid' | 'reel'>('polaroid');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [extraPhotos, setExtraPhotos] = useState<{ id: string; title: string; imageUrl: string; caption: string }[]>([]);

  // Consolidate all photos into one album
  const allCards = [
    ...memories.map((m) => ({
      id: m.id,
      title: m.title,
      tag: m.yearTag,
      caption: m.caption,
      location: m.location,
      imageUrl: m.imageUrl,
      gradient: m.fallbackGradient,
      isMemory: true,
    })),
    ...(appConfig.heroPhotoUrl
      ? [
          {
            id: 'hero-photo',
            title: `${appConfig.herName} • Main Character`,
            tag: 'Shining Star',
            caption: 'The brightest star in our galaxy!',
            location: 'World Premiere',
            imageUrl: appConfig.heroPhotoUrl,
            gradient: 'from-amber-500 via-rose-500 to-purple-700',
            isMemory: false,
          },
        ]
      : []),
    ...extraPhotos.map((ep) => ({
      id: ep.id,
      title: ep.title,
      tag: 'Bonus Moment',
      caption: ep.caption,
      location: 'Celebration Album',
      imageUrl: ep.imageUrl,
      gradient: 'from-pink-500 via-rose-600 to-amber-600',
      isMemory: false,
    })),
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, targetId: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    soundEngine.playSuccessChime();
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (targetId === 'extra') {
        setExtraPhotos((prev) => [
          ...prev,
          {
            id: `extra-${Date.now()}`,
            title: `Special Moment #${prev.length + 1}`,
            imageUrl: result,
            caption: 'A cherished snapshot added to the clubbed gallery!',
          },
        ]);
      } else {
        onUpdateMemoryPhoto(targetId, result);
      }
    };
    reader.readAsDataURL(file);
  };

  const openLightbox = (index: number) => {
    soundEngine.playSparkle();
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextPhoto = () => {
    if (lightboxIndex !== null) {
      soundEngine.playSparkle();
      setLightboxIndex((lightboxIndex + 1) % allCards.length);
    }
  };

  const prevPhoto = () => {
    if (lightboxIndex !== null) {
      soundEngine.playSparkle();
      setLightboxIndex((lightboxIndex - 1 + allCards.length) % allCards.length);
    }
  };

  // Polaroid rotation classes for organic scatter effect
  const rotations = ['-rotate-2 hover:rotate-0', 'rotate-3 hover:rotate-0', '-rotate-3 hover:rotate-0', 'rotate-2 hover:rotate-0', '-rotate-1 hover:rotate-0'];

  return (
    <section id="photo-collage" className="relative py-24 px-4 max-w-6xl mx-auto overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-sans-clean font-bold uppercase tracking-widest mb-3">
          <Camera className="w-4 h-4 text-amber-400" />
          <span>The Memory Vault • Clubbed Gallery</span>
        </div>

        <h2 className="font-cinzel text-3xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-200 to-pink-300 mb-4">
          All Core Memories • Clubbed Together
        </h2>

        <p className="font-serif-display text-base sm:text-xl text-slate-300 italic max-w-2xl mx-auto">
          Every chapter, classical notes, career milestones, Telugu gang road trips, divine moments, and serene kindness gathered in one place.
        </p>

        {/* CONTROLS: Layout Switcher & Upload Button */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex p-1 rounded-full bg-slate-900/90 border border-slate-800 shadow-xl backdrop-blur-md">
            <button
              onClick={() => setActiveLayout('polaroid')}
              className={`px-4 py-2 rounded-full text-xs font-sans-clean font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeLayout === 'polaroid' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Polaroid Collage</span>
            </button>

            <button
              onClick={() => setActiveLayout('grid')}
              className={`px-4 py-2 rounded-full text-xs font-sans-clean font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeLayout === 'grid' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Photo Grid</span>
            </button>

            <button
              onClick={() => setActiveLayout('reel')}
              className={`px-4 py-2 rounded-full text-xs font-sans-clean font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeLayout === 'reel' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Filmstrip Reel</span>
            </button>
          </div>

          <label className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white font-sans-clean font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer flex items-center gap-2">
            <Upload className="w-3.5 h-3.5" />
            <span>Add Extra Photo to Collage</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload(e, 'extra')}
              className="hidden"
            />
          </label>
        </div>
      </motion.div>

      {/* GALLERY CONTENT BASED ON ACTIVE LAYOUT */}

      {/* 1. POLAROID SCATTER COLLAGE */}
      {activeLayout === 'polaroid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {allCards.map((card, idx) => {
            const rotClass = rotations[idx % rotations.length];
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className={`group relative bg-amber-50/95 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-2xl transition-all duration-300 transform ${rotClass} hover:scale-105 hover:z-20 cursor-pointer`}
                onClick={() => openLightbox(idx)}
              >
                {/* Image Frame */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-950 border border-slate-200/20 shadow-inner flex items-center justify-center">
                  {card.imageUrl ? (
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${card.gradient} flex flex-col items-center justify-center p-6 text-center text-white relative`}>
                      <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mb-3 border border-white/20">
                        <ImageIcon className="w-6 h-6 text-amber-200" />
                      </div>
                      <span className="font-cinzel text-base font-bold text-white drop-shadow-md">
                        {card.title}
                      </span>
                      <span className="text-xs text-rose-100/80 mt-1 font-sans-clean">
                        {card.tag}
                      </span>
                    </div>
                  )}

                  {/* Zoom Badge */}
                  <div className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/70 text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                    <ZoomIn className="w-4 h-4" />
                  </div>

                  {/* Tag Overlay */}
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 text-amber-300 text-[10px] font-sans-clean font-bold tracking-wider uppercase border border-amber-400/20 backdrop-blur-md">
                    {card.tag}
                  </div>
                </div>

                {/* Polaroid Bottom Caption */}
                <div className="mt-4 text-center px-1">
                  <h3 className="font-serif-display text-lg font-bold text-slate-900 dark:text-rose-100 line-clamp-1">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-sans-clean line-clamp-2 mt-1 italic">
                    "{card.caption}"
                  </p>
                  {card.location && (
                    <p className="text-[10px] text-rose-500 dark:text-amber-400 font-sans-clean mt-2 font-semibold tracking-wider uppercase">
                      📍 {card.location}
                    </p>
                  )}
                </div>

                {/* Direct Upload Trigger on Polaroid */}
                {card.isMemory && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-center"
                  >
                    <label className="text-[11px] text-amber-600 dark:text-amber-300 hover:text-rose-500 font-sans-clean font-bold flex items-center gap-1 cursor-pointer">
                      <Upload className="w-3 h-3" />
                      <span>Swap Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, card.id)}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 2. GRID ALBUM */}
      {activeLayout === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
          {allCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl hover:border-amber-400/50 transition-all cursor-pointer"
              onClick={() => openLightbox(idx)}
            >
              <div className="aspect-square relative overflow-hidden bg-slate-950 flex items-center justify-center">
                {card.imageUrl ? (
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${card.gradient} flex flex-col items-center justify-center p-6 text-center text-white`}>
                    <ImageIcon className="w-8 h-8 text-amber-200 mb-2 opacity-80" />
                    <span className="font-cinzel font-bold text-lg">{card.title}</span>
                    <span className="text-xs text-rose-200 mt-1">{card.tag}</span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-0 inset-x-0 p-4 text-left">
                  <span className="text-[10px] font-sans-clean font-bold text-amber-300 uppercase tracking-widest">
                    {card.tag}
                  </span>
                  <h3 className="font-serif-display text-base font-bold text-white line-clamp-1">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-sans-clean line-clamp-1 mt-0.5">
                    {card.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* 3. FILMSTRIP REEL */}
      {activeLayout === 'reel' && (
        <div className="relative z-10 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-amber-500/50">
          <div className="flex gap-6 min-w-max px-2">
            {allCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="w-72 bg-slate-900 border-x-4 border-y border-slate-800 rounded-xl p-3 shadow-2xl relative cursor-pointer group"
                onClick={() => openLightbox(idx)}
              >
                {/* Film Sprockets Top & Bottom */}
                <div className="flex justify-between px-1 mb-2">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-2.5 h-2 bg-slate-800 rounded-sm" />
                  ))}
                </div>

                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-slate-950 relative">
                  {card.imageUrl ? (
                    <img src={card.imageUrl} alt={card.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${card.gradient} flex items-center justify-center p-4 text-center text-white`}>
                      <span className="font-cinzel text-sm font-bold">{card.title}</span>
                    </div>
                  )}
                </div>

                <div className="mt-3 text-left">
                  <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                    Frame #{idx + 1} • {card.tag}
                  </p>
                  <h4 className="font-serif-display text-sm font-bold text-rose-100 line-clamp-1">
                    {card.title}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                    "{card.caption}"
                  </p>
                </div>

                <div className="flex justify-between px-1 mt-3 pt-2 border-t border-slate-800">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-2.5 h-2 bg-slate-800 rounded-sm" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <div
              className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-left overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Arrows */}
              <button
                onClick={prevPhoto}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextPhoto}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Content Grid */}
              {(() => {
                const card = allCards[lightboxIndex];
                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {/* Image Box */}
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center relative">
                      {card.imageUrl ? (
                        <img
                          src={card.imageUrl}
                          alt={card.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${card.gradient} flex flex-col items-center justify-center p-8 text-center text-white`}>
                          <Sparkles className="w-12 h-12 text-amber-200 mb-3" />
                          <h3 className="font-cinzel text-2xl font-bold">{card.title}</h3>
                          <p className="text-xs text-rose-200 mt-2">{card.tag}</p>
                        </div>
                      )}
                    </div>

                    {/* Details Box */}
                    <div className="flex flex-col justify-between h-full py-2">
                      <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
                          <span>{card.tag}</span>
                          {card.location && <span>• 📍 {card.location}</span>}
                        </div>

                        <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-white mb-3">
                          {card.title}
                        </h3>

                        <p className="font-serif-display text-base sm:text-lg text-slate-200 italic leading-relaxed mb-6">
                          "{card.caption}"
                        </p>
                      </div>

                      {/* Bottom Actions */}
                      <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-3 items-center justify-between">
                        <span className="text-xs text-slate-500 font-sans-clean">
                          Photo {lightboxIndex + 1} of {allCards.length}
                        </span>

                        {card.isMemory && (
                          <label className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload New Photo</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, card.id)}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
