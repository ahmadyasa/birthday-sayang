import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Sparkles, Heart } from 'lucide-react';

export default function LetterView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-xl mx-auto pt-4 pb-8 px-4"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-champagne-400/20 bg-champagne-500/10 mb-3">
          <Mail className="w-3.5 h-3.5 text-champagne-400" />
          <span className="text-xs uppercase tracking-widest text-champagne-300 font-sans">
            A Letter From My Heart
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal">
          For You, On Your Special Day
        </h2>
      </div>

      {/* Editorial Luxury Letter Container */}
      <div className="relative p-7 sm:p-10 rounded-3xl glass-panel border border-champagne-400/30 shadow-2xl overflow-hidden">
        {/* Subtle decorative wax-seal-like watermark */}
        <div className="absolute top-6 right-6 opacity-10 pointer-events-none">
          <Heart className="w-24 h-24 text-champagne-400" />
        </div>

        <div className="space-y-5 text-sm sm:text-base text-champagne-100/90 font-light leading-relaxed font-serif">
          <p className="text-champagne-300 font-sans text-xs uppercase tracking-widest font-medium">
            Dear My Beloved,
          </p>

          <p>
            Selamat ulang tahun, sayang. Di hari yang begitu istimewa ini, aku hanya ingin berhenti sejenak untuk mengingatkanmu betapa berartinya kehadiranmu di dalam hidupku.
          </p>

          <p>
            Dunia ini kadang berjalan terlalu cepat, bising, dan melelahkan. Tapi bersamamu, segalanya terasa tenang. Tawamu selalu punya cara magis untuk meluruhkan lelahku, dan kebaikan hatimu selalu menginspirasiku untuk menjadi manusia yang lebih baik setiap hari.
          </p>

          <p>
            Terima kasih sudah lahir ke dunia ini. Terima kasih untuk setiap kesabaran, pelukan hangat, dan cerita-cerita kecil yang selalu kita bagi bersama. Di usiamu yang baru ini, doaku sangat sederhana: semoga kamu selalu dikelilingi kebahagiaan yang tulus, kesehatan yang berlimpah, dan semoga langkahmu selalu diringankan menuju setiap impian yang kau langitkan.
          </p>

          <p>
            Jangan pernah ragu, kapan pun dunia terasa berat, aku akan selalu ada di sini—menjadi tempatmu pulang dan berteduh.
          </p>

          <div className="pt-6 border-t border-champagne-400/20 flex flex-col items-end text-right">
            <span className="text-xs font-sans text-champagne-300 tracking-wider">
              Forever with all my love,
            </span>
            <span className="font-serif text-xl text-white italic mt-1">
              Someone who adores you ❤️
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
