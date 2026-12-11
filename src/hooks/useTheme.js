// src/hooks/useTheme.js
import { useEffect, useState } from 'react';

export default function useTheme() {
  const [theme, setTheme] = useState(() =>
    localStorage.getItem('theme') || 'light'
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute('content', theme === 'dark' ? '#101B2D' : '#F5F7FA');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return [theme, setTheme];
}
