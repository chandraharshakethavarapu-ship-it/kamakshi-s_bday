import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera, Edit3, RotateCcw, Check, Upload, Image as ImageIcon } from 'lucide-react';
import { AppConfig, MemoryItem, LoveNote } from '../types';

interface PersonalizeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  appConfig: AppConfig;
  memories: MemoryItem[];
  loveNotes: LoveNote[];
  onUpdateConfig: (newConfig: AppConfig) => void;
  onUpdateMemories: (newMemories: MemoryItem[]) => void;
  onUpdateLoveNotes: (newNotes: LoveNote[]) => void;
  onResetToDefault: () => void;
}

export const PersonalizeDrawer: React.FC<PersonalizeDrawerProps> = ({
  isOpen,
  onClose,
  appConfig,
  memories,
  loveNotes,
  onUpdateConfig,
  onUpdateMemories,
  onUpdateLoveNotes,
  onResetToDefault,
}) => {
  const [activeTab, setActiveTab] = useState<'photos' | 'text' | 'notes'>('photos');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // File upload reader helper
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        onSuccess(event.target.result as string);
        triggerSaveNotice();
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerSaveNotice = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full max-w-xl h-full bg-slate-950 border-l border-slate-800 text-slate-100 flex flex-col shadow-2xl relative"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
              <div>
                <div className="flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-rose-400" />
                  <h3 className="font-cinzel text-xl font-bold text-rose-200">
                    Personalize Kamakshi's App
                  </h3>
                </div>
                <p className="text-xs text-slate-400 font-sans-clean mt-1">
                  Upload photos and edit bracketed text placeholders in real-time.
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-800 bg-slate-900/30">
              <button
                onClick={() => setActiveTab('photos')}
                className={`flex-1 py-3 text-xs font-sans-clean font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors border-b-2 ${
                  activeTab === 'photos'
                    ? 'border-rose-500 text-rose-300 bg-rose-500/10'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Camera className="w-4 h-4" /> Photos ({memories.length + 1})
              </button>

              <button
                onClick={() => setActiveTab('text')}
                className={`flex-1 py-3 text-xs font-sans-clean font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors border-b-2 ${
                  activeTab === 'text'
                    ? 'border-rose-500 text-rose-300 bg-rose-500/10'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Edit3 className="w-4 h-4" /> Text Placeholders
              </button>
            </div>

            {/* Body Form */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 font-sans-clean text-sm">
              {savedSuccess && (
                <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-bounce">
                  <Check className="w-4 h-4" /> Changes saved to app memory!
                </div>
              )}

              {/* PHOTOS TAB */}
              {activeTab === 'photos' && (
                <div className="space-y-6">
                  {/* Hero Photo Upload */}
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                    <label className="block text-xs font-bold text-rose-300 mb-2 uppercase tracking-wider">
                      Main Character Hero Photo (Kamakshi)
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden bg-slate-950 border border-slate-800 shrink-0 flex items-center justify-center relative">
                        {appConfig.heroPhotoUrl ? (
                          <img src={appConfig.heroPhotoUrl} alt="Hero" className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-8 h-8 text-slate-600" />
                        )}
                      </div>

                      <div className="flex-1">
                        <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-bold border border-rose-500/40 cursor-pointer transition-colors">
                          <Upload className="w-4 h-4" /> Upload Hero Photo
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e, (url) => {
                                onUpdateConfig({ ...appConfig, heroPhotoUrl: url });
                              })
                            }
                          />
                        </label>
                        <p className="text-[11px] text-slate-500 mt-1">
                          Appears in opening scene crown frame
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Memories Photo Uploads */}
                  <div className="space-y-4">
                    <h4 className="font-cinzel text-sm font-bold text-amber-300 uppercase tracking-wider">
                      Timeline Memory Photos
                    </h4>

                    {memories.map((mem) => (
                      <div key={mem.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 shrink-0 flex items-center justify-center">
                          {mem.imageUrl ? (
                            <img src={mem.imageUrl} alt={mem.title} className="w-full h-full object-cover" />
                          ) : (
                            <Camera className="w-6 h-6 text-slate-600" />
                          )}
                        </div>

                        <div className="flex-1">
                          <span className="font-bold text-xs text-rose-200 block truncate">
                            {mem.title}
                          </span>
                          <span className="text-[11px] text-slate-400 block truncate">
                            {mem.caption}
                          </span>

                          <label className="inline-flex items-center gap-1.5 px-3 py-1 mt-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-rose-400" />
                            <span>Select Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e, (url) => {
                                  const updated = memories.map((m) =>
                                    m.id === mem.id ? { ...m, imageUrl: url } : m
                                  );
                                  onUpdateMemories(updated);
                                })
                              }
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TEXT TAB */}
              {activeTab === 'text' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-rose-300 mb-1">
                      Welcome Line
                    </label>
                    <textarea
                      rows={2}
                      value={appConfig.welcomeLine}
                      onChange={(e) => {
                        onUpdateConfig({ ...appConfig, welcomeLine: e.target.value });
                        triggerSaveNotice();
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-slate-100 text-xs focus:outline-none focus:border-rose-500 font-serif-display"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-rose-300 mb-1">
                      Why You Matter Statement [BRACKETED]
                    </label>
                    <textarea
                      rows={4}
                      value={appConfig.whyYouMatterStatement}
                      onChange={(e) => {
                        onUpdateConfig({ ...appConfig, whyYouMatterStatement: e.target.value });
                        triggerSaveNotice();
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-slate-100 text-xs focus:outline-none focus:border-rose-500 font-serif-display"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-rose-300 mb-1">
                      Closing Birthday Wish [BRACKETED]
                    </label>
                    <textarea
                      rows={3}
                      value={appConfig.finalClosingMessage}
                      onChange={(e) => {
                        onUpdateConfig({ ...appConfig, finalClosingMessage: e.target.value });
                        triggerSaveNotice();
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-slate-100 text-xs focus:outline-none focus:border-rose-500 font-serif-display"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-rose-300 mb-1">
                      Signature Sign-Off [BRACKETED]
                    </label>
                    <input
                      type="text"
                      value={appConfig.signatureLine}
                      onChange={(e) => {
                        onUpdateConfig({ ...appConfig, signatureLine: e.target.value });
                        triggerSaveNotice();
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-slate-100 text-xs focus:outline-none focus:border-rose-500 font-handwritten text-lg"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between">
              <button
                onClick={() => {
                  onResetToDefault();
                  triggerSaveNotice();
                }}
                className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset to Original Template
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold text-xs shadow-md cursor-pointer"
              >
                Done Editing
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
