import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Heart } from 'lucide-react';

export default function GalleryView() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Modern Polaroid Moments with placeholders
  // User can easily replace the 'image' urls with their own photos in /public/images/
  const photos = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop',
      caption: 'The way your eyes shine when you are truly happy.',
      date: 'Our Warmest Memory',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop',
      caption: 'Walking together under the golden afternoon sky.',
      date: 'Golden Hour Walk',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop',
      caption: 'A cup of coffee, silly jokes, and endless warmth.',
      date: 'Coffee & Endless Talks',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
      caption: 'In every crowd, my eyes will always find yours.',
      date: 'Forever My View',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl mx-auto pt-4 pb-8 px-4"
    >
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-champagne-400/20 bg-champagne-500/10 mb-3">
          <Camera className="w-3.5 h-3.5 text-champagne-400" />
          <span className="text-xs uppercase tracking-widest text-champagne-300 font-sans">
            Captured Moments
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal">
          Memories We Cherish
        </h2>
        <p className="text-xs sm:text-sm text-champagne-200/60 mt-2 font-light">
          Sentuh foto mana saja untuk melihat kenangan kita lebih dekat.
        </p>
      </div>

      {/* Modern Polaroid Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {photos.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            onClick={() => setSelectedPhoto(item)}
            className="cursor-pointer group p-3.5 rounded-2xl glass-card border border-champagne-400/20 hover:border-champagne-400/50 transition-all duration-300 shadow-xl"
          >
            {/* Image Container with smooth zoom on hover */}
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-velvet-900 relative">
              <img
                src={item.image}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-xs text-champagne-200 flex items-center gap-1 font-serif italic">
                  <Heart className="w-3.5 h-3.5 fill-champagne-400 text-champagne-400" />
                  Tap to view full
                </span>
              </div>
            </div>

            {/* Polaroid caption */}
            <div className="pt-3 px-1">
              <span className="text-[10px] font-sans text-champagne-400/80 uppercase tracking-widest block">
                {item.date}
              </span>
              <p className="font-serif text-sm text-champagne-100 font-normal mt-0.5 italic">
                "{item.caption}"
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full glass-panel rounded-3xl p-4 border border-champagne-400/30 overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="rounded-2xl overflow-hidden max-h-[70vh] aspect-[4/3] bg-velvet-950">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pt-4 px-2 text-center">
                <span className="text-[11px] font-sans text-champagne-400 uppercase tracking-widest block mb-1">
                  {selectedPhoto.date}
                </span>
                <p className="font-serif text-lg text-white font-normal italic">
                  "{selectedPhoto.caption}"
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
