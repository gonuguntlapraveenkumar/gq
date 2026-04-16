import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';
import { DUMMY_SONGS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

const MusicPlayer: React.FC = () => {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentSong = DUMMY_SONGS[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % DUMMY_SONGS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + DUMMY_SONGS.length) % DUMMY_SONGS.length);
    setIsPlaying(true);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (audioRef.current) {
      const duration = audioRef.current.duration;
      audioRef.current.currentTime = (newProgress / 100) * duration;
    }
  };

  return (
    <div className="w-full max-w-xs p-4 bg-black border-2 border-[#ff00ff] magenta-glow">
      <div className="flex flex-col items-center gap-4">
        {/* Album Art */}
        <div className="relative w-full aspect-square border-2 border-[#00ffff]/30 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSong.id}
              initial={{ opacity: 0, filter: 'grayscale(1) contrast(2)' }}
              animate={{ opacity: 1, filter: 'grayscale(0) contrast(1.2)' }}
              exit={{ opacity: 0 }}
              src={currentSong.cover}
              alt={currentSong.title}
              className="w-full h-full object-cover mix-blend-screen"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[#ff00ff]/10 pointer-events-none" />
          <div className="absolute top-2 left-2 px-1 bg-black border border-[#ff00ff]">
            <span className="text-[8px] font-pixel text-[#ff00ff] uppercase">Track_{currentSong.id}</span>
          </div>
        </div>

        {/* Song Info */}
        <div className="w-full">
          <div className="flex items-center gap-2 mb-1">
            <Music className="w-3 h-3 text-[#00ffff]" />
            <span className="text-[8px] font-pixel text-[#00ffff] uppercase tracking-tighter">Audio_Stream</span>
          </div>
          <h3 className="text-sm font-pixel text-white truncate uppercase">{currentSong.title}</h3>
          <p className="text-[10px] font-pixel text-[#ff00ff] mt-1 opacity-70 uppercase">{currentSong.artist}</p>
        </div>

        {/* Controls */}
        <div className="w-full space-y-4">
          <div className="relative w-full h-4 bg-[#00ffff]/10 border border-[#00ffff]/30 overflow-hidden">
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleProgressChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div 
              className="absolute top-0 left-0 h-full bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]"
              style={{ width: `${progress}%` }}
            />
            {/* Progress Markers */}
            <div className="absolute inset-0 flex justify-between px-1 pointer-events-none">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="w-px h-full bg-white/20" />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button 
              onClick={handlePrev}
              className="p-2 border border-[#00ffff]/30 hover:border-[#00ffff] hover:text-[#00ffff] transition-all"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-6 py-2 border-2 border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black transition-all"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
            </button>

            <button 
              onClick={handleNext}
              className="p-2 border border-[#00ffff]/30 hover:border-[#00ffff] hover:text-[#00ffff] transition-all"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
    </div>
  );
};

export default MusicPlayer;
