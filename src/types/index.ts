export type AppView = 'landing' | 'auth' | 'demo';
export type AuthMode = 'signin' | 'signup' | 'forgot' | 'verify';
export type ThemeMode = 'dark' | 'light';
export type EmotionLabel = 'happy' | 'sad' | 'neutral' | 'angry';

export interface EmotionPrediction {
  label: EmotionLabel;
  confidence: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  emotion?: EmotionPrediction | null;
  accepted?: boolean;
}

export interface UserSession {
  fullName: string;
  userId: string;
  email: string;
}
