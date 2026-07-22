import React from 'react';
import { AppMode } from '../types';
import {
  Bot,
  Smartphone,
  Monitor,
  Printer,
  Sparkles,
  Volume2,
  VolumeX,
  BookOpen,
} from 'lucide-react';
import { soundSynth } from '../utils/audioSynth';

interface HeaderNavProps {
  currentMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  currentMode,
  onSelectMode,
  isMuted,
  onToggleMute,
}) => {
  const modes: { id: AppMode; label: string; icon: React.ReactNode; badge?: string }[] = [
    {
      id: 'desk_companion',
      label: 'AI Companion',
      icon: <Bot size={18} />,
      badge: 'Live Brain',
    },
    {
      id: 'android_upcycle',
      label: 'Android Reincarnation',
      icon: <Smartphone size={18} />,
      badge: 'E-Waste',
    },
    {
      id: 'web_terrarium',
      label: 'Desktop Terrarium',
      icon: <Monitor size={18} />,
      badge: 'Guardian',
    },
    {
      id: 'papercraft_studio',
      label: 'Papercraft Studio',
      icon: <Printer size={18} />,
      badge: 'Templates',
    },
    {
      id: 'metaphors_pitch',
      label: 'Metaphors & Vision',
      icon: <BookOpen size={18} />,
      badge: 'Pitch',
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 px-4 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo & Title */}
        <div
          onClick={() => onSelectMode('desk_companion')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-emerald-400 to-amber-400 p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-mono font-bold text-cyan-400 text-lg">
              8b
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-bold text-lg tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                Antonio’s Paper Pets
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-mono font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800/60 rounded-full flex items-center space-x-1">
                <Sparkles size={10} className="animate-spin text-cyan-300" />
                <span>AI EDITION</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Spatial Papercraft Companion • Google AI Studio (Gemini)
            </p>
          </div>
        </div>

        {/* Mode Selector Buttons */}
        <nav className="flex items-center space-x-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800 overflow-x-auto max-w-full">
          {modes.map((m) => {
            const isActive = currentMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => {
                  soundSynth.playBleep(600, 0.04);
                  onSelectMode(m.id);
                }}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
                {m.badge && !isActive && (
                  <span className="ml-1 text-[9px] px-1.5 py-0.2 rounded-full bg-slate-800 text-cyan-400 border border-slate-700">
                    {m.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Controls / Audio Toggle */}
        <div className="hidden lg:flex items-center space-x-3">
          <button
            onClick={onToggleMute}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700"
            title={isMuted ? 'Unmute 8-bit Sounds' : 'Mute 8-bit Sounds'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <div className="text-right text-[11px] font-mono text-slate-400 border-l border-slate-800 pl-3">
            <div className="text-emerald-400 font-semibold flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Gemini 3.6 Flash</span>
            </div>
            <span>OLED ESP32 Connected</span>
          </div>
        </div>
      </div>
    </header>
  );
};
