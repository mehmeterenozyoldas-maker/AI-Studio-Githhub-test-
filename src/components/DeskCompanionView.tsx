import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PetMood, PetAction, PapercraftSkin, ChatMessage, VisionLog } from '../types';
import { OledFaceDisplay } from './OledFaceDisplay';
import { PaperPetBodyFrame } from './PaperPetBodyFrame';
import { soundSynth } from '../utils/audioSynth';
import {
  Mic,
  MicOff,
  Camera,
  Send,
  Sparkles,
  RefreshCw,
  Palette,
  Volume2,
  VolumeX,
  Eye,
  Bot,
  Brain,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';

export const DeskCompanionView: React.FC = () => {
  const [mood, setMood] = useState<PetMood>('happy');
  const [action, setAction] = useState<PetAction>('bounce');
  const [paperSkin, setPaperSkin] = useState<PapercraftSkin>('kraft_cardboard');
  const [spokenText, setSpokenText] = useState<string>('Hello! I am your AI Paper Pet. Ask me a question or show me your desk!');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [userInput, setUserInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [useSpeechSynth, setUseSpeechSynth] = useState<boolean>(true);

  // Voice recording state
  const [isListening, setIsListening] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);

  // Webcam Vision Feed state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isWebcamActive, setIsWebcamActive] = useState<boolean>(false);
  const [webcamPermission, setWebcamPermission] = useState<boolean | null>(null);
  const [visionLogs, setVisionLogs] = useState<VisionLog[]>([]);
  const [isAnalyzingVision, setIsAnalyzingVision] = useState<boolean>(false);

  // Chat message history
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'pet',
      text: 'Greetings! I am your paper companion powered by Gemini AI. Place me on your desk, ask me math or study questions, or let me watch over your focus session!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      emotion: 'happy',
      thought: 'Systems initialized. Paper shell pristine.',
    },
  ]);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Speech synthesis helper
  const speakText = (text: string) => {
    if (!useSpeechSynth || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel(); // Stop any previous speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.2; // Robot-like cheerful pitch

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      setIsSpeaking(false);
    }
  };

  // Toggle Voice Input (Web Speech API)
  const toggleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser tab. Try typing your message!');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setMood('listening');
      soundSynth.playBleep(800, 0.1);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setUserInput(transcript);
      setIsListening(false);
      handleSendMessage(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setMood('curious');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  // Enable/Disable Webcam
  const toggleWebcam = async () => {
    if (isWebcamActive) {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
        videoRef.current.srcObject = null;
      }
      setIsWebcamActive(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsWebcamActive(true);
      setWebcamPermission(true);
      setMood('curious');
      soundSynth.playHappyChime();
    } catch (err) {
      console.error('Webcam access error:', err);
      setWebcamPermission(false);
      alert('Camera access denied or unavailable. You can still use chat and image upload!');
    }
  };

  // Capture frame from webcam and run Gemini Vision analysis
  const captureAndAnalyzeVision = async () => {
    if (!isWebcamActive || !videoRef.current || !canvasRef.current) {
      alert('Please start the camera first!');
      return;
    }

    setIsAnalyzingVision(true);
    setMood('focused');
    soundSynth.playBleep(900, 0.08);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const base64Image = canvas.toDataURL('image/jpeg', 0.8);

    try {
      const res = await fetch('/api/gemini/vision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64Image }),
      });

      const data = await res.json();
      setIsAnalyzingVision(false);

      const nextMood: PetMood = (data.emotion as PetMood) || (data.userPresent ? 'happy' : 'sleeping');
      setMood(nextMood);
      setSpokenText(data.petReaction || 'I see your desk!');
      speakText(data.petReaction || 'I see your desk!');

      // Add to vision log history
      const newLog: VisionLog = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        userPresent: data.userPresent ?? true,
        detectedItems: data.detectedItems || ['desk'],
        petReaction: data.petReaction || 'Desk monitored.',
        emotion: nextMood,
        thumbnail: base64Image,
      };

      setVisionLogs((prev) => [newLog, ...prev.slice(0, 4)]);

      // Add pet message
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'pet',
          text: `👀 [Camera Vision]: ${data.petReaction}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          emotion: nextMood,
          thought: `Items spotted: ${(data.detectedItems || []).join(', ')}`,
        },
      ]);
    } catch (e) {
      setIsAnalyzingVision(false);
      setMood('surprised');
    }
  };

  // Handle user Chat message submission
  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || userInput;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setUserInput('');
    setIsLoading(true);
    setMood('listening');

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          petMood: mood,
          mode: 'Desk Companion',
        }),
      });

      const data = await res.json();
      setIsLoading(false);

      const petResponseText = data.text || 'Bleep bloop! I hear you!';
      const newMood: PetMood = (data.emotion as PetMood) || 'happy';
      const petAct: PetAction = (data.petAction as PetAction) || 'bounce';

      setMood(newMood);
      setAction(petAct);
      setSpokenText(petResponseText);
      speakText(petResponseText);

      const petMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'pet',
        text: petResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        emotion: newMood,
        thought: data.thought,
      };

      setMessages((prev) => [...prev, petMsg]);
    } catch (e) {
      setIsLoading(false);
      setMood('surprised');
    }
  };

  const quickPrompts = [
    '📐 Explain the Pythagorean Theorem with origami',
    '📝 Give me a 25-minute study focus plan',
    '😴 Test sleep mode (if I leave desk)',
    '🤖 Tell me a retro ESP32 papercraft joke',
  ];

  const skinOptions: { id: PapercraftSkin; name: string }[] = [
    { id: 'kraft_cardboard', name: 'Kraft Cardboard' },
    { id: 'origami_fox', name: 'Origami Fox' },
    { id: 'cyberpunk_newspaper', name: 'Cyber Newspaper' },
    { id: 'recycled_grid', name: 'Recycled Grid' },
    { id: 'golden_foil', name: 'Golden Foil' },
    { id: 'minimal_white', name: 'Minimal White' },
  ];

  // AI Interaction State
  const aiState = isListening
    ? 'listening'
    : isLoading
    ? 'thinking'
    : isSpeaking
    ? 'speaking'
    : 'idle';

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
      {/* AI State Indicator Banner with Glowing Status Dots */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl px-4 py-3 shadow-xl flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 text-xs font-mono font-semibold text-slate-300">
            <Sparkles size={15} className="text-cyan-400" />
            <span>AI Brain State:</span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Idle Dot */}
            <div
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono transition-all duration-300 ${
                aiState === 'idle'
                  ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-700/80 shadow-[0_0_12px_rgba(52,211,153,0.35)]'
                  : 'bg-slate-950/60 text-slate-600 border border-slate-800/60'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  aiState === 'idle' ? 'bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]' : 'bg-slate-700'
                }`}
              />
              <span>Idle</span>
            </div>

            {/* Listening Dot */}
            <div
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono transition-all duration-300 ${
                aiState === 'listening'
                  ? 'bg-purple-950/90 text-purple-300 border border-purple-700/80 shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                  : 'bg-slate-950/60 text-slate-600 border border-slate-800/60'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  aiState === 'listening' ? 'bg-purple-400 animate-ping' : 'bg-slate-700'
                }`}
              />
              <span>Listening</span>
            </div>

            {/* Thinking Dot */}
            <div
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono transition-all duration-300 ${
                aiState === 'thinking'
                  ? 'bg-amber-950/90 text-amber-300 border border-amber-700/80 shadow-[0_0_12px_rgba(251,191,36,0.4)]'
                  : 'bg-slate-950/60 text-slate-600 border border-slate-800/60'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  aiState === 'thinking' ? 'bg-amber-400 animate-ping' : 'bg-slate-700'
                }`}
              />
              <span>Thinking</span>
            </div>

            {/* Speaking Dot */}
            <div
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono transition-all duration-300 ${
                aiState === 'speaking'
                  ? 'bg-cyan-950/90 text-cyan-300 border border-cyan-700/80 shadow-[0_0_12px_rgba(34,211,238,0.4)]'
                  : 'bg-slate-950/60 text-slate-600 border border-slate-800/60'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  aiState === 'speaking' ? 'bg-cyan-400 animate-pulse' : 'bg-slate-700'
                }`}
              />
              <span>Speaking</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs text-slate-400 font-mono">
          <span className="hidden sm:inline">Multimodal Gemini 3.6 Flash</span>
          <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] text-cyan-400 font-bold">
            {aiState.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: OLED Pet Display & Customizer (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Main Paper Pet Body Shell with Breathing Animation */}
          <div className="animate-pet-breathing transition-all">
            <PaperPetBodyFrame skin={paperSkin} deviceType="origami_fox">
              <OledFaceDisplay
                mood={mood}
                action={action}
                spokenText={spokenText}
                isSpeaking={isSpeaking}
                onFaceClick={() => {
                  setMood('happy');
                  setAction('bounce');
                  setSpokenText('Hehe! That tickles my paper folds!');
                  speakText('Hehe! That tickles my paper folds!');
                }}
              />
            </PaperPetBodyFrame>
          </div>

          {/* Paper Skin Switcher Palette */}
          <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 shadow-lg space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <span className="flex items-center space-x-2">
                <Palette size={14} className="text-cyan-400" />
                <span>Papercraft Skin Texture</span>
              </span>
              <span className="text-[10px] font-mono text-cyan-400 uppercase">{paperSkin.replace('_', ' ')}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {skinOptions.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setPaperSkin(s.id);
                    soundSynth.playBleep(600, 0.04);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    paperSkin === s.id
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500 font-semibold'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Webcam Vision Monitor Card */}
          <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-200">
                <Eye size={16} className="text-emerald-400" />
                <span>Desk Presence & Vision Camera</span>
              </div>
              <button
                onClick={toggleWebcam}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors flex items-center space-x-1.5 ${
                  isWebcamActive
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                }`}
              >
                <Camera size={12} />
                <span>{isWebcamActive ? 'Stop Camera' : 'Start Camera'}</span>
              </button>
            </div>

            {/* Video preview & capture */}
            {isWebcamActive ? (
              <div className="space-y-2">
                <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-black aspect-video flex items-center justify-center">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    playsInline
                    muted
                  />
                  <canvas ref={canvasRef} className="hidden" />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] font-mono text-emerald-400 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>DESK SENSOR ACTIVE</span>
                  </div>
                </div>
                <button
                  onClick={captureAndAnalyzeVision}
                  disabled={isAnalyzingVision}
                  className="w-full py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow-md hover:brightness-110 transition-all disabled:opacity-50"
                >
                  <Brain size={14} />
                  <span>
                    {isAnalyzingVision ? 'Gemini AI Analyzing Desk...' : 'Analyze Desk & Study Materials'}
                  </span>
                </button>
              </div>
            ) : (
              <p className="text-xs text-slate-400 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800">
                Activate camera to enable Gemini Vision! The paper pet will detect if you are sitting at your desk, analyze your textbooks, and go to sleep when you step away.
              </p>
            )}

            {/* Vision Log Feed */}
            {visionLogs.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  Recent Desk Detections:
                </span>
                <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                  {visionLogs.map((log) => (
                    <div
                      key={log.id}
                      className="text-[11px] font-mono bg-slate-950 p-2 rounded-lg border border-slate-800/80 flex items-center justify-between text-slate-300"
                    >
                      <span className="truncate max-w-[220px]">{log.petReaction}</span>
                      <span className="text-[9px] text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/50">
                        {log.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Gemini Chat Assistant & Quick Actions (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col min-h-[580px]">
          {/* Top Chat Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 font-mono font-bold">
                <Bot size={20} />
              </div>
              <div>
                <h2 className="font-bold text-slate-100 text-sm flex items-center space-x-2">
                  <span>Gemini AI Pet Brain</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800">
                    Active
                  </span>
                </h2>
                <p className="text-xs text-slate-400">
                  Ask math questions, request study focus, or converse out loud
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setUseSpeechSynth((prev) => !prev)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition-colors flex items-center space-x-1 ${
                  useSpeechSynth
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
                title="Toggle Speech Voice Output"
              >
                {useSpeechSynth ? <Volume2 size={12} /> : <VolumeX size={12} />}
                <span>Voice Out</span>
              </button>
            </div>
          </div>

          {/* Quick Prompt Chips */}
          <div className="py-3 flex items-center space-x-2 overflow-x-auto no-scrollbar">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(qp)}
                className="px-2.5 py-1 bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-700/60 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Messages Container */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto space-y-3 pr-2 py-3 my-2 bg-slate-950/60 rounded-xl p-3 border border-slate-800/80 max-h-[380px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-cyan-600 text-white rounded-br-none shadow-md'
                      : 'bg-slate-900 text-slate-100 border border-slate-800 rounded-bl-none shadow-md'
                  }`}
                >
                  {msg.sender === 'pet' && (
                    <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 mb-1 border-b border-slate-800 pb-1">
                      <span className="flex items-center space-x-1">
                        <Sparkles size={10} />
                        <span>PAPER PET ({msg.emotion || 'happy'})</span>
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>
                  )}
                  <p>{msg.text}</p>
                  {msg.thought && (
                    <div className="mt-2 text-[10px] font-mono text-slate-400 bg-slate-950 p-1.5 rounded border border-slate-800/80 italic">
                      💭 {msg.thought}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 p-2 bg-slate-900/60 rounded-xl border border-slate-800 w-fit">
                <RefreshCw size={12} className="animate-spin" />
                <span>Paper Pet is thinking...</span>
              </div>
            )}
          </div>

          {/* Message Input Box & Voice Button */}
          <div className="pt-2 flex items-center space-x-2">
            <button
              onClick={toggleVoiceInput}
              className={`p-3 rounded-xl border transition-all ${
                isListening
                  ? 'bg-red-500 text-white border-red-400 animate-pulse'
                  : 'bg-slate-800 text-slate-300 hover:text-white border-slate-700 hover:bg-slate-700'
              }`}
              title={isListening ? 'Stop Voice Input' : 'Speak to Paper Pet'}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>

            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={
                isListening ? 'Listening to your voice...' : 'Ask a question or request study help...'
              }
              className="flex-1 bg-slate-950 text-slate-100 border border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-500"
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={!userInput.trim() || isLoading}
              className="p-2.5 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 rounded-xl font-bold hover:brightness-110 transition-all disabled:opacity-40 disabled:hover:brightness-100 shadow-md"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
