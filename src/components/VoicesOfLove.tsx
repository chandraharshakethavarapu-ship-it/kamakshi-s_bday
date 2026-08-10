import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, MessageSquare, Plus, X, Pin } from 'lucide-react';
import { LoveNote } from '../types';
import { soundEngine } from '../utils/soundEngine';

interface VoicesOfLoveProps {
  loveNotes: LoveNote[];
  herName: string;
  onAddLoveNote: (newNote: LoveNote) => void;
}

export const VoicesOfLove: React.FC<VoicesOfLoveProps> = ({
  loveNotes,
  herName,
  onAddLoveNote,
}) => {
  const [selectedNote, setSelectedNote] = useState<LoveNote | null>(null);
  const [isAdding, setIsAdding] = useState<boolean>(false);

  // Form state
  const [author, setAuthor] = useState<string>('[MESSAGE FROM FRIEND NAME]');
  const [relationship, setRelationship] = useState<string>('Friend & Well-wisher ✨');
  const [message, setMessage] = useState<string>(`[MESSAGE: Happy Birthday ${herName}! You mean so much to all of us...]`);

  const handleOpenNote = (note: LoveNote) => {
    soundEngine.playSparkle();
    setSelectedNote(note);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !message) return;

    soundEngine.playSuccessChime();

    const colors = [
      'bg-amber-100 text-amber-950 border-amber-300',
      'bg-rose-100 text-rose-950 border-rose-300',
      'bg-sky-100 text-sky-950 border-sky-300',
      'bg-emerald-100 text-emerald-950 border-emerald-300',
      'bg-purple-100 text-purple-950 border-purple-300'
    ];
    const rotations = ['rotate-1', '-rotate-2', 'rotate-2', '-rotate-1', 'rotate-3'];

    const newNote: LoveNote = {
      id: `note-${Date.now()}`,
      author: author.startsWith('[') ? author : `[MESSAGE FROM ${author.toUpperCase()}]`,
      relationship,
      message: message.startsWith('[') ? message : `[MESSAGE: ${message}]`,
      bgColor: colors[Math.floor(Math.random() * colors.length)],
      rotationClass: rotations[Math.floor(Math.random() * rotations.length)]
    };

    onAddLoveNote(newNote);
    setIsAdding(false);
    setAuthor('[MESSAGE FROM FRIEND NAME]');
    setMessage(`[MESSAGE: Happy Birthday ${herName}! You mean so much to all of us...]`);
  };

  return (
    <section id="voices-of-love" className="relative py-24 px-4 max-w-6xl mx-auto overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Title */}
      <div className="text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-sans-clean font-semibold uppercase tracking-widest mb-3"
        >
          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
          <span>Chapter III • Wall of Love</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-cinzel text-3xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-200 to-pink-300 mb-4"
        >
          Voices of Love
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-serif-display text-base sm:text-xl text-slate-300 max-w-2xl mx-auto italic"
        >
          Heartfelt wishes, warm notes, and postcards written for {herName}.
        </motion.p>
      </div>

      {/* Love Notes Grid (Postcard & Sticky Note Aesthetic) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {loveNotes.map((note, idx) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
            onClick={() => handleOpenNote(note)}
            className={`cursor-pointer rounded-2xl p-6 shadow-xl border relative transition-all duration-300 flex flex-col justify-between min-h-[220px] ${note.bgColor} ${note.rotationClass}`}
          >
            {/* Decorative Pushpin / Tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-rose-500/90 shadow-md border border-white flex items-center justify-center">
              <Pin className="w-3 h-3 text-white fill-white" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 pt-2 border-b border-black/10 pb-2">
                <span className="font-sans-clean text-xs font-bold uppercase tracking-wider opacity-80">
                  {note.author}
                </span>
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
              </div>

              <p className="font-handwritten text-xl sm:text-2xl leading-relaxed font-semibold">
                "{note.message}"
              </p>
            </div>

            <div className="mt-4 pt-2 border-t border-black/10 flex items-center justify-between text-xs font-sans-clean opacity-80">
              <span className="italic">{note.relationship}</span>
              <span className="font-medium text-[11px] bg-black/10 px-2 py-0.5 rounded-full">
                Tap to read
              </span>
            </div>
          </motion.div>
        ))}

        {/* Add Note Button Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          onClick={() => setIsAdding(true)}
          className="cursor-pointer rounded-2xl p-6 border-2 border-dashed border-rose-400/40 hover:border-rose-400 bg-slate-900/40 hover:bg-slate-900/80 transition-all flex flex-col items-center justify-center text-center min-h-[220px] group"
        >
          <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-cinzel text-lg font-bold text-rose-200">
            Write a Note for {herName}
          </span>
          <span className="text-xs text-slate-400 font-sans-clean mt-1">
            Add your birthday message to her wall
          </span>
        </motion.div>
      </div>

      {/* EXPANDED NOTE MODAL */}
      <AnimatePresence>
        {selectedNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className={`max-w-lg w-full rounded-3xl p-8 shadow-2xl border relative ${selectedNote.bgColor}`}
            >
              <button
                onClick={() => setSelectedNote(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 fill-rose-500 text-rose-500" />
                <span className="font-sans-clean font-extrabold text-sm uppercase tracking-wider">
                  {selectedNote.author}
                </span>
              </div>

              <p className="font-handwritten text-3xl sm:text-4xl leading-relaxed my-6">
                "{selectedNote.message}"
              </p>

              <div className="pt-4 border-t border-black/10 flex items-center justify-between text-sm font-sans-clean font-semibold">
                <span>{selectedNote.relationship}</span>
                <span className="text-xs bg-rose-500 text-white px-3 py-1 rounded-full">
                  With Love ❤️
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADD NOTE FORM MODAL */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 relative"
            >
              <button
                onClick={() => setIsAdding(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-2"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-cinzel text-xl font-bold text-rose-300 mb-2">
                Add Note for {herName}
              </h3>
              <p className="text-xs text-slate-400 mb-6 font-sans-clean">
                Leave a personal note or message for {herName}'s birthday wall.
              </p>

              <form onSubmit={handleAddSubmit} className="space-y-4 font-sans-clean text-sm">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Your Name / Title Placeholder
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="[MESSAGE FROM YOUR NAME]"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Relationship Tag
                  </label>
                  <input
                    type="text"
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    placeholder="e.g. Bestie, Sister, Friend"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Message Content
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="[MESSAGE: Write your heartfelt wish for Kamakshi here...]"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-rose-500 font-serif-display text-base"
                    required
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-bold cursor-pointer shadow-lg shadow-rose-600/30"
                  >
                    Post Note
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
