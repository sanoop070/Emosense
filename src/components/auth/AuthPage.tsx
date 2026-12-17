import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Sparkles } from 'lucide-react';
import { AppView, AuthMode, UserSession } from '../../types';

export function AuthPage({
  initialMode,
  onBack,
  onAuthenticated,
  onDemo,
}: {
  initialMode: AuthMode;
  onBack: () => void;
  onAuthenticated: (u: UserSession) => void;
  onDemo: () => void;
}) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPw, setShowPw] = useState(false);
  const [fullName, setFullName] = useState('');
  const [userId, setUserId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) return setError('Enter a valid email address.');
    if (!password) return setError('Enter your password.');
    if (mode === 'signup' && (!fullName.trim() || !userId.trim())) {
      return setError('Full Name and User ID are required.');
    }
    onAuthenticated({
      fullName: fullName || email.split('@')[0],
      userId: userId || email.split('@')[0],
      email,
    });
  };

  return (
    <div className="editorial-grid flex min-h-screen items-center justify-center bg-[var(--bg)] px-6 py-24">
      <div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8 shadow-[var(--shadow)]">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-[12px] text-[var(--ink-secondary)] hover:text-[var(--ink)]">
          <ArrowLeft size={14} /> Back to EmoSense
        </button>
        <h1 className="font-serif-display mt-6 text-4xl">
          {mode === 'signin' ? 'Welcome back' : 'Create account'}<span className="text-[var(--accent)]">.</span>
        </h1>
        <div className="mt-5 flex rounded-full border border-[var(--border)] bg-[var(--bg)] p-1">
          <button type="button" onClick={() => setMode('signin')} className={`flex-1 rounded-full py-2 text-[12px] ${mode === 'signin' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-secondary)]'}`}>Sign In</button>
          <button type="button" onClick={() => setMode('signup')} className={`flex-1 rounded-full py-2 text-[12px] ${mode === 'signup' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-secondary)]'}`}>Create Account</button>
        </div>
        {error && <p className="mt-4 rounded-xl bg-red-500/10 px-3 py-2 text-[12px] text-red-400">{error}</p>}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          {mode === 'signup' && (
            <>
              <input placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[13px] outline-none focus:border-[var(--accent)]" />
              <input placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[13px] outline-none focus:border-[var(--accent)]" />
            </>
          )}
          <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[13px] outline-none focus:border-[var(--accent)]" />
          <div className="relative">
            <input type={showPw ? 'text' : 'password'} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 pr-10 text-[13px] outline-none focus:border-[var(--accent)]" />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]">
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <button type="submit" className="w-full rounded-full bg-[var(--ink)] py-3 text-[13px] font-medium text-[var(--bg)]">
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        <button onClick={onDemo} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] py-2.5 text-[12px] font-medium text-[var(--accent)]">
          <Sparkles size={14} /> Jump Straight to Live CV Demo
        </button>
      </div>
    </div>
  );
}
