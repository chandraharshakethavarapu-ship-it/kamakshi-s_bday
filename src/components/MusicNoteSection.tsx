import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, Pause, Upload, Volume2, VolumeX, Disc, Sparkles, Heart, Check, Film, Video, RefreshCw } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface MusicNoteSectionProps {
  herName: string;
}

export const MusicNoteSection: React.FC<MusicNoteSectionProps> = ({ herName }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [uploadedMediaUrl, setUploadedMediaUrl] = useState<string | null>(() => {
    return localStorage.getItem('kamakshi_favourite_music_url') || null;
  });
  const [isVideo, setIsVideo] = useState<boolean>(() => {
    const savedIsVideo = localStorage.getItem('kamakshi_favourite_music_is_video');
    return savedIsVideo === 'true';
  });
  const [mediaTitle, setMediaTitle] = useState<string>(() => {
    return localStorage.getItem('kamakshi_favourite_music_title') || "Kamakshi's Classical Favorite Performance (MP4 / Audio Clip)";
  });
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Sync state with media elements
  useEffect(() => {
    if (uploadedMediaUrl) {
      if (!isVideo) {
        if (!audioRef.current) {
          audioRef.current = new Audio(uploadedMediaUrl);
        } else {
          audioRef.current.src = uploadedMediaUrl;
        }

        const audio = audioRef.current;
        audio.loop = true;

        const handleTimeUpdate = () => {
          if (audio.duration) {
            setProgress((audio.currentTime / audio.duration) * 100);
            setDuration(audio.duration);
          }
        };

        const handleEnded = () => {
          setIsPlaying(false);
        };

        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('ended', handleEnded);

        return () => {
          audio.removeEventListener('timeupdate', handleTimeUpdate);
          audio.removeEventListener('ended', handleEnded);
        };
      }
    }
  }, [uploadedMediaUrl, isVideo]);

  const togglePlay = () => {
    soundEngine.playSparkle();

    if (isVideo && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        soundEngine.stopBgm();
        videoRef.current.play().catch((err) => console.log('Video play error:', err));
        setIsPlaying(true);
      }
      return;
    }

    if (uploadedMediaUrl && audioRef.current && !isVideo) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        soundEngine.stopBgm(); // Stop default BGM
        audioRef.current.play().catch((err) => console.log('Audio playback error:', err));
        setIsPlaying(true);
      }
    } else {
      // Toggle Web Audio BGM if no custom file uploaded
      const isNowPlaying = soundEngine.toggleBgm();
      setIsPlaying(isNowPlaying);
    }
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    soundEngine.playSuccessChime();

    const titleClean = file.name.replace(/\.[^/.]+$/, "");
    setMediaTitle(titleClean);
    localStorage.setItem('kamakshi_favourite_music_title', titleClean);

    const isVideoFile = file.type.startsWith('video/') || file.name.endsWith('.mp4') || file.name.endsWith('.webm') || file.name.endsWith('.mov');
    setIsVideo(isVideoFile);
    localStorage.setItem('kamakshi_favourite_music_is_video', isVideoFile ? 'true' : 'false');

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const url = event.target.result as string;
        setUploadedMediaUrl(url);
        localStorage.setItem('kamakshi_favourite_music_url', url);

        soundEngine.stopBgm();

        if (audioRef.current) {
          audioRef.current.pause();
        }

        if (!isVideoFile) {
          audioRef.current = new Audio(url);
          audioRef.current.loop = true;
          audioRef.current.play().catch(() => {});
        } else {
          setTimeout(() => {
            if (videoRef.current) {
              videoRef.current.play().catch(() => {});
            }
          }, 100);
        }
        setIsPlaying(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetEl = isVideo ? videoRef.current : audioRef.current;
    if (targetEl && targetEl.duration) {
      const newTime = (parseFloat(e.target.value) / 100) * targetEl.duration;
      targetEl.currentTime = newTime;
      setProgress(parseFloat(e.target.value));
    }
  };

  const formatTime = (secs: number) => {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section id="music-note" className="py-20 px-4 max-w-4xl mx-auto relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-rose-900/20 to-amber-900/20 rounded-3xl blur-2xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative z-10 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl text-center"
      >
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-sans-clean font-bold uppercase tracking-widest mb-4">
          <Film className="w-4 h-4 text-rose-400" />
          <span>Her Special MP4 Video & Music Note</span>
        </div>

        <h2 className="font-cinzel text-2xl sm:text-4xl font-extrabold text-white mb-2">
          {herName}'s Special MP4 Video & Music Clip
        </h2>

        <p className="font-serif-display text-sm sm:text-base text-slate-300 italic max-w-xl mx-auto mb-8">
          Classical master performance, violin video, or her favorite memory clip in MP4! Upload & play her personal video or audio clip.
        </p>

        {/* PLAYER INTERFACE (SUPPORTS VIDEO & AUDIO) */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto shadow-inner">
          {isVideo && uploadedMediaUrl ? (
            /* MP4 VIDEO PLAYER CONTAINER */
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-slate-800 shadow-2xl group">
                <video
                  ref={videoRef}
                  src={uploadedMediaUrl}
                  loop
                  playsInline
                  onTimeUpdate={() => {
                    if (videoRef.current && videoRef.current.duration) {
                      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
                      setDuration(videoRef.current.duration);
                    }
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full h-full object-contain"
                />

                {/* Video Play/Pause Overlay Toggle */}
                <div
                  onClick={togglePlay}
                  className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                >
                  <div className="p-4 rounded-full bg-rose-500/90 text-white shadow-xl backdrop-blur-md">
                    {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                  </div>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="w-full">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-sans-clean mt-1">
                  <span>{formatTime(videoRef.current?.currentTime || 0)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>
          ) : (
            /* AUDIO / VINYL PLAYER CONTAINER */
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              {/* Spinning Record Graphic */}
              <div className="relative shrink-0">
                <div
                  className={`w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-800 border-4 border-slate-700 shadow-2xl flex items-center justify-center relative ${
                    isPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '6s' }}
                >
                  {/* Grooves */}
                  <div className="absolute inset-2 rounded-full border border-slate-800/80 pointer-events-none" />
                  <div className="absolute inset-4 rounded-full border border-slate-800/60 pointer-events-none" />
                  <div className="absolute inset-6 rounded-full border border-slate-800/40 pointer-events-none" />

                  {/* Center Label */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 border-2 border-white/80 flex items-center justify-center shadow-md">
                    <Disc className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-2 -right-2 p-2 rounded-full bg-amber-500 text-slate-950 font-bold shadow-lg">
                  <Video className="w-4 h-4" />
                </div>
              </div>

              {/* Track Info & Controls */}
              <div className="flex-1 w-full text-left">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-sans-clean font-bold uppercase tracking-widest text-amber-400">
                    {uploadedMediaUrl ? 'Custom Audio / MP4 Note' : 'Ambient Violin / Classical BGM'}
                  </span>

                  {uploadedMediaUrl && (
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Uploaded
                    </span>
                  )}
                </div>

                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-rose-100 truncate mb-1">
                  {mediaTitle}
                </h3>

                <p className="text-xs text-slate-400 font-sans-clean mb-4">
                  {uploadedMediaUrl ? 'Playing uploaded favorite track' : 'Click play or upload her favorite MP4 video / audio clip below'}
                </p>

                {/* Progress Slider (Only if custom audio loaded) */}
                {uploadedMediaUrl && !isVideo && (
                  <div className="mb-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={progress}
                      onChange={handleSeek}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-sans-clean mt-1">
                      <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SHARED CONTROL BUTTONS */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={togglePlay}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-sans-clean font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Pause Clip</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                  <span>Play MP4 / Audio Note</span>
                </>
              )}
            </button>

            <label className="px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-sans-clean font-bold text-xs border border-slate-700 transition-all cursor-pointer flex items-center gap-2">
              <Upload className="w-3.5 h-3.5 text-rose-400" />
              <span>{uploadedMediaUrl ? 'Change MP4 / Audio' : 'Upload MP4 Video / MP3'}</span>
              <input
                type="file"
                accept="video/*,audio/*,.mp4,.mp3,.mov,.m4a"
                onChange={handleMediaUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

