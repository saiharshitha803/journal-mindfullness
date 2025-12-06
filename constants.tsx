
import type { Mood } from './types';
import React from 'react';

export const MOODS: Record<Mood, { emoji: string; color: string; value: number }> = {
  awful: { emoji: '😭', color: 'text-red-500', value: 1 },
  sad: { emoji: '😢', color: 'text-blue-500', value: 2 },
  neutral: { emoji: '😐', color: 'text-yellow-500', value: 3 },
  good: { emoji: '😊', color: 'text-green-500', value: 4 },
  great: { emoji: '😁', color: 'text-purple-500', value: 5 },
};

export const INITIAL_HABITS = [
  { id: 'sleep', label: '8+ hours sleep', completed: false },
  { id: 'exercise', label: 'Exercise', completed: false },
  { id: 'hydration', label: 'Hydration', completed: false },
  { id: 'read', label: 'Read', completed: false },
  { id: 'meditate', label: 'Meditate', completed: false },
];

export const CRISIS_HELPLINES = {
  title: "It's Okay to Ask for Help",
  message: "If you're going through a tough time, please know that there are people who want to support you. You can connect with them by calling or texting these free, confidential numbers.",
  services: [
    { name: "Crisis Text Line", contact: "Text HOME to 741741" },
    { name: "National Suicide Prevention Lifeline", contact: "Call or text 988" },
  ],
};

export const CRISIS_KEYWORDS = ['kill myself', 'suicide', 'self-harm', 'want to die', 'end my life'];