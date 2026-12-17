import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AppView, AuthMode } from '../../types';

export function LandingPage({ onNavigate }: { onNavigate: (v: AppView, m?: AuthMode) => void }) {
  return (
    <div className="editorial-grid relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--bg)] px-6 text-[var(--ink)]">
      <div className="fixed top-5 right-6 z-40 font-serif-display text-xl tracking-tight text-[var(--ink)]">
        EmoSense<span className="text-[var(--accent)]">.</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-4xl text-center"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-secondary)]"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
          Emotion-Aware AI Support
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-display mt-8 text-[clamp(3.8rem,11vw,8.5rem)] leading-[0.9] tracking-[-0.02em]"
        >
          EmoSense<span className="text-[var(--accent)]">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.42 }}
          className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]"
        >
          Feel understood, <span className="font-serif-display italic text-xl text-[var(--accent)]">every word.</span>
          <br />
          Multimodal conversations powered by optional facial expression context.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => onNavigate('auth', 'signin')}
            className="group flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-3.5 text-[13px] font-medium text-[var(--bg)] transition-transform hover:scale-[1.03]"
          >
            Login to Continue
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => onNavigate('auth', 'signup')}
            className="rounded-full border border-[var(--border-strong)] px-7 py-3.5 text-[13px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            Create Account
          </button>
          <button
            onClick={() => onNavigate('demo')}
            className="flex items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-6 py-3.5 text-[13px] font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            <Sparkles size={14} /> Live Demo
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.8 }}
        className="fixed bottom-6 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--ink-muted)]"
      >
        ResNet-18 · OpenCV · Google Gemini · Live CV Demo
      </motion.div>
    </div>
  );
}
