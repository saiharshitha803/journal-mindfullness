import React from 'react';
import type { JournalEntry } from '../types';
import { MOODS } from '../constants';

interface EntryModalProps {
    entry: JournalEntry;
    onClose: () => void;
}

export const EntryModal: React.FC<EntryModalProps> = ({ entry, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="p-6 space-y-4 max-h-[85vh] overflow-y-auto">
                    <div className="flex justify-between items-start">
                        <div>
                             <h3 className="text-xl font-bold font-serif">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
                             {entry.prompt && <p className="text-sm italic text-slate-500 dark:text-slate-400 mt-1">Prompt: {entry.prompt}</p>}
                        </div>
                        <span className={`text-4xl`}>{MOODS[entry.mood].emoji}</span>
                    </div>

                    <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap font-serif">{entry.content}</p>

                    {entry.image && <img src={entry.image} alt="Journal entry" className="mt-4 rounded-lg max-h-60 w-auto" />}
                    
                    {entry.habits.filter(h => h.completed).length > 0 && (
                        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                            <h4 className="font-semibold mb-2">Completed Habits:</h4>
                            <div className="flex flex-wrap gap-2">
                                {entry.habits.filter(h => h.completed).map(habit => (
                                    <span key={habit.id} className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">{habit.label}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                 <div className="px-6 py-3 bg-slate-50 dark:bg-slate-900/50 border-t dark:border-slate-700">
                    <button
                        onClick={onClose}
                        className="w-full py-2 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};