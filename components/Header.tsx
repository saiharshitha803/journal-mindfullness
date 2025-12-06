import React from 'react';
import Logo from './Logo';
import type { User } from '../types';

type View = 'journal' | 'dashboard' | 'chat' | 'mindfulness' | 'settings';

interface HeaderProps {
  activeView: View;
  setView: (view: View) => void;
  user: User | null;
  onLogout: () => void;
}

const NavItem: React.FC<{
  label: string;
  viewName: View;
  activeView: View;
  setView: (view: View) => void;
  icon: React.ReactNode;
}> = ({ label, viewName, activeView, setView, icon }) => {
  const isActive = activeView === viewName;
  return (
    <button
      onClick={() => setView(viewName)}
      className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-primary-500 text-white'
          : 'text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700'
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ activeView, setView, user, onLogout }) => {
  const icons = {
    journal: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>,
    dashboard: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a1 1 0 000-2H4a1 1 0 000 2zM4 7h12a1 1 0 100-2H4a1 1 0 100 2zM4 10h3a1 1 0 100-2H4a1 1 0 100 2zM4 13h12a1 1 0 100-2H4a1 1 0 100 2zM4 16h3a1 1 0 100-2H4a1 1 0 100 2zM13 4h3a1 1 0 100-2h-3a1 1 0 100 2zM13 10h3a1 1 0 100-2h-3a1 1 0 100 2zM13 16h3a1 1 0 100-2h-3a1 1 0 100 2z" /></svg>,
    chat: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.083-3.083A7.002 7.002 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM4.832 14.168L5.92 11.083A5.99 5.99 0 004 10c0-2.761 2.686-5 6-5s6 2.239 6 5-2.686 5-6 5a6.98 6.98 0 00-2.92-.668L4.832 14.168z" clipRule="evenodd" /></svg>,
    mindfulness: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 011-1h.5a1.5 1.5 0 000-3H6a1 1 0 01-1-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" /></svg>,
    settings: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.532 1.532 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.532 1.532 0 01-.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg>
  };

  return (
    <header className="sticky top-0 z-10 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary-600 dark:text-primary-400" />
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Mindful Journal</h1>
          </div>
          <div className="flex items-center gap-4">
            <nav className="flex items-center space-x-1 sm:space-x-2">
              <NavItem label="Journal" viewName="journal" {...{ activeView, setView, icon: icons.journal }} />
              <NavItem label="Dashboard" viewName="dashboard" {...{ activeView, setView, icon: icons.dashboard }} />
              <NavItem label="Chat" viewName="chat" {...{ activeView, setView, icon: icons.chat }} />
              <NavItem label="Mindfulness" viewName="mindfulness" {...{ activeView, setView, icon: icons.mindfulness }} />
              <NavItem label="Settings" viewName="settings" {...{ activeView, setView, icon: icons.settings }} />
            </nav>
             <div className="flex items-center gap-3">
                <span className="hidden lg:inline text-sm text-slate-600 dark:text-slate-400">Hi, {user?.username}</span>
                 <button onClick={onLogout} className="p-2 rounded-full text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700 transition-colors" aria-label="Logout">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
                    </svg>
                 </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
