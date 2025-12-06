import type { ReactNode } from 'react';

export type Mood = 'awful' | 'sad' | 'neutral' | 'good' | 'great';

export interface Habit {
  id: string;
  label: string;
  completed: boolean;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: Mood;
  content: string;
  habits: Habit[];
  prompt?: string;
  // Fix: Added optional image property to support images in journal entries.
  image?: string;
}

export type Theme = 'light' | 'dark' | 'nature';

export interface Keyword {
    text: string;
    value: number; // Represents frequency or importance
}

export interface AIInsight {
    summary: string;
    keywords: Keyword[];
}

// Fix: Added Badge interface to define the shape of a badge object.
export interface Badge {
    id: string;
    title: string;
    description: string;
    icon: ReactNode;
}

export interface User {
    username: string;
    email: string;
}
