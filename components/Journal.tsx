import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import type { JournalEntry, Mood, Habit, User } from '../types';
import { MOODS, INITIAL_HABITS } from '../constants';
import { getJournalPrompt, getMotivationalQuote } from '../services/geminiService';

interface MoodSelectorProps {
  selectedMood: Mood | null;
  onSelectMood: (mood: Mood) => void;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedMood, onSelectMood }) => (
  <div className="flex justify-around items-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
    {(Object.keys(MOODS) as Mood[]).map((mood) => (
      <button
        key={mood}
        onClick={() => onSelectMood(mood)}
        className={`text-4xl transition-transform duration-200 transform hover:scale-125 ${selectedMood === mood ? 'scale-125' : 'grayscale opacity-60'}`}
        aria-label={`Select mood: ${mood}`}
      >
        {MOODS[mood].emoji}
      </button>
    ))}
  </div>
);

interface HabitTrackerProps {
    habits: Habit[];
    onToggleHabit: (id: string) => void;
}

const HabitTracker: React.FC<HabitTrackerProps> = ({ habits, onToggleHabit }) => (
    <div className="space-y-2">
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Daily Habits</h3>
        {habits.map(habit => (
            <label key={habit.id} className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg shadow cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700">
                <input
                    type="checkbox"
                    checked={habit.completed}
                    onChange={() => onToggleHabit(habit.id)}
                    className="h-5 w-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <span>{habit.label}</span>
            </label>
        ))}
    </div>
);


const JournalEditor: React.FC<{ addEntry: (entry: JournalEntry) => void; user: User; }> = ({ addEntry, user }) => {
  const [mood, setMood] = useState<Mood | null>(null);
  const [content, setContent] = useState('');
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoadingPrompt, setIsLoadingPrompt] = useState(false);
  const [quote, setQuote] = useState<string>('');
  const [isLoadingQuote, setIsLoadingQuote] = useState(false);

  const handleFetchPrompt = useCallback(async () => {
    setIsLoadingPrompt(true);
    const newPrompt = await getJournalPrompt();
    setPrompt(newPrompt);
    setIsLoadingPrompt(false);
  }, []);

  const handleFetchQuote = useCallback(async (selectedMood: Mood) => {
    setIsLoadingQuote(true);
    const newQuote = await getMotivationalQuote(selectedMood);
    setQuote(newQuote);
    setIsLoadingQuote(false);
  }, []);

  const handleMoodSelect = useCallback((selectedMood: Mood) => {
    setMood(selectedMood);
    handleFetchQuote(selectedMood);
  }, [handleFetchQuote]);
  
  const handleToggleHabit = (id: string) => {
    setHabits(prevHabits => prevHabits.map(h => h.id === id ? {...h, completed: !h.completed } : h));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood || !content) {
      alert('Please select a mood and write something.');
      return;
    }
    const newEntry: JournalEntry = {
      id: new Date().toISOString(),
      date: new Date().toISOString(),
      mood,
      content,
      habits,
      prompt: prompt || undefined,
    };
    addEntry(newEntry);
    setMood(null);
    setContent('');
    setHabits(INITIAL_HABITS);
    setPrompt('');
    setQuote('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold font-serif text-slate-800 dark:text-slate-100">How are you feeling today, {user.username}?</h2>
        {quote && !isLoadingQuote && <p className="text-slate-600 dark:text-slate-400 mt-2 italic">"{quote}"</p>}
        {isLoadingQuote && <p className="text-slate-500 mt-2">Generating a thought for you...</p>}
      </div>
      
      <MoodSelector selectedMood={mood} onSelectMood={handleMoodSelect} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
            <div>
                {prompt && <p className="mb-2 text-lg font-serif text-slate-700 dark:text-slate-300">{prompt}</p>}
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write about your day..."
                    rows={10}
                    className="w-full p-4 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                />
            </div>
             <div className="flex items-center">
                <button
                    type="button"
                    onClick={handleFetchPrompt}
                    disabled={isLoadingPrompt}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg shadow hover:bg-primary-600 disabled:bg-slate-400 transition"
                >
                    {isLoadingPrompt ? 'Getting prompt...' : '✨ Inspire Me'}
                </button>
            </div>
        </div>
        <div className="space-y-6">
            <HabitTracker habits={habits} onToggleHabit={handleToggleHabit} />
        </div>
      </div>

      <button
        type="submit"
        disabled={!mood || !content}
        className="w-full py-3 bg-primary-600 text-white font-bold rounded-lg shadow-lg hover:bg-primary-700 disabled:bg-primary-300 dark:disabled:bg-primary-800 disabled:cursor-not-allowed transition-all duration-200 transform hover:-translate-y-0.5"
      >
        Save Entry
      </button>
    </form>
  );
};

