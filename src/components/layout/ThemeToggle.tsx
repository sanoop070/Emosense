import { Moon, Sun } from 'lucide-react';
import { ThemeMode } from '../../types';

export function ThemeToggle({ theme, onToggle }: { theme: ThemeMode; onToggle: () => void }) {
  const isDark = theme === 'dark';
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className="fixed top-5 left-5 z-50 flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-3 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink)] backdrop-blur-md transition-all hover:border-[var(--accent)]"
    >
      <span className="relative flex h-5 w-9 items-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] p-0.5">
        <span className={`flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] text-white transition-transform duration-300 ${isDark ? 'translate-x-0' : 'translate-x-4'}`}>
          {isDark ? <Moon size={10} /> : <Sun size={10} />}
        </span>
      </span>
      <span className="hidden sm:inline">{isDark ? 'Dark' : 'Light'}</span>
    </button>
  );
}
