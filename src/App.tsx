import React, { useState, useEffect } from 'react';
import { initialAppConfig, initialMemories, initialLoveNotes, initialQuizQuestions } from './data/defaultData';
import { AppConfig, MemoryItem, LoveNote, QuizQuestion } from './types';
import { OpeningScene } from './components/OpeningScene';
import { MemoryTimeline } from './components/MemoryTimeline';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { StarringMoment } from './components/StarringMoment';
import { FinalCelebration } from './components/FinalCelebration';
import { PhotoCollageSection } from './components/PhotoCollageSection';
import { MusicNoteSection } from './components/MusicNoteSection';
import { PersonalizeDrawer } from './components/PersonalizeDrawer';
import { NavigationControls } from './components/NavigationControls';
import { Sparkles, Heart } from 'lucide-react';

const STORAGE_KEY = 'kamakshi_universe_data_v2';

export default function App() {
  const [appConfig, setAppConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_config`);
    return saved ? JSON.parse(saved) : initialAppConfig;
  });

  const [memories, setMemories] = useState<MemoryItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_memories`);
    return saved ? JSON.parse(saved) : initialMemories;
  });

  const [loveNotes, setLoveNotes] = useState<LoveNote[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_loveNotes`);
    return saved ? JSON.parse(saved) : initialLoveNotes;
  });

  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(initialQuizQuestions);
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState<boolean>(false);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_config`, JSON.stringify(appConfig));
  }, [appConfig]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_memories`, JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_loveNotes`, JSON.stringify(loveNotes));
  }, [loveNotes]);

  const handleUpdateConfig = (newConfig: AppConfig) => {
    setAppConfig(newConfig);
  };

  const handleUpdateMemories = (newMemories: MemoryItem[]) => {
    setMemories(newMemories);
  };

  const handleUploadPhotoForMemory = (memoryId: string) => {
    setIsPersonalizeOpen(true);
  };

  const handleUpdateSingleMemoryPhoto = (memoryId: string, photoUrl: string) => {
    setMemories((prev) =>
      prev.map((mem) => (mem.id === memoryId ? { ...mem, imageUrl: photoUrl } : mem))
    );
  };

  const handleResetToDefault = () => {
    setAppConfig(initialAppConfig);
    setMemories(initialMemories);
    setLoveNotes(initialLoveNotes);
    localStorage.removeItem(`${STORAGE_KEY}_config`);
    localStorage.removeItem(`${STORAGE_KEY}_memories`);
    localStorage.removeItem(`${STORAGE_KEY}_loveNotes`);
  };

  const handleExploreClick = () => {
    const timelineEl = document.getElementById('memory-timeline');
    if (timelineEl) {
      timelineEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans-clean selection:bg-rose-500 selection:text-white relative overflow-x-hidden">
      {/* Floating Navigation & Ambient Audio Controls */}
      <NavigationControls
        herName={appConfig.herName}
        onOpenPersonalize={() => setIsPersonalizeOpen(true)}
      />

      {/* 1. OPENING SCENE */}
      <OpeningScene
        herName={appConfig.herName}
        subtitleTag={appConfig.subtitleNameTag}
        welcomeLine={appConfig.welcomeLine}
        heroPhotoUrl={appConfig.heroPhotoUrl}
        onExploreClick={handleExploreClick}
        onOpenPersonalize={() => setIsPersonalizeOpen(true)}
      />

      {/* 2. MEMORY TIMELINE */}
      <MemoryTimeline
        memories={memories}
        herName={appConfig.herName}
        onUploadPhotoForMemory={handleUploadPhotoForMemory}
      />

      {/* 3. INTERACTIVE "HOW WELL DO WE KNOW YOU" QUIZ */}
      <InteractiveQuiz
        quizQuestions={quizQuestions}
        herName={appConfig.herName}
      />

      {/* 4. WORLD PREMIERE • STARRING YOU */}
      <StarringMoment
        herName={appConfig.herName}
        headline={appConfig.whyYouMatterHeadline}
        statement={appConfig.whyYouMatterStatement}
      />

      {/* 5. FINAL CELEBRATION SCREEN */}
      <FinalCelebration
        herName={appConfig.herName}
        closingMessage={appConfig.finalClosingMessage}
        signatureLine={appConfig.signatureLine}
      />

      {/* 6. HER FAVOURITE MUSIC NOTE PLAYER */}
      <MusicNoteSection herName={appConfig.herName} />

      {/* 7. CLUBBED PHOTO GALLERY & MEMORY COLLAGE */}
      <PhotoCollageSection
        memories={memories}
        appConfig={appConfig}
        onUpdateMemoryPhoto={handleUpdateSingleMemoryPhoto}
        onOpenPersonalize={() => setIsPersonalizeOpen(true)}
      />

      {/* FOOTER */}
      <footer className="py-12 border-t border-slate-900 bg-slate-950 text-center text-xs text-slate-500 font-sans-clean">
        <div className="flex items-center justify-center gap-1.5 mb-2">
          <span>Crafted with endless affection & sparkle for</span>
          <span className="text-rose-400 font-bold">{appConfig.herName}</span>
          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
        </div>
        <p className="opacity-70">
          Kamakshi's Universe • {new Date().getFullYear()} Birthday Special Edition
        </p>
      </footer>

      {/* PERSONALIZE & PHOTO UPLOAD DRAWER */}
      <PersonalizeDrawer
        isOpen={isPersonalizeOpen}
        onClose={() => setIsPersonalizeOpen(false)}
        appConfig={appConfig}
        memories={memories}
        loveNotes={loveNotes}
        onUpdateConfig={handleUpdateConfig}
        onUpdateMemories={handleUpdateMemories}
        onUpdateLoveNotes={setLoveNotes}
        onResetToDefault={handleResetToDefault}
      />
    </div>
  );
}
