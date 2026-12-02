import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import BackgroundVideo from './components/BackgroundVideo';
import MusicPlayer from './components/MusicPlayer';
import IntroScreen from './components/IntroScreen';
import BouquetVideoScene from './components/BouquetVideoScene';

// Views
import WishView from './components/pages/WishView';
import OrbitGalleryFinale from './components/pages/OrbitGalleryFinale';

export default function App() {
  // Stage flow:
  // 1. 'intro'   -> 3-2-1 Happy Birthday Sayang (click Heart icon)
  // 2. 'bouquet' -> 3D Bouquet -> Wax-Sealed Envelope -> Typewriter Letter & 3D Polaroid/Video Carousel
  // 3. 'cake'    -> Dedicated 3D Birthday Cake with 3 Candles (one-touch extinguish)
  // 4. 'main'    -> 3D Rotating Orbit Memory Gallery Finale
  const [stage, setStage] = useState('intro');
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);

  // Aggressively attempt autoplay on mount, on audio ready, on window focus, on any pointer/key event, and on a 250ms retry loop
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.9;

    const tryPlay = () => {
      if (userPausedRef.current) return;
      if (!audio.paused) {
        setIsPlaying(true);
        return;
      }
      audio.muted = false;
      audio.volume = 0.9;
      const p = audio.play();
      if (p !== undefined) {
        p.then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
    };

    tryPlay();
    audio.addEventListener('loadeddata', tryPlay);
    audio.addEventListener('canplay', tryPlay);
    audio.addEventListener('canplaythrough', tryPlay);

    const interval = setInterval(() => {
      if (!userPausedRef.current && audio.paused) {
        tryPlay();
      }
    }, 250);

    const events = [
      'focus',
      'visibilitychange',
      'mouseenter',
      'mousemove',
      'pointermove',
      'pointerdown',
      'mousedown',
      'touchstart',
      'keydown',
      'wheel',
      'click',
    ];
    events.forEach((evt) => window.addEventListener(evt, tryPlay, { passive: true }));

    return () => {
      clearInterval(interval);
      audio.removeEventListener('loadeddata', tryPlay);
      audio.removeEventListener('canplay', tryPlay);
      audio.removeEventListener('canplaythrough', tryPlay);
      events.forEach((evt) => window.removeEventListener(evt, tryPlay));
    };
  }, []);

  const handleEnterBouquet = () => {
    setStage('bouquet');
    const audio = audioRef.current;
    if (audio && !userPausedRef.current && audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleEnterCake = () => {
    setStage('cake');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnterMain = () => {
    setStage('main');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setStage('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-white flex flex-col justify-between selection:bg-champagne-500 selection:text-velvet-950 font-sans">
      {/* Background Layer: Persistent ambient rain, video & stardust particles */}
      <BackgroundVideo />

      {/* Persistent Audio Player (Pre-sliced at 1:30 of Stuck with U) */}
      <MusicPlayer
        audioRef={audioRef}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        userPausedRef={userPausedRef}
      />

      {/* Multi-Stage Interactive Birthday Journey */}
      <AnimatePresence mode="wait">
        {/* Stage 1: Initial Countdown (3 - 2 - 1 - Happy Birthday Sayang) */}
        {stage === 'intro' && (
          <IntroScreen
            key="intro"
            onEnter={handleEnterBouquet}
          />
        )}

        {/* Stage 2: 3D Bouquet -> Wax-Sealed Envelope -> Typewriter Letter & 3D Polaroid/Video Carousel */}
        {stage === 'bouquet' && (
          <BouquetVideoScene key="bouquet" onContinue={handleEnterCake} />
        )}

        {/* Stage 3: Dedicated 3D Birthday Cake with 3 Candles right after the Letter */}
        {stage === 'cake' && (
          <WishView key="cake" onContinue={handleEnterMain} />
        )}

        {/* Stage 4: Final 3D Rotating Orbit Memory Gallery Finale */}
        {stage === 'main' && (
          <OrbitGalleryFinale key="finale" onReplay={handleReplay} />
        )}
      </AnimatePresence>
    </div>
  );
}
