import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    // Hide tooltip automatically after 7 seconds
    const timer = setTimeout(() => setShowTooltip(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  const togglePlayback = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setShowTooltip(false);
        })
        .catch((err) => {
          console.error("Audio playback failed:", err);
        });
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3 select-none pointer-events-auto">
      {/* Hidden Audio Element */}
      <audio ref={audioRef} src="/ambient.mp3" loop />

      {/* Floating Button */}
      <button
        onClick={togglePlayback}
        className={`relative p-3.5 rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer shadow-lg group ${
          isPlaying 
            ? 'bg-neonCyan/10 border-neonCyan/30 text-neonCyan shadow-neonCyan/20' 
            : 'bg-white/[0.03] border-white/10 text-gray-400 hover:text-white hover:border-white/20'
        }`}
        aria-label="Toggle background music"
      >
        {isPlaying ? (
          <div className="flex items-end gap-[3px] h-[16px] w-[16px] justify-center">
            {/* Pulsing audio wave lines */}
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                animate={{
                  height: ["20%", "100%", "20%"]
                }}
                transition={{
                  duration: 0.7 + i * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-[2.5px] rounded-full bg-neonCyan"
              />
            ))}
          </div>
        ) : (
          <VolumeX size={16} />
        )}
      </button>

      {/* Tooltip banner */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: -10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -10, scale: 0.95 }}
            className="px-3 py-2 rounded-xl bg-darkBg/90 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-gray-300 backdrop-blur-md shadow-2xl flex items-center gap-2 pointer-events-none"
          >
            <Music size={12} className="text-neonPurple animate-pulse" />
            <span>Play background track 🎵</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
