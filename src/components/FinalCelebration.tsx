import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Flame, Gift, Volume2, Music, Check, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/soundEngine';

interface FinalCelebrationProps {
  herName: string;
  closingMessage: string;
  signatureLine: string;
}

export const FinalCelebration: React.FC<FinalCelebrationProps> = ({
  herName,
  closingMessage,
  signatureLine,
}) => {
  const [candlesLit, setCandlesLit] = useState<boolean[]>([true, true, true, true, true]);
  const [wishMade, setWishMade] = useState<boolean>(false);
  const [userWishText, setUserWishText] = useState<string>('');
  const [submittedWish, setSubmittedWish] = useState<string | null>(null);

  const toggleCandle = (index: number) => {
    const updated = [...candlesLit];
    updated[index] = !updated[index];
    setCandlesLit(updated);

    if (updated[index]) {
      soundEngine.playSparkle();
    } else {
      soundEngine.playBlowoutSound();
    }
  };

  const handleBlowAllCandles = () => {
    setCandlesLit([false, false, false, false, false]);
    soundEngine.playBlowoutSound();
    soundEngine.playCheerCelebration();

    // Trigger grand fireworks confetti burst
    const count = 200;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  const handleTriggerGrandFireworks = () => {
    soundEngine.playCheerCelebration();
    soundEngine.startBgm();

    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;

    const interval: number = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({
        particleCount,
        spread: 360,
        startVelocity: 30,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ['#f472b6', '#fbbf24', '#38bdf8', '#c084fc', '#e11d48']
      });
    }, 250);
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userWishText) return;

    soundEngine.playSuccessChime();
    setSubmittedWish(userWishText);
    setWishMade(true);
    handleTriggerGrandFireworks();
  };

  const litCount = candlesLit.filter(Boolean).length;

  return (
    <section id="final-celebration" className="relative py-24 px-4 max-w-5xl mx-auto text-center overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-sans-clean font-bold uppercase tracking-widest mb-3">
          <Gift className="w-4 h-4 text-rose-400" />
          <span>Final Chapter • The Grand Celebration</span>
        </div>

        <h2 className="font-cinzel text-4xl sm:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-200 to-pink-300 mb-4">
          Happy Birthday, {herName}!
        </h2>

        <p className="font-serif-display text-lg sm:text-2xl text-slate-200 italic max-w-2xl mx-auto">
          Make a wish, blow out the candles, and let the celebration ring across the stars!
        </p>
      </motion.div>

      {/* INTERACTIVE BIRTHDAY CAKE & CANDLES */}
      <div className="relative z-10 my-12 flex flex-col items-center">
        {/* Cake Container */}
        <div className="relative w-72 sm:w-80 flex flex-col items-center group">
          {/* Candle Flames Row */}
          <div className="flex justify-center gap-4 sm:gap-6 mb-2 z-20">
            {candlesLit.map((isLit, idx) => (
              <div
                key={idx}
                onClick={() => toggleCandle(idx)}
                className="flex flex-col items-center cursor-pointer group/candle"
                title={isLit ? "Click to blow out candle" : "Click to light candle"}
              >
                {/* Flame */}
                {isLit ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-4 h-6 sm:w-5 sm:h-7 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white filter drop-shadow-[0_0_12px_rgba(251,191,36,0.9)] animate-flicker"
                  />
                ) : (
                  <div className="w-2 h-4 rounded-full bg-slate-700/60 opacity-40" />
                )}

                {/* Candle Stick */}
                <div className="w-2.5 h-12 sm:h-14 bg-gradient-to-b from-rose-300 via-pink-400 to-purple-500 rounded-t-sm shadow-md border-x border-pink-200/40 relative">
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.4)_4px,rgba(255,255,255,0.4)_8px)]" />
                </div>
              </div>
            ))}
          </div>

          {/* Top Layer Cake */}
          <div className="w-56 sm:w-64 h-16 rounded-t-3xl bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 shadow-xl border-t border-rose-200 flex items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 w-full h-4 bg-white/40 rounded-b-full shadow-inner" />
            <span className="font-serif-display text-white font-bold text-sm tracking-widest uppercase drop-shadow-md">
              {herName} ✨
            </span>
          </div>

          {/* Middle Layer Cake */}
          <div className="w-64 sm:w-72 h-16 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 shadow-xl border-t border-rose-300 flex items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 w-full h-4 bg-white/30 rounded-b-full shadow-inner" />
            <span className="text-white/90 text-xs font-sans-clean tracking-wider">
              ❤️ Celebrated & Loved ❤️
            </span>
          </div>

          {/* Bottom Layer Cake Base */}
          <div className="w-72 sm:w-80 h-20 rounded-b-3xl bg-gradient-to-r from-purple-600 via-rose-600 to-amber-500 shadow-2xl border-t border-rose-300 flex items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 w-full h-5 bg-white/30 rounded-b-full shadow-inner" />
            <div className="flex items-center gap-2 text-white font-cinzel font-black text-lg tracking-wider">
              <span>★</span>
              <span>HAPPY BIRTHDAY</span>
              <span>★</span>
            </div>
          </div>

          {/* Cake Stand Plate */}
          <div className="w-80 sm:w-96 h-4 bg-gradient-to-r from-slate-300 via-slate-100 to-slate-300 rounded-full shadow-2xl mt-1 border-t border-white" />
        </div>

        {/* Candle Action Controls */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {litCount > 0 ? (
            <button
              onClick={handleBlowAllCandles}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-pink-600 text-white font-sans-clean font-bold text-sm shadow-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <Flame className="w-4 h-4 text-amber-200" />
              <span>Blow Out All Candles ({litCount})</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setCandlesLit([true, true, true, true, true]);
                soundEngine.playSparkle();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-300 font-sans-clean font-bold text-sm border border-amber-400/30 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Relight Candles 🕯️</span>
            </button>
          )}

          <button
            onClick={handleTriggerGrandFireworks}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-600 to-purple-600 text-white font-sans-clean font-bold text-sm shadow-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span>Celebrate {herName} 🎉</span>
          </button>
        </div>
      </div>

      {/* MAKE A WISH FORM / REVEAL */}
      <div className="relative z-10 max-w-2xl mx-auto my-12 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
        {!submittedWish ? (
          <form onSubmit={handleWishSubmit} className="text-left font-sans-clean">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="font-cinzel text-xl font-bold text-rose-200">
                Make a Birthday Wish for {herName}
              </h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Write a wish or blessing for {herName}'s year ahead to seal the celebration!
            </p>

            <div className="relative">
              <textarea
                rows={3}
                value={userWishText}
                onChange={(e) => setUserWishText(e.target.value)}
                placeholder={`[WISH: "May Kamakshi's upcoming year be filled with unforgettable travels, boundless prosperity, and joyful days..."]`}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500 font-serif-display text-base"
                required
              />
              <button
                type="submit"
                className="mt-3 w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-bold text-sm shadow-lg hover:scale-105 transition-transform cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Seal Wish with Fireworks ✨</span>
              </button>
            </div>
          </form>
        ) : (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-bold mb-3">
              <Check className="w-4 h-4" /> Wish Sealed in the Stars
            </div>
            <p className="font-serif-display text-xl text-amber-200 italic">
              "{submittedWish}"
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Sent with infinite love & best wishes for {herName}!
            </p>
          </motion.div>
        )}
      </div>

      {/* CLOSING STATEMENT & SIGNATURE LINE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-3xl mx-auto my-12 p-8 rounded-3xl bg-slate-900/60 border border-rose-500/20 shadow-2xl"
      >
        <p className="font-serif-display text-xl sm:text-3xl text-rose-100 leading-relaxed italic mb-6">
          "{closingMessage}"
        </p>

        <div className="pt-6 border-t border-slate-800 font-handwritten text-3xl sm:text-4xl text-amber-300">
          {signatureLine}
        </div>
      </motion.div>
    </section>
  );
};