const JournalEntryCard: React.FC<{ entry: JournalEntry; deleteEntry: (id: string) => void }> = ({ entry, deleteEntry }) => (
  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 space-y-4 relative overflow-hidden border border-slate-200 dark:border-slate-700">
     <span className={`absolute top-4 right-4 text-4xl`}>{MOODS[entry.mood].emoji}</span>
     <h3 className="text-xl font-bold font-serif">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
     {entry.prompt && <p className="text-sm italic text-slate-500 dark:text-slate-400">Prompt: {entry.prompt}</p>}
     <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-serif">{entry.content}</p>
     <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
         <h4 className="font-semibold mb-2">Completed Habits:</h4>
         <div className="flex flex-wrap gap-2">
            {entry.habits.filter(h => h.completed).length > 0 ? entry.habits.filter(h => h.completed).map(habit => (
                <span key={habit.id} className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">{habit.label}</span>
            )) : <p className="text-sm text-slate-500">None today.</p>}
         </div>
     </div>
      <button onClick={() => deleteEntry(entry.id)} className="absolute bottom-4 right-4 text-slate-400 hover:text-red-500 transition" aria-label="Delete entry">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
      </button>
  </div>
);


const Journal: React.FC<{
  addEntry: (entry: JournalEntry) => void;
  entries: JournalEntry[];
  deleteEntry: (id: string) => void;
  user: User;
}> = ({ addEntry, entries, deleteEntry, user }) => {
    
    const topOfPageRef = useRef<HTMLDivElement>(null);

    const hasTodayEntry = useMemo(() => {
        const today = new Date().toDateString();
        return entries.some(entry => new Date(entry.date).toDateString() === today);
    }, [entries]);

    const [isEditorOpen, setIsEditorOpen] = useState(!hasTodayEntry);

    useEffect(() => {
        if (!hasTodayEntry) {
            setIsEditorOpen(true);
        }
    }, [hasTodayEntry]);

    const handleAddEntry = useCallback((entry: JournalEntry) => {
        addEntry(entry);
        setIsEditorOpen(false);
        setTimeout(() => {
            topOfPageRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }, [addEntry]);

  return (
    <div className="space-y-8" ref={topOfPageRef}>
      {isEditorOpen ? (
          <JournalEditor addEntry={handleAddEntry} user={user} />
      ) : (
          hasTodayEntry && (
            <div className="text-center p-6 bg-green-100 dark:bg-green-900/50 rounded-lg">
                <h2 className="text-2xl font-bold text-green-800 dark:text-green-200">Great job journaling today!</h2>
                <p className="text-green-700 dark:text-green-300 mt-1">Consistency is key to mindfulness. Feel free to add another entry.</p>
                <button
                    onClick={() => setIsEditorOpen(true)}
                    className="mt-4 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow hover:bg-green-700 transition"
                >
                    Write Another Entry
                </button>
            </div>
          )
      )}

      <div className="space-y-6">
        <h2 className="text-3xl font-bold font-serif text-slate-800 dark:text-slate-100 border-b-2 border-primary-500/50 pb-2">Past Entries</h2>
        {entries.length > 0 ? (
          entries.map(entry => <JournalEntryCard key={entry.id} entry={entry} deleteEntry={deleteEntry} />)
        ) : (
          <div className="text-center py-10">
            <p className="text-slate-500 dark:text-slate-400">Your journal is empty. Write your first entry above!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Journal;