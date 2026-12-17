import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Cpu, LogOut, Sparkles, User } from 'lucide-react';
import { AppView, UserSession } from '../../types';

interface Props {
  user: UserSession | null;
  onNavigate: (v: AppView) => void;
  onLogout: () => void;
}

export function HubPage({ user, onNavigate, onLogout }: Props) {
  const displayName = user?.fullName || 'Guest User';
  const displayHandle = user ? `@${user.userId}` : '@guest';

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)] lg:flex-row">
      {/* Left Sidebar with User Profile + Logout */}
      <aside className="flex shrink-0 flex-col justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] p-6 lg:w-64 lg:border-r lg:border-b-0">
        <div>
          <span className="font-serif-display text-2xl">
            EmoSense<span className="text-[var(--accent)]">.</span>
          </span>
          <p className="mt-1 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
            Main Workspace
          </p>
        </div>

        <div className="mt-8 border-t border-[var(--border)] pt-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              <User size={16} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-[var(--ink)]">{displayName}</p>
              <p className="truncate font-mono-tech text-[10px] text-[var(--ink-muted)]">{displayHandle}</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] py-2 text-[12px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Hub Area */}
      <main className="editorial-grid flex flex-1 flex-col justify-center px-6 py-16 sm:px-12">
        <div className="mx-auto w-full max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Welcome back, {displayName}
            </span>
            <h1 className="font-serif-display mt-3 text-4xl sm:text-6xl">
              Choose your <span className="italic text-[var(--accent)]">workspace.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-[var(--ink-secondary)]">
              Launch the main backend chatbot once integrated, try the instant browser CV demo right now, or learn how EmoSense works.
            </p>
          </motion.div>

          {/* Top Row: Main Backend + Live Demo */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {/* Block 1: Main Backend */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-8 text-left opacity-90"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--bg-surface)] text-[var(--ink)]">
                  <Cpu size={20} />
                </div>
                <span className="mt-6 inline-block rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Not Yet Integrated
                </span>
                <h2 className="font-serif-display mt-3 text-3xl text-[var(--ink)]">
                  Main Backend Chat
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  Full ResNet-18 (FER2013) + FastAPI + Google Gemini pipeline. Ready to connect your local backend endpoint here.
                </p>
              </div>
              <div className="mt-8 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Awaiting Backend Connection
              </div>
            </motion.div>

            {/* Block 2: Live Demo */}
            <motion.button
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              onClick={() => onNavigate('demo')}
              className="group flex flex-col justify-between rounded-3xl border border-[var(--accent)]/40 bg-[var(--bg-elevated)] p-8 text-left transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow)]"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Sparkles size={20} />
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  Ready Now · No Login Needed
                </span>
                <h2 className="font-serif-display mt-2 text-3xl text-[var(--ink)]">
                  Live Demo
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  Test real-time browser computer vision for Happy, Sad, Neutral &amp; Angry with live confidence gating and chat replies.
                </p>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium text-[var(--accent)]">
                Open Live Demo <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          </div>

          {/* Bottom Row: To Know More -> About */}
          <motion.button
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            onClick={() => onNavigate('about')}
            className="group mt-5 flex w-full flex-col items-start justify-between gap-4 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-8 py-6 text-left transition-all hover:border-[var(--ink)] hover:shadow-[var(--shadow)] sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-surface)] text-[var(--ink)]">
                <BookOpen size={20} />
              </div>
              <div>
                <h2 className="font-serif-display text-2xl text-[var(--ink)] sm:text-3xl">
                  To Know More
                </h2>
                <p className="mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                  About, Core Features, 9-Step How It Works, Technology Stack &amp; FAQ.
                </p>
              </div>
            </div>
            <div className="inline-flex shrink-0 items-center gap-2 text-[13px] font-medium text-[var(--ink)]">
              About EmoSense <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </div>
          </motion.button>
        </div>
      </main>
    </div>
  );
}
