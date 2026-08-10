import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Music, Edit3, Sparkles, Heart, Trophy, Film, Gift, Camera } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface NavigationControlsProps {
  herName: string;
  onOpenPersonalize: () => void;
}

export const NavigationControls: React.FC<NavigationControlsProps> = ({
  herName,
  onOpenPersonalize,
}) => {
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('opening');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['memory-timeline', 'interactive-quiz', 'starring-moment', 'final-celebration', 'music-note', 'photo-collage'];
      const scrollPos = window.scrollY + 300;

      for (const secId of sections) {
        const el = document.getElementById(secId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(secId);
            return;
          }
        }
      }
      if (window.scrollY < 400) {
        setActiveSection('opening');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleBgm = () => {
    const playing = soundEngine.toggleBgm();
    setIsPlayingMusic(playing);
  };

  const handleToggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const scrollToSection = (id: string) => {
    soundEngine.playSparkle();
    if (id === 'opening') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 flex items-center gap-2">
      {/* Background Birthday Synth Music Toggle */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleToggleBgm}
        className={`px-3 py-2 rounded-full border text-xs font-sans-clean font-bold flex items-center gap-2 shadow-xl backdrop-blur-md cursor-pointer transition-all ${
          isPlayingMusic
            ? 'bg-rose-500/20 border-rose-500/50 text-rose-300 shadow-rose-500/20'
            : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
        }`}
        title="Toggle Ambient Birthday Melody"
      >
        <Music className={`w-4 h-4 ${isPlayingMusic ? 'animate-spin text-amber-300' : ''}`} style={{ animationDuration: '4s' }} />
        <span className="hidden sm:inline">
          {isPlayingMusic ? 'Playing Melody 🎶' : 'Music Off 🎵'}
        </span>
      </motion.button>

      {/* Mute SFX Toggle */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleToggleMute}
        className="p-2.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white shadow-xl backdrop-blur-md cursor-pointer"
        title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
      >
        {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
      </motion.button>

      {/* Personalize & Upload Photos Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          soundEngine.playSparkle();
          onOpenPersonalize();
        }}
        className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white font-sans-clean font-bold text-xs shadow-xl shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer hover:shadow-rose-500/30 transition-all"
      >
        <Edit3 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Personalize & Photos</span>
        <span className="sm:hidden">Edit</span>
      </motion.button>

      {/* Floating Bottom Quick Nav Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl flex items-center gap-2 sm:gap-4 text-xs font-sans-clean">
        <button
          onClick={() => scrollToSection('opening')}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            activeSection === 'opening' ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Hero Scene"
        >
          <Sparkles className="w-4 h-4" />
        </button>

        <button
          onClick={() => scrollToSection('memory-timeline')}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            activeSection === 'memory-timeline' ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Memory Timeline"
        >
          <Heart className="w-4 h-4" />
        </button>

        <button
          onClick={() => scrollToSection('interactive-quiz')}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            activeSection === 'interactive-quiz' ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Kamakshi Lore Quiz"
        >
          <Trophy className="w-4 h-4" />
        </button>

        <button
          onClick={() => scrollToSection('starring-moment')}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            activeSection === 'starring-moment' ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Starring Moment"
        >
          <Film className="w-4 h-4" />
        </button>

        <button
          onClick={() => scrollToSection('final-celebration')}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            activeSection === 'final-celebration' ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Grand Celebration"
        >
          <Gift className="w-4 h-4" />
        </button>

        <button
          onClick={() => scrollToSection('music-note')}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            activeSection === 'music-note' ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Her Favourite Music Note"
        >
          <Music className="w-4 h-4" />
        </button>

        <button
          onClick={() => scrollToSection('photo-collage')}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            activeSection === 'photo-collage' ? 'bg-rose-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Memory Photo Vault & Collage"
        >
          <Camera className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
