import React, { useState } from 'react';
import { AppMode } from './types';
import { FloatingModeSwitcher } from './components/FloatingModeSwitcher';
import { DeskCompanionView } from './components/DeskCompanionView';
import { AndroidUpcycleView } from './components/AndroidUpcycleView';
import { WebTerrariumView } from './components/WebTerrariumView';
import { PapercraftStudioView } from './components/PapercraftStudioView';
import { MetaphorsPitchView } from './components/MetaphorsPitchView';
import { soundSynth } from './utils/audioSynth';

export default function App() {
  const [currentMode, setCurrentMode] = useState<AppMode>('desk_companion');
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundSynth.setMuted(nextMute);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden">
      {/* Subtle Floating Pet Mode Control & Overlay Switcher */}
      <FloatingModeSwitcher
        currentMode={currentMode}
        onSelectMode={setCurrentMode}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Main Focus Area: DeskCompanionView as primary entry point */}
      <main className="flex-1">
        {currentMode === 'desk_companion' && <DeskCompanionView />}
        {currentMode === 'android_upcycle' && <AndroidUpcycleView />}
        {currentMode === 'web_terrarium' && <WebTerrariumView />}
        {currentMode === 'papercraft_studio' && <PapercraftStudioView />}
        {currentMode === 'metaphors_pitch' && (
          <MetaphorsPitchView onSelectMode={setCurrentMode} />
        )}
      </main>
    </div>
  );
}
