
import React from 'react';
import type { JournalEntry } from '../../types';

interface BadgeConditionParams {
    entries: JournalEntry[];
    streak: number;
}

export const BADGES_CONFIG = [
    {
        id: 'first-entry',
        title: 'First Step',
        description: 'You wrote your very first journal entry!',
        icon: <>📝</>,
        condition: ({ entries }: BadgeConditionParams) => entries.length >= 1,
    },
    {
        id: '3-day-streak',
        title: 'Steady Hand',
        description: 'Completed a 3-day journaling streak.',
        icon: <>🔥</>,
        condition: ({ streak }: BadgeConditionParams) => streak >= 3,
    },
    {
        id: '7-day-streak',
        title: 'Weekly Warrior',
        description: 'Completed a 7-day journaling streak!',
        icon: <>🏆</>,
        condition: ({ streak }: BadgeConditionParams) => streak >= 7,
    },
    {
        id: '30-day-streak',
        title: 'Mindful Master',
        description: 'Completed a 30-day journaling streak! Amazing!',
        icon: <>🧘</>,
        condition: ({ streak }: BadgeConditionParams) => streak >= 30,
    },
    {
        id: '10-entries',
        title: 'Journalist',
        description: 'Wrote a total of 10 journal entries.',
        icon: <>📚</>,
        condition: ({ entries }: BadgeConditionParams) => entries.length >= 10,
    },
    {
        id: '50-entries',
        title: 'Scribe',
        description: 'Wrote a total of 50 journal entries.',
        icon: <>🖋️</>,
        condition: ({ entries }: BadgeConditionParams) => entries.length >= 50,
    },
    {
        id: 'great-week',
        title: 'Great Week',
        description: 'Logged a "great" mood for 5 days in a week.',
        icon: <>🌟</>,
        condition: ({ entries }: BadgeConditionParams) => {
            const last7Days = new Date();
            last7Days.setDate(last7Days.getDate() - 7);
            const greatDays = entries
                .filter(e => new Date(e.date) >= last7Days && e.mood === 'great')
                .length;
            return greatDays >= 5;
        },
    },
    {
        id: 'image-added',
        title: 'Photographer',
        description: 'Added your first image to an entry.',
        icon: <>📸</>,
        condition: ({ entries }: BadgeConditionParams) => entries.some(e => !!e.image),
    },
];
