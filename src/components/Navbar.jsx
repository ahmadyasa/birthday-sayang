import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, Camera, Mail, Cake, QrCode } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenQR }) {
  const navItems = [
    { id: 'home', label: 'Wishes', icon: Sparkles },
    { id: 'story', label: 'Story', icon: Compass },
    { id: 'gallery', label: 'Moments', icon: Camera },
    { id: 'letter', label: 'Letter', icon: Mail },
    { id: 'wish', label: 'Make a Wish', icon: Cake },
  ];

  return (
    <nav className="fixed bottom-6 inset-x-0 mx-auto w-fit z-40 px-3 max-w-[94vw]">
      <div className="flex items-center gap-1.5 p-2 rounded-full glass-nav shadow-2xl border border-champagne-500/25">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex items-center gap-2 px-3.5 py-2.5 rounded-full text-xs font-medium transition-all duration-300 active:scale-95 ${
                isActive
                  ? 'text-velvet-950 font-semibold'
                  : 'text-champagne-200/80 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabBadge"
                  className="absolute inset-0 bg-gradient-to-r from-champagne-400 via-champagne-300 to-champagne-500 rounded-full shadow-lg"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-velvet-950' : 'text-champagne-300'}`} />
                <span className={`${isActive ? 'inline' : 'hidden sm:inline'} tracking-wide`}>
                  {item.label}
                </span>
              </span>
            </button>
          );
        })}

        {/* Vertical divider */}
        <div className="w-[1px] h-5 bg-champagne-400/20 mx-1" />

        {/* QR Code button */}
        <button
          onClick={onOpenQR}
          title="Buka & Download Barcode / QR Code"
          className="p-2.5 rounded-full text-champagne-300 hover:text-white hover:bg-white/10 transition-colors active:scale-95"
        >
          <QrCode className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
}
