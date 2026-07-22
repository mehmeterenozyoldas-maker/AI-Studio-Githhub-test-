export type PetMood =
  | 'happy'
  | 'curious'
  | 'listening'
  | 'speaking'
  | 'focused'
  | 'sad'
  | 'sleeping'
  | 'guardian_warning'
  | 'surprised';

export type PetAction =
  | 'blink'
  | 'bounce'
  | 'tilt_head'
  | 'wave'
  | 'laser_eyes'
  | 'yawn';

export type AppMode =
  | 'desk_companion'
  | 'android_upcycle'
  | 'web_terrarium'
  | 'papercraft_studio'
  | 'metaphors_pitch';

export type PapercraftSkin =
  | 'kraft_cardboard'
  | 'origami_fox'
  | 'cyberpunk_newspaper'
  | 'recycled_grid'
  | 'golden_foil'
  | 'minimal_white';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'pet';
  text: string;
  timestamp: string;
  emotion?: PetMood;
  thought?: string;
  imageUri?: string;
}

export interface VisionLog {
  id: string;
  timestamp: string;
  userPresent: boolean;
  detectedItems: string[];
  petReaction: string;
  emotion: PetMood;
  thumbnail?: string;
}

export interface FocusSession {
  minutesLeft: number;
  secondsLeft: number;
  totalDurationMinutes: number;
  isRunning: boolean;
  mode: 'focus' | 'shortBreak' | 'longBreak';
  streakCount: number;
  currentTask: string;
}

export interface PapercraftTemplate {
  id: string;
  title: string;
  subtitle: string;
  platformTarget: 'Smartphone' | 'Tablet' | 'Laptop Screen' | 'Desktop';
  difficulty: 'Easy (5 min)' | 'Medium (12 min)' | 'Advanced (20 min)';
  printDimensions: string;
  paperSkin: PapercraftSkin;
  description: string;
  assemblySteps: string[];
  svgTemplate: string;
}

export interface DistractorTab {
  id: string;
  name: string;
  icon: string;
  category: string;
  url: string;
  isDistractor: boolean;
}
