import React from 'react';
import type { Badge } from '../../types';

export const BadgeCard: React.FC<{ badge: Badge; onClick: (badgeId: string) => void; }> = ({ badge, onClick }) => (
    <button
        onClick={() => onClick(badge.id)}
        className="group relative flex flex-col items-center text-center p-4 bg-slate-100 dark:bg-slate-700 rounded-lg transition-transform transform hover:scale-105 w-full"
    >
        <div className="text-4xl text-yellow-500">{badge.icon}</div>
        <h4 className="mt-2 text-sm font-bold">{badge.title}</h4>
        <div className="absolute bottom-full mb-2 w-48 p-2 text-xs text-white bg-slate-900 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            {badge.description}
            <svg className="absolute text-slate-900 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255">
                <polygon className="fill-current" points="0,0 127.5,127.5 255,0"/>
            </svg>
        </div>
    </button>
);