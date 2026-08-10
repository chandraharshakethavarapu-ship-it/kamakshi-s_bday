import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, ChevronDown, Music, Volume2, VolumeX, Camera } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface OpeningSceneProps {
  herName: string;
  subtitleTag: string;
  welcomeLine: string;
  heroPhotoUrl?: string;
  onExploreClick: () => void;
  onOpenPersonalize: () => void;
}

export const OpeningScene: React.FC<OpeningSceneProps> = ({
  herName,
  subtitleTag,
  welcomeLine,
  heroPhotoUrl,
  onExploreClick,
  onOpenPersonalize,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Twinkling star particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Create 100 stars
    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.4,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
      direction: Math.random() > 0.5 ? 1 : -1,
      color: ['#f472b6', '#fbbf24', '#38bdf8', '#c084fc', '#ffffff'][Math.floor(Math.random() * 5)]
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      stars.forEach((star) => {
        star.alpha += star.speed * star.direction;
        if (star.alpha >= 1) {
          star.alpha = 1;
          star.direction = -1;
        } else if (star.alpha <= 0.1) {
          star.alpha = 0.1;
          star.direction = 1;
        }

        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = star.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const nameLetters = herName.split('');

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between items-center text-center px-4 py-12 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background Star Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Ambient Gradient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header Tag */}
      <div className="relative z-10 pt-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 backdrop-blur-md text-rose-300 text-xs sm:text-sm font-sans-clean font-medium tracking-wide shadow-lg shadow-rose-950/40"
        >
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
          <span>{subtitleTag}</span>
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
        </motion.div>
      </div>

      {/* Hero Name & Story Introduction */}
      <div className="relative z-10 my-auto py-8 max-w-4xl mx-auto flex flex-col items-center">
        {/* Hero Photo or Avatar Frame if present or placeholder */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative mb-8 group cursor-pointer"
          onClick={onOpenPersonalize}
          title="Click to add Kamakshi's photo"
        >
          <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 shadow-2xl shadow-rose-500/25 relative group-hover:scale-105 transition-all duration-500">
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 flex items-center justify-center relative border-2 border-slate-950">
              {heroPhotoUrl ? (
                <img
                  src={heroPhotoUrl}
                  alt={herName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-purple-900/60 via-rose-900/50 to-slate-900 flex flex-col items-center justify-center p-4 text-center">
                  <Heart className="w-10 h-10 text-rose-400 mb-2 animate-bounce" />
                  <span className="text-xs text-rose-200/80 font-sans-clean font-medium">
                    [PHOTO PLACEHOLDER]
                  </span>
                  <span className="text-[10px] text-amber-300/80 mt-1 flex items-center gap-1">
                    <Camera className="w-3 h-3" /> Click to add
                  </span>
                </div>
              )}
            </div>
            {/* Crown ornament */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-2xl filter drop-shadow-md animate-bounce" style={{ animationDuration: '3s' }}>
              👑
            </div>
          </div>
        </motion.div>

        {/* Letter-by-letter Name Reveal */}
        <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-2 mb-4">
          {nameLetters.map((letter, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.4 + idx * 0.1,
                type: 'spring',
                stiffness: 120
              }}
              className="font-cinzel text-4xl sm:text-6xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-300 to-pink-400 drop-shadow-[0_10px_20px_rgba(225,29,72,0.4)]"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Welcome Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="font-serif-display text-xl sm:text-3xl md:text-4xl text-rose-100 max-w-2xl leading-relaxed italic px-4 mt-2"
        >
          "{welcomeLine}"
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="text-slate-400 font-sans-clean text-xs sm:text-sm mt-4 tracking-wider uppercase font-medium"
        >
          Welcome to {herName}'s Personalized Birthday Experience
        </motion.p>
      </div>

      {/* Call To Action Button & Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.9 }}
        className="relative z-10 pb-6 flex flex-col items-center gap-4"
      >
        <button
          onClick={() => {
            soundEngine.playSparkle();
            onExploreClick();
          }}
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white font-sans-clean font-semibold text-base shadow-xl shadow-rose-600/30 hover:shadow-rose-600/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-amber-200 animate-pulse" />
          <span>Begin {herName}'s Journey</span>
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </button>

        <p className="text-slate-500 text-xs font-sans-clean">
          Scroll down or tap to unfold the story
        </p>
      </motion.div>
    </section>
  );
};
