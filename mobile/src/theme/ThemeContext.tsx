import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeMode, ThemeTokens, getThemeTokens } from './tokens';

interface ThemeContextValue {
  tokens: ThemeTokens;
  mode: ThemeMode;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  tokens: getThemeTokens(false),
  mode: 'light',
  isDark: false,
});

export const ThemeProvider: React.FC<{
  mode?: ThemeMode;
  children: React.ReactNode;
}> = ({ mode = 'light', children }) => {
  const systemScheme = useColorScheme();

  const isDark = useMemo(() => {
    if (mode === 'system') {
      return systemScheme === 'dark';
    }
    return mode === 'dark';
  }, [mode, systemScheme]);

  const tokens = useMemo(() => {
    return getThemeTokens(isDark);
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ tokens, mode, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
