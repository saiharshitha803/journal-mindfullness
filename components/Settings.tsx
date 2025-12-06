import React from 'react';
import type { JournalEntry, Theme } from '../types';

interface SettingsProps {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    entries: JournalEntry[];
    deleteAllEntries: () => void;
}

const Settings: React.FC<SettingsProps> = ({ theme, setTheme, entries, deleteAllEntries }) => {
    
    const handleExport = () => {
        if(entries.length === 0) {
            alert("No entries to export.");
            return;
        }

        let content = "My Mindful Journal Entries\n\n";
        content += "==================================\n\n";
        
        [...entries].reverse().forEach(entry => {
            content += `Date: ${new Date(entry.date).toLocaleString()}\n`;
            content += `Mood: ${entry.mood}\n`;
            if (entry.prompt) content += `Prompt: ${entry.prompt}\n`;
            content += `\n${entry.content}\n\n`;
            
            const completedHabits = entry.habits.filter(h => h.completed).map(h => h.label).join(', ');
            if (completedHabits) {
                 content += `Completed Habits: ${completedHabits}\n`;
            }

            content += "==================================\n\n";
        });

        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `mindful-journal-export-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-serif text-slate-800 dark:text-slate-100">Settings</h2>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold mb-4">Appearance</h3>
                <div className="flex items-center space-x-4">
                    <p>Theme:</p>
                    <div className="flex gap-2">
                       <button onClick={() => setTheme('light')} className={`px-4 py-2 rounded-lg ${theme === 'light' ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Light</button>
                       <button onClick={() => setTheme('dark')} className={`px-4 py-2 rounded-lg ${theme === 'dark' ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Dark</button>
                       <button onClick={() => setTheme('nature')} className={`px-4 py-2 rounded-lg ${theme === 'nature' ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Nature</button>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold mb-4">Data Management</h3>
                <div className="space-y-4">
                    <button 
                        onClick={handleExport}
                        className="w-full text-left flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition"
                    >
                       <span>Export All Entries as .txt</span>
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                    </button>
                    <button 
                        onClick={deleteAllEntries}
                        className="w-full text-left flex items-center justify-between px-4 py-3 bg-red-500/10 text-red-700 dark:bg-red-500/10 dark:text-red-300 rounded-lg hover:bg-red-500/20 dark:hover:bg-red-500/20 transition"
                    >
                       <span>Delete All Data</span>
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;