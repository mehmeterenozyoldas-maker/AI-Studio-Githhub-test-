import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PetMood, PetAction } from '../types';
import { soundSynth } from '../utils/audioSynth';
import { Volume2, VolumeX, Sparkles, BatteryCharging, Zap } from 'lucide-react';

interface OledFaceDisplayProps {
  mood: PetMood;
  action?: PetAction;
  spokenText?: string;
  isSpeaking?: boolean;
  lowPowerMode?: boolean;
  onFaceClick?: () => void;
  className?: string;
  showSubtitle?: boolean;
  batteryLevel?: number;
}

export const OledFaceDisplay: React.FC<OledFaceDisplayProps> = ({
  mood,
  action,
  spokenText = '',
  isSpeaking = false,
  lowPowerMode = false,
  onFaceClick,
  className = '',
  showSubtitle = true,
  batteryLevel = 98,
}) => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [isMuted, setIsMuted] = useState(false);

  // Automatic random blinking loop
  useEffect(() => {
    if (mood === 'sleeping') return;
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 3500 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, [mood]);

  // Mouth animation during speech + sound bleeps
  useEffect(() => {
    if (!isSpeaking) {
      setMouthOpen(false);
      return;
    }

    let bleepCount = 0;
    const interval = setInterval(() => {
      setMouthOpen((prev) => !prev);
      if (bleepCount % 2 === 0) {
        soundSynth.playBleep(500 + Math.random() * 150, 0.04);
      }
      bleepCount++;
    }, 140);

    return () => clearInterval(interval);
  }, [isSpeaking]);

  // Typewriter text animation for OLED text ticker
  useEffect(() => {
    if (!spokenText) {
      setDisplayedText('');
      return;
    }

    let index = 0;
    setDisplayedText('');
    const timer = setInterval(() => {
      if (index < spokenText.length) {
        setDisplayedText(spokenText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 28);

    return () => clearInterval(timer);
  }, [spokenText]);

  // Handle Mood change chimes
  useEffect(() => {
    if (mood === 'happy') soundSynth.playHappyChime();
    if (mood === 'guardian_warning') soundSynth.playGuardianAlert();
    if (mood === 'sleeping') soundSynth.playSleepYawn();
  }, [mood]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundSynth.setMuted(nextMute);
  };

  // Render 8-bit eyes depending on mood & blinking
  const renderEyeLeft = () => {
    if (isBlinking || mood === 'sleeping') {
      return (
        <div className="w-12 h-2 bg-cyan-400 rounded-full shadow-[0_0_12px_#38bdf8]" />
      );
    }

    switch (mood) {
      case 'happy':
        return (
          <div className="w-12 h-12 border-t-8 border-l-8 border-r-8 border-cyan-300 rounded-t-full shadow-[0_0_15px_#38bdf8] transform -rotate-12" />
        );
      case 'curious':
        return (
          <div className="w-14 h-14 bg-cyan-400 rounded-full shadow-[0_0_18px_#38bdf8] flex items-center justify-center">
            <div className="w-5 h-5 bg-black rounded-full" />
          </div>
        );
      case 'listening':
        return (
          <div className="w-12 h-12 border-4 border-dashed border-emerald-400 rounded-full animate-spin shadow-[0_0_15px_#34d399]" />
        );
      case 'focused':
        return (
          <div className="w-12 h-8 bg-cyan-300 rounded-sm shadow-[0_0_15px_#38bdf8] flex items-center justify-center">
            <div className="w-full h-1 bg-black" />
          </div>
        );
      case 'sad':
        return (
          <div className="w-12 h-10 border-b-8 border-cyan-400 rounded-b-full shadow-[0_0_12px_#38bdf8]" />
        );
      case 'guardian_warning':
        return (
          <div className="w-12 h-6 bg-amber-400 rounded-b-full shadow-[0_0_18px_#fbbf24] animate-pulse" />
        );
      case 'surprised':
        return (
          <div className="w-14 h-14 border-8 border-cyan-300 rounded-full shadow-[0_0_20px_#38bdf8]" />
        );
      default: // 'speaking' or standard 'happy'
        return (
          <div className="w-12 h-12 bg-cyan-400 rounded-lg shadow-[0_0_16px_#38bdf8] flex items-center justify-center">
            <div className="w-3 h-3 bg-black rounded-sm" />
          </div>
        );
    }
  };

  const renderEyeRight = () => {
    if (isBlinking || mood === 'sleeping') {
      return (
        <div className="w-12 h-2 bg-cyan-400 rounded-full shadow-[0_0_12px_#38bdf8]" />
      );
    }

    switch (mood) {
      case 'happy':
        return (
          <div className="w-12 h-12 border-t-8 border-l-8 border-r-8 border-cyan-300 rounded-t-full shadow-[0_0_15px_#38bdf8] transform rotate-12" />
        );
      case 'curious':
        return (
          <div className="w-10 h-10 bg-cyan-400 rounded-full shadow-[0_0_14px_#38bdf8] flex items-center justify-center">
            <div className="w-3 h-3 bg-black rounded-full" />
          </div>
        );
      case 'listening':
        return (
          <div className="w-12 h-12 border-4 border-dashed border-emerald-400 rounded-full animate-spin shadow-[0_0_15px_#34d399]" />
        );
      case 'focused':
        return (
          <div className="w-12 h-8 bg-cyan-300 rounded-sm shadow-[0_0_15px_#38bdf8] flex items-center justify-center">
            <div className="w-full h-1 bg-black" />
          </div>
        );
      case 'sad':
        return (
          <div className="w-12 h-10 border-b-8 border-cyan-400 rounded-b-full shadow-[0_0_12px_#38bdf8]" />
        );
      case 'guardian_warning':
        return (
          <div className="w-12 h-6 bg-amber-400 rounded-b-full shadow-[0_0_18px_#fbbf24] animate-pulse" />
        );
      case 'surprised':
        return (
          <div className="w-14 h-14 border-8 border-cyan-300 rounded-full shadow-[0_0_20px_#38bdf8]" />
        );
      default:
        return (
          <div className="w-12 h-12 bg-cyan-400 rounded-lg shadow-[0_0_16px_#38bdf8] flex items-center justify-center">
            <div className="w-3 h-3 bg-black rounded-sm" />
          </div>
        );
    }
  };

  const renderMouth = () => {
    if (mood === 'sleeping') {
      return <div className="text-cyan-400 text-sm font-mono tracking-widest opacity-80">zZz...</div>;
    }

    if (mouthOpen || isSpeaking) {
      return (
        <motion.div
          animate={{ scaleY: [1, 1.8, 1] }}
          transition={{ repeat: Infinity, duration: 0.18 }}
          className="w-10 h-5 bg-cyan-300 rounded-md shadow-[0_0_12px_#38bdf8]"
        />
      );
    }

    if (mood === 'happy') {
      return <div className="w-12 h-4 border-b-4 border-cyan-400 rounded-b-full shadow-[0_0_10px_#38bdf8]" />;
    }

    if (mood === 'guardian_warning') {
      return <div className="w-10 h-2 bg-amber-400 rounded-full shadow-[0_0_10px_#fbbf24]" />;
    }

    if (mood === 'sad') {
      return <div className="w-10 h-3 border-t-4 border-cyan-400 rounded-t-full shadow-[0_0_8px_#38bdf8]" />;
    }

    // Default neutral mouth
    return <div className="w-8 h-2 bg-cyan-400 rounded-full shadow-[0_0_8px_#38bdf8]" />;
  };

  return (
    <div
      onClick={() => {
        soundSynth.playBleep(700, 0.08);
        if (onFaceClick) onFaceClick();
      }}
      className={`relative cursor-pointer select-none overflow-hidden rounded-2xl bg-black border-4 border-slate-900 p-6 flex flex-col justify-between items-center transition-all duration-300 shadow-2xl ${
        lowPowerMode ? 'opacity-65 filter contrast-125' : ''
      } ${className}`}
      style={{
        boxShadow: mood === 'guardian_warning'
          ? '0 0 30px rgba(251, 191, 36, 0.35), inset 0 0 20px rgba(0,0,0,0.9)'
          : '0 0 35px rgba(56, 189, 248, 0.25), inset 0 0 20px rgba(0,0,0,0.95)',
      }}
    >
      {/* ESP32 OLED Scanlines Effect */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[length:100%_4px] opacity-40 z-10" />

      {/* OLED Top Bar */}
      <div className="w-full flex justify-between items-center text-[10px] font-mono text-cyan-500/80 tracking-widest z-20 mb-2 border-b border-cyan-950/60 pb-1">
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          <span>ESP32-OLED // v3.6 AI</span>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleMute}
            className="hover:text-cyan-300 transition-colors"
            title={isMuted ? 'Unmute Synth' : 'Mute Synth'}
          >
            {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
          </button>
          <div className="flex items-center space-x-1">
            <Zap size={10} className="text-yellow-400" />
            <span>{batteryLevel}%</span>
          </div>
        </div>
      </div>

      {/* Face Center (Eyes & Mouth) */}
      <div className="my-auto py-6 flex flex-col items-center justify-center space-y-6 z-20">
        {/* Eye Row */}
        <div className="flex items-center justify-center space-x-10">
          <motion.div
            animate={
              action === 'bounce'
                ? { y: [0, -8, 0] }
                : action === 'tilt_head'
                ? { rotate: [-5, 5, -5] }
                : {}
            }
            transition={{ duration: 0.6, repeat: action ? 2 : 0 }}
          >
            {renderEyeLeft()}
          </motion.div>

          <motion.div
            animate={
              action === 'bounce'
                ? { y: [0, -8, 0] }
                : action === 'tilt_head'
                ? { rotate: [5, -5, 5] }
                : {}
            }
            transition={{ duration: 0.6, repeat: action ? 2 : 0 }}
          >
            {renderEyeRight()}
          </motion.div>
        </div>

        {/* Mouth */}
        <div className="h-6 flex items-center justify-center">{renderMouth()}</div>
      </div>

      {/* Subtitle Ticker Tape */}
      {showSubtitle && (
        <div className="w-full min-h-[44px] bg-cyan-950/30 rounded-lg p-2.5 border border-cyan-900/40 text-cyan-300 font-mono text-xs tracking-wide leading-relaxed z-20 flex items-center justify-between">
          <div className="flex-1 truncate">
            {displayedText || (
              <span className="opacity-50 italic">
                {mood === 'sleeping'
                  ? 'Paper Pet is resting... tap or speak to awaken.'
                  : 'Paper Pet listening...'}
              </span>
            )}
          </div>
          {isSpeaking && (
            <Sparkles size={14} className="text-cyan-400 animate-spin ml-2 shrink-0" />
          )}
        </div>
      )}
    </div>
  );
};
