import React, { useMemo, useState, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { JournalEntry, AIInsight } from '../types';
import { MOODS } from '../constants';
import { getJournalAnalysis } from '../services/geminiService';
import { WordCloud } from './WordCloud';

interface DashboardProps {
    entries: JournalEntry[];
    journalStreak: number;
}

const Dashboard: React.FC<DashboardProps> = ({ entries, journalStreak }) => {
    const [insight, setInsight] = useState<AIInsight | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const moodData = useMemo(() => {
        const sortedEntries = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        return sortedEntries.map(entry => ({
            date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            mood: MOODS[entry.mood].value,
        })).slice(-30); // Show last 30 entries
    }, [entries]);
    
    const averageMoodValue = useMemo(() => {
        if (entries.length === 0) return 0;
        const totalMood = entries.reduce((acc, entry) => acc + MOODS[entry.mood].value, 0);
        return totalMood / entries.length;
    }, [entries]);

    const averageMood = useMemo(() => {
        const avg = Math.round(averageMoodValue);
        const moodEntry = Object.entries(MOODS).find(([, val]) => val.value === avg);
        return moodEntry ? { emoji: moodEntry[1].emoji, name: moodEntry[0] } : { emoji: '🤔', name: 'N/A' };
    }, [averageMoodValue]);

    const handleAnalyzeEntries = useCallback(async () => {
        setIsAnalyzing(true);
        setInsight(null);
        const last7Days = new Date();
        last7Days.setDate(last7Days.getDate() - 7);
        const recentEntries = entries
            .filter(e => new Date(e.date) >= last7Days)
            .map(e => e.content)
            .join('\n\n');
        
        const result = await getJournalAnalysis(recentEntries);
        setInsight(result);
        setIsAnalyzing(false);
    }, [entries]);


    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold font-serif text-slate-800 dark:text-slate-100">Your Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md text-center border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300">Journaling Streak</h3>
                    <p className="text-5xl font-bold text-primary-600 dark:text-primary-400 mt-2">{journalStreak} <span className="text-3xl">days</span></p>
                </div>
                <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md text-center border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300">Total Entries</h3>
                    <p className="text-5xl font-bold text-primary-600 dark:text-primary-400 mt-2">{entries.length}</p>
                </div>
                <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md text-center border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300">Average Mood</h3>
                    <p className="text-5xl font-bold mt-2">{averageMood.emoji} <span className="text-3xl capitalize">{averageMood.name}</span></p>
                </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold mb-4">Mood Over Time</h3>
                {entries.length > 1 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={moodData}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis dataKey="date" />
                            <YAxis domain={[1, 5]} tickFormatter={(value) => Object.values(MOODS).find(m => m.value === value)?.emoji || ''} />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(5px)', border: '1px solid #ccc', borderRadius: '8px', color: '#333' }}
                                labelStyle={{ fontWeight: 'bold' }}
                                formatter={(value) => [`${Object.keys(MOODS)[(value as number) - 1]}`, 'Mood']}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="mood" stroke="#14b8a6" strokeWidth={2} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="text-center py-10 text-slate-500 dark:text-slate-400">
                        <p>Not enough data to display a chart. Keep journaling to see your trends!</p>
                    </div>
                )}
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold mb-4">AI-Powered Insights</h3>
                <div className="text-center">
                     <button 
                        onClick={handleAnalyzeEntries}
                        disabled={isAnalyzing || entries.length === 0}
                        className="px-6 py-2 bg-primary-600 text-white font-semibold rounded-lg shadow hover:bg-primary-700 transition disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                        {isAnalyzing ? 'Analyzing...' : '✨ Analyze My Week'}
                    </button>
                    {entries.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Write an entry to unlock insights.</p>}
                </div>

                {isAnalyzing && (
                     <div className="text-center py-10 text-slate-500 dark:text-slate-400">
                        <p>Sweety is reading your recent entries to find insights...</p>
                    </div>
                )}

                {insight && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <div>
                             <h4 className="font-bold text-lg mb-2">Weekly Summary</h4>
                             <p className="text-slate-700 dark:text-slate-300 font-serif italic">"{insight.summary}"</p>
                        </div>
                        <div>
                             <h4 className="font-bold text-lg mb-2 text-center">Your Word Cloud</h4>
                             <WordCloud keywords={insight.keywords} />
                        </div>
                    </div>
                )}
                
                {!isAnalyzing && !insight && (
                     <div className="text-center py-10 text-slate-500 dark:text-slate-400">
                        <p>Click the button to generate a summary and word cloud from your last 7 days of entries.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;