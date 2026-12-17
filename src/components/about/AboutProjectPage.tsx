import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Minus, Plus, Sparkles } from 'lucide-react';
import { CORE_FEATURES, FAQS, TECH_STACK, WORKFLOW_STEPS } from '../../data/content';

export function AboutProjectPage({
  onBack,
  onOpenDemo,
}: {
  onBack: () => void;
  onOpenDemo: () => void;
}) {
  const [openFeature, setOpenFeature] = useState('01');
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-glass)] px-6 py-4 backdrop-blur-md">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-1.5 text-[12px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
        >
          <ArrowLeft size={14} /> Back to Hub
        </button>
        <div className="hidden md:flex items-center gap-5 text-[12px] text-[var(--ink-secondary)]">
          <a href="#about" className="hover:text-[var(--ink)]">About</a>
          <a href="#features" className="hover:text-[var(--ink)]">Features</a>
          <a href="#how-it-works" className="hover:text-[var(--ink)]">How It Works</a>
          <a href="#technology" className="hover:text-[var(--ink)]">Technology</a>
          <a href="#faq" className="hover:text-[var(--ink)]">FAQ</a>
        </div>
        <button
          onClick={onOpenDemo}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-1.5 text-[12px] font-medium text-white"
        >
          <Sparkles size={13} /> Open Chat
        </button>
      </header>

      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">(01) About EmoSense</p>
          <h1 className="font-serif-display mt-5 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.06]">
            Traditional chatbots only read words. EmoSense pairs text with optional facial expression context so replies feel grounded and human.
          </h1>
          <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-[var(--ink-secondary)]">
            Built for everyday emotional support and academic demonstration. EmoSense is <strong className="text-[var(--ink)]">not a medical diagnostic system</strong> and does not replace professional mental-health care.
          </p>
        </div>
      </section>

      <section id="features" className="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">(02) Core Features</p>
            <h2 className="font-serif-display mt-4 text-4xl sm:text-5xl">Support that listens beyond text.</h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {CORE_FEATURES.map((f) => {
              const open = openFeature === f.index;
              return (
                <button key={f.index} onClick={() => setOpenFeature(open ? '' : f.index)} className="w-full py-6 text-left">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-5">
                      <span className="font-mono-tech mt-1 text-[12px] text-[var(--accent)]">{f.index}</span>
                      <div>
                        <h3 className="text-[17px] font-medium">{f.title}</h3>
                        <p className="mt-1 text-[13px] text-[var(--ink-secondary)]">{f.summary}</p>
                      </div>
                    </div>
                    <span className="text-[var(--ink-muted)]">{open ? <Minus size={16} /> : <Plus size={16} />}</span>
                  </div>
                  <AnimatePresence>
                    {open && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-10 pt-3 text-[13px] text-[var(--ink-secondary)]">
                        {f.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-t border-[var(--border)] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">(03) How It Works</p>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-1">
              {WORKFLOW_STEPS.map((s, idx) => (
                <button key={s.step} onClick={() => setActiveStep(idx)} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[13px] ${activeStep === idx ? 'bg-[var(--bg-surface)] text-[var(--ink)] font-medium' : 'text-[var(--ink-muted)]'}`}>
                  <span className={`h-2 w-2 rounded-[2px] ${activeStep === idx ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'}`} />
                  <span className="font-mono-tech text-[11px]">{s.step}</span>
                  <span>{s.title}</span>
                </button>
              ))}
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-10">
              <div className="font-mono-tech flex justify-between text-[11px] text-[var(--ink-muted)]">
                <span>STEP</span><span className="text-[var(--accent)]">{WORKFLOW_STEPS[activeStep].step} / 09</span>
              </div>
              <div className="my-10">
                <h3 className="font-serif-display text-4xl sm:text-5xl">{WORKFLOW_STEPS[activeStep].title}</h3>
                <p className="mt-4 text-[15px] text-[var(--ink-secondary)]">{WORKFLOW_STEPS[activeStep].desc}</p>
              </div>
              <div className="h-1 w-full rounded-full bg-[var(--bg-surface)]">
                <div className="h-full rounded-full bg-[var(--accent)] transition-all" style={{ width: `${((activeStep + 1) / 9) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="technology" className="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">(04) Technology</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((t) => (
              <div key={t.name} className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
                <span className="font-mono-tech text-[10px] uppercase text-[var(--accent)]">{t.role}</span>
                <h3 className="mt-2 text-[18px] font-medium">{t.name}</h3>
                <p className="mt-2 text-[13px] text-[var(--ink-secondary)]">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-[var(--border)] px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">(05) FAQ</p>
          <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {FAQS.map((item, idx) => (
              <button key={idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full py-5 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-medium">{item.q}</span>
                  <span>{openFaq === idx ? <Minus size={15} /> : <Plus size={15} />}</span>
                </div>
                {openFaq === idx && <p className="pt-3 text-[13px] text-[var(--ink-secondary)]">{item.a}</p>}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
