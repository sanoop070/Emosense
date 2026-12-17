import { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import { ArrowLeft, Camera, CameraOff, Send, Square, Trash2, Volume2 } from 'lucide-react';
import { ChatMessage, EmotionLabel, EmotionPrediction } from '../../types';
import { DEMO_SCENARIOS } from '../../data/content';

const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js/models';
const ALLOWED: EmotionLabel[] = ['happy', 'sad', 'neutral', 'angry'];

function generateReply(userText: string, emo: EmotionPrediction | null, accepted: boolean): string {
  const lower = userText.toLowerCase();
  if (/happy|great|excited|relieved|good|finished/.test(lower)) {
    return "That sounds genuinely uplifting—I'm glad things went well for you! What part felt most rewarding today?";
  }
  if (/sad|stress|tired|drained|exam|overwhelm|cry/.test(lower)) {
    return accepted && emo?.label === 'sad'
      ? "It sounds like you're carrying a heavy load right now. Take a breath—we can slow things down and unpack one piece at a time."
      : "I hear you. When stress builds up it can feel exhausting. Want to talk through what is weighing on you most?";
  }
  if (/angry|frustrat|annoy|mad|hate|break/.test(lower)) {
    return "That sounds really frustrating, especially when you're trying to move forward. What happened that set things off?";
  }
  if (accepted && emo) {
    if (emo.label === 'happy') return "You seem in a good headspace today! How can I help you keep that momentum going?";
    if (emo.label === 'sad') return "I'm here with you. No pressure to rush—what would feel most supportive to talk about right now?";
    if (emo.label === 'angry') return "If something has been frustrating you, feel free to vent. I'm listening without judgment.";
  }
  return "I'm listening. Tell me a bit more about what's on your mind and we can work through it together.";
}

export function DemoWorkspace({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'assistant',
      content: 'Welcome to the EmoSense Live Demo. No login required—enable your camera to analyze Happy, Sad, Neutral, or Angry in real time, or pick a quick scenario on the right.',
      timestamp: 'Now',
    },
  ]);
  const [input, setInput] = useState('');
  const [cameraOn, setCameraOn] = useState(false);
  const [modelsReady, setModelsReady] = useState(false);
  const [status, setStatus] = useState('Camera off (Text-Only Mode)');
  const [threshold, setThreshold] = useState(0.5);
  const [emotion, setEmotion] = useState<EmotionPrediction | null>(null);
  const [scores, setScores] = useState<Record<EmotionLabel, number>>({
    happy: 0, sad: 0, neutral: 0, angry: 0,
  });
  const [tts, setTts] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    let active = true;
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        if (active) setModelsReady(true);
      } catch {
        if (active) setStatus('CV model download blocked—use preset scenarios.');
      }
    };
    loadModels();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!cameraOn || !modelsReady) return;
    const timer = setInterval(async () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || video.readyState !== 4) return;

      const displaySize = { width: video.clientWidth || 320, height: video.clientHeight || 240 };
      faceapi.matchDimensions(canvas, displaySize);
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);

      const result = await faceapi
        .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (!result) {
        setStatus('No face detected');
        setEmotion(null);
        return;
      }

      const exp = result.expressions as Record<string, number>;
      const nextScores: Record<EmotionLabel, number> = {
        happy: exp.happy || 0,
        sad: exp.sad || 0,
        neutral: exp.neutral || 0,
        angry: exp.angry || 0,
      };
      setScores(nextScores);

      const ranked = ALLOWED.map((label) => ({ label, confidence: nextScores[label] })).sort(
        (a, b) => b.confidence - a.confidence
      );
      const top = ranked[0];
      const topPred = { label: top.label, confidence: Number(top.confidence.toFixed(2)) };
      setEmotion(topPred);
      setStatus(`Live CV · ${topPred.label.toUpperCase()} (${(topPred.confidence * 100).toFixed(0)}%)`);

      if (ctx) {
        const resized = faceapi.resizeResults(result, displaySize);
        const { x, y, width, height } = resized.detection.box;
        const accepted = topPred.confidence >= threshold;
        ctx.strokeStyle = accepted ? '#FF4419' : '#A6A29B';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, height);

        const tag = `${topPred.label.toUpperCase()} ${topPred.confidence.toFixed(2)}`;
        ctx.font = '11px JetBrains Mono, monospace';
        const tw = ctx.measureText(tag).width + 12;
        ctx.fillStyle = accepted ? '#FF4419' : '#18181C';
        ctx.fillRect(x, Math.max(0, y - 20), tw, 18);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(tag, x + 6, Math.max(12, y - 7));
      }
    }, 350);
    return () => clearInterval(timer);
  }, [cameraOn, modelsReady, threshold]);

  const toggleCamera = async () => {
    if (cameraOn) {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      setCameraOn(false);
      setEmotion(null);
      setScores({ happy: 0, sad: 0, neutral: 0, angry: 0 });
      setStatus('Camera off (Text-Only Mode)');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
      setStatus(modelsReady ? 'Scanning face…' : 'Loading CV models…');
    } catch {
      setStatus('Camera permission denied. Text-only mode active.');
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  };

  const send = (textOverride?: string, emoOverride?: EmotionPrediction | null) => {
    const text = (textOverride ?? input).trim();
    if (!text) return;
    const activeEmo = emoOverride !== undefined ? emoOverride : emotion;
    const accepted = !!(activeEmo && activeEmo.confidence >= threshold);
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const reply = generateReply(text, activeEmo, accepted);

    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, role: 'user', content: text, timestamp: now },
      { id: `${Date.now()}-a`, role: 'assistant', content: reply, timestamp: now, emotion: activeEmo, accepted },
    ]);
    setInput('');
    if (tts) speak(reply);
  };

  return (
    <div className="flex h-screen flex-col bg-[var(--bg)] text-[var(--ink)] lg:flex-row">
      <aside className="flex shrink-0 flex-col justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] p-5 lg:w-60 lg:border-r lg:border-b-0">
        <div>
          <span className="font-serif-display text-2xl">EmoSense<span className="text-[var(--accent)]">.</span></span>
          <p className="mt-1 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">Live Demo</p>

          <button
            onClick={onBack}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] py-2 text-[12px] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            <ArrowLeft size={13} /> Back
          </button>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] py-2 text-[12px] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Trash2 size={13} /> Clear Chat
        </button>
      </aside>

      <main className="flex flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-[var(--border)] px-6 py-3.5 text-[12px]">
          <span className="font-mono-tech text-[11px] text-[var(--ink-secondary)]">{status}</span>
          <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono-tech text-[10px] uppercase text-[var(--accent)]">
            Happy · Sad · Neutral · Angry
          </span>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
          {messages.map((m) => (
            <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-2xl rounded-2xl px-5 py-3.5 text-[14px] leading-relaxed ${m.role === 'user' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'border border-[var(--border)] bg-[var(--bg-elevated)]'}`}>
                <p>{m.content}</p>
                {m.role === 'assistant' && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-2 text-[11px] text-[var(--ink-muted)]">
                    <button onClick={() => speak(m.content)} className="inline-flex items-center gap-1 hover:text-[var(--ink)]"><Volume2 size={12} /> Speak</button>
                    <button onClick={() => window.speechSynthesis?.cancel()} className="inline-flex items-center gap-1 hover:text-[var(--ink)]"><Square size={10} /> Stop</button>
                    {m.emotion && (
                      <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                        {m.emotion.label} ({m.emotion.confidence.toFixed(2)}) · {m.accepted ? 'ACCEPTED' : 'IGNORED'}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--border)] p-4">
          <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Type a message to test emotion-aware replies…"
              className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-[var(--ink-muted)]"
            />
            <button onClick={() => setTts(!tts)} className={`rounded-full p-2 ${tts ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`} title="Auto TTS">
              <Volume2 size={16} />
            </button>
            <button onClick={() => send()} className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-white">
              <Send size={15} />
            </button>
          </div>
        </div>
      </main>

      <aside className="shrink-0 overflow-y-auto border-t border-[var(--border)] bg-[var(--bg-elevated)] p-5 lg:w-80 lg:border-l lg:border-t-0">
        <button onClick={toggleCamera} className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] py-2.5 text-[12px] font-medium text-[var(--bg)]">
          {cameraOn ? <CameraOff size={15} /> : <Camera size={15} />}
          {cameraOn ? 'Disable Camera' : 'Enable Live Webcam CV'}
        </button>

        <div className={`relative mt-3 overflow-hidden rounded-xl border border-[var(--border)] bg-black ${cameraOn ? 'block' : 'hidden'}`}>
          <video ref={videoRef} autoPlay muted playsInline className="block w-full" />
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
        </div>

        <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
          <p className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">Realtime Probabilities</p>
          <div className="mt-3 space-y-2.5">
            {ALLOWED.map((label) => {
              const val = scores[label] || 0;
              const isTop = emotion?.label === label && val > 0;
              return (
                <div key={label}>
                  <div className="flex justify-between font-mono-tech text-[11px]">
                    <span className={`capitalize ${isTop ? 'text-[var(--accent)] font-medium' : 'text-[var(--ink-secondary)]'}`}>{label}</span>
                    <span>{(val * 100).toFixed(0)}%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[var(--bg-surface)]">
                    <div
                      className={`h-full rounded-full transition-all duration-200 ${isTop ? 'bg-[var(--accent)]' : 'bg-[var(--ink-muted)]/50'}`}
                      style={{ width: `${Math.min(100, val * 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          {emotion && (
            <p className="mt-3 border-t border-[var(--border)] pt-2 font-mono-tech text-[10px] text-[var(--ink-secondary)]">
              Gate τ={threshold.toFixed(2)}: <span className="text-[var(--accent)]">{emotion.confidence >= threshold ? 'ACCEPTED' : 'IGNORED'}</span>
            </p>
          )}
        </div>

        <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
          <div className="flex justify-between font-mono-tech text-[11px]">
            <span>Confidence Gate τ</span><span className="text-[var(--accent)]">{threshold.toFixed(2)}</span>
          </div>
          <input type="range" min={0.4} max={0.9} step={0.01} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="mt-2 w-full accent-[#FF4419]" />
        </div>

        <div className="mt-5 space-y-2">
          <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Quick Test Scenarios</p>
          {DEMO_SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setEmotion(s.emotion);
                setScores({ happy: 0, sad: 0, neutral: 0, angry: 0, [s.emotion.label]: s.emotion.confidence });
                send(s.message, s.emotion);
              }}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-left transition-colors hover:border-[var(--accent)]"
            >
              <p className="font-mono-tech text-[9px] uppercase text-[var(--accent)]">{s.tag}</p>
              <p className="mt-0.5 text-[12px] font-medium">{s.title}</p>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
