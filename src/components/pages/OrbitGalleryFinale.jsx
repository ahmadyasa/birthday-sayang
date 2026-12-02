import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  MoveHorizontal,
  Maximize2,
  Film,
} from 'lucide-react';

// =========================================================================
// 8 FOTO & VIDEO KENANGAN PILIHAN DARI FOLDER ASSET
// =========================================================================
const ORBIT_MEMORIES = [
  {
    id: 1,
    chapter: '01',
    date: 'Red Curtain Story',
    title: 'Tatapan Favoritku',
    caption:
      'Di antara ribuan momen yang pernah kita lewati, menatap senyummu dari dekat akan selalu menjadi hal terindah.',
    image: './images/mem-photobooth-2.jpg',
    objectPos: 'object-center',
    type: 'photo',
  },
  {
    id: 2,
    chapter: '02',
    date: 'Special Video',
    title: 'Menggenggam Tanganmu',
    caption:
      'Berjalan melangkah bersama di hari bahagiamu—semoga tangan kita selalu saling menggenggam di setiap perjalanan ke depan.',
    videoSrc: './video/special.mp4',
    poster: './images/mem-grad-couple.jpg',
    type: 'video',
  },
  {
    id: 3,
    chapter: '03',
    date: 'My Radiant One',
    title: 'Senyummu Yang Menenangkan',
    caption:
      'Tawamu selalu punya cara ajaib untuk meluruhkan lelahku dan membuat hari-hari biasa terasa jauh lebih hangat.',
    image: './images/mem-portrait-1.jpg',
    objectPos: 'object-[center_25%]',
    type: 'photo',
  },
  {
    id: 4,
    chapter: '04',
    date: 'Sweet Clip',
    title: 'Manisnya Senyummu',
    caption:
      'Potongan video singkat ini selalu bisa membuatku tersenyum sendiri setiap kali merindukanmu, sayang.',
    videoSrc: './video/video-smile.mp4',
    poster: './images/mem-portrait-2.jpg',
    type: 'video',
  },
  {
    id: 5,
    chapter: '05',
    date: 'Milestone Day',
    title: 'Bangga Padamu, Sayang',
    caption:
      'Terima kasih sudah berjuang hebat sejauh ini. Di usiamu yang baru, semoga semua impian indahmu satu per satu terwujud.',
    image: './images/mem-grad-solo.jpg',
    objectPos: 'object-[center_20%]',
    type: 'photo',
  },
  {
    id: 6,
    chapter: '06',
    date: 'Ocean Breeze Video',
    title: 'Ombak & Langkahmu',
    caption:
      'Seperti tenang dan luasnya lautan ini, semoga hatimu selalu diliputi kedamaian dan kebahagiaan yang tak pernah habis.',
    videoSrc: './video/video-beach.mp4',
    poster: './images/mem-beach.jpg',
    type: 'video',
  },
  {
    id: 7,
    chapter: '07',
    date: 'Fun & Fearless',
    title: 'Gaya Paling Seru Kita',
    caption:
      'Bukan cuma romantis, tapi juga selalu bisa jadi partner paling seru dan paling nyambung untuk segala hal.',
    image: './images/mem-photobooth-4.jpg',
    objectPos: 'object-center',
    type: 'photo',
  },
  {
    id: 8,
    chapter: '08',
    date: 'Night Date',
    title: 'Malam Penuh Warna',
    caption:
      'Selamat ulang tahun, sayang. Mari kita lukis lebih banyak lagi malam-malam hangat dan cerita indah berdua. I love you forever ❤️',
    image: './images/mem-night-paint.jpg',
    objectPos: 'object-center',
    type: 'photo',
  },
];

