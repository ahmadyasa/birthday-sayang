import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ audioRef, isPlaying, setIsPlaying, userPausedRef }) {
  const toggleMusic = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      if (userPausedRef) userPausedRef.current = false;
      audio.volume = 0.9;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      if (userPausedRef) userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed top-3 right-3 sm:top-5 sm:right-5 z-[60]">
      {/* stuck-130.mp3 is frame-sliced to start directly at 1:30 of Stuck with U */}
      <audio
        ref={audioRef}
        src="./music/stuck-130.mp3"
        autoPlay
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          if (userPausedRef?.current) {
            setIsPlaying(false);
          }
        }}
      />

      <button
        onClick={toggleMusic}
        title={isPlaying ? 'Matikan Musik (Stuck with U)' : 'Putar Musik (Stuck with U)'}
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full glass-panel border border-champagne-300/25 text-champagne-100 hover:border-champagne-200/50 hover:text-white transition-all duration-300 shadow-lg active:scale-95 cursor-pointer ${
          isPlaying ? 'gold-glow' : ''
        }`}
      >
        {/* Vinyl / Disc spinning icon */}
        <div
          className={`w-6 h-6 rounded-full border border-champagne-300/50 flex items-center justify-center bg-velvet-900/90 ${
            isPlaying ? 'animate-spin' : ''
          }`}
          style={{ animationDuration: '4s' }}
        >
          <div className="w-2 h-2 rounded-full bg-champagne-300" />
        </div>

        <span className="text-xs font-serif italic tracking-wider hidden sm:inline">
          {isPlaying ? 'Stuck with U ♪' : 'Play: Stuck with U'}
        </span>

        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-champagne-200 animate-pulse" />
        ) : (
          <VolumeX className="w-4 h-4 opacity-60" />
        )}
      </button>
    </div>
  );
}
