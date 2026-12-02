import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Heart,
  Sparkles,
  Music,
  Flame,
  Star,
  Gift,
  Compass,
  ChevronDown,
} from 'lucide-react';

export default function HomeView({ onNavigate }) {
  // Live ticking seconds counter for dynamic visual movement
  const [secondsTick, setSecondsTick] = useState(0);
  const [loveCount, setLoveCount] = useState(100);
  const [activeReason, setActiveReason] = useState(0);
  const [activeLyric, setActiveLyric] = useState(0);

  // Synced romantic lines inspired by Stuck with U & birthday wishes
  const romanticLines = [
    '"So, lock the door and throw out the key..."',
    '"Can’t fight this no more, it’s just you and me..."',
    '"I’m stuck with you, stuck with you, stuck with you, Sayang ❤️"',
    '"Selamat ulang tahun untuk orang paling spesial di hidupku ✨"',
  ];

  // Interactive Reasons / Highlights with rich imagery
  const highlightCards = [
    {
      id: 0,
      badge: '01 • MY FAVORITE HUMAN',
      title: 'Senyummu yang SelaluMenenangkan',
      desc: 'Terima kasih sudah selalu jadi alasan di balik tawa dan rasa syukurku. Bersamamu, hari yang paling melelahkan pun terasa hangat.',
      image:
        'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=700&auto=format&fit=crop',
      secret: 'Kamu adalah hadiah terindah yang pernah hadir di hidupku ❤️',
    },
    {
      id: 1,
      badge: '02 • ANOTHER YEAR OF WONDER',
      title: 'Doa Terbaik di Usia Barumu',
      desc: 'Semoga setiap langkah, mimpi, dan harapan yang kamu simpan di dalam hati dilapangkan jalannya dan dipeluk kebahagiaan tanpa batas.',
      image:
        'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=700&auto=format&fit=crop',
      secret: 'Aku akan selalu ada di sampingmu untuk merayakan setiap prosesmu ✨',
    },
    {
      id: 2,
      badge: '03 • TODAY & FOREVER',
      title: 'Ribuan Cerita Indah Lainnya',
      desc: 'Hari ini kita merayakan hari lahirmu, dan aku tidak sabar untuk terus menggenggam tanganmu melewati ribuan hari-hari indah berikutnya.',
      image:
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=700&auto=format&fit=crop',
      secret: 'I love you more than words could ever say, Sayang 🌹',
    },
  ];

  useEffect(() => {
    const secTimer = setInterval(() => {
      setSecondsTick((prev) => prev + 1);
    }, 1000);

    const lyricTimer = setInterval(() => {
      setActiveLyric((prev) => (prev + 1) % romanticLines.length);
    }, 3800);

    return () => {
      clearInterval(secTimer);
      clearInterval(lyricTimer);
    };
  }, [romanticLines.length]);

  const handleSendLove = (e) => {
    setLoveCount((prev) => prev + 1);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 28,
      spread: 60,
      startVelocity: 25,
      origin: { x, y },
      colors: ['#8C1D3B', '#E2A6B6', '#F9EAEE', '#C46880'],
      gravity: 0.55,
      scalar: 0.85,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-4xl mx-auto pt-4 pb-8 px-2 sm:px-4 flex flex-col items-center text-center"
    >
      {/* Top Floating Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.7 }}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-champagne-300/25 bg-[#2A0610]/70 backdrop-blur-md mb-6 gold-glow"
      >
        <Sparkles className="w-3.5 h-3.5 text-champagne-200 animate-spin" style={{ animationDuration: '9s' }} />
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-champagne-100 font-sans">
          Happy Birthday, Sayang
        </span>
        <Sparkles className="w-3.5 h-3.5 text-champagne-200 animate-spin" style={{ animationDuration: '9s' }} />
      </motion.div>

      {/* Editorial Hero Title */}
      <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-champagne-50 font-normal leading-tight mb-4 drop-shadow-[0_0_35px_rgba(140,29,59,0.45)]">
        May Your Day Be as Radiant as <br />
        <span className="inline-block italic font-normal bg-gradient-to-r from-champagne-100 via-champagne-300 to-[#C46880] bg-clip-text text-transparent px-4 py-1 leading-[1.35]">
          Your Smile
        </span>
      </h2>

      <p className="text-champagne-200/75 text-xs sm:text-base max-w-lg font-light leading-relaxed mb-10">
        Hari ini bukan sekadar tanggal di kalender, melainkan perayaan hadirnya seseorang paling berharga yang membuat duniaku jauh lebih hangat setiap harinya.
      </p>

      {/* =====================================================================
          BENTO SHOWCASE GRID: SPINNING VINYL LYRICS + LIVE LOVE COUNTER
         ===================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 w-full mb-8 text-left">
        {/* LEFT CARD (7 Cols): Interactive Spinning Vinyl Record & Stuck with U Lyrics */}
        <motion.div
          whileHover={{ y: -3 }}
          className="md:col-span-7 p-6 sm:p-7 rounded-3xl glass-panel border border-champagne-300/25 gold-glow relative overflow-hidden flex flex-col sm:flex-row items-center gap-6"
        >
          {/* Ambient Maroon Glow */}
          <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[#8C1D3B]/30 blur-3xl pointer-events-none" />

          {/* Spinning Luxury Vinyl Disc with Photo Center */}
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex-shrink-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full bg-gradient-to-tr from-[#0B0205] via-[#22060E] to-[#0B0205] border-2 border-champagne-300/30 shadow-[0_0_35px_rgba(140,29,59,0.6)] flex items-center justify-center relative"
            >
              {/* Vinyl Grooves */}
              <div className="absolute inset-2 rounded-full border border-champagne-200/10" />
              <div className="absolute inset-4 rounded-full border border-champagne-200/10" />
              <div className="absolute inset-6 rounded-full border border-champagne-200/15" />

              {/* Center Album Art Label */}
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-champagne-200/50 relative">
                <img
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=300&auto=format&fit=crop"
                  alt="Our Melody"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-[#0B0205] border border-champagne-200/60" />
              </div>
            </motion.div>

            {/* Floating Music Note Badge */}
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#781730] border border-champagne-200/40 flex items-center justify-center shadow-lg">
              <Music className="w-3.5 h-3.5 text-champagne-100" />
            </div>
          </div>

          {/* Live Lyrics & Song Info */}
          <div className="flex-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#380815]/80 border border-champagne-300/20 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-champagne-200 animate-ping" />
              <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-champagne-200">
                Now Playing • Stuck with U
              </span>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl text-champagne-50 font-normal mb-2">
              Lagu Spesial Kita
            </h3>

            {/* Animated Synced Lyric Line */}
            <div className="h-14 flex items-center justify-center sm:justify-start">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeLyric}
                  initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                  transition={{ duration: 0.55 }}
                  className="font-serif italic text-sm sm:text-base text-champagne-200/90 leading-relaxed"
                >
                  {romanticLines[activeLyric]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Equalizer Progress Bars */}
            <div className="flex items-center justify-center sm:justify-start gap-1 mt-2">
              {[...Array(16)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    height: [4, ((i * 7) % 14) + 6, 4],
                  }}
                  transition={{
                    duration: 0.8 + (i % 4) * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-1 rounded-full bg-gradient-to-t from-[#781730] to-champagne-200/80"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT CARD (5 Cols): Interactive Love Meter & Virtual Hug Burst */}
        <motion.div
          whileHover={{ y: -3 }}
          className="md:col-span-5 p-6 sm:p-7 rounded-3xl glass-panel border border-champagne-300/25 gold-glow relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute -bottom-16 -right-16 w-44 h-44 rounded-full bg-[#9A2846]/25 blur-3xl pointer-events-none" />

          <div>
            <span className="text-[10px] font-sans uppercase tracking-[0.26em] text-champagne-300/80 block mb-1">
              Celebrating You
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-champagne-50 font-normal">
              Setiap Detik Bersamamu
            </h3>

            {/* Mini Stats Grid */}
            <div className="grid grid-cols-3 gap-2 my-4 text-center">
              <div className="p-2.5 rounded-2xl bg-[#1A040B]/75 border border-champagne-300/15">
                <span className="font-sans font-semibold text-base sm:text-lg text-champagne-100 block">
                  365+
                </span>
                <span className="text-[9px] uppercase tracking-wider text-champagne-300/70">
                  Hari Hangat
                </span>
              </div>
              <div className="p-2.5 rounded-2xl bg-[#1A040B]/75 border border-champagne-300/15">
                <span className="font-sans font-semibold text-base sm:text-lg text-champagne-100 block">
                  ∞
                </span>
                <span className="text-[9px] uppercase tracking-wider text-champagne-300/70">
                  Rasa Syukur
                </span>
              </div>
              <div className="p-2.5 rounded-2xl bg-[#1A040B]/75 border border-champagne-300/15">
                <span className="font-sans font-semibold text-base sm:text-lg text-champagne-200 tabular-nums block">
                  {loveCount}%
                </span>
                <span className="text-[9px] uppercase tracking-wider text-champagne-300/70">
                  Cintaku
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Tap to Send Love Button */}
          <button
            onClick={handleSendLove}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#560D21] via-[#8C1D3B] to-[#560D21] border border-champagne-200/35 text-champagne-50 text-xs font-sans uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:brightness-115 active:scale-95 transition-all shadow-lg cursor-pointer"
          >
            <Heart className="w-4 h-4 fill-champagne-100 text-champagne-100 animate-bounce" />
            <span>Tap Kirim Cinta ({loveCount}%)</span>
          </button>
        </motion.div>
      </div>

      {/* =====================================================================
          INTERACTIVE PHOTO & MESSAGE CARDS (3 COLUMNS)
         ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full mb-4 text-left">
        {highlightCards.map((card, idx) => {
          const isSelected = activeReason === idx;
          return (
            <motion.div
              key={card.id}
              onClick={() => setActiveReason(idx)}
              whileHover={{ y: -5 }}
              className={`group cursor-pointer rounded-3xl glass-card border transition-all duration-500 overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-champagne-200/50 gold-glow-lg bg-[#240610]/75'
                  : 'border-champagne-300/15 hover:border-champagne-300/35'
              }`}
            >
              {/* Card Image Header */}
              <div className="relative h-40 w-full overflow-hidden bg-[#120206]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#160309] via-[#160309]/30 to-transparent" />
                <span className="absolute bottom-3 left-4 text-[9px] font-sans uppercase tracking-[0.24em] text-champagne-200 bg-[#140308]/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-champagne-300/25">
                  {card.badge}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-xl text-champagne-50 font-normal mb-2">
                    {card.title}
                  </h4>
                  <p className="text-xs text-champagne-200/75 font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Secret Highlight Note */}
                <div className="mt-4 pt-3 border-t border-champagne-300/15 flex items-center gap-2">
                  <Star className="w-3.5 h-3.5 text-champagne-200 flex-shrink-0 fill-champagne-200/40" />
                  <span className="font-serif italic text-xs text-champagne-100/90">
                    {card.secret}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
