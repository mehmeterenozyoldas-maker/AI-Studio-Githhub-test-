import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { OledFaceDisplay } from './OledFaceDisplay';
import { PaperPetBodyFrame } from './PaperPetBodyFrame';
import { PetMood, PetAction, FocusSession, DistractorTab } from '../types';
import { soundSynth } from '../utils/audioSynth';
import {
  Monitor,
  Play,
  Pause,
  RotateCcw,
  Shield,
  ShieldAlert,
  Volume2,
  VolumeX,
  ExternalLink,
  Flame,
  Globe,
  Plus,
  Sparkles,
  Coffee,
} from 'lucide-react';

export const WebTerrariumView: React.FC = () => {
  const [mood, setMood] = useState<PetMood>('focused');
  const [action, setAction] = useState<PetAction>('bounce');
  const [spokenText, setSpokenText] = useState<string>(
    'Desktop Terrarium active! I am sitting on your monitor. What are we focusing on today?'
  );

  // Focus Timer State
  const [session, setSession] = useState<FocusSession>({
    minutesLeft: 25,
    secondsLeft: 0,
    totalDurationMinutes: 25,
    isRunning: false,
    mode: 'focus',
    streakCount: 3,
    currentTask: 'Research Essay on AI & Papercraft',
  });

  // Simulated Tabs in Desktop Terrarium
  const [tabs, setTabs] = useState<DistractorTab[]>([
    {
      id: '1',
      name: 'Google Docs - AI Research Paper',
      icon: '📄',
      category: 'Work',
      url: 'https://docs.google.com/document/d/1234',
      isDistractor: false,
    },
    {
      id: '2',
      name: 'Stack Overflow - React 19 State',
      icon: '💬',
      category: 'Reference',
      url: 'https://stackoverflow.com/questions/4321',
      isDistractor: false,
    },
    {
      id: '3',
      name: 'Instagram - Feed & Reels',
      icon: '📷',
      category: 'Social Media',
      url: 'https://instagram.com',
      isDistractor: true,
    },
    {
      id: '4',
      name: 'YouTube - Infinite Shorts Feed',
      icon: '🎬',
      category: 'Entertainment',
      url: 'https://youtube.com/shorts',
      isDistractor: true,
    },
    {
      id: '5',
      name: 'Reddit - r/Popular',
      icon: '🤖',
      category: 'Community',
      url: 'https://reddit.com/r/popular',
      isDistractor: true,
    },
  ]);

  const [activeTabId, setActiveTabId] = useState<string>('1');
  const [isGuardianActive, setIsGuardianActive] = useState<boolean>(true);
  const [ambientSound, setAmbientSound] = useState<'off' | 'rain' | 'ticking' | 'lofi'>('off');

  // Timer Tick
  useEffect(() => {
    let timer: any = null;
    if (session.isRunning) {
      timer = setInterval(() => {
        setSession((prev) => {
          if (prev.secondsLeft > 0) {
            return { ...prev, secondsLeft: prev.secondsLeft - 1 };
          } else if (prev.minutesLeft > 0) {
            return { ...prev, minutesLeft: prev.minutesLeft - 1, secondsLeft: 59 };
          } else {
            // Session completed!
            soundSynth.playFocusBell();
            soundSynth.playHappyChime();
            setMood('happy');
            setSpokenText('🎉 Amazing job! Focus session completed! Take a well-deserved 5 minute break!');
            return {
              ...prev,
              isRunning: false,
              streakCount: prev.streakCount + 1,
              mode: prev.mode === 'focus' ? 'shortBreak' : 'focus',
              minutesLeft: prev.mode === 'focus' ? 5 : 25,
              secondsLeft: 0,
            };
          }
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [session.isRunning]);

  // Handle Tab Switch (Trigger Guardian at the Gate if distractor!)
  const handleSelectTab = async (tab: DistractorTab) => {
    setActiveTabId(tab.id);

    if (tab.isDistractor && isGuardianActive) {
      soundSynth.playGuardianAlert();
      setMood('guardian_warning');
      setAction('tilt_head');

      // Call Gemini Guardian Focus Nudge API
      try {
        const res = await fetch('/api/gemini/focus-nudge', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            distractorName: tab.name,
            taskName: session.currentTask,
            focusMinutes: session.minutesLeft,
          }),
        });
        const data = await res.json();
        setSpokenText(data.text || `Hey friend! Instagram can wait—let's finish ${session.currentTask} first!`);
      } catch (e) {
        setSpokenText(`Hey, I thought we were finishing "${session.currentTask}" together? ${tab.name} can wait!`);
      }
    } else {
      setMood('focused');
      setSpokenText(`Focused on ${tab.name}! Let's make progress.`);
    }
  };

  const toggleTimer = () => {
    soundSynth.playBleep(700, 0.05);
    setSession((prev) => ({ ...prev, isRunning: !prev.isRunning }));
    if (!session.isRunning) {
      setMood('focused');
      setSpokenText(`Focus timer started! We have ${session.minutesLeft} minutes to conquer this.`);
    }
  };

  const resetTimer = () => {
    soundSynth.playBleep(500, 0.05);
    setSession((prev) => ({
      ...prev,
      isRunning: false,
      minutesLeft: prev.totalDurationMinutes,
      secondsLeft: 0,
    }));
    setSpokenText('Timer reset. Ready whenever you are!');
  };

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
      {/* Intro Concept Banner */}
      <div className="bg-gradient-to-r from-cyan-950/80 via-slate-900 to-amber-950/80 border border-cyan-800/60 rounded-2xl p-5 shadow-xl text-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center text-cyan-400 shrink-0">
            <Monitor size={28} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-lg text-white">Desktop Terrarium & Guardian at the Gate</h2>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-amber-950 text-amber-400 border border-amber-800 rounded-full">
                Empathy AI Focus
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Clip a paper frame over a corner of your monitor to wall off digital noise. Instead of rigid site blockers that act like brick walls, Gemini AI uses empathy and personality to remind you of your goals.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => setIsGuardianActive((prev) => !prev)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all flex items-center space-x-1.5 ${
              isGuardianActive
                ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <ShieldAlert size={14} />
            <span>Guardian AI: {isGuardianActive ? 'ACTIVE' : 'OFF'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Monitor Terrarium Dock (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <PaperPetBodyFrame skin="minimal_white" deviceType="monitor">
            <OledFaceDisplay
              mood={mood}
              action={action}
              spokenText={spokenText}
              onFaceClick={() => {
                setMood('happy');
                setAction('bounce');
                setSpokenText('Guardian Terrarium online! I am keeping you focused!');
                soundSynth.playHappyChime();
              }}
            />
          </PaperPetBodyFrame>

          {/* Pomodoro Timer Control Panel */}
          <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                Pomodoro Focus Engine
              </span>
              <div className="flex items-center space-x-1 text-amber-400 font-mono text-xs">
                <Flame size={14} />
                <span>Streak: {session.streakCount}</span>
              </div>
            </div>

            {/* Timer Clock Display */}
            <div className="text-center bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="font-mono text-4xl font-extrabold text-slate-100 tracking-wider">
                {String(session.minutesLeft).padStart(2, '0')}:
                {String(session.secondsLeft).padStart(2, '0')}
              </div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                {session.mode === 'focus' ? '🎯 FOCUS TIME' : '☕ SHORT BREAK'}
              </span>
            </div>

            {/* Task Name Input */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400 uppercase">Current Goal Task:</label>
              <input
                type="text"
                value={session.currentTask}
                onChange={(e) => setSession((prev) => ({ ...prev, currentTask: e.target.value }))}
                className="w-full bg-slate-950 text-slate-200 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-medium focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Timer Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleTimer}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 shadow-md ${
                  session.isRunning
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 hover:brightness-110'
                }`}
              >
                {session.isRunning ? <Pause size={14} /> : <Play size={14} />}
                <span>{session.isRunning ? 'Pause Timer' : 'Start Focus'}</span>
              </button>

              <button
                onClick={resetTimer}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                title="Reset Timer"
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Simulated Web Browser with Guardian Triggers (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-slate-200">
              <Globe size={16} className="text-cyan-400" />
              <span>SIMULATED DESKTOP BROWSER ENVIRONMENT</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">Try clicking Distractor Tabs!</span>
          </div>

          {/* Browser Window Chrome */}
          <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
            {/* Tab Bar Header */}
            <div className="bg-slate-900 px-3 pt-2 flex items-center space-x-1 overflow-x-auto border-b border-slate-800 no-scrollbar">
              {tabs.map((tab) => {
                const isActive = activeTabId === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleSelectTab(tab)}
                    className={`px-3 py-1.5 rounded-t-lg text-xs font-medium flex items-center space-x-2 transition-all shrink-0 border-t border-l border-r ${
                      isActive
                        ? 'bg-slate-950 text-slate-100 border-slate-800 font-semibold'
                        : 'bg-slate-900/80 text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span className="truncate max-w-[140px]">{tab.name}</span>
                    {tab.isDistractor && (
                      <span className="w-2 h-2 rounded-full bg-amber-400" title="Distractor Site" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Address Bar */}
            <div className="bg-slate-950 px-3 py-2 border-b border-slate-800 flex items-center space-x-2 text-xs text-slate-400 font-mono">
              <span className="text-emerald-400">🔒 https://</span>
              <span className="text-slate-200 truncate">{activeTab.url}</span>
            </div>

            {/* Tab Content Preview Area */}
            <div className="p-6 min-h-[260px] flex flex-col justify-center items-center text-center space-y-4">
              {activeTab.isDistractor ? (
                <div className="space-y-3 max-w-md">
                  <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-400 mx-auto flex items-center justify-center">
                    <ShieldAlert size={28} />
                  </div>
                  <h4 className="font-bold text-white text-base">
                    Guardian Triggered: {activeTab.name}
                  </h4>
                  <p className="text-xs text-slate-300 bg-amber-950/40 p-3 rounded-xl border border-amber-800/60 leading-relaxed font-mono">
                    "{spokenText}"
                  </p>
                  <button
                    onClick={() => handleSelectTab(tabs[0])}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold rounded-xl text-xs hover:brightness-110 transition-all shadow-md"
                  >
                    ← Return to Focus Goal: {session.currentTask}
                  </button>
                </div>
              ) : (
                <div className="space-y-3 max-w-md">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 mx-auto flex items-center justify-center">
                    <Sparkles size={28} />
                  </div>
                  <h4 className="font-bold text-white text-base">{activeTab.name}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    You are in the deep work zone! Paper Pet is sitting comfortably on your screen bezel watching your progress.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
