import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Heart,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Mail,
  Film,
  Camera,
} from 'lucide-react';

export default function BouquetVideoScene({ onContinue }) {
  // Phase flow:
  // 'behind' -> POV dark reveal ("Tunggu sebentar ya...") with bouquet hidden behind
  // 'presenting' -> 3D Bouquet offered forward with a tucked Envelope card peeking out
  // 'letter-flow' -> Envelope & interactive two-step letter opening flow
  const [phase, setPhase] = useState('behind');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Interactive Letter Steps inside 'letter-flow':
  // 'sealed'      = Envelope closed with wax seal (paper hidden inside, no clipping)
  // 'half-out'    = Wax seal clicked -> flap opens 180deg & paper slides HALFWAY out and WAITS for user to click the paper!
  // 'slide-clear' = Paper clicked -> slides all the way up clearing the top of the envelope pocket
  // 'glide-front' = Paper comes in front of the envelope & glides smoothly to center as envelope sinks away
  // 'expanded'    = Paper smoothly expands into the full readable love letter + 3D carousel below
  const [letterStep, setLetterStep] = useState('sealed');

  // Typewriter letter state
  const fullLetterText =
    'Selamat ulang tahun ya, sayang. Di sela-sela mawar merah ini, aku menyelipkan sepucuk doa dan rasa syukur karena Tuhan telah menghadirkanmu di dalam hidupku.\n\nTerima kasih sudah menjadi tempat paling hangat untuk pulang, pendengar terbaik di setiap ceritaku, dan alasan di balik senyumku setiap hari. Semoga di usia barumu ini, setiap langkah dan impian yang kamu langitkan selalu dipeluk kebahagiaan.\n\nI love you, today, tomorrow, and forever.';
  const [typedText, setTypedText] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);

  // 3D Polaroid & Video Carousel state
  const [activeCard, setActiveCard] = useState(0);
  const [autoPlayCarousel, setAutoPlayCarousel] = useState(true);
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  const petalCanvasRef = useRef(null);

  // 3D Carousel items: Real Special Video + 5 Curated Real Memory Photos from asset folder
  const carouselItems = [
    {
      id: 'video-special',
      type: 'video',
      tag: 'SPECIAL VIDEO',
      date: 'Our Special Moment',
      title: 'Menggenggam Tanganmu',
      caption: 'Setiap langkah bersamamu adalah kenangan yang ingin selalu kupeluk selamanya.',
      poster: './images/mem-grad-couple.jpg',
      objectPos: 'object-[center_35%]',
    },
    {
      id: 'photo-1',
      type: 'photo',
      tag: 'CHAPTER 01',
      date: 'Red Curtain Photobooth',
      title: 'Senyum Paling Hangat',
      caption: 'Cara matamu berbinar saat tertawa bersama selalu jadi pemandangan favoritku di dunia.',
      image: './images/mem-photobooth-1.jpg',
      objectPos: 'object-center',
    },
    {
      id: 'photo-2',
      type: 'photo',
      tag: 'CHAPTER 02',
      date: 'Sunny Beach Day',
      title: 'Bersamamu Di Bawah Langit Cerah',
      caption: 'Di mana pun tempatnya, selama ada kamu di sisiku, waktu selalu terasa begitu indah.',
      image: './images/mem-beach.jpg',
      objectPos: 'object-[center_35%]',
    },
    {
      id: 'photo-3',
      type: 'photo',
      tag: 'CHAPTER 03',
      date: 'Mirror Selfie',
      title: 'Selalu Serasi Berdua',
      caption: 'Momen-momen sederhana yang terekam bersama ini adalah harta paling berharga bagiku.',
      image: './images/mem-mirror.jpg',
      objectPos: 'object-[center_45%]',
    },
    {
      id: 'photo-4',
      type: 'photo',
      tag: 'CHAPTER 04',
      date: 'Playful Moments',
      title: 'Tawa & Kelucuan Kita',
      caption: 'Terima kasih sudah selalu menjadi rumah untuk segala tawa, cerita, dan manja kita berdua.',
      image: './images/mem-photobooth-3.jpg',
      objectPos: 'object-center',
    },
    {
      id: 'photo-5',
      type: 'photo',
      tag: 'CHAPTER 05',
      date: 'Proud Moment',
      title: 'Bangga Padamu, Sayang',
      caption: 'Aku akan selalu berdiri paling depan untuk merayakan setiap pencapaian dan bahagiamu.',
      image: './images/mem-grad-couple.jpg',
      objectPos: 'object-[center_30%]',
    },
  ];

  // 1. Auto-advance from 'behind' -> 'presenting'
  useEffect(() => {
    if (phase === 'behind') {
      const timer = setTimeout(() => {
        setPhase('presenting');
      }, 1450);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // 2. Typewriter effect when the paper reaches 'expanded' state on screen
  useEffect(() => {
    if (letterStep !== 'expanded') return;
    setTypedText('');
    setIsTypingDone(false);
    let idx = 0;

    const startDelay = setTimeout(() => {
      const interval = setInterval(() => {
        idx += 1;
        setTypedText(fullLetterText.slice(0, idx));
        if (idx >= fullLetterText.length) {
          setIsTypingDone(true);
          clearInterval(interval);
        }
      }, 24);
      return () => clearInterval(interval);
    }, 350);

    return () => clearTimeout(startDelay);
  }, [letterStep]);

  // 3. Auto-glide 3D Carousel gently when letter is expanded
  useEffect(() => {
    if (letterStep !== 'expanded' || !autoPlayCarousel) return;
    const timer = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % carouselItems.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [letterStep, autoPlayCarousel, carouselItems.length]);

  // 4. Real-time 3D Perspective Floating Velvet Rose Petals Engine
  useEffect(() => {
    const canvas = petalCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const fov = 550;
    const petalCount = 30;
    const petals = Array.from({ length: petalCount }, () => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * 700 - 200,
      vx: (Math.random() - 0.5) * 0.65,
      vy: Math.random() * 0.85 + 0.3,
      vz: -Math.random() * 1.4 - 0.35,
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      rz: Math.random() * Math.PI * 2,
      vrx: (Math.random() - 0.5) * 0.022,
      vry: (Math.random() - 0.5) * 0.022,
      vrz: (Math.random() - 0.5) * 0.018,
      size: Math.random() * 12 + 8,
      hue: Math.random() > 0.35 ? '#8C1D3B' : '#C46880',
    }));

    const renderPetals = () => {
      ctx.clearRect(0, 0, width, height);

      petals.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        p.rx += p.vrx;
        p.ry += p.vry;
        p.rz += p.vrz;

        if (p.z < -fov + 60 || p.y > height * 0.8) {
          p.z = 500 + Math.random() * 200;
          p.x = (Math.random() - 0.5) * width * 1.2;
          p.y = -height * 0.6 + Math.random() * 200;
        }

        const scale = fov / (fov + p.z);
        const screenX = width / 2 + p.x * scale;
        const screenY = height / 2 + p.y * scale;
        const alpha = Math.min(0.7, Math.max(0.08, (1 - p.z / 700) * 0.65));

        ctx.save();
        ctx.translate(screenX, screenY);
        ctx.rotate(p.rz);
        const scaleX = Math.max(0.22, Math.abs(Math.cos(p.rx))) * scale;
        const scaleY = Math.max(0.22, Math.abs(Math.sin(p.ry))) * scale;
        ctx.scale(scaleX, scaleY);

        ctx.beginPath();
        const s = p.size;
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 1.1, -s * 0.9, s * 1.2, s * 0.5, 0, s);
        ctx.bezierCurveTo(-s * 1.2, s * 0.5, -s * 1.1, -s * 0.9, 0, -s);
        ctx.closePath();

        const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.2, 1, 0, 0, s * 1.2);
        grad.addColorStop(0, '#E2A6B6');
        grad.addColorStop(0.45, p.hue);
        grad.addColorStop(1, '#2D0510');

        ctx.fillStyle = grad;
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(140, 29, 59, 0.5)';
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(renderPetals);
    };

    renderPetals();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Interactive 3D Parallax Tracking
  const handlePointerMove = (e) => {
    if (phase === 'presenting') {
      const rect = e.currentTarget.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const normX = (clientX - rect.left) / rect.width - 0.5;
      const normY = (clientY - rect.top) / rect.height - 0.5;
      setTilt({
        x: normY * -20,
        y: normX * 20,
      });
    }
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Click Bouquet -> Transition to the 3D Wax-Sealed Envelope
  const handleBouquetClick = () => {
    setTilt({ x: 0, y: 0 });
    setLetterStep('sealed');
    setPhase('letter-flow');
  };

  // STEP 1 CLICK: User clicks Wax Seal -> Top flap opens & paper slides HALFWAY out and WAITS!
  const handleOpenWaxSeal = (e) => {
    e.stopPropagation();
    if (letterStep !== 'sealed') return;

    setLetterStep('half-out');

    confetti({
      particleCount: 45,
      spread: 70,
      startVelocity: 22,
      gravity: 0.45,
      origin: { y: 0.55 },
      colors: ['#781730', '#9A2846', '#E2A6B6', '#F9EAEE'],
    });
  };

  // STEP 2 CLICK: User clicks the half-emerged Letter Paper -> Paper slides all the way out & smoothly expands onto screen!
  const handlePullOutPaper = (e) => {
    e.stopPropagation();
    if (letterStep !== 'half-out') return;

    // 1. Paper slides all the way up clearing the V-pocket (0ms - 600ms)
    setLetterStep('slide-clear');

    // 2. Paper comes in front of envelope & glides smoothly to center as envelope sinks away (600ms - 1300ms)
    setTimeout(() => {
      setLetterStep('glide-front');
    }, 600);

    // 3. Paper smoothly expands into full readable letter on screen (1300ms)
    setTimeout(() => {
      setLetterStep('expanded');
    }, 1300);
  };

  const handlePrevCard = () => {
    setAutoPlayCarousel(false);
    setActiveCard((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const handleNextCard = () => {
    setAutoPlayCarousel(false);
    setActiveCard((prev) => (prev + 1) % carouselItems.length);
  };

  const togglePlayVideo = (e) => {
    e.stopPropagation();
    if (videoRef.current && videoReady) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
    setIsVideoPlaying(!isVideoPlaying);
  };

  const toggleMuteVideo = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isVideoMuted;
    }
    setIsVideoMuted(!isVideoMuted);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-3 sm:px-6 py-8 overflow-x-hidden select-none perspective-1200">
      {/* Persistent 3D Perspective Floating Rose Petals Layer */}
      <canvas
        ref={petalCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-10"
      />

      <AnimatePresence mode="wait">
        {/* =========================================================================
            STAGE 1 & 2: 3D BOUQUET OFFERED FORWARD WITH TUCKED ENVELOPE NOTE
           ========================================================================= */}
        {(phase === 'behind' || phase === 'presenting') && (
          <motion.div
            key="bouquet-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.35,
              z: 220,
              filter: 'blur(14px)',
            }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            onTouchMove={handlePointerMove}
            onTouchEnd={handlePointerLeave}
            className="relative z-20 w-full max-w-xl flex flex-col items-center justify-center text-center preserve-3d"
          >
            {/* Editorial Caption Header */}
            <div className="h-24 sm:h-28 flex flex-col items-center justify-center mb-1">
              <AnimatePresence mode="wait">
                {phase === 'behind' ? (
                  <motion.div
                    key="text-behind"
                    initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center"
                  >
                    <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.34em] text-champagne-300/75 mb-2">
                      A Little Surprise
                    </span>
                    <h2 className="font-serif italic text-2xl sm:text-4xl text-champagne-100/90 font-normal">
                      Tunggu sebentar ya, ada sesuatu di belakang...
                    </h2>
                  </motion.div>
                ) : (
                  <motion.div
                    key="text-presenting"
                    initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: 0.3, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center"
                  >
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-champagne-300/20 bg-[#2A0610]/70 backdrop-blur-md mb-2">
                      <Sparkles className="w-3 h-3 text-champagne-200" />
                      <span className="text-[10px] uppercase tracking-[0.28em] text-champagne-100">
                        For You, My Love
                      </span>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-5xl text-champagne-50 font-normal leading-tight">
                      Bunga Spesial Untukmu,{' '}
                      <span className="italic bg-gradient-to-r from-champagne-100 via-champagne-300 to-[#C46880] bg-clip-text text-transparent px-3 py-1 inline-block">
                        Sayang
                      </span>
                    </h2>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3D FREE-FLOATING BLACK-WRAPPED RED ROSE BOUQUET + TUCKED ENVELOPE CARD */}
            <div className="relative w-72 h-84 sm:w-88 sm:h-[420px] flex items-center justify-center preserve-3d">
              {/* Dynamic 3D Backlight Aura */}
              <motion.div
                animate={
                  phase === 'behind'
                    ? { scale: 0.4, opacity: 0.15 }
                    : { scale: [1, 1.14, 1], opacity: 0.72 }
                }
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#781730]/70 via-[#9A2846]/45 to-transparent blur-3xl -z-10 pointer-events-none"
              />

              {/* 3D Animated Bouquet & POV Offering Motion from Behind to Front */}
              <motion.div
                onClick={phase === 'presenting' ? handleBouquetClick : undefined}
                initial={{
                  z: -580,
                  y: 210,
                  x: -50,
                  rotateX: 52,
                  rotateY: -28,
                  rotateZ: -18,
                  scale: 0.25,
                  opacity: 0,
                  filter: 'blur(20px) brightness(0.2)',
                }}
                animate={
                  phase === 'behind'
                    ? {
                        z: -500,
                        y: 175,
                        x: -40,
                        rotateX: 46,
                        rotateY: -22,
                        rotateZ: -14,
                        scale: 0.32,
                        opacity: 0.35,
                        filter: 'blur(16px) brightness(0.28)',
                      }
                    : {
                        z: 80,
                        y: [0, -8, 0],
                        x: 0,
                        rotateX: tilt.x,
                        rotateY: tilt.y,
                        rotateZ: 0,
                        scale: 1,
                        opacity: 1,
                        filter: 'blur(0px) brightness(1)',
                      }
                }
                transition={
                  phase === 'presenting'
                    ? {
                        z: { type: 'spring', stiffness: 46, damping: 14, mass: 1.25 },
                        x: { type: 'spring', stiffness: 46, damping: 14, mass: 1.25 },
                        scale: { type: 'spring', stiffness: 46, damping: 14, mass: 1.25 },
                        rotateZ: { type: 'spring', stiffness: 46, damping: 14, mass: 1.25 },
                        filter: { duration: 1.15, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.85 },
                        rotateX: { type: 'spring', stiffness: 110, damping: 18 },
                        rotateY: { type: 'spring', stiffness: 110, damping: 18 },
                        y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
                      }
                    : { duration: 0.95, ease: [0.16, 1, 0.3, 1] }
                }
                className={`relative w-72 h-84 sm:w-88 sm:h-[420px] flex items-center justify-center preserve-3d ${
                  phase === 'presenting' ? 'cursor-pointer group' : 'pointer-events-none'
                }`}
              >
                {/* Exact Transparent Cutout Bouquet */}
                <img
                  src="./images/bouquet.png"
                  alt="Luxury Black-Wrapped Red Rose Bouquet"
                  style={{ transform: 'translateZ(40px)' }}
                  className="w-full h-full object-contain drop-shadow-[0_32px_50px_rgba(0,0,0,0.95)] group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Miniature Tucked Wax-Sealed Envelope Card Peeking from Among the Roses */}
                {phase === 'presenting' && (
                  <motion.div
                    style={{ transform: 'translateZ(75px)' }}
                    initial={{ opacity: 0, y: 18, rotateZ: 12, scale: 0.7 }}
                    animate={{
                      opacity: 1,
                      y: [0, -5, 0],
                      rotateZ: [14, 17, 14],
                      scale: 1,
                    }}
                    transition={{
                      opacity: { delay: 0.85, duration: 0.8 },
                      scale: { delay: 0.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                      y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                      rotateZ: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="absolute top-[24%] right-[16%] w-20 h-14 sm:w-24 sm:h-16 rounded-lg bg-gradient-to-br from-[#2B0611] via-[#1A030A] to-[#0E0205] border border-champagne-200/50 shadow-[0_12px_28px_rgba(0,0,0,0.9),0_0_22px_rgba(226,166,182,0.45)] flex items-center justify-center group-hover:scale-110 transition-transform duration-500"
                  >
                    <svg viewBox="0 0 100 70" className="absolute inset-0 w-full h-full">
                      <path
                        d="M2,2 L50,38 L98,2"
                        fill="none"
                        stroke="rgba(226, 166, 182, 0.45)"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <div className="relative z-10 w-6 h-6 rounded-full bg-gradient-to-br from-[#B83B5E] via-[#8C1D3B] to-[#4A0B1D] border border-champagne-200/60 shadow-md flex items-center justify-center">
                      <Heart className="w-2.5 h-2.5 fill-champagne-100 text-champagne-100" />
                    </div>
                    <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champagne-200 opacity-80" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-champagne-100" />
                    </span>
                  </motion.div>
                )}

                {/* Closest 3D Z (+95px): Floating Glass Interactive Trigger Pill */}
                {phase === 'presenting' && (
                  <motion.div
                    style={{ transform: 'translateZ(95px)' }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute bottom-2 px-6 py-2.5 rounded-full bg-[#18040B]/90 border border-champagne-200/35 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.85),0_0_25px_rgba(154,40,70,0.65)] flex items-center gap-2.5 group-hover:border-champagne-100/70 group-hover:scale-105 transition-all duration-500"
                  >
                    <Mail className="w-3.5 h-3.5 text-champagne-200" />
                    <span className="text-[11px] font-sans uppercase tracking-[0.24em] text-champagne-50">
                      Ambil Amplop di Sela Bunga
                    </span>
                  </motion.div>
                )}
              </motion.div>
            </div>

            {/* Subtle Editorial Instruction */}
            <div className="h-8 flex items-center justify-center mt-3">
              {phase === 'presenting' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1, duration: 1.0 }}
                  className="text-[11px] sm:text-xs text-champagne-200/65 font-light tracking-[0.18em] uppercase"
                >
                  Ada surat bersegel yang terselip di antara bunga mawar
                </motion.p>
              )}
            </div>
          </motion.div>
        )}

        {/* =========================================================================
            STAGE 3 & 4: TWO-STEP ENVELOPE -> HALF-OUT PAPER (WAIT FOR CLICK) -> SMOOTH EXPAND
           ========================================================================= */}
        {phase === 'letter-flow' && (
          <motion.div
            key="unified-letter-flow"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center justify-center py-4 sm:py-8"
          >
            {/* Soft Blurred Bouquet in Background Depth */}
            <img
              src="./images/bouquet.png"
              alt=""
              className="fixed inset-0 m-auto w-80 h-96 object-contain opacity-15 blur-xl pointer-events-none -z-20 scale-125"
            />

            {/* Top Header Title (Shifts up gently when paper is half-out so paper never collides with title!) */}
            <motion.div
              animate={
                letterStep === 'slide-clear' || letterStep === 'glide-front'
                  ? { opacity: 0, y: -25 }
                  : letterStep === 'half-out'
                  ? { opacity: 1, y: -32 }
                  : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-6 sm:mb-8"
            >
              <span className="text-[10px] sm:text-xs font-sans uppercase tracking-[0.32em] text-champagne-300/80 block mb-2">
                {letterStep === 'expanded' ? 'Handwritten For You' : 'A Secret Note From The Bouquet'}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-champagne-50 font-normal">
                {letterStep === 'expanded' ? 'Surat Dari Hatiku, ' : 'Sepucuk Surat Untuk '}
                <span className="italic bg-gradient-to-r from-champagne-100 via-champagne-300 to-[#C46880] bg-clip-text text-transparent px-2 py-1 inline-block">
                  {letterStep === 'expanded' ? 'Sayang' : 'Cintaku'}
                </span>
              </h2>
            </motion.div>

            {/* ENVELOPE & PAPER CONTAINER
                Crucial Fix: The paper is INSIDE the same stacking container between:
                - z-0: Envelope Back Wall (#120206) & Open Top Flap
                - z-10: The Letter Paper (when inside / half-out)
                - z-20: The V-Shaped Front Pocket Folds (Left, Right, Bottom triangles)
                - z-30: The Closed Top Flap & Wax Seal
                - z-40: The Letter Paper (once pulled in front in 'glide-front' & 'expanded')
                And we do NOT apply conflicting 3D parent tilt that caused 3D plane intersection! */}
            <div className="relative w-full flex flex-col items-center justify-center">
              <div
                className={`relative flex items-center justify-center ${
                  letterStep === 'expanded'
                    ? 'w-full'
                    : 'w-80 h-52 sm:w-96 sm:h-64 my-6'
                }`}
              >
                {/* LAYER A (z-0): ENVELOPE BACK INTERIOR WALL & TOP FLAP */}
                <AnimatePresence>
                  {letterStep !== 'expanded' && (
                    <motion.div
                      key="env-back-and-flap"
                      initial={{ opacity: 1, y: 0, scale: 1 }}
                      animate={
                        letterStep === 'glide-front'
                          ? { y: 150, scale: 0.88, opacity: 0 }
                          : { y: letterStep === 'sealed' ? 0 : 18, scale: 1, opacity: 1 }
                      }
                      exit={{ y: 160, scale: 0.85, opacity: 0 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      onClick={letterStep === 'sealed' ? handleOpenWaxSeal : undefined}
                      className={`absolute inset-0 ${
                        letterStep === 'sealed' ? 'cursor-pointer' : 'pointer-events-none'
                      }`}
                      style={{ zIndex: letterStep === 'sealed' ? 30 : 0 }}
                    >
                      {/* Solid Dark Maroon Back Wall of Envelope */}
                      <div className="absolute inset-0 rounded-2xl bg-[#120206] border border-champagne-300/30 shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(140,29,59,0.45)]" />

                      {/* 3D Top Envelope Flap */}
                      <motion.div
                        style={{ transformOrigin: 'top center' }}
                        initial={{ rotateX: 0 }}
                        animate={{ rotateX: letterStep !== 'sealed' ? 180 : 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 top-0 h-36 sm:h-40 pointer-events-none"
                      >
                        <svg
                          viewBox="0 0 400 155"
                          preserveAspectRatio="none"
                          className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.75)]"
                        >
                          <defs>
                            <linearGradient id="envTopFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                              <stop offset="0%" stopColor="#420A1A" />
                              <stop offset="100%" stopColor="#22050D" />
                            </linearGradient>
                          </defs>
                          <polygon
                            points="0,0 200,148 400,0"
                            fill="url(#envTopFlap)"
                            stroke="rgba(226,166,182,0.4)"
                            strokeWidth="1.4"
                          />
                        </svg>
                      </motion.div>

                      {/* Embossed Burgundy-Gold Wax Seal Button (Only when sealed) */}
                      <AnimatePresence>
                        {letterStep === 'sealed' && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: [1, 1.06, 1], opacity: 1 }}
                            exit={{ scale: 1.4, opacity: 0, filter: 'blur(6px)' }}
                            transition={{
                              scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                              opacity: { duration: 0.3 },
                            }}
                            className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#B83B5E] via-[#8C1D3B] to-[#4A0A1C] p-1.5 shadow-[0_10px_25px_rgba(0,0,0,0.9),0_0_30px_rgba(184,59,94,0.65)] flex items-center justify-center z-40 hover:scale-110 transition-transform"
                          >
                            <div className="w-full h-full rounded-full border border-champagne-200/50 flex flex-col items-center justify-center bg-gradient-to-tl from-[#560D21] to-[#9A2846] shadow-inner">
                              <Heart className="w-6 h-6 sm:w-7 sm:h-7 fill-champagne-100 text-champagne-50 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* LAYER B (z-10 when inside pocket, z-40 when gliding to front/expanded):
                    THE SINGLE CONTINUOUS CREAM-BLUSH LETTER PAPER!
                    - Hidden (opacity: 0) when 'sealed' so it NEVER pokes through the closed envelope (Fixes Gambar 1!)
                    - Slides HALFWAY up (y: -85) in 'half-out' and WAITS for user click (Fixes Gambar 2!)
                    - When clicked in 'half-out', slides up ('slide-clear'), glides in front ('glide-front'), and expands ('expanded')! */}
                <motion.div
                  layout
                  initial={false}
                  onClick={letterStep === 'half-out' ? handlePullOutPaper : undefined}
                  animate={
                    letterStep === 'sealed'
                      ? {
                          // Completely tucked & hidden inside closed envelope -> zero clipping!
                          y: 12,
                          scale: 0.92,
                          opacity: 0,
                        }
                      : letterStep === 'half-out'
                      ? {
                          // Emerges halfway out of the V-pocket ( envelope is at y: 18, paper is at y: -72 ) and holds!
                          y: -72,
                          scale: 0.96,
                          opacity: 1,
                        }
                      : letterStep === 'slide-clear'
                      ? {
                          // Clears the top of the envelope pocket smoothly
                          y: -165,
                          scale: 0.98,
                          opacity: 1,
                        }
                      : letterStep === 'glide-front'
                      ? {
                          // Glides down in front of the envelope to center screen
                          y: -15,
                          scale: 1.02,
                          opacity: 1,
                        }
                      : {
                          // 'expanded': Full readable love letter on screen
                          y: 0,
                          scale: 1,
                          opacity: 1,
                        }
                  }
                  transition={{
                    layout: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.35 },
                  }}
                  style={{
                    zIndex:
                      letterStep === 'glide-front' || letterStep === 'expanded'
                        ? 40
                        : 10,
                  }}
                  className={`${
                    letterStep === 'expanded'
                      ? 'relative w-full max-w-2xl rounded-3xl p-6 sm:p-10'
                      : 'absolute inset-x-3.5 top-2 bottom-2 rounded-xl p-5'
                  } ${
                    letterStep === 'half-out'
                      ? 'cursor-pointer hover:-translate-y-2 transition-transform'
                      : letterStep === 'sealed'
                      ? 'pointer-events-none'
                      : ''
                  } bg-gradient-to-b from-[#F9EAEE] via-[#F3DCE2] to-[#E6C5CE] border border-[#8C1D3B]/25 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(154,40,70,0.3)] text-left flex flex-col justify-between overflow-hidden`}
                >
                  {/* Subtle Rose Watermark on the Blush Paper */}
                  <div className="absolute -bottom-6 -right-6 opacity-[0.07] pointer-events-none">
                    <Heart className="w-36 h-36 fill-[#8C1D3B] text-[#8C1D3B]" />
                  </div>

                  {/* Paper Header ("FOR MY BELOVED") */}
                  <motion.div
                    layout="position"
                    className="flex items-center justify-between border-b border-[#8C1D3B]/20 pb-3"
                  >
                    <div>
                      <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#781730] font-semibold block">
                        For My Beloved
                      </span>
                      {letterStep === 'expanded' && (
                        <motion.h3
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6 }}
                          className="font-serif italic text-xl sm:text-2xl text-[#2B0610] mt-0.5"
                        >
                          Dear Sayangku,
                        </motion.h3>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      {letterStep === 'expanded' && !isTypingDone && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setTypedText(fullLetterText);
                            setIsTypingDone(true);
                          }}
                          className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#781730]/80 hover:text-[#2B0610] underline cursor-pointer"
                        >
                          Tampilkan Semua
                        </button>
                      )}
                      <Heart className="w-4 h-4 fill-[#8C1D3B] text-[#8C1D3B]" />
                    </div>
                  </motion.div>

                  {/* Paper Body: Preview when half-out -> Full Typewriter Letter when expanded */}
                  {letterStep !== 'expanded' ? (
                    <motion.div layout="position" className="my-auto pt-1">
                      <p className="font-serif italic text-lg sm:text-xl text-[#2B0610] leading-snug">
                        "Selamat ulang tahun, Sayangku..."
                      </p>
                      <p className="text-[11px] text-[#781730] font-medium mt-1.5 font-sans flex items-center gap-1.5">
                        <span>Klik kertas surat ini untuk membuka</span>
                        <Sparkles className="w-3 h-3 text-[#8C1D3B]" />
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.15 }}
                      className="font-serif text-base sm:text-lg text-[#2B0610]/90 font-normal leading-relaxed whitespace-pre-line min-h-[180px] sm:min-h-[160px] my-5"
                    >
                      {typedText}
                      {!isTypingDone && (
                        <span className="inline-block w-0.5 h-5 bg-[#8C1D3B] ml-1 animate-pulse align-middle" />
                      )}
                    </motion.div>
                  )}

                  {/* Paper Footer */}
                  {letterStep !== 'expanded' ? (
                    <div className="h-1 w-16 rounded-full bg-[#8C1D3B]/30" />
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isTypingDone ? 1 : 0.45 }}
                      transition={{ duration: 0.8 }}
                      className="pt-4 border-t border-[#8C1D3B]/20 flex items-center justify-between"
                    >
                      <button
                        onClick={() => {
                          setLetterStep('sealed');
                          setPhase('presenting');
                        }}
                        className="flex items-center gap-1.5 text-[11px] text-[#781730]/80 hover:text-[#2B0610] transition-colors cursor-pointer font-sans"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Lihat Bucket Bunga Lagi</span>
                      </button>

                      <div className="text-right">
                        <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#781730]/80 block">
                          With All My Love,
                        </span>
                        <span className="font-serif italic text-lg sm:text-xl text-[#2B0610] font-semibold">
                          Milikmu Selamanya ❤️
                        </span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                {/* LAYER C (z-20): ENVELOPE FRONT V-POCKET FOLDS (Sits IN FRONT OF the paper while paper is inside / half-out, so the paper looks genuinely tucked inside the V-shaped pocket as in Gambar 2!) */}
                <AnimatePresence>
                  {letterStep !== 'expanded' && (
                    <motion.div
                      key="env-front-pocket"
                      initial={{ opacity: 1, y: 0, scale: 1 }}
                      animate={
                        letterStep === 'glide-front'
                          ? { y: 150, scale: 0.88, opacity: 0 }
                          : { y: letterStep === 'sealed' ? 0 : 18, scale: 1, opacity: 1 }
                      }
                      exit={{ y: 160, scale: 0.85, opacity: 0 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
                      style={{
                        zIndex: letterStep === 'glide-front' ? 0 : 20,
                      }}
                    >
                      <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="w-full h-full">
                        <defs>
                          <linearGradient id="envPocketLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#26060F" />
                            <stop offset="100%" stopColor="#140308" />
                          </linearGradient>
                          <linearGradient id="envPocketRight" x1="100%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#2D0712" />
                            <stop offset="100%" stopColor="#160309" />
                          </linearGradient>
                          <linearGradient id="envPocketBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                            <stop offset="0%" stopColor="#350815" />
                            <stop offset="100%" stopColor="#160308" />
                          </linearGradient>
                        </defs>
                        {/* Left Triangle Fold */}
                        <polygon
                          points="0,0 205,135 0,260"
                          fill="url(#envPocketLeft)"
                          stroke="rgba(226,166,182,0.22)"
                          strokeWidth="1"
                        />
                        {/* Right Triangle Fold */}
                        <polygon
                          points="400,0 195,135 400,260"
                          fill="url(#envPocketRight)"
                          stroke="rgba(226,166,182,0.22)"
                          strokeWidth="1"
                        />
                        {/* Bottom Triangle Fold */}
                        <polygon
                          points="0,260 200,125 400,260"
                          fill="url(#envPocketBottom)"
                          stroke="rgba(226,166,182,0.32)"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Instruction Below Envelope (Updates dynamically between Step 1: Click Seal and Step 2: Click Paper!) */}
              {letterStep !== 'expanded' && (
                <motion.p
                  key={letterStep}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{
                    opacity:
                      letterStep === 'sealed' || letterStep === 'half-out' ? 1 : 0,
                    y: 0,
                  }}
                  transition={{ duration: 0.45 }}
                  className="text-xs text-champagne-200/80 font-light tracking-[0.22em] uppercase mt-8"
                >
                  {letterStep === 'sealed'
                    ? 'Sentuh segel hati untuk membuka amplop ✨'
                    : 'Sentuh kertas surat di atas untuk membacanya 💌'}
                </motion.p>
              )}
            </div>

            {/* 3D FLOATING POLAROID & VIDEO CAROUSEL (Smoothly appears below once the paper expands on screen) */}
            <AnimatePresence>
              {letterStep === 'expanded' && (
                <motion.div
                  key="carousel-section"
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full flex flex-col items-center mt-12 sm:mt-16"
                >
                  <div className="text-center mb-6 px-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-champagne-300/25 bg-[#2A0610]/70 backdrop-blur-md mb-2.5">
                      <Camera className="w-3.5 h-3.5 text-champagne-200" />
                      <span className="text-[10px] uppercase tracking-[0.28em] text-champagne-100">
                        3D Memory Scrapbook
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-4xl text-champagne-50 font-normal">
                      Kenangan & Video Spesial Kita
                    </h3>
                    <p className="text-xs sm:text-sm text-champagne-200/65 font-light mt-1">
                      Geser atau sentuh kartu polaroid di samping untuk melihat video dan foto kenangan kita
                    </p>
                  </div>

                  {/* 3D Coverflow Stage */}
                  <div className="relative w-full h-[390px] sm:h-[440px] flex items-center justify-center perspective-1200 overflow-visible">
                    {carouselItems.map((item, index) => {
                      const total = carouselItems.length;
                      let offset = index - activeCard;
                      if (offset > total / 2) offset -= total;
                      if (offset < -total / 2) offset += total;

                      const isCenter = offset === 0;
                      const isVisible = Math.abs(offset) <= 2;

                      if (!isVisible) return null;

                      return (
                        <motion.div
                          key={item.id}
                          onClick={() => {
                            if (!isCenter) {
                              setAutoPlayCarousel(false);
                              setActiveCard(index);
                            }
                          }}
                          animate={{
                            x: `${offset * 56}%`,
                            z: isCenter ? 80 : -Math.abs(offset) * 110,
                            rotateY: offset * -24,
                            rotateZ: offset * 2,
                            scale: isCenter ? 1 : 0.82 - Math.abs(offset) * 0.08,
                            opacity: isCenter ? 1 : 0.45 / Math.abs(offset),
                          }}
                          transition={{
                            duration: 0.85,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{
                            zIndex: 30 - Math.abs(offset) * 10,
                          }}
                          className={`absolute w-72 sm:w-88 rounded-3xl glass-panel border ${
                            isCenter
                              ? 'border-champagne-200/45 gold-glow-lg'
                              : 'border-champagne-300/20 cursor-pointer hover:opacity-75'
                          } p-3.5 sm:p-4 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-colors`}
                        >
                          {/* Media Container inside Polaroid */}
                          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#0B0205]">
                            {item.type === 'video' ? (
                              <>
                                <video
                                  ref={videoRef}
                                  autoPlay
                                  loop
                                  muted={isVideoMuted}
                                  playsInline
                                  onLoadedData={() => setVideoReady(true)}
                                  className={`absolute inset-0 w-full h-full object-cover ${item.objectPos || 'object-center'} z-10 transition-opacity duration-700 ${
                                    videoReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
                                  }`}
                                >
                                  <source src="./video/special.mp4" type="video/mp4" />
                                </video>

                                {!videoReady && (
                                  <motion.div
                                    animate={{ scale: isVideoPlaying ? [1, 1.08, 1] : 1 }}
                                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                                    className="w-full h-full relative"
                                  >
                                    <img
                                      src={item.poster}
                                      alt={item.title}
                                      className="w-full h-full object-cover object-top brightness-85"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0205] via-transparent to-[#2A0610]/40" />
                                  </motion.div>
                                )}

                                <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#140308]/80 backdrop-blur-md border border-champagne-300/30">
                                  <Film className="w-3 h-3 text-champagne-200" />
                                  <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-champagne-100">
                                    Video Memory
                                  </span>
                                </div>

                                {isCenter && (
                                  <div className="absolute bottom-2.5 inset-x-2.5 z-20 flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#120307]/80 backdrop-blur-md border border-champagne-300/20">
                                    <button
                                      onClick={togglePlayVideo}
                                      className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-champagne-100 hover:text-white cursor-pointer"
                                    >
                                      {isVideoPlaying ? (
                                        <Pause className="w-3.5 h-3.5 text-champagne-200" />
                                      ) : (
                                        <Play className="w-3.5 h-3.5 text-champagne-200" />
                                      )}
                                      <span>{isVideoPlaying ? 'Playing' : 'Paused'}</span>
                                    </button>
                                    {videoReady && (
                                      <button
                                        onClick={toggleMuteVideo}
                                        title={isVideoMuted ? 'Nyalakan Suara Video' : 'Bisukan Video'}
                                        className="text-champagne-200 hover:text-white cursor-pointer"
                                      >
                                        {isVideoMuted ? (
                                          <VolumeX className="w-3.5 h-3.5" />
                                        ) : (
                                          <Volume2 className="w-3.5 h-3.5" />
                                        )}
                                      </button>
                                    )}
                                  </div>
                                )}
                              </>
                            ) : (
                              <>
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className={`w-full h-full object-cover ${item.objectPos || 'object-center'}`}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0205]/70 via-transparent to-transparent" />
                              </>
                            )}
                          </div>

                          {/* Polaroid Editorial Caption Footer */}
                          <div className="pt-3.5 pb-1 px-1 text-left">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-champagne-300/80">
                                {item.tag} • {item.date}
                              </span>
                              <Heart className="w-3 h-3 fill-[#8C1D3B] text-champagne-300/80" />
                            </div>
                            <h4 className="font-serif text-lg sm:text-xl text-champagne-50 font-normal">
                              {item.title}
                            </h4>
                            <p className="font-serif italic text-xs sm:text-sm text-champagne-200/80 mt-1 leading-relaxed line-clamp-2">
                              "{item.caption}"
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Carousel Navigation Arrows & Indicators */}
                  <div className="flex items-center gap-5 mt-3">
                    <button
                      onClick={handlePrevCard}
                      className="p-2.5 rounded-full glass-panel border border-champagne-300/25 text-champagne-200 hover:text-white hover:border-champagne-200/60 active:scale-95 transition-all cursor-pointer"
                      aria-label="Sebelumnya"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      {carouselItems.map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setAutoPlayCarousel(false);
                            setActiveCard(idx);
                          }}
                          className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                            idx === activeCard
                              ? 'w-7 bg-champagne-200'
                              : 'w-1.5 bg-champagne-300/30 hover:bg-champagne-300/60'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={handleNextCard}
                      className="p-2.5 rounded-full glass-panel border border-champagne-300/25 text-champagne-200 hover:text-white hover:border-champagne-200/60 active:scale-95 transition-all cursor-pointer"
                      aria-label="Selanjutnya"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Minimalist Transparent Text-Only Button to Continue to Birthday Candle & Full Wishes */}
                  <motion.button
                    onClick={onContinue}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative bg-transparent border-none outline-none flex flex-col items-center justify-center gap-2 mt-10 pt-2 pb-6 px-6 min-h-[48px] cursor-pointer touch-manipulation"
                  >
                    <span className="flex items-center gap-2.5 text-xs sm:text-sm font-sans font-light uppercase tracking-[0.32em] text-champagne-200/85 group-hover:text-champagne-50 transition-all duration-500">
                      <span>Lanjut Tiup Lilin & Harapan</span>
                      <ArrowRight className="w-4 h-4 text-champagne-300/85 group-hover:text-champagne-100 transition-transform duration-500 group-hover:translate-x-1.5" />
                    </span>
                    <span className="w-16 h-[1px] bg-gradient-to-r from-transparent via-champagne-300/50 to-transparent group-hover:w-32 group-hover:via-champagne-200/90 transition-all duration-500" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
