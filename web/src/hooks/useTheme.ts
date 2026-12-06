import { useCallback } from 'react';
import { ColorPalette, UserSettings } from '../types';

export function useTheme() {
  const applyTheme = useCallback(
    (theme: 'dark' | 'light' | 'system', palette?: ColorPalette) => {
      const root = document.documentElement;
      const isDark =
        theme === 'dark' ||
        (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

      if (isDark) {
        root.classList.add('dark');
        root.setAttribute('data-theme', 'dark');
      } else {
        root.classList.remove('dark');
        root.setAttribute('data-theme', 'light');
      }
      root.setAttribute('data-palette', palette || 'orange');
    },
    []
  );

  return { applyTheme };
}
