import React from 'react';
import type { Keyword } from '../types';

interface WordCloudProps {
    keywords: Keyword[];
}

const COLORS = [
    'text-primary-600', 'text-green-600', 'text-purple-600', 'text-red-500', 'text-blue-500', 'text-yellow-600'
];

export const WordCloud: React.FC<WordCloudProps> = ({ keywords }) => {
    
    const getFontSize = (value: number) => {
        // Scale font size from 12px to 36px based on weight (1-10)
        const minSize = 12;
        const maxSize = 36;
        return `${minSize + ((value - 1) / 9) * (maxSize - minSize)}px`;
    };

    return (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 p-4 bg-slate-100 dark:bg-slate-900 rounded-lg min-h-[150px]">
            {keywords.length > 0 ? (
                keywords.map((keyword, index) => (
                    <span
                        key={index}
                        className={`font-semibold ${COLORS[index % COLORS.length]}`}
                        style={{ fontSize: getFontSize(keyword.value) }}
                    >
                        {keyword.text}
                    </span>
                ))
            ) : (
                <p className="text-slate-500">No keywords to display.</p>
            )}
        </div>
    );
};