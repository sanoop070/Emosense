import { useEffect, useState } from 'react';
import { AppView, AuthMode, ThemeMode, UserSession } from './types';
import { ThemeToggle } from './components/layout/ThemeToggle';
import { LandingPage } from './components/landing/LandingPage';
import { AuthPage } from './components/auth/AuthPage';
import { HubPage } from './components/hub/HubPage';
import { AboutProjectPage } from './components/about/AboutProjectPage';
import { DemoWorkspace } from './components/workspace/DemoWorkspace';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [view, setView] = useState<AppView>('landing');
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const navigate = (nextView: AppView, nextMode?: AuthMode) => {
    if (nextMode) setAuthMode(nextMode);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    navigate('landing');
  };

  return (
    <>
      <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      {view === 'landing' && <LandingPage onNavigate={navigate} />}
      {view === 'auth' && (
        <AuthPage
          initialMode={authMode}
          onBack={() => navigate('landing')}
          onAuthenticated={(u) => {
            setUser(u);
            navigate('hub');
          }}
          onDemo={() => navigate('demo')}
        />
      )}
      {view === 'hub' && (
        <HubPage user={user} onNavigate={navigate} onLogout={handleLogout} />
      )}
      {view === 'about' && (
        <AboutProjectPage
          onBack={() => navigate(user ? 'hub' : 'landing')}
          onOpenDemo={() => navigate('demo')}
        />
      )}
      {view === 'demo' && (
        <DemoWorkspace onBack={() => navigate(user ? 'hub' : 'landing')} />
      )}
    </>
  );
}
