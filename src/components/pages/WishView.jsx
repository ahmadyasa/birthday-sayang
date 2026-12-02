import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cake, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';

export default function WishView({ onContinue }) {
  // 3 Candles: [Left, Center, Right] — true = lit, false = extinguished (blown out on single touch/click!)
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [wishText, setWishText] = useState('');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const litCount = candlesLit.filter(Boolean).length;
  const allBlown = litCount === 0;

  const triggerFireworks = () => {
    const count = 240;
    const defaults = {
      origin: { y: 0.62 },
      colors: ['#781730', '#9A2846', '#E2A6B6', '#F9EAEE', '#C46880'],
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 30, startVelocity: 55 });
    fire(0.2, { spread: 65 });
    fire(0.35, { spread: 105, decay: 0.91, scalar: 0.85 });
    fire(0.1, { spread: 125, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 125, startVelocity: 45 });
  };

  // Single touch/click on any candle immediately extinguishes it!
  const handleTouchCandle = (index, e) => {
    if (e) e.stopPropagation();
    if (!candlesLit[index]) return;

    // Small golden spark burst at the touched candle
    if (e && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = (rect.left + rect.width / 2) / window.innerWidth;
      const cy = (rect.top + rect.height / 2) / window.innerHeight;
      confetti({
        particleCount: 16,
        spread: 50,
        startVelocity: 16,
        origin: { x: cx, y: cy },
        colors: ['#FDE68A', '#F59E0B', '#E2A6B6', '#F9EAEE'],
        gravity: 0.45,
        scalar: 0.65,
        ticks: 110,
      });
    }

    setCandlesLit((prev) => {
      const next = [...prev];
      next[index] = false;
      if (next.every((c) => !c)) {
        setTimeout(() => {
          triggerFireworks();
        }, 220);
      }
      return next;
    });
  };

  const handleResetCandles = () => {
    setCandlesLit([true, true, true]);
  };

  // Interactive 3D Parallax Tilt on the 3D Cake
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const normX = (clientX - rect.left) / rect.width - 0.5;
    const normY = (clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: normY * -16,
      y: normX * 18,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // 3D positions of the 3 candles on the top elliptical cake surface (viewBox 440 x 440)
  // Left candle (front-left), Center candle (back-center), Right candle (front-right)
  const candles3D = [
    { id: 0, label: 'Kiri', x: 168, baseY: 164, height: 64, zOffset: 42 },
    { id: 1, label: 'Tengah', x: 220, baseY: 150, height: 74, zOffset: 34 },
    { id: 2, label: 'Kanan', x: 272, baseY: 164, height: 64, zOffset: 42 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 1.03 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen w-full flex flex-col items-center justify-center py-8 px-4 text-center select-none perspective-1200"
    >
      <div className="max-w-xl w-full flex flex-col items-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-champagne-300/25 bg-[#2A0610]/70 backdrop-blur-md mb-3 gold-glow">
          <Cake className="w-3.5 h-3.5 text-champagne-200" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-champagne-100 font-sans">
            Make a Birthday Wish
          </span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl text-champagne-50 font-normal mb-2">
          {allBlown ? (
            <>
              Happy Birthday,{' '}
              <span className="italic bg-gradient-to-r from-champagne-100 via-champagne-300 to-[#C46880] bg-clip-text text-transparent px-2 py-1 inline-block">
                Sayangku
              </span>
            </>
          ) : (
            <>
              Tiup Lilin Ulang Tahunmu,{' '}
              <span className="italic bg-gradient-to-r from-champagne-100 via-champagne-300 to-[#C46880] bg-clip-text text-transparent px-2 py-1 inline-block">
                Sayang
              </span>
            </>
          )}
        </h2>

        <p className="text-xs sm:text-sm text-champagne-200/75 max-w-md mx-auto font-light mb-5 leading-relaxed">
          {allBlown
            ? 'Ketiga lilin sudah padam dan doamu telah diterbangkan ke langit semesta ✨'
            : `Ucapkan doa terbaikmu, lalu sentuh ke-3 lilin di atas kue untuk memadamkannya (${litCount} lilin menyala).`}
        </p>

        {/* INTERACTIVE 3D CAKE STAGE CARD */}
        <div
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerLeave}
          className="relative w-full max-w-md p-5 sm:p-7 rounded-3xl glass-panel border border-champagne-300/35 shadow-2xl gold-glow-lg flex flex-col items-center preserve-3d"
        >
          {/* Optional Wish Input before blowing out */}
          {!allBlown && (
            <div className="w-full mb-2 z-30">
              <input
                type="text"
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="Tulis doa/harapanmu di sini (opsional)..."
                className="w-full px-4 py-2.5 rounded-2xl bg-[#120206]/85 border border-champagne-300/25 text-xs sm:text-sm text-champagne-50 placeholder:text-champagne-300/40 focus:outline-none focus:border-champagne-200 text-center font-serif italic"
              />
            </div>
          )}

          {/* =================================================================
              TRUE 3D VOLUMETRIC MULTI-TIER BIRTHDAY CAKE & 3D CANDLES
             ================================================================= */}
          <motion.div
            animate={{
              rotateX: tilt.x,
              rotateY: tilt.y,
              y: [0, -5, 0],
            }}
            transition={{
              rotateX: { type: 'spring', stiffness: 120, damping: 18 },
              rotateY: { type: 'spring', stiffness: 120, damping: 18 },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative w-full max-w-[360px] aspect-square flex items-center justify-center preserve-3d"
          >
            {/* Dynamic Warm Candlelight Ambient Glow Behind Cake (dims as candles are blown out!) */}
            <motion.div
              animate={{
                opacity: litCount * 0.28,
                scale: 0.85 + litCount * 0.08,
              }}
              transition={{ duration: 0.6 }}
              className="absolute top-8 w-56 h-56 rounded-full bg-gradient-to-b from-amber-500/45 via-[#9A2846]/35 to-transparent blur-3xl pointer-events-none -z-10"
            />

            {/* LAYER 1 (z: 20px): 3D CYLINDRICAL CAKE ARCHITECTURE SVG */}
            <svg
              viewBox="0 0 440 430"
              style={{ transform: 'translateZ(20px)' }}
              className="w-full h-full overflow-visible drop-shadow-[0_25px_45px_rgba(0,0,0,0.9)] pointer-events-none"
            >
              <defs>
                {/* 3D Cylindrical Lighting Gradients (Left shadow -> Specular highlight -> Rich core -> Right rim light) */}
                <linearGradient id="pedestal3D" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6D4C56" />
                  <stop offset="28%" stopColor="#F0CED7" />
                  <stop offset="55%" stopColor="#C48B9B" />
                  <stop offset="85%" stopColor="#5C3A44" />
                  <stop offset="100%" stopColor="#8F6370" />
                </linearGradient>

                <linearGradient id="plateRim3D" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8F6370" />
                  <stop offset="30%" stopColor="#FFF5F7" />
                  <stop offset="65%" stopColor="#D6A6B4" />
                  <stop offset="100%" stopColor="#7A505C" />
                </linearGradient>

                <radialGradient id="plateTop3D" cx="45%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#FFF9FA" />
                  <stop offset="65%" stopColor="#EAD0D7" />
                  <stop offset="92%" stopColor="#B88896" />
                  <stop offset="100%" stopColor="#8C5E6B" />
                </radialGradient>

                {/* Bottom Tier 3D Red Velvet Cylinder Wall */}
                <linearGradient id="bottomTierWall" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#26040C" />
                  <stop offset="22%" stopColor="#7D1531" />
                  <stop offset="45%" stopColor="#9A2242" />
                  <stop offset="78%" stopColor="#4A091B" />
                  <stop offset="94%" stopColor="#681027" />
                  <stop offset="100%" stopColor="#21030A" />
                </linearGradient>

                {/* Bottom Tier 3D Elliptical Top Surface */}
                <radialGradient id="bottomTierTop" cx="45%" cy="38%" r="62%">
                  <stop offset="0%" stopColor="#B83256" />
                  <stop offset="55%" stopColor="#7A132F" />
                  <stop offset="90%" stopColor="#4A081A" />
                  <stop offset="100%" stopColor="#2E0410" />
                </radialGradient>

                {/* Top Tier 3D Red Velvet Cylinder Wall */}
                <linearGradient id="topTierWall" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2E0510" />
                  <stop offset="25%" stopColor="#8F1A3A" />
                  <stop offset="48%" stopColor="#B0284D" />
                  <stop offset="80%" stopColor="#560B20" />
                  <stop offset="95%" stopColor="#75122D" />
                  <stop offset="100%" stopColor="#29040E" />
                </linearGradient>

                {/* Top Tier 3D Elliptical Frosting Top Surface */}
                <radialGradient id="topTierFrostingTop" cx="48%" cy="42%" r="58%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#F9EAEE" />
                  <stop offset="85%" stopColor="#E5BCC8" />
                  <stop offset="100%" stopColor="#C48B9B" />
                </radialGradient>

                {/* 3D Cream Frosting Drip Gradient */}
                <linearGradient id="creamGlaze3D" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C99AA7" />
                  <stop offset="26%" stopColor="#FFFFFF" />
                  <stop offset="52%" stopColor="#F9EAEE" />
                  <stop offset="82%" stopColor="#B88493" />
                  <stop offset="100%" stopColor="#D9AEB9" />
                </linearGradient>

                {/* 3D Glossy Berry / Rosebud Sphere */}
                <radialGradient id="berry3D" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#FFD1DC" />
                  <stop offset="25%" stopColor="#D92B5A" />
                  <stop offset="70%" stopColor="#7A0C29" />
                  <stop offset="100%" stopColor="#2E030E" />
                </radialGradient>

                {/* 3D Cream Rosette Puff */}
                <radialGradient id="rosette3D" cx="38%" cy="32%" r="62%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="60%" stopColor="#F5DCE3" />
                  <stop offset="100%" stopColor="#B58391" />
                </radialGradient>

                {/* 3D Cylindrical Candle Body Gradient */}
                <linearGradient id="candleBody3D" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B58895" />
                  <stop offset="30%" stopColor="#FFFFFF" />
                  <stop offset="58%" stopColor="#F9EAEE" />
                  <stop offset="88%" stopColor="#9E6E7C" />
                  <stop offset="100%" stopColor="#C99CA8" />
                </linearGradient>

                {/* 3D Spiral Maroon Stripe on Candle */}
                <linearGradient id="candleStripe3D" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4A091B" />
                  <stop offset="35%" stopColor="#B83256" />
                  <stop offset="70%" stopColor="#8C1D3B" />
                  <stop offset="100%" stopColor="#380614" />
                </linearGradient>
              </defs>

              {/* =============================================================
                  1. 3D CAKE STAND PEDESTAL & PLATE
                 ============================================================= */}
              {/* Floor Ambient Shadow */}
              <ellipse cx="220" cy="404" rx="135" ry="20" fill="rgba(0,0,0,0.75)" />

              {/* Pedestal Foot Base (3D Cone/Cylinder) */}
              <ellipse cx="220" cy="396" rx="76" ry="15" fill="url(#plateRim3D)" />
              <path
                d="M182,345 L154,394 A66,13 0 0,0 286,394 L258,345 Z"
                fill="url(#pedestal3D)"
              />
              {/* Pedestal Neck Ring */}
              <ellipse cx="220" cy="355" rx="44" ry="10" fill="url(#plateRim3D)" />

              {/* Cake Stand Plate Rim (3D Thickness) */}
              <path
                d="M46,326 L46,336 A174,38 0 0,0 394,336 L394,326 Z"
                fill="url(#plateRim3D)"
              />
              {/* Cake Stand Plate Top Elliptical Surface */}
              <ellipse
                cx="220"
                cy="326"
                rx="174"
                ry="38"
                fill="url(#plateTop3D)"
                stroke="#FFF5F7"
                strokeWidth="1"
              />
              {/* Inner Plate Groove & Cake Cast Shadow */}
              <ellipse cx="220" cy="326" rx="154" ry="31" fill="rgba(25, 3, 10, 0.45)" />

              {/* =============================================================
                  2. BOTTOM CAKE TIER (3D CYLINDER: rx=138, ry=28, height=84)
                 ============================================================= */}
              {/* Cylinder Wall from y=236 to y=320 */}
              <path
                d="M82,236 L82,320 A138,29 0 0,0 358,320 L358,236 Z"
                fill="url(#bottomTierWall)"
              />

              {/* Bottom Tier Decorative Cream Pearl Piping at Base (y=320 along ellipse) */}
              {[...Array(15)].map((_, i) => {
                const angle = (Math.PI * i) / 14;
                const px = 220 - Math.cos(angle) * 136;
                const py = 319 + Math.sin(angle) * 28;
                return (
                  <circle
                    key={`b-pearl-${i}`}
                    cx={px}
                    cy={py}
                    r="6.5"
                    fill="url(#rosette3D)"
                  />
                );
              })}

              {/* Bottom Tier Top Elliptical Surface (at y=236) */}
              <ellipse
                cx="220"
                cy="236"
                rx="138"
                ry="28"
                fill="url(#bottomTierTop)"
              />

              {/* Bottom Tier 3D Cream Frosting Rim & Hanging 3D Drips along the front arc */}
              <path
                d="M82,236 A138,28 0 0,0 358,236 A138,26 0 0,1 82,236 Z"
                fill="url(#creamGlaze3D)"
              />
              {[
                { angle: 0.12, len: 18, w: 6 },
                { angle: 0.25, len: 28, w: 7 },
                { angle: 0.38, len: 16, w: 6 },
                { angle: 0.5, len: 32, w: 7.5 },
                { angle: 0.62, len: 20, w: 6.5 },
                { angle: 0.75, len: 26, w: 7 },
                { angle: 0.88, len: 17, w: 6 },
              ].map((d, i) => {
                const a = Math.PI * d.angle;
                const dx = 220 - Math.cos(a) * 135;
                const dy = 236 + Math.sin(a) * 27;
                return (
                  <rect
                    key={`b-drip-${i}`}
                    x={dx - d.w / 2}
                    y={dy - 3}
                    width={d.w}
                    height={d.len}
                    rx={d.w / 2}
                    fill="url(#creamGlaze3D)"
                  />
                );
              })}

              {/* Golden-Rose Editorial Script on Bottom Tier Cylinder Front */}
              <text
                x="220"
                y="296"
                textAnchor="middle"
                fill="#F9EAEE"
                fontSize="16.5"
                fontStyle="italic"
                fontFamily='"Cormorant Garamond", serif'
                letterSpacing="1.2"
                opacity="0.92"
              >
                Happy Birthday Sayang ♥
              </text>

              {/* Shadow Cast by Top Tier onto Bottom Tier Top Surface */}
              <ellipse cx="220" cy="236" rx="102" ry="21" fill="rgba(12, 1, 5, 0.6)" />

              {/* 3D Piped Rosettes & Glossy Red Berries around the Bottom Tier's Ledge */}
              {[0.08, 0.22, 0.36, 0.5, 0.64, 0.78, 0.92].map((t, i) => {
                const a = Math.PI * t;
                const rx = 220 - Math.cos(a) * 116;
                const ry = 236 + Math.sin(a) * 23;
                return (
                  <g key={`b-garnish-${i}`}>
                    <ellipse cx={rx} cy={ry} rx="9" ry="6.5" fill="url(#rosette3D)" />
                    <circle cx={rx} cy={ry - 4} r="5.5" fill="url(#berry3D)" />
                  </g>
                );
              })}

              {/* =============================================================
                  3. TOP CAKE TIER (3D CYLINDER: rx=96, ry=20, height=70)
                 ============================================================= */}
              {/* Top Tier Cylinder Wall from y=162 to y=232 */}
              <path
                d="M124,162 L124,232 A96,20 0 0,0 316,232 L316,162 Z"
                fill="url(#topTierWall)"
              />

              {/* Top Tier 3D Cream Glaze Drips Hanging from y=162 */}
              {[
                { angle: 0.14, len: 16, w: 6 },
                { angle: 0.28, len: 25, w: 6.5 },
                { angle: 0.42, len: 15, w: 5.5 },
                { angle: 0.55, len: 29, w: 7 },
                { angle: 0.7, len: 18, w: 6 },
                { angle: 0.85, len: 22, w: 6.5 },
              ].map((d, i) => {
                const a = Math.PI * d.angle;
                const dx = 220 - Math.cos(a) * 93;
                const dy = 162 + Math.sin(a) * 19;
                return (
                  <rect
                    key={`t-drip-${i}`}
                    x={dx - d.w / 2}
                    y={dy - 2}
                    width={d.w}
                    height={d.len}
                    rx={d.w / 2}
                    fill="url(#creamGlaze3D)"
                  />
                );
              })}

              {/* Top Tier Elliptical Frosting Crown Surface (at y=162) */}
              <ellipse
                cx="220"
                cy="162"
                rx="96"
                ry="20"
                fill="url(#topTierFrostingTop)"
                stroke="#FFFFFF"
                strokeWidth="0.8"
              />

              {/* 3D Crown Ring of Cream Rosettes & Glossy Maroon Berries on Top Tier Rim */}
              {[0, 0.14, 0.28, 0.42, 0.58, 0.72, 0.86, 1.0].map((t, i) => {
                const a = Math.PI * t;
                const rx = 220 - Math.cos(a) * 84;
                const ry = 162 + Math.sin(a) * 16.5;
                return (
                  <g key={`t-crown-${i}`}>
                    <ellipse cx={rx} cy={ry} rx="8" ry="5.5" fill="url(#rosette3D)" />
                    {i % 2 === 0 && (
                      <circle cx={rx} cy={ry - 3.5} r="4.5" fill="url(#berry3D)" />
                    )}
                  </g>
                );
              })}

              {/* =============================================================
                  4. THREE 3D CYLINDRICAL WAX CANDLES (Kiri, Tengah, Kanan)
                 ============================================================= */}
              {candles3D.map((c) => {
                const topY = c.baseY - c.height;
                const isLit = candlesLit[c.id];
                return (
                  <g key={`candle-svg-${c.id}`}>
                    {/* Elliptical Contact Shadow on Cake Top Frosting */}
                    <ellipse
                      cx={c.x}
                      cy={c.baseY + 2}
                      rx="14"
                      ry="4.5"
                      fill="rgba(45, 5, 16, 0.35)"
                    />

                    {/* Warm Candlelight Glow Pool on Cake Top when Lit */}
                    {isLit && (
                      <ellipse
                        cx={c.x}
                        cy={c.baseY}
                        rx="26"
                        ry="8"
                        fill="rgba(251, 191, 36, 0.22)"
                      />
                    )}

                    {/* 3D Cylindrical Candle Body Pillar (width=20, rx=10, ry=3.5) */}
                    <path
                      d={`M${c.x - 10},${topY} L${c.x - 10},${c.baseY} A10,3.5 0 0,0 ${c.x + 10},${c.baseY} L${c.x + 10},${topY} Z`}
                      fill="url(#candleBody3D)"
                    />

                    {/* 3D Curved Diagonal Maroon Ribbon Stripes Wrapping Around Cylinder */}
                    {[0.22, 0.52, 0.82].map((ratio, sIdx) => {
                      const sy = topY + c.height * ratio;
                      return (
                        <path
                          key={sIdx}
                          d={`M${c.x - 10},${sy - 4} Q${c.x},${sy + 3} ${c.x + 10},${sy - 2} L${c.x + 10},${sy + 5} Q${c.x},${sy + 10} ${c.x - 10},${sy + 3} Z`}
                          fill="url(#candleStripe3D)"
                        />
                      );
                    })}

                    {/* 3D Candle Top Elliptical Wax Crater (Glows warm amber from inside when lit!) */}
                    <ellipse
                      cx={c.x}
                      cy={topY}
                      rx="10"
                      ry="3.5"
                      fill={isLit ? '#FDE68A' : '#E6C5CE'}
                      stroke="#FFFFFF"
                      strokeWidth="0.7"
                    />
                    {isLit && (
                      <ellipse
                        cx={c.x}
                        cy={topY}
                        rx="6.5"
                        ry="2"
                        fill="#F59E0B"
                        opacity="0.7"
                      />
                    )}

                    {/* 3D Melted Wax Teardrop Drip on Side of Candle */}
                    <path
                      d={`M${c.x - 6},${topY + 2} L${c.x - 6},${topY + 15} A2,2 0 0,0 ${c.x - 2},${topY + 15} L${c.x - 3},${topY + 2} Z`}
                      fill="#FFF5F7"
                      opacity="0.9"
                    />

                    {/* 3D Curved Candle Wick */}
                    <path
                      d={`M${c.x},${topY} Q${c.x + 1},${topY - 5} ${c.x},${topY - 9}`}
                      fill="none"
                      stroke={isLit ? '#FEF3C7' : '#3F3F46'}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </svg>

            {/* LAYER 2 (z: 45px): INTERACTIVE 3D VOLUMETRIC FLAMES & TOUCH TARGETS FOR EACH CANDLE */}
            {candles3D.map((c) => {
              const isLit = candlesLit[c.id];
              const topY = c.baseY - c.height;
              // Convert SVG coordinates (440x430) to percentage positions for responsive overlay
              const leftPct = (c.x / 440) * 100;
              const topPct = ((topY - 24) / 430) * 100;

              return (
                <button
                  key={`flame-hit-${c.id}`}
                  type="button"
                  onClick={(e) => handleTouchCandle(c.id, e)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: `translate(-50%, -50%) translateZ(${c.zOffset}px)`,
                  }}
                  title={isLit ? `Sentuh untuk tiup lilin ${c.label}` : `Lilin ${c.label} sudah padam`}
                  className={`absolute w-16 h-20 flex flex-col items-center justify-center bg-transparent border-none outline-none touch-manipulation z-30 ${
                    isLit ? 'cursor-pointer group' : 'pointer-events-none'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {isLit ? (
                      <motion.div
                        key={`lit-flame-${c.id}`}
                        initial={{ opacity: 0, scale: 0.4 }}
                        animate={{
                          opacity: 1,
                          scaleX: [1, 1.12, 0.92, 1.06, 1],
                          scaleY: [1, 1.16, 0.9, 1.1, 1],
                          rotate: [0, -4, 5, -2, 0],
                        }}
                        exit={{
                          opacity: 0,
                          scale: 0,
                          y: -14,
                          transition: { duration: 0.25 },
                        }}
                        transition={{
                          opacity: { duration: 0.25 },
                          default: {
                            duration: 1.3 + c.id * 0.18,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          },
                        }}
                        style={{ transformOrigin: 'bottom center' }}
                        className="relative flex items-center justify-center group-hover:scale-125 transition-transform"
                      >
                        {/* Volumetric Outer Candlelight Bloom */}
                        <div className="absolute -inset-4 rounded-full bg-amber-400/45 blur-md animate-pulse" />
                        <div className="absolute -inset-2 rounded-full bg-orange-500/50 blur-sm" />

                        {/* 3D Layered Teardrop Flame SVG */}
                        <svg viewBox="0 0 36 54" className="w-8 h-12 overflow-visible drop-shadow-[0_0_18px_#f59e0b]">
                          <defs>
                            <radialGradient id={`flameOuter-${c.id}`} cx="50%" cy="65%" r="55%">
                              <stop offset="0%" stopColor="#FFFBEB" />
                              <stop offset="35%" stopColor="#FBBF24" />
                              <stop offset="70%" stopColor="#EA580C" />
                              <stop offset="100%" stopColor="rgba(234,88,12,0)" />
                            </radialGradient>
                          </defs>
                          {/* Outer Orange-Gold Flame Cone */}
                          <path
                            d="M18,2 C25,16 31,27 31,37 C31,45 25,51 18,51 C11,51 5,45 5,37 C5,27 11,16 18,2 Z"
                            fill={`url(#flameOuter-${c.id})`}
                          />
                          {/* Inner Bright Yellow-White Core */}
                          <path
                            d="M18,14 C22,23 25,31 25,38 C25,43 22,47 18,47 C14,47 11,43 11,38 C11,31 14,23 18,14 Z"
                            fill="#FEF3C7"
                          />
                          {/* Hot White-Blue Base */}
                          <ellipse cx="18" cy="44" rx="4" ry="5" fill="#FFFFFF" />
                        </svg>
                      </motion.div>
                    ) : (
                      /* 3D Curling Smoke Wisp when candle is touched & extinguished! */
                      <motion.div
                        key={`smoke-${c.id}`}
                        initial={{ opacity: 0.9, y: 8, scale: 0.5 }}
                        animate={{
                          opacity: [0.85, 0.45, 0],
                          y: [6, -24, -48],
                          x: [0, c.id === 0 ? -8 : c.id === 2 ? 8 : 5, -4],
                          scale: [0.6, 1.3, 1.9],
                        }}
                        transition={{ duration: 1.7, ease: 'easeOut' }}
                        className="w-3.5 h-10 rounded-full bg-gradient-to-t from-champagne-200/60 via-white/35 to-transparent blur-[3px] pointer-events-none"
                      />
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </motion.div>

          {/* Subtle Status / Celebration Footer Inside Card */}
          {!allBlown ? (
            <p className="text-[11px] sm:text-xs font-sans uppercase tracking-[0.22em] text-champagne-200/80 mt-1">
              Sentuh api lilin satu per satu untuk memadamkannya ✨
            </p>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-2 space-y-3"
            >
              {wishText && (
                <div className="p-3.5 rounded-2xl bg-[#1A040B]/85 border border-champagne-300/30">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-champagne-300/80 block mb-1">
                    Doa & Harapanmu:
                  </span>
                  <p className="font-serif italic text-base text-champagne-100">
                    "{wishText}"
                  </p>
                </div>
              )}

              <p className="text-xs sm:text-sm text-champagne-100/90 leading-relaxed font-light">
                Semoga setiap doa dan harapan baikmu dikabulkan oleh Tuhan. Aku akan selalu ada di sampingmu untuk merayakannya bersama. ❤️
              </p>

              <button
                onClick={handleResetCandles}
                className="inline-flex items-center gap-1.5 text-[11px] text-champagne-300/75 hover:text-champagne-100 underline tracking-wider pt-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Nyalakan ke-3 lilin lagi</span>
              </button>
            </motion.div>
          )}
        </div>

        {/* Continue Button to Final Showcase Page */}
        <div className="mt-7 h-14 flex items-center justify-center">
          <motion.button
            onClick={onContinue}
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: allBlown ? 1 : 0.65,
              y: 0,
              scale: allBlown ? [1, 1.04, 1] : 1,
            }}
            transition={{ duration: 0.8 }}
            className="group relative bg-transparent border-none outline-none flex flex-col items-center justify-center gap-2 py-3 px-6 min-h-[48px] cursor-pointer touch-manipulation"
          >
            <span className="flex items-center gap-2.5 text-xs sm:text-sm font-sans font-light uppercase tracking-[0.3em] text-champagne-100 group-hover:text-white transition-all duration-500">
              <span>{allBlown ? 'Buka 3D Galeri Kenangan' : 'Lanjut ke 3D Galeri Kenangan'}</span>
              <ArrowRight className="w-4 h-4 text-champagne-200 group-hover:translate-x-1.5 transition-transform duration-500" />
            </span>
            <span className="w-16 h-[1px] bg-gradient-to-r from-transparent via-champagne-300/50 to-transparent group-hover:w-32 group-hover:via-champagne-200/90 transition-all duration-500" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
