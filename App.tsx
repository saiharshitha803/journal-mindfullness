import React, { useState, useMemo, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Journal from './components/Journal';
import Dashboard from './components/Dashboard';
import Chatbot from './components/Chatbot';
import Mindfulness from './components/Mindfulness';
import Settings from './components/Settings';
import Auth from './components/Auth';
import LandingPage from './components/LandingPage';
import { useJournal } from './hooks/useJournal';
import { useTheme } from './hooks/useTheme';
import type { JournalEntry, Mood, User } from './types';

type View = 'journal' | 'dashboard' | 'chat' | 'mindfulness' | 'settings';

const App: React.FC = () => {
  const [view, setView] = useState<View>('journal');
  const [user, setUser] = useState<User | null>(null);
  const [authAction, setAuthAction] = useState<'login' | 'register' | null>(null);
  const { theme, setTheme, themeClass } = useTheme();
  const {
    entries,
    addEntry,
    deleteEntry,
    deleteAllEntries,
    journalStreak,
  } = useJournal(user?.email); // Pass user email to scope journal entries

  // Check for active session on component mount
  useEffect(() => {
    try {
      const savedUser = sessionStorage.getItem('mindfulUser');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
        console.error("Failed to parse user from sessionStorage", error);
        sessionStorage.removeItem('mindfulUser');
    }
  }, []);

  const handleAuthSuccess = useCallback((loggedInUser: User) => {
    setUser(loggedInUser);
    sessionStorage.setItem('mindfulUser', JSON.stringify(loggedInUser));
    setView('journal');
    setAuthAction(null);
  }, []);
  
  const handleLogout = useCallback(() => {
    setUser(null);
    setAuthAction(null);
    sessionStorage.removeItem('mindfulUser');
  }, []);

  const latestMood = useMemo<Mood | undefined>(() => {
    if (entries.length > 0) {
      return [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].mood;
    }
    return undefined;
  }, [entries]);

  const renderView = useCallback(() => {
    switch (view) {
      case 'journal':
        return <Journal user={user!} addEntry={addEntry} entries={entries} deleteEntry={deleteEntry} />;
      case 'dashboard':
        return <Dashboard entries={entries} journalStreak={journalStreak} />;
      case 'chat':
        return <Chatbot latestMood={latestMood} />;
      case 'mindfulness':
        return <Mindfulness />;
      case 'settings':
        return <Settings theme={theme} setTheme={setTheme} entries={entries} deleteAllEntries={deleteAllEntries} />;
      default:
        return <Journal user={user!} addEntry={addEntry} entries={entries} deleteEntry={deleteEntry} />;
    }
  }, [view, user, addEntry, entries, deleteEntry, journalStreak, latestMood, theme, setTheme, deleteAllEntries]);

  if (!user) {
    return (
      <div className={`min-h-screen font-sans transition-colors duration-300 ${themeClass}`}>
         <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 min-h-screen">
            {authAction ? (
                <div className="flex items-center justify-center min-h-screen p-4">
                    <Auth 
                        onAuthSuccess={handleAuthSuccess} 
                        initialView={authAction}
                        onBack={() => setAuthAction(null)}
                    />
                </div>
            ) : (
                <LandingPage 
                    onLogin={() => setAuthAction('login')}
                    onRegister={() => setAuthAction('register')}
                />
            )}
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${themeClass}`}>
      <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 min-h-screen">
        <Header activeView={view} setView={setView} user={user} onLogout={handleLogout} />
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;