function OrbitVideoMedia({ src, poster, title, isModal = false }) {
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  // Start muted by default so it doesn't clash with Stuck with U background music; user can unmute anytime in modal!
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    setVideoLoaded(false);
    setIsPlaying(true);
    setIsMuted(true);
  }, [src, isModal]);

  const togglePlay = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid || !videoLoaded) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative w-full h-full bg-[#090104] overflow-hidden flex items-center justify-center">
      {/* Real MP4 Video */}
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        onLoadedData={() => setVideoLoaded(true)}
        className={`w-full h-full z-10 transition-opacity duration-500 ${
          isModal ? 'object-contain max-h-[58vh]' : 'object-cover'
        } ${videoLoaded ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      />

      {/* Poster while video buffers */}
      {!videoLoaded && (
        <img
          src={poster}
          alt={title}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover brightness-80"
        />
      )}

      {/* Video Badge */}
      <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#140308]/80 backdrop-blur-md border border-champagne-300/30">
        <Film className="w-3 h-3 text-champagne-200" />
        <span className="text-[8px] sm:text-[9px] font-sans uppercase tracking-[0.2em] text-champagne-100">
          Video
        </span>
      </div>

      {/* Play/Pause & Mute/Unmute Controls in Zoom Lightbox Modal */}
      {isModal && (
        <div className="absolute bottom-3 inset-x-3 z-20 flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#120307]/85 backdrop-blur-md border border-champagne-300/25">
          <button
            type="button"
            onClick={togglePlay}
            className="flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-champagne-100 hover:text-white cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-champagne-200" />
            ) : (
              <Play className="w-3.5 h-3.5 text-champagne-200" />
            )}
            <span>{isPlaying ? 'Playing' : 'Paused'}</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-[0.16em] text-champagne-200 hover:text-white cursor-pointer"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Suara Mati</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-champagne-100" />
                <span>Suara Nyala</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default function OrbitGalleryFinale({ onReplay }) {
  const [rotationY, setRotationY] = useState(0);
  const [tiltX, setTiltX] = useState(-7);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  const rotYRef = useRef(0);
  const targetSnapRef = useRef(null);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const lastPointerYRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const autoRotateRef = useRef(true);
  const modalOpenRef = useRef(false);

  useEffect(() => {
    autoRotateRef.current = isAutoRotating;
  }, [isAutoRotating]);

  useEffect(() => {
    modalOpenRef.current = selectedIndex !== null;
  }, [selectedIndex]);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
  // Tuned cleanly for 8 orbiting cards without overlap on any screen size
  const orbitRadius = isMobile ? 205 : isTablet ? 295 : 375;
  const cardWidth = isMobile ? 124 : isTablet ? 156 : 178;
  const cardHeight = isMobile ? 170 : isTablet ? 212 : 242;
  const stepAngle = 360 / ORBIT_MEMORIES.length;

  // 60fps Physics & Smooth Auto-Orbit Loop
  useEffect(() => {
    let rafId;

    const tick = () => {
      if (!isDraggingRef.current && !modalOpenRef.current) {
        if (targetSnapRef.current !== null) {
          const diff = targetSnapRef.current - rotYRef.current;
          if (Math.abs(diff) < 0.08) {
            rotYRef.current = targetSnapRef.current;
            targetSnapRef.current = null;
          } else {
            rotYRef.current += diff * 0.1;
          }
        } else if (Math.abs(velocityRef.current) > 0.02) {
          rotYRef.current += velocityRef.current;
          velocityRef.current *= 0.94;
        } else if (autoRotateRef.current) {
          rotYRef.current -= 0.16;
        }
        setRotationY(rotYRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Celebratory stardust burst on initial entry
  useEffect(() => {
    const t = setTimeout(() => {
      confetti({
        particleCount: 45,
        spread: 80,
        startVelocity: 24,
        gravity: 0.45,
        origin: { y: 0.55 },
        colors: ['#8C1D3B', '#E2A6B6', '#F9EAEE', '#C46880'],
        scalar: 0.85,
      });
    }, 350);
    return () => clearTimeout(t);
  }, []);

  const handlePointerDown = (e) => {
    if (selectedIndex !== null) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    targetSnapRef.current = null;
    velocityRef.current = 0;
    lastPointerXRef.current = e.clientX;
    lastPointerYRef.current = e.clientY;
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerXRef.current;
    const dy = e.clientY - lastPointerYRef.current;
    lastPointerXRef.current = e.clientX;
    lastPointerYRef.current = e.clientY;

    dragDistanceRef.current += Math.hypot(dx, dy);

    const sensitivity = isMobile ? 0.42 : 0.32;
    const deltaAngle = dx * sensitivity;
    rotYRef.current += deltaAngle;
    velocityRef.current = deltaAngle * 0.85;
    setRotationY(rotYRef.current);

    setTiltX((prev) => Math.max(-18, Math.min(6, prev - dy * 0.08)));
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const spinByStep = useCallback(
    (direction) => {
      velocityRef.current = 0;
      const base =
        targetSnapRef.current !== null ? targetSnapRef.current : rotYRef.current;
      const snapped = Math.round(base / stepAngle) * stepAngle;
      targetSnapRef.current = snapped + direction * stepAngle;
    },
    [stepAngle]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex !== null) {
        if (e.key === 'Escape') setSelectedIndex(null);
        if (e.key === 'ArrowRight') {
          setSelectedIndex((prev) => (prev + 1) % ORBIT_MEMORIES.length);
        }
        if (e.key === 'ArrowLeft') {
          setSelectedIndex(
            (prev) => (prev - 1 + ORBIT_MEMORIES.length) % ORBIT_MEMORIES.length
          );
        }
      } else {
        if (e.key === 'ArrowRight') spinByStep(-1);
        if (e.key === 'ArrowLeft') spinByStep(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, spinByStep]);

  const handleCardClick = (index, e) => {
    e.stopPropagation();
    if (dragDistanceRef.current > 8) return;
    setSelectedIndex(index);
  };

  const selectedMemory =
    selectedIndex !== null ? ORBIT_MEMORIES[selectedIndex] : null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen w-full flex flex-col items-center justify-between py-8 sm:py-10 px-3 sm:px-6 overflow-hidden select-none"
    >
      {/* =====================================================================
          HEADER: EDITORIAL TITLE & ORBIT BADGE
         ===================================================================== */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-2xl pt-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-champagne-300/25 bg-[#2A0610]/70 backdrop-blur-md mb-3 gold-glow"
        >
          <Sparkles
            className="w-3.5 h-3.5 text-champagne-200 animate-spin"
            style={{ animationDuration: '9s' }}
          />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-champagne-100 font-sans">
            Our Infinite Orbit
          </span>
          <Sparkles
            className="w-3.5 h-3.5 text-champagne-200 animate-spin"
            style={{ animationDuration: '9s' }}
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-champagne-50 font-normal leading-tight drop-shadow-[0_0_35px_rgba(140,29,59,0.5)]"
        >
          Kenangan Yang Selalu Berputar{' '}
          <span className="italic bg-gradient-to-r from-champagne-100 via-champagne-300 to-[#C46880] bg-clip-text text-transparent px-2 py-0.5 inline-block">
            Di Hatiku
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.9 }}
          className="flex items-center gap-2 text-[11px] sm:text-xs text-champagne-200/70 font-light tracking-[0.16em] uppercase mt-2"
        >
          <MoveHorizontal className="w-3.5 h-3.5 text-champagne-300/80" />
          <span>Geser untuk putar 360° • Sentuh foto atau video untuk memperbesar</span>
        </motion.p>
      </div>

      {/* =====================================================================
          3D INTERACTIVE ORBIT RING STAGE
         ===================================================================== */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ perspective: isMobile ? '980px' : '1500px' }}
        className={`relative z-20 w-full flex-1 min-h-[360px] sm:min-h-[430px] md:min-h-[480px] flex items-center justify-center touch-none my-2 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Ambient Gallery Spotlight Floor Glow */}
        <div
          style={{
            width: `${orbitRadius * 2.1}px`,
            height: `${orbitRadius * 0.52}px`,
          }}
          className="absolute bottom-6 sm:bottom-8 rounded-full bg-gradient-to-r from-transparent via-[#8C1D3B]/30 to-transparent blur-3xl pointer-events-none"
        />

        {/* 3D World Pivot */}
        <div
          style={{
            transform: `rotateX(${tiltX}deg)`,
            transformStyle: 'preserve-3d',
            transition: isDragging ? 'none' : 'transform 0.5s ease-out',
          }}
          className="relative flex items-center justify-center w-0 h-0 preserve-3d"
        >
          {/* DECORATIVE 3D HAIRLINE ORBIT TRACK RINGS IN FLOOR PLANE */}
          <div
            style={{
              width: `${orbitRadius * 2}px`,
              height: `${orbitRadius * 2}px`,
              left: `${-orbitRadius}px`,
              top: `${-orbitRadius}px`,
              transform: `rotateX(90deg) translateZ(${-cardHeight * 0.56}px)`,
            }}
            className="absolute rounded-full border border-champagne-300/20 shadow-[0_0_40px_rgba(140,29,59,0.35)] pointer-events-none"
          />
          <div
            style={{
              width: `${orbitRadius * 1.45}px`,
              height: `${orbitRadius * 1.45}px`,
              left: `${-orbitRadius * 0.725}px`,
              top: `${-orbitRadius * 0.725}px`,
              transform: `rotateX(90deg) translateZ(${-cardHeight * 0.57}px)`,
            }}
            className="absolute rounded-full border border-dashed border-champagne-300/15 pointer-events-none"
          />

          {/* LUMINOUS 3D CENTERPIECE HEART CORE */}
          <div
            style={{
              transform: `translate(-50%, -50%) rotateX(${-tiltX}deg) translateZ(0px)`,
            }}
            className="absolute left-0 top-0 flex flex-col items-center justify-center pointer-events-none"
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.25, 1], opacity: [0.45, 0.75, 0.45] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-[#781730]/60 via-[#B84A66]/30 to-transparent blur-2xl"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-champagne-300/25 flex items-center justify-center"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-champagne-200 absolute -top-1 shadow-[0_0_10px_#F9EAEE]" />
              </motion.div>

              <div className="absolute flex flex-col items-center text-center">
                <motion.div
                  animate={{ scale: [1, 1.14, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Heart className="w-7 h-7 sm:w-9 sm:h-9 fill-[#9A2846] text-champagne-100 drop-shadow-[0_0_20px_rgba(196,104,128,0.85)]" />
                </motion.div>
                <span className="font-serif italic text-xs sm:text-sm text-champagne-100/90 mt-1 tracking-wider whitespace-nowrap drop-shadow">
                  Forever Yours
                </span>
              </div>
            </div>
          </div>

          {/* THE 8 ORBITING 3D MEMORY CARDS (5 REAL PHOTOS + 3 REAL VIDEOS) */}
          {ORBIT_MEMORIES.map((item, idx) => {
            const worldDeg = idx * stepAngle + rotationY;
            const rad = (worldDeg * Math.PI) / 180;
            const depth = Math.cos(rad);
            const frontness = (depth + 1) / 2;
            const shadeAlpha = (1 - frontness) * 0.48;
            const isFrontHighlight = depth > 0.72;

            return (
              <div
                key={item.id}
                onClick={(e) => handleCardClick(idx, e)}
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  left: `${-cardWidth / 2}px`,
                  top: `${-cardHeight / 2}px`,
                  transform: `rotateY(${worldDeg}deg) translateZ(${orbitRadius}px)`,
                  transformStyle: 'preserve-3d',
                }}
                className="absolute cursor-pointer group preserve-3d"
              >
                {/* FRONT FACE OF 3D CARD */}
                <div
                  className={`absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden glass-panel border transition-colors duration-300 backface-hidden flex flex-col justify-between ${
                    isFrontHighlight
                      ? 'border-champagne-200/60 shadow-[0_22px_50px_rgba(0,0,0,0.92),0_0_32px_rgba(154,40,70,0.55)]'
                      : 'border-champagne-300/25 shadow-[0_18px_35px_rgba(0,0,0,0.8)]'
                  }`}
                >
                  {item.type === 'video' ? (
                    <div className="relative w-full h-full bg-[#120206]">
                      <OrbitVideoMedia
                        src={item.videoSrc}
                        poster={item.poster}
                        title={item.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0205] via-transparent to-transparent z-10 pointer-events-none" />
                      <div className="absolute bottom-3 inset-x-3 text-left z-20 pointer-events-none">
                        <span className="text-[8px] sm:text-[9px] font-sans uppercase tracking-[0.22em] text-champagne-300/90 block truncate">
                          {item.date}
                        </span>
                        <h3 className="font-serif italic text-sm sm:text-base text-champagne-50 font-normal leading-tight mt-0.5 truncate drop-shadow">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-full bg-[#120206]">
                      <img
                        src={item.image}
                        alt={item.title}
                        draggable={false}
                        className={`w-full h-full object-cover ${item.objectPos || 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0205] via-[#140308]/25 to-transparent" />

                      <div className="absolute top-2.5 inset-x-3 flex items-center justify-between">
                        <span className="text-[9px] font-sans font-medium tracking-[0.24em] text-champagne-100/90 bg-[#140308]/65 backdrop-blur-md px-2 py-0.5 rounded-full border border-champagne-300/25">
                          {item.chapter}
                        </span>
                        <span className="w-6 h-6 rounded-full bg-[#140308]/65 backdrop-blur-md border border-champagne-300/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3 h-3 text-champagne-100" />
                        </span>
                      </div>

                      <div className="absolute bottom-3 inset-x-3 text-left">
                        <span className="text-[8px] sm:text-[9px] font-sans uppercase tracking-[0.22em] text-champagne-300/90 block truncate">
                          {item.date}
                        </span>
                        <h3 className="font-serif italic text-sm sm:text-base text-champagne-50 font-normal leading-tight mt-0.5 truncate drop-shadow">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  )}

                  {/* Atmospheric 3D Depth Shading Overlay */}
                  <div
                    style={{ opacity: shadeAlpha }}
                    className="absolute inset-0 bg-[#0B0205] pointer-events-none z-30"
                  />
                </div>

                {/* BACK FACE OF 3D CARD */}
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-b from-[#24050E]/95 via-[#140308]/95 to-[#0B0205]/95 border border-champagne-300/25 shadow-2xl backface-hidden flex flex-col items-center justify-center p-4"
                >
                  <div className="w-full h-full rounded-xl sm:rounded-2xl border border-champagne-300/15 flex flex-col items-center justify-center gap-2">
                    <span className="text-[9px] font-sans tracking-[0.3em] text-champagne-300/50">
                      MEMORY {item.chapter}
                    </span>
                    <Heart className="w-5 h-5 fill-[#781730]/70 text-champagne-300/60" />
                    <span className="font-serif italic text-xs text-champagne-200/55">
                      For Sayang
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          BOTTOM CONTROLS BAR & ROMANTIC CLOSING VOW
         ===================================================================== */}
      <div className="relative z-20 flex flex-col items-center gap-4 pb-2">
        <div className="flex items-center gap-3 px-4 py-2 rounded-full glass-panel border border-champagne-300/25 shadow-xl">
          <button
            type="button"
            onClick={() => spinByStep(1)}
            title="Putar ke Kiri"
            className="p-2 rounded-full text-champagne-200 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsAutoRotating((prev) => !prev)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#380815]/80 border border-champagne-300/25 text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.22em] text-champagne-100 hover:border-champagne-200/60 transition-all cursor-pointer"
          >
            {isAutoRotating ? (
              <>
                <Pause className="w-3 h-3 text-champagne-200" />
                <span>Jeda Putaran</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-champagne-200" />
                <span>Putar Otomatis</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => spinByStep(-1)}
            title="Putar ke Kanan"
            className="p-2 rounded-full text-champagne-200 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="font-serif italic text-sm sm:text-base text-champagne-200/80">
            "To many more birthdays, memories, and lifetimes with you, Sayang ❤️"
          </p>

          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="group bg-transparent border-none outline-none flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-[0.28em] text-champagne-300/65 hover:text-champagne-100 transition-colors cursor-pointer py-1 px-3"
            >
              <RotateCcw className="w-3 h-3 transition-transform duration-500 group-hover:-rotate-180" />
              <span>Ulangi Dari Awal</span>
            </button>
          )}
        </div>
      </div>

      {/* =====================================================================
          3D ZOOM LIGHTBOX MODAL (FULL UNCROPPED VIEW FOR PHOTOS & VIDEOS)
         ===================================================================== */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            key="orbit-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070103]/88 backdrop-blur-xl"
          >
            <motion.div
              key={`zoom-card-${selectedMemory.id}`}
              initial={{ opacity: 0, scale: 0.82, rotateX: 12, y: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-3xl glass-panel border border-champagne-200/35 p-4 sm:p-5 shadow-[0_30px_80px_rgba(0,0,0,0.95),0_0_50px_rgba(140,29,59,0.45)] overflow-hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup"
                className="absolute top-6 right-6 z-30 p-2 rounded-full bg-[#120206]/80 border border-champagne-300/30 text-champagne-100 hover:bg-[#380815] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Uncropped Media Container */}
              <div className="rounded-2xl overflow-hidden h-[52vh] sm:h-[58vh] w-full bg-[#090104] relative border border-champagne-300/20 flex items-center justify-center">
                {selectedMemory.type === 'video' ? (
                  <OrbitVideoMedia
                    src={selectedMemory.videoSrc}
                    poster={selectedMemory.poster}
                    title={selectedMemory.title}
                    isModal
                  />
                ) : (
                  <img
                    src={selectedMemory.image}
                    alt={selectedMemory.title}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              <div className="pt-4 px-2 text-center">
                <span className="text-[10px] font-sans text-champagne-300/85 uppercase tracking-[0.26em] block mb-1">
                  Chapter {selectedMemory.chapter} • {selectedMemory.date}
                </span>
                <h3 className="font-serif text-2xl text-champagne-50 font-normal mb-1.5">
                  {selectedMemory.title}
                </h3>
                <p className="font-serif italic text-sm sm:text-base text-champagne-100/85 leading-relaxed">
                  "{selectedMemory.caption}"
                </p>
              </div>

              {/* Lightbox Prev / Next Navigation */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-champagne-300/15 px-1">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) =>
                        (prev - 1 + ORBIT_MEMORIES.length) % ORBIT_MEMORIES.length
                    )
                  }
                  className="flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.2em] text-champagne-200/80 hover:text-white transition-colors cursor-pointer py-1 px-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                <span className="text-[10px] font-sans tracking-[0.22em] text-champagne-300/65">
                  {selectedIndex + 1} / {ORBIT_MEMORIES.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % ORBIT_MEMORIES.length)
                  }
                  className="flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.2em] text-champagne-200/80 hover:text-white transition-colors cursor-pointer py-1 px-2"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
