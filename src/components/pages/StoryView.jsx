import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Sparkles, Heart, Star } from 'lucide-react';

export default function StoryView() {
  const milestones = [
    {
      date: 'Chapter 1',
      title: 'The First Hello',
      desc: 'Saat pertama kali takdir mempertemukan kita. Obrolan sederhana yang tanpa kusadari akan mengubah duniaku selamanya.',
      icon: Sparkles,
    },
    {
      date: 'Chapter 2',
      title: 'A Million Little Smiles',
      desc: 'Momen-momen di mana kita mulai berbagi tawa, lagu favorit yang didengar bersama, dan hari-hari biasa yang jadi luar biasa bersamamu.',
      icon: Star,
    },
    {
      date: 'Chapter 3',
      title: 'Through Every Storm',
      desc: 'Bukan hanya saat langit cerah, tapi juga saat mendung datang. Terima kasih sudah saling menggenggam tangan dan tidak pernah menyerah.',
      icon: Heart,
    },
    {
      date: 'Today & Beyond',
      title: 'Happy Birthday & Infinite Tomorrow',
      desc: 'Hari ini kita merayakan kehadiranmu di dunia. Dan aku tak sabar untuk terus berjalan di sampingmu menulis ribuan cerita indah lainnya.',
      icon: Compass,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-xl mx-auto pt-4 pb-8 px-4"
    >
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-champagne-400/20 bg-champagne-500/10 mb-3">
          <Compass className="w-3.5 h-3.5 text-champagne-400" />
          <span className="text-xs uppercase tracking-widest text-champagne-300 font-sans">
            Our Journey
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal">
          The Story of Us
        </h2>
        <p className="text-xs sm:text-sm text-champagne-200/60 mt-2 font-light">
          Setiap detik bersamamu adalah lembaran berharga yang tak tergantikan.
        </p>
      </div>

      {/* Editorial Timeline */}
      <div className="relative border-l border-champagne-400/20 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-8">
        {milestones.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="relative group"
            >
              {/* Timeline Node dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-velvet-950 border border-champagne-400/60 flex items-center justify-center text-champagne-400 shadow-md group-hover:scale-110 group-hover:border-champagne-300 transition-all duration-300">
                <Icon className="w-3 h-3" />
              </div>

              {/* Card */}
              <div className="p-5 rounded-2xl glass-card border border-champagne-400/15 group-hover:border-champagne-400/35 transition-all duration-300">
                <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-champagne-400 mb-1 block">
                  {item.date}
                </span>
                <h4 className="font-serif text-lg text-white font-medium mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-champagne-200/70 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
