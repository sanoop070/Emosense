export const CORE_FEATURES = [
  { index: '01', title: 'AI-Powered Emotional Support Chatbot', summary: 'Natural, empathetic conversations powered by Google Gemini with session memory.', detail: 'Share thoughts, concerns, or everyday stress and continue naturally across follow-up messages without repeating yourself.' },
  { index: '02', title: 'Facial Expression Recognition', summary: 'Optional webcam inference via ResNet-18 (and browser CV in the live demo).', detail: 'Classifies facial expressions into probabilistic labels with a confidence score—never treated as clinical truth.' },
  { index: '03', title: 'Multimodal Emotion Awareness', summary: 'Pairs what you write with optional facial cues for more attentive replies.', detail: 'Facial predictions are strictly supplementary. Your written words always take priority when both signals disagree.' },
  { index: '04', title: 'Confidence-Aware Gating', summary: 'Suppresses noisy predictions below the configured threshold (τ = 0.50).', detail: 'High-confidence cues may subtly inform warmth; low-confidence guesses are ignored gracefully.' },
  { index: '05', title: 'Context-Aware Conversations', summary: 'Maintains a sliding window of recent turns inside your active session.', detail: 'Follow-up questions stay grounded in the current topic without creating permanent psychological profiles.' },
  { index: '06', title: 'Optional Voice Responses', summary: 'Listen to replies aloud using the browser-native Web Speech API.', detail: 'Toggle speech playback on or stop anytime while keeping silent text always available.' },
];

export const WORKFLOW_STEPS = [
  { step: '01', title: 'Enter EmoSense', desc: 'Open the platform via your account or jump directly into the live CV demo.' },
  { step: '02', title: 'Start a conversation', desc: 'Begin a fresh chat thread in a calm, distraction-free workspace.' },
  { step: '03', title: 'Write what is on your mind', desc: 'Your typed message is always the primary source of meaning.' },
  { step: '04', title: 'Optionally enable the webcam', desc: 'Camera permission is requested only if you click Enable Camera.' },
  { step: '05', title: 'Detect face & classify', desc: 'The model analyzes the facial region for happy, sad, neutral, or angry cues.' },
  { step: '06', title: 'Emit label & confidence', desc: 'Produces a compact { label, confidence } signal instead of raw video.' },
  { step: '07', title: 'Confidence-gated fusion', desc: 'Only predictions meeting τ = 0.50 are forwarded as tentative context.' },
  { step: '08', title: 'Generate supportive reply', desc: 'The AI responds warmly while prioritizing your explicit words.' },
  { step: '09', title: 'Read or listen aloud', desc: 'Displayed cleanly in chat with optional Web Speech API audio playback.' },
];

export const TECH_STACK = [
  { name: 'Python', role: 'Core Language', desc: 'Drives the ML pipeline, preprocessing, and orchestration.' },
  { name: 'PyTorch', role: 'Deep Learning', desc: 'Used to train, evaluate, and run the ResNet-18 model.' },
  { name: 'ResNet-18', role: 'Vision Model', desc: 'Fine-tuned residual CNN for facial expression classification.' },
  { name: 'FER2013', role: 'Dataset', desc: '35,887 labeled facial images (65.35% test accuracy).' },
  { name: 'OpenCV', role: 'Face Detection', desc: 'Real-time frontal face detection and ROI preprocessing.' },
  { name: 'FastAPI', role: 'Backend Bridge', desc: 'REST orchestration between vision, chat history, and Gemini.' },
  { name: 'Google Gemini', role: 'Conversational AI', desc: 'Generates natural, empathetic, context-aware responses.' },
  { name: 'Web Speech API', role: 'Optional TTS', desc: 'Browser-native speech playback for assistant replies.' },
];

export const FAQS = [
  { q: 'What is EmoSense?', a: 'An emotion-aware AI support chatbot that pairs your written messages with optional facial expression context for more empathetic everyday conversations.' },
  { q: 'Do I have to enable my webcam?', a: 'No. Camera access is optional and off by default. Everything works smoothly in text-only mode.' },
  { q: 'Which emotions does the live demo detect?', a: 'The built-in browser computer vision demo detects Happy, Sad, Neutral, and Angry in real time.' },
  { q: 'Does it diagnose mental-health conditions?', a: 'No. EmoSense is strictly for everyday emotional support and academic demonstration—not medical diagnosis.' },
  { q: 'What if the camera misreads my face?', a: 'Predictions below τ = 0.50 are ignored, and your written words always override any facial cue.' },
  { q: 'Can I listen to the responses?', a: 'Yes. Use the Speak / Stop controls powered by your browser Web Speech API.' },
];

export const DEMO_SCENARIOS = [
  { id: 'happy', tag: 'Happy · 0.88', title: 'Positive Check-in', message: 'I finally finished my project submission today!', emotion: { label: 'happy' as const, confidence: 0.88 } },
  { id: 'sad', tag: 'Sad · 0.82', title: 'Overwhelmed / Stressed', message: "I've been feeling really drained with exams lately.", emotion: { label: 'sad' as const, confidence: 0.82 } },
  { id: 'angry', tag: 'Angry · 0.74', title: 'Frustrated', message: 'Everything keeps breaking right before the deadline.', emotion: { label: 'angry' as const, confidence: 0.74 } },
  { id: 'neutral', tag: 'Neutral · 0.41', title: 'Low Confidence (Ignored)', message: 'Can you help me plan my study schedule?', emotion: { label: 'neutral' as const, confidence: 0.41 } },
];
