import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { OledFaceDisplay } from './OledFaceDisplay';
import { PaperPetBodyFrame } from './PaperPetBodyFrame';
import { PetMood, PetAction } from '../types';
import { soundSynth } from '../utils/audioSynth';
import {
  Smartphone,
  Zap,
  Clock,
  Flame,
  RotateCw,
  ShieldCheck,
  Recycle,
  Sparkles,
  Info,
  Layers,
} from 'lucide-react';

export const AndroidUpcycleView: React.FC = () => {
  const [mood, setMood] = useState<PetMood>('happy');
  const [action, setAction] = useState<PetAction>('bounce');
  const [spokenText, setSpokenText] = useState<string>('Digital Reincarnation Active! I am now a permanent paper desk robot.');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [lowPowerMode, setLowPowerMode] = useState<boolean>(true);
  const [isCrackedGlass, setIsCrackedGlass] = useState<boolean>(false);
  const [focusStreak, setFocusStreak] = useState<number>(4);
  const [eWasteSavedKg, setEWasteSavedKg] = useState<number>(0.22);
  const [currentTime, setCurrentTime] = useState<string>('');

  // Clock ticker
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const triggerShakeSensor = () => {
    setMood('surprised');
    setAction('bounce');
    setSpokenText('Whoa! Motion sensor triggered! I am awake!');
    soundSynth.playHappyChime();
  };

  const triggerTiltSensor = () => {
    setMood('curious');
    setAction('tilt_head');
    setSpokenText('Woah, nice tilt! Adjusting desk angle.');
    soundSynth.playBleep(750, 0.08);
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Banner / Concept Intro */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-cyan-950/80 border border-emerald-800/60 rounded-2xl p-5 shadow-xl text-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 shrink-0">
            <Recycle size={28} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-lg text-white">Digital Reincarnation Engine</h2>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-full">
                E-Waste Upcycling
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Transform obsolete, cracked, or forgotten Android phones and tablets into dedicated, permanent spatial paper robots. Strip away distracting apps and encase the screen in origami.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => setLowPowerMode((prev) => !prev)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all flex items-center space-x-1.5 ${
              lowPowerMode
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <Zap size={14} />
            <span>OLED Saver: {lowPowerMode ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Upcycled Smartphone Render Display (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-mono font-bold text-cyan-400 flex items-center space-x-2">
              <Smartphone size={16} />
              <span>UPCYCLED DESK DISPLAY (ALWAYS-ON)</span>
            </span>
            <div className="flex items-center space-x-2 text-xs">
              <button
                onClick={() => setOrientation((prev) => (prev === 'portrait' ? 'landscape' : 'portrait'))}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center space-x-1 font-mono text-[11px]"
              >
                <RotateCw size={12} />
                <span>{orientation.toUpperCase()}</span>
              </button>
              <button
                onClick={() => setIsCrackedGlass((prev) => !prev)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors ${
                  isCrackedGlass
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {isCrackedGlass ? 'Screen: Cracked Glass' : 'Screen: Intact'}
              </button>
            </div>
          </div>

          {/* Phone Frame wrapper */}
          <div
            className={`mx-auto transition-all duration-500 ${
              orientation === 'landscape' ? 'max-w-xl' : 'max-w-sm'
            }`}
          >
            <PaperPetBodyFrame skin="kraft_cardboard" deviceType="phone">
              <div className="relative">
                {/* Optional Cracked Glass Overlay Effect */}
                {isCrackedGlass && (
                  <div className="pointer-events-none absolute inset-0 z-30 opacity-40 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-200/20 via-transparent to-transparent">
                    <svg className="w-full h-full text-slate-400/40" viewBox="0 0 100 100">
                      <path d="M 10,10 L 40,50 L 70,30 L 90,80 M 40,50 L 10,90" stroke="currentColor" strokeWidth="0.5" fill="none" />
                    </svg>
                  </div>
                )}

                {/* Always On Standby OLED Top Info Header */}
                <div className="bg-black text-cyan-400 p-2 border-b border-cyan-950 flex items-center justify-between font-mono text-[10px]">
                  <div className="flex items-center space-x-2">
                    <Clock size={12} className="text-emerald-400" />
                    <span className="font-bold">{currentTime || '10:42 AM'}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-amber-400">
                    <Flame size={12} />
                    <span>STREAK: {focusStreak} DAYS</span>
                  </div>
                </div>

                {/* OLED Display */}
                <OledFaceDisplay
                  mood={mood}
                  action={action}
                  spokenText={spokenText}
                  lowPowerMode={lowPowerMode}
                  onFaceClick={() => {
                    setMood('happy');
                    setAction('bounce');
                    setSpokenText('Tap detected on old glass screen! All systems nominal.');
                    soundSynth.playHappyChime();
                  }}
                />
              </div>
            </PaperPetBodyFrame>
          </div>

          {/* Interactive Hardware Sensors Simulation */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-slate-300 flex items-center space-x-2">
              <Sparkles size={14} className="text-amber-400" />
              <span>Hardware Sensor Triggers (Simulate Android Gyro/Accel)</span>
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                onClick={triggerShakeSensor}
                className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-800 rounded-lg text-xs font-mono font-semibold transition-colors text-center"
              >
                👋 Shake Device
              </button>
              <button
                onClick={triggerTiltSensor}
                className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-slate-800 rounded-lg text-xs font-mono font-semibold transition-colors text-center"
              >
                📐 Tilt Gyroscope
              </button>
              <button
                onClick={() => {
                  setMood('sleeping');
                  setSpokenText('Low power night stand mode engaged...');
                  soundSynth.playSleepYawn();
                }}
                className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-purple-300 border border-slate-800 rounded-lg text-xs font-mono font-semibold transition-colors text-center"
              >
                🌙 Night Stand
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Upcycling Impact & Craft Stand Blueprint (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Environmental Impact Card */}
          <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-4">
            <h3 className="font-bold text-sm text-white flex items-center space-x-2">
              <ShieldCheck size={18} className="text-emerald-400" />
              <span>E-Waste Upcycle Impact</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase">E-Waste Saved</span>
                <p className="text-lg font-bold font-mono text-emerald-400 mt-0.5">{eWasteSavedKg} kg</p>
                <span className="text-[10px] text-slate-500">1 Smartphone out of landfill</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Focus Hours</span>
                <p className="text-lg font-bold font-mono text-cyan-400 mt-0.5">28.5 hrs</p>
                <span className="text-[10px] text-slate-500">Dedicated desk utility</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800/80">
              By reusing an old device, you eliminate the need to purchase dedicated ESP32 screens or microcontrollers, saving electronic components and carbon emissions.
            </p>
          </div>

          {/* Stand Assembly Quick Guide */}
          <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-3">
            <h3 className="font-bold text-sm text-white flex items-center space-x-2">
              <Layers size={18} className="text-cyan-400" />
              <span>Cardboard Stand Blueprint</span>
            </h3>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start space-x-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <span className="font-bold text-slate-100">Print or Cut Template:</span>
                  <p className="text-[11px] text-slate-400">Download template from Papercraft Studio tab.</p>
                </div>
              </div>

              <div className="flex items-start space-x-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <span className="font-bold text-slate-100">Fold Slot & Glue Tabs:</span>
                  <p className="text-[11px] text-slate-400">Fold 90° along dotted lines to create the phone holder slot.</p>
                </div>
              </div>

              <div className="flex items-start space-x-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <div>
                  <span className="font-bold text-slate-100">Slide in Phone & Launch:</span>
                  <p className="text-[11px] text-slate-400">Slide in your Android phone and enable Always-On display mode.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
