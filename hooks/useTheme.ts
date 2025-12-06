
import { useState, useEffect, useMemo } from 'react';
import type { Theme } from '../types';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    return savedTheme || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    localStorage.setItem('theme', theme);
    
    root.classList.remove('light', 'dark', 'theme-nature');

    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'nature') {
      root.classList.add('theme-nature');
    } else {
      root.classList.add('light');
    }

  }, [theme]);

  const themeClass = useMemo(() => {
    if (theme === 'nature') {
        return 'bg-nature-background text-nature-text';
    }
    return '';
  }, [theme]);


  return { theme, setTheme, themeClass };
};
