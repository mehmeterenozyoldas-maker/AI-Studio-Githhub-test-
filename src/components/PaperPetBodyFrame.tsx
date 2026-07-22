import React from 'react';
import { PapercraftSkin } from '../types';

interface PaperPetBodyFrameProps {
  skin: PapercraftSkin;
  children: React.ReactNode;
  deviceType?: 'phone' | 'tablet' | 'monitor' | 'origami_fox';
  className?: string;
}

export const PaperPetBodyFrame: React.FC<PaperPetBodyFrameProps> = ({
  skin,
  children,
  deviceType = 'phone',
  className = '',
}) => {
  // Papercraft visual styling depending on chosen skin
  const getSkinStyles = () => {
    switch (skin) {
      case 'kraft_cardboard':
        return {
          bg: 'bg-[#d2ab7e] text-amber-950',
          border: 'border-[#a87d50]',
          shadow: 'shadow-[0_20px_50px_rgba(120,80,40,0.3)]',
          texture: 'radial-gradient(#b88e60 1px, transparent 1px)',
        };
      case 'origami_fox':
        return {
          bg: 'bg-[#e6623b] text-orange-950',
          border: 'border-[#c44924]',
          shadow: 'shadow-[0_20px_50px_rgba(200,70,30,0.3)]',
          texture: 'radial-gradient(#d64d25 1px, transparent 1px)',
        };
      case 'cyberpunk_newspaper':
        return {
          bg: 'bg-[#18181b] text-cyan-400',
          border: 'border-cyan-500/50',
          shadow: 'shadow-[0_20px_50px_rgba(6,182,212,0.25)]',
          texture: 'linear-gradient(90deg, #27272a 1px, transparent 1px)',
        };
      case 'recycled_grid':
        return {
          bg: 'bg-[#f4f1ea] text-stone-800',
          border: 'border-stone-300',
          shadow: 'shadow-[0_20px_50px_rgba(0,0,0,0.12)]',
          texture: 'radial-gradient(#000000 0.5px, transparent 0.5px)',
        };
      case 'golden_foil':
        return {
          bg: 'bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 text-amber-950',
          border: 'border-amber-500',
          shadow: 'shadow-[0_20px_50px_rgba(245,158,11,0.35)]',
          texture: 'none',
        };
      default: // minimal_white
        return {
          bg: 'bg-slate-50 text-slate-800',
          border: 'border-slate-200',
          shadow: 'shadow-[0_20px_50px_rgba(0,0,0,0.1)]',
          texture: 'none',
        };
    }
  };

  const style = getSkinStyles();

  return (
    <div className={`relative mx-auto transition-all duration-500 ${className}`}>
      {/* Origami Fox Ears or Decorative Top Tabs if fox/desk pet */}
      {deviceType === 'origami_fox' && (
        <div className="flex justify-between px-12 -mb-4 z-0 relative">
          <div
            className={`w-16 h-16 transform -rotate-45 ${style.bg} border-t-4 border-l-4 ${style.border} rounded-tl-xl shadow-md`}
          />
          <div
            className={`w-16 h-16 transform rotate-45 ${style.bg} border-t-4 border-r-4 ${style.border} rounded-tr-xl shadow-md`}
          />
        </div>
      )}

      {/* Main Papercraft Box Shell */}
      <div
        className={`relative z-10 rounded-3xl p-6 border-4 ${style.bg} ${style.border} ${style.shadow} overflow-hidden`}
        style={{
          backgroundImage: style.texture !== 'none' ? style.texture : undefined,
          backgroundSize: '16px 16px',
        }}
      >
        {/* Dotted Fold Lines Overlay (gives authentic cut/fold craft feel) */}
        <div className="pointer-events-none absolute inset-2 border-2 border-dashed border-black/20 rounded-2xl" />

        {/* Paper Corner Cut / Glue Tab Indicators */}
        <div className="absolute top-2 left-2 text-[9px] font-mono opacity-50 select-none">
          ✂ CUT LINE #01
        </div>
        <div className="absolute top-2 right-2 text-[9px] font-mono opacity-50 select-none">
          FOLD 90° ↴
        </div>
        <div className="absolute bottom-2 left-2 text-[9px] font-mono opacity-50 select-none">
          GLUE TAB A
        </div>
        <div className="absolute bottom-2 right-2 text-[9px] font-mono opacity-50 select-none">
          GLUE TAB B
        </div>

        {/* Inner Device Screen Cutout Slot */}
        <div className="relative bg-black rounded-2xl p-2 border-2 border-black/40 shadow-inner">
          {children}
        </div>

        {/* Papercraft Feet / Base Stand */}
        <div className="mt-4 flex justify-between items-center text-[10px] font-mono opacity-70 px-2">
          <span>UPCYCLED DESK COMPANION</span>
          <span className="font-bold uppercase tracking-wider">{skin.replace('_', ' ')}</span>
        </div>
      </div>
    </div>
  );
};
