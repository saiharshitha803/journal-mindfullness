import React from 'react';
import Logo from './Logo';

interface LandingPageProps {
  onLogin: () => void;
  onRegister: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin, onRegister }) => {
  return (
    <div className="flex flex-col min-h-screen bg-primary-50 dark:bg-primary-950 text-slate-800 dark:text-slate-200">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-primary-50/80 dark:bg-primary-950/80 backdrop-blur-lg">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Mindful Journal</h1>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={onLogin} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Login
              </button>
              <button onClick={onRegister} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg shadow hover:bg-primary-700 transition-colors">
                Sign Up
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="text-center py-24 sm:py-32 lg:py-40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif tracking-tight text-slate-900 dark:text-slate-50">
              Capture Your Thoughts, Cultivate Your Peace.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-400 italic">
              "Journaling is like whispering to one's self and listening at the same time."
            </p>
            <div className="mt-10">
              <button
                onClick={onRegister}
                className="px-8 py-4 bg-primary-600 text-white font-bold rounded-lg shadow-lg hover:bg-primary-700 transition-all duration-200 transform hover:-translate-y-1"
              >
                Get Started
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-primary-50 dark:bg-primary-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-xl font-bold font-serif text-slate-800 dark:text-slate-100">About Mindful Journal AI</h2>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                A personal sanctuary designed to help you navigate your inner world.
              </p>
            </div>
            <div className="mt-12 text-slate-700 dark:text-slate-300 text-left space-y-4 leading-relaxed text-sm">
              <p>
                Mindful Journal is a personal journaling application powered by compassionate AI to help you track your mood, gain insights from your thoughts, and cultivate a consistent mindfulness practice. It provides a safe space to explore your feelings and understand yourself better.
              </p>
              <p>
                With features like an empathetic AI chatbot named Sweety, detailed mood analytics, daily inspirational prompts, and guided mindfulness exercises, our goal is to empower you on your journey towards self-awareness and emotional well-being.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary-50 dark:bg-primary-950">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500 dark:text-slate-400">
            <p>&copy; {new Date().getFullYear()} Mindful Journal. All rights reserved.</p>
          </div>
      </footer>
    </div>
  );
};

export default LandingPage;