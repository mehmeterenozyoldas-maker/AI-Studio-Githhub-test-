import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundSynth } from '../utils/audioSynth';
import { AppMode } from '../types';
import {
  Sparkles,
  Recycle,
  Monitor,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  Zap,
  Volume2,
  Heart,
  BookOpen,
} from 'lucide-react';

interface MetaphorsPitchViewProps {
  onSelectMode: (mode: AppMode) => void;
}

export const MetaphorsPitchView: React.FC<MetaphorsPitchViewProps> = ({ onSelectMode }) => {
  const [activeMetaphorIndex, setActiveMetaphorIndex] = useState<number>(0);

  const metaphors = [
    {
      id: 'pinocchio',
      title: "1. Pinocchio's Spark",
      subtitle: 'Google AI Studio (Gemini) as the Living Soul',
      target: 'Google AI Studio Hackathons',
      icon: <Sparkles size={24} className="text-cyan-400" />,
      color: 'from-cyan-500/20 to-emerald-500/10 border-cyan-500/50',
      badgeColor: 'bg-cyan-950 text-cyan-400 border-cyan-800',
      quote:
        '"In the original app, the paper pet was like a beautiful mechanical clock—it just ticked away your focus time. Google AI Studio provides Pinocchio’s spark. The paper shell remains physical, but the Gemini AI becomes its living soul. It doesn\'t just blink on a loop; it listens to your room, sees your study materials through the camera, and holds conversations. We are taking AI out of the boring text-chat box and putting it into a physical, empathetic piece of origami."',
      keyPoints: [
        'Transforms static timer loops into a multimodal living brain.',
        'Listens to mic questions and sees textbook notes via camera.',
        'Humanizes AI into spatial physical art rather than text chat boxes.',
      ],
      demoAction: 'desk_companion' as AppMode,
      demoActionLabel: 'Try Live AI Brain Companion',
    },
    {
      id: 'reincarnation',
      title: '2. Digital Reincarnation',
      subtitle: 'Upcycling Obsolete Android E-Waste into Art',
      target: 'Sustainability & Hardware Tech',
      icon: <Recycle size={24} className="text-emerald-400" />,
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/50',
      badgeColor: 'bg-emerald-950 text-emerald-400 border-emerald-800',
      quote:
        '"E-waste is a massive problem; we all have dead, cracked Android phones sitting in our drawers. The Android version of Antonio\'s App acts as \'Digital Reincarnation.\' You take a piece of obsolete technology, strip away its distracting apps, and encase it in a permanent paper body. You are transforming a forgotten slab of glass into a dedicated, living ESP32-style robot. It\'s upcycling tech into functional spatial art."',
      keyPoints: [
        'Rescues forgotten Android phones/tablets from landfills.',
        'Strip away distracting social apps for single-purpose desk utility.',
        'Combines papercraft origami with zero-cost ESP32 OLED displays.',
      ],
      demoAction: 'android_upcycle' as AppMode,
      demoActionLabel: 'Launch Android Upcycle Mode',
    },
    {
      id: 'terrarium',
      title: '3. Desktop Terrarium',
      subtitle: 'Walling off Infinite Tabs with Physical Paper',
      target: 'Web Browsers & Workspace Productivity',
      icon: <Monitor size={24} className="text-amber-400" />,
      color: 'from-amber-500/20 to-yellow-500/10 border-amber-500/50',
      badgeColor: 'bg-amber-950 text-amber-400 border-amber-800',
      quote:
        '"The internet is a chaotic ocean of infinite tabs and distractions. The Web version of this app acts as a \'Desktop Terrarium.\' By folding a cardboard frame over a section of your laptop monitor—leaving only a small black square for the AI eyes—you wall off the digital noise. Your web browser is no longer a tool for infinite scrolling; it becomes a closed, peaceful, physical habitat where a quiet digital creature sits next to your keyboard, helping you work."',
      keyPoints: [
        'Physical paper monitor frame walls off browser chaos.',
        'Encourages calm single-task focus and ambient presence.',
        'Sits on screen bezel as a peaceful, quiet desk creature.',
      ],
      demoAction: 'web_terrarium' as AppMode,
      demoActionLabel: 'Open Desktop Terrarium',
    },
    {
      id: 'guardian',
      title: '4. Guardian at the Gate',
      subtitle: 'Empathy & Personality vs Rigid Blockers',
      target: 'AI Behavioral Economics',
      icon: <ShieldAlert size={24} className="text-purple-400" />,
      color: 'from-purple-500/20 to-pink-500/10 border-purple-500/50',
      badgeColor: 'bg-purple-950 text-purple-400 border-purple-800',
      quote:
        '"Standard website blockers are just brick walls; you eventually just turn them off. With Google AI Studio, your paper pet becomes a \'Guardian at the Gate.\' If you try to open Instagram while studying, the pet physically reacts—its eyes narrow, and it uses a gentle, conversational voice to ask, \'Hey, I thought we were finishing this essay together?\' It uses empathy and personality, rather than just locking you out."',
      keyPoints: [
        'Replaces annoying password brick walls with gentle empathy.',
        'Nudges users using active task goal reminders.',
        'Builds emotional attachment to focus sessions.',
      ],
      demoAction: 'web_terrarium' as AppMode,
      demoActionLabel: 'Test Guardian Distractor Nudge',
    },
  ];

  const currentMetaphor = metaphors[activeMetaphorIndex];

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950/60 to-slate-900 border border-purple-800/60 rounded-2xl p-5 shadow-xl text-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/50 flex items-center justify-center text-purple-400 shrink-0">
            <BookOpen size={28} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-lg text-white">The Vision Metaphors & Pitch Deck</h2>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-purple-950 text-purple-400 border border-purple-800 rounded-full">
                Hackathon Showcase
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Explore the four core conceptual pillars that define Antonio's Paper Pets: AI Edition to developers, hackathon judges, and investors.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs for Metaphors */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {metaphors.map((m, idx) => {
          const isActive = activeMetaphorIndex === idx;
          return (
            <button
              key={m.id}
              onClick={() => {
                setActiveMetaphorIndex(idx);
                soundSynth.playBleep(600, 0.04);
              }}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                isActive
                  ? 'bg-slate-900 text-white border-cyan-500 shadow-lg ring-1 ring-cyan-500/50'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-900/60 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                {m.icon}
                <span className="font-bold text-xs truncate">{m.title}</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 truncate">{m.target}</span>
            </button>
          );
        })}
      </div>

      {/* Main Pitch Card Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMetaphor.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className={`bg-gradient-to-br ${currentMetaphor.color} bg-slate-900/90 rounded-2xl p-6 border shadow-2xl space-y-6`}
        >
          {/* Top Title Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                {currentMetaphor.icon}
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-white">{currentMetaphor.title}</h3>
                <p className="text-xs text-cyan-300 font-medium">{currentMetaphor.subtitle}</p>
              </div>
            </div>

            <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${currentMetaphor.badgeColor} w-fit`}>
              TARGET: {currentMetaphor.target.toUpperCase()}
            </span>
          </div>

          {/* Quote Block */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-2 relative">
            <span className="text-3xl text-slate-600 font-serif absolute top-2 left-3 select-none">“</span>
            <p className="text-xs md:text-sm text-slate-200 italic font-serif leading-relaxed px-4 pt-2">
              {currentMetaphor.quote}
            </p>
          </div>

          {/* Key Architectural Takeaways */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
              Core Architectural Pillars:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {currentMetaphor.keyPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-start space-x-2 text-xs text-slate-300"
                >
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Demo Action CTA */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => {
                soundSynth.playHappyChime();
                onSelectMode(currentMetaphor.demoAction);
              }}
              className="px-5 py-3 bg-gradient-to-r from-cyan-500 via-emerald-400 to-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center space-x-2 shadow-xl hover:brightness-110 transition-all"
            >
              <span>{currentMetaphor.demoActionLabel}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
