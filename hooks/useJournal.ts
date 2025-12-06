import { useState, useEffect, useMemo, useCallback } from 'react';
import type { JournalEntry } from '../types';

const isSameDay = (d1: Date, d2: Date) => {
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};

export const useJournal = (userEmail: string | undefined) => {
  const getStorageKey = useCallback(() => `journalEntries_${userEmail}`, [userEmail]);

  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    if (!userEmail) return [];
    try {
      const savedEntries = localStorage.getItem(getStorageKey());
      return savedEntries ? JSON.parse(savedEntries) : [];
    } catch (error) {
      console.error("Error reading journal entries from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    if (userEmail) {
        try {
            const savedEntries = localStorage.getItem(getStorageKey());
            setEntries(savedEntries ? JSON.parse(savedEntries) : []);
        } catch (error) {
            console.error("Error reloading journal entries from localStorage", error);
            setEntries([]);
        }
    } else {
        setEntries([]);
    }
  }, [userEmail, getStorageKey]);

  useEffect(() => {
    if (userEmail) {
        try {
            localStorage.setItem(getStorageKey(), JSON.stringify(entries));
        } catch (error) {
            console.error("Error saving journal entries to localStorage", error);
        }
    }
  }, [entries, userEmail, getStorageKey]);

  const addEntry = useCallback((entry: JournalEntry) => {
    setEntries(prevEntries => [entry, ...prevEntries]);
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setEntries(prevEntries => prevEntries.filter(entry => entry.id !== id));
  }, []);
  
  const deleteAllEntries = useCallback(() => {
    if(window.confirm("Are you sure you want to delete all your journal entries? This action cannot be undone.")) {
        setEntries([]);
    }
  }, []);

  const journalStreak = useMemo(() => {
    if (entries.length === 0) return 0;

    const sortedDates = [...new Set(entries.map(e => new Date(e.date).toDateString()))]
      // FIX: Explicitly type `d` as a string to resolve a TypeScript type inference issue where `d` was being treated as `unknown`.
      .map((d: string) => new Date(d))
      .sort((a, b) => b.getTime() - a.getTime());

    if (sortedDates.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const hasTodayEntry = sortedDates.some(date => isSameDay(date, today));
    const hasYesterdayEntry = sortedDates.some(date => isSameDay(date, yesterday));

    if (hasTodayEntry || hasYesterdayEntry) {
        let currentDate = hasTodayEntry ? today : yesterday;
        streak = hasTodayEntry || hasYesterdayEntry ? 1 : 0;
        
        if (streak === 1 && hasTodayEntry && hasYesterdayEntry) {
            streak++;
        }
        
        let foundStreak = true;
        let i = hasTodayEntry && hasYesterdayEntry ? 2 : 1;

        while(foundStreak && i < sortedDates.length){
            const nextDate = new Date(currentDate);
            nextDate.setDate(currentDate.getDate() - 1);
            if(isSameDay(sortedDates[i], nextDate)){
                streak++;
                currentDate = nextDate;
                i++;
            } else {
                foundStreak = false;
            }
        }
    }

    return streak;
  }, [entries]);

  return { entries, addEntry, deleteEntry, deleteAllEntries, journalStreak };
};
