import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, CheckCircle, RefreshCw, Crown, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QuizQuestion } from '../types';
import { soundEngine } from '../utils/soundEngine';

interface InteractiveQuizProps {
  quizQuestions: QuizQuestion[];
  herName: string;
}

export const InteractiveQuiz: React.FC<InteractiveQuizProps> = ({
  quizQuestions,
  herName,
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const currentQ = quizQuestions[currentIdx];

  const handleSelect = (optionIdx: number) => {
    if (showFeedback) return;
    setSelectedOption(optionIdx);
    setShowFeedback(true);
    soundEngine.playSuccessChime();

    // Trigger gentle confetti on answer
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#f472b6', '#fbbf24', '#38bdf8']
    });
  };

  const handleNext = () => {
    if (selectedOption !== null) {
      setAnswers((prev) => [...prev, selectedOption]);
    }
    setSelectedOption(null);
    setShowFeedback(false);

    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      soundEngine.playCheerCelebration();
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#f472b6', '#fbbf24', '#38bdf8', '#c084fc']
      });
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setShowFeedback(false);
    setIsCompleted(false);
  };

  return (
    <section id="interactive-quiz" className="relative py-24 px-4 max-w-4xl mx-auto">
      {/* Title */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-sans-clean font-semibold uppercase tracking-widest mb-3"
        >
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          <span>Chapter IV • The Kamakshi Lore Quiz</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-cinzel text-3xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-200 to-pink-300 mb-3"
        >
          How Well Do We Know You?
        </motion.h2>

        <p className="font-serif-display text-base sm:text-xl text-slate-300 italic">
          Test your knowledge on {herName}'s legendary personality & iconic traits!
        </p>
      </div>

      {/* QUIZ CONTAINER */}
      <div className="relative bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
        {!isCompleted && currentQ ? (
          <div>
            {/* Progress Bar */}
            <div className="flex items-center justify-between text-xs font-sans-clean text-slate-400 mb-6">
              <span>Question {currentIdx + 1} of {quizQuestions.length}</span>
              <div className="flex gap-1.5">
                {quizQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      i === currentIdx
                        ? 'w-8 bg-rose-500'
                        : i < currentIdx
                        ? 'w-2 bg-amber-400'
                        : 'w-2 bg-slate-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Question Card */}
            <motion.h3
              key={currentQ.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-serif-display text-xl sm:text-2xl font-bold text-rose-100 mb-8 leading-snug"
            >
              {currentQ.question}
            </motion.h3>

            {/* Options */}
            <div className="space-y-4">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const isCorrect = optIdx === currentQ.correctIndex;

                let btnStyle = "bg-slate-950/70 border-slate-800 text-slate-200 hover:border-rose-500/50 hover:bg-slate-800/60";
                if (showFeedback) {
                  if (isSelected) {
                    btnStyle = "bg-rose-500/20 border-rose-500 text-rose-200 font-bold";
                  } else if (isCorrect) {
                    btnStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold";
                  } else {
                    btnStyle = "bg-slate-950/30 border-slate-900 text-slate-500 opacity-50";
                  }
                }

                return (
                  <motion.button
                    key={optIdx}
                    whileHover={{ scale: showFeedback ? 1 : 1.01 }}
                    whileTap={{ scale: showFeedback ? 1 : 0.98 }}
                    onClick={() => handleSelect(optIdx)}
                    disabled={showFeedback}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between font-sans-clean text-sm sm:text-base cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {showFeedback && isSelected && (
                      <CheckCircle className="w-5 h-5 text-rose-400 shrink-0 ml-2" />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Encouraging Feedback Box */}
            <AnimatePresence>
              {showFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm font-sans-clean flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Crown className="w-6 h-6 text-amber-400 shrink-0" />
                    <p className="font-medium italic">
                      "{currentQ.playfulFeedback}"
                    </p>
                  </div>

                  <button
                    onClick={handleNext}
                    className="shrink-0 px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold text-xs hover:scale-105 transition-transform cursor-pointer ml-4 shadow-md"
                  >
                    {currentIdx + 1 < quizQuestions.length ? 'Next Question →' : 'See Results 👑'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          /* RESULT SCREEN */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-1 flex items-center justify-center shadow-xl shadow-rose-500/30">
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-4xl">
                👑
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 font-sans-clean text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Official Result Confirmed</span>
            </div>

            <h3 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-amber-200 mb-3">
              Certified {herName}'s #1 Admirer!
            </h3>

            <p className="font-serif-display text-lg text-rose-200 italic max-w-lg mx-auto mb-8">
              "Of course! Whether it's her warmth, her humor, or her unstoppable energy — {herName} is unmistakably 100% iconic."
            </p>

            <button
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-rose-300 text-sm font-sans-clean font-semibold border border-slate-700 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Play Quiz Again</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
