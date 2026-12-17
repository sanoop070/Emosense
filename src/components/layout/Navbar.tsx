import { AppView, AuthMode } from '../../types';

export function Navbar({ onNavigate }: { onNavigate: (v: AppView, m?: AuthMode) => void }) {
  return (
    <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center gap-4 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 py-2 shadow-[var(--shadow)] backdrop-blur-md">
        <a href="#home" className="flex items-center gap-2 pr-2 font-serif-display text-xl tracking-tight text-[var(--ink)]">
          EmoSense<span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
        </a>
        <div className="hidden lg:flex items-center gap-5 border-l border-[var(--border)] pl-4 text-[12px] text-[var(--ink-secondary)]">
          <a href="#about" className="hover:text-[var(--ink)]">About</a>
          <a href="#features" className="hover:text-[var(--ink)]">Features</a>
          <a href="#how-it-works" className="hover:text-[var(--ink)]">How It Works</a>
          <a href="#technology" className="hover:text-[var(--ink)]">Technology</a>
          <a href="#faq" className="hover:text-[var(--ink)]">FAQ</a>
        </div>
        <div className="flex items-center gap-2 pl-2 lg:border-l lg:border-[var(--border)]">
          <button onClick={() => onNavigate('auth', 'signin')} className="px-3 py-1.5 text-[12px] text-[var(--ink-secondary)] hover:text-[var(--ink)]">
            Login
          </button>
          <button onClick={() => onNavigate('demo')} className="flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-1.5 text-[12px] font-medium text-[var(--bg)] transition-transform hover:scale-[1.03]">
            Live Demo <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </button>
        </div>
      </nav>
    </header>
  );
}
