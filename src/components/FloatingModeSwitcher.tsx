import React, { useState } from 'react';
import { AppMode } from '../types';
import {
  Bot,
  Smartphone,
  Monitor,
  Printer,
  BookOpen,
  Volume2,
  VolumeX,
  Layers,
  X,
  Sparkles,
} from 'lucide-react';
import { soundSynth } from '../utils/audioSynth';

interface FloatingModeSwitcherProps {
  currentMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const FloatingModeSwitcher: React.FC<FloatingModeSwitcherProps> = ({
  currentMode,
  onSelectMode,
  isMuted,
  onToggleMute,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const modes: { id: AppMode; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'desk_companion',
      label: 'AI Companion',
      desc: 'Live Gemini brain & physical paper pet',
      icon: <Bot size={18} className="text-cyan-400" />,
    },
    {
      id: 'android_upcycle',
      label: 'Android Reincarnation',
      desc: 'Upcycle old phone into OLED desk clock',
      icon: <Smartphone size={18} className="text-emerald-400" />,
    },
    {
      id: 'web_terrarium',
      label: 'Desktop Terrarium',
      desc: 'Focus guardian monitor clip',
      icon: <Monitor size={18} className="text-amber-400" />,
    },
    {
      id: 'papercraft_studio',
      label: 'Papercraft Studio',
      desc: 'Printable vector fold blueprints',
      icon: <Printer size={18} className="text-purple-400" />,
    },
    {
      id: 'metaphors_pitch',
      label: 'Metaphors & Vision',
      desc: 'Hackathon pitch & pillars',
      icon: <BookOpen size={18} className="text-rose-400" />,
    },
  ];

  const currentModeObj = modes.find((m) => m.id === currentMode) || modes[0];

  return (
    <>
      {/* Subtle Floating Control Bar (Top Right) */}
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2 bg-slate-900/80 backdrop-blur-md border border-slate-800/80 rounded-full p-1.5 shadow-2xl">
        <button
          onClick={() => {
            soundSynth.playBleep(600, 0.04);
            setIsOpen(!isOpen);
          }}
          className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-200 hover:text-white bg-slate-800/60 hover:bg-slate-800 transition-all flex items-center space-x-2 border border-slate-700/50"
        >
          <Layers size={14} className="text-cyan-400" />
          <span>Pet Mode: <strong className="text-cyan-300 font-bold">{currentModeObj.label}</strong></span>
          <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-1.5 py-0.5 rounded-full">
            Switch
          </span>
        </button>

        <button
          onClick={onToggleMute}
          className="p-2 rounded-full bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-700/50"
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>

      {/* Floating Mode Selector Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-start justify-end p-4 md:p-6 animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl w-full max-w-sm space-y-4 text-slate-100 mt-12">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles size={16} className="text-cyan-400" />
                <h3 className="font-bold text-sm text-white">Select App Mode</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2">
              {modes.map((m) => {
                const isActive = currentMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      soundSynth.playBleep(700, 0.05);
                      onSelectMode(m.id);
                      setIsOpen(false);
                    }}
                    className={`w-full p-3 rounded-xl border text-left transition-all flex items-start space-x-3 ${
                      isActive
                        ? 'bg-cyan-950/60 text-white border-cyan-500/80 shadow-md ring-1 ring-cyan-500/30'
                        : 'bg-slate-950/80 text-slate-300 border-slate-800/80 hover:bg-slate-800/60 hover:text-white'
                    }`}
                  >
                    <div className="mt-0.5 p-1.5 bg-slate-900 rounded-lg border border-slate-800">
                      {m.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs">{m.label}</span>
                        {isActive && (
                          <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-tight">{m.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Antonio’s Paper Pets</span>
              <span className="text-emerald-400 font-semibold">• Gemini 3.6 Flash</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
