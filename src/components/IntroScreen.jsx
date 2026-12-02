import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';

export default function IntroScreen({ onEnter }) {
  // Sequence starts immediately on page load: 3 -> 2 -> 1 -> 'greeting' -> 3D camera dolly push when clicking the Heart icon
  const [step, setStep] = useState(3);
  const [showHint, setShowHint] = useState(false);
  const [isLeaving3D, setIsLeaving3D] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 1250);
    const t2 = setTimeout(() => setStep(1), 2500);
    const t3 = setTimeout(() => {
      setStep('greeting');
      const defaults = {
        origin: { y: 0.58 },
        colors: ['#8C1D3B', '#E2A6B6', '#F9EAEE', '#560D21'],
        gravity: 0.45,
        ticks: 280,
        decay: 0.94,
        scalar: 0.8,
      };

      confetti({
        ...defaults,
        particleCount: 40,
        spread: 65,
        startVelocity: 24,
      });
    }, 3750);

    // Pause after "Happy Birthday Sayang" settles before revealing the small hint below the heart
    const t4 = setTimeout(() => {
      setShowHint(true);
    }, 5800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleHeartClick = (e) => {
    e.stopPropagation();
    if (isLeaving3D) return;
    setIsLeaving3D(true);
    setTimeout(() => {
      onEnter();
    }, 950);
  };

  const isCountdown = typeof step === 'number';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 text-center select-none bg-[#0B0205]/65 backdrop-blur-[4px] overflow-hidden perspective-1200"
    >
      {/* Subtle 3D Volumetric Light Flare on Camera Push */}
      <AnimatePresence>
        {isLeaving3D && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.65, 0], scale: [0.6, 1.8, 2.6] }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 m-auto w-96 h-96 rounded-full bg-gradient-to-r from-[#8C1D3B]/45 via-[#E2A6B6]/20 to-transparent blur-[90px] pointer-events-none z-20"
          />
        )}
      </AnimatePresence>

      <div className="w-full min-h-full flex items-center justify-center py-6 preserve-3d">
        <AnimatePresence mode="wait">
          {isCountdown && (
            <motion.div
              key="countdown-wrapper"
              initial={{ opacity: 0, scale: 0.92, z: -80 }}
              animate={{ opacity: 1, scale: 1, z: 0 }}
              exit={{ opacity: 0, scale: 1.15, z: 120, filter: 'blur(8px)' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center preserve-3d"
            >
              {/* Soft outer maroon breathing halo */}
              <motion.div
                key={`pulse-${step}`}
                initial={{ scale: 0.95, opacity: 0.45 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 m-auto w-36 h-36 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full border border-champagne-300/30 pointer-events-none"
              />

              {/* Precision luxury maroon glass circle */}
              <div className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full glass-panel border border-champagne-300/20 flex items-center justify-center gold-glow-lg overflow-hidden">
                <svg
                  className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                  viewBox="0 0 100 100"
                >
                  <motion.circle
                    key={`ring-${step}`}
                    cx="50"
                    cy="50"
                    r="48.5"
                    fill="none"
                    stroke="rgba(226, 166, 182, 0.38)"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.85 }}
                    animate={{ pathLength: 1, opacity: 0.15 }}
                    transition={{ duration: 1.15, ease: 'easeInOut' }}
                  />
                </svg>

                {/* Smooth 3D depth numeral centered in circle */}
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={`num-${step}`}
                    initial={{ opacity: 0, scale: 0.75, y: 8, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.2, y: -8, filter: 'blur(6px)' }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-sans font-semibold tabular-nums leading-none text-6xl sm:text-7xl md:text-8xl flex items-center justify-center bg-gradient-to-b from-champagne-50 via-champagne-200 to-champagne-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(154,40,70,0.6)]"
                  >
                    {step}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {step === 'greeting' && (
            <motion.div
              key="greeting"
              initial={{ opacity: 0, z: -60, rotateX: 8 }}
              animate={
                isLeaving3D
                  ? {
                      opacity: 0,
                      z: 480,
                      rotateX: -6,
                      scale: 1.45,
                      filter: 'blur(16px)',
                    }
                  : {
                      opacity: 1,
                      z: 0,
                      rotateX: 0,
                      scale: 1,
                      filter: 'blur(0px)',
                    }
              }
              transition={{
                duration: isLeaving3D ? 0.95 : 1.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col items-center justify-center w-full max-w-3xl px-2 sm:px-6 preserve-3d"
            >
              {/* Soft radial maroon light bloom behind text */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 0.5, 0.28], scale: [0.5, 1.2, 1.05] }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-gradient-to-r from-[#8C1D3B]/35 via-[#B84A66]/20 to-[#520D20]/35 blur-3xl pointer-events-none -z-10"
              />

              {/* Minimalist Editorial Badge */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2 sm:gap-2.5 px-4 py-1.5 rounded-full border border-champagne-300/20 bg-[#26060F]/70 backdrop-blur-md mb-5 sm:mb-7"
              >
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-champagne-200/80" />
                <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.28em] text-champagne-100/90">
                  Special Moment
                </span>
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-champagne-200/80" />
              </motion.div>

              {/* Editorial Typography: Happy Birthday Sayang */}
              <div className="flex flex-col items-center w-full">
                <motion.h1
                  initial={{ opacity: 0, y: 20, scale: 0.94, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  transition={{ delay: 0.2, duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-champagne-50 leading-normal px-2 drop-shadow-[0_0_35px_rgba(140,29,59,0.5)]"
                >
                  Happy Birthday
                </motion.h1>

                <motion.span
                  initial={{ opacity: 0, y: 18, scale: 0.9, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  transition={{ delay: 0.5, duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block font-serif italic text-5xl sm:text-7xl md:text-8xl font-normal bg-gradient-to-r from-champagne-100 via-champagne-300 to-[#C46880] bg-clip-text text-transparent leading-[1.35] px-6 pt-1 pb-4 -mt-1 drop-shadow-[0_0_40px_rgba(154,40,70,0.45)]"
                >
                  Sayang
                </motion.span>
              </div>

              {/* Interactive Heart Button + Small Subtle Caption Below It */}
              <motion.button
                type="button"
                onClick={handleHeartClick}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.85, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-transparent border-none outline-none mt-3 sm:mt-4 flex flex-col items-center justify-center cursor-pointer touch-manipulation py-2 px-6"
                aria-label="Sentuh hati untuk melanjutkan"
              >
                {/* Heart Icon with Subtle Breathing Pulse */}
                <div className="relative flex items-center justify-center p-3">
                  <motion.div
                    animate={{ scale: [1, 1.55, 1], opacity: [0.35, 0, 0.35] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute w-10 h-10 rounded-full border border-champagne-300/35 pointer-events-none"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.15, 1], y: [0, -2, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="group-hover:scale-125 group-active:scale-90 transition-transform duration-300"
                  >
                    <Heart className="w-7 h-7 sm:w-8 sm:h-8 fill-[#9A2846] text-champagne-200/95 drop-shadow-[0_0_18px_rgba(154,40,70,0.9)]" />
                  </motion.div>
                </div>

                {/* Small Subtle Hint Caption Below the Heart (Reserved height so layout doesn't jump) */}
                <div className="h-6 flex items-center justify-center mt-1.5">
                  <AnimatePresence>
                    {showHint && !isLeaving3D && (
                      <motion.span
                        key="heart-hint"
                        initial={{ opacity: 0, y: 6, filter: 'blur(3px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[9px] sm:text-[10px] font-sans font-light uppercase tracking-[0.28em] text-champagne-200/60 group-hover:text-champagne-100 transition-colors duration-300"
                      >
                        Sentuh hati untuk melanjutkan
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
