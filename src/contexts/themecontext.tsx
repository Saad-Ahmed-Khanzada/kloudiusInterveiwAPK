import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useColorScheme, type ColorSchemeName} from 'react-native';

import {getThemeName, type ThemeName} from '../theme/colors';

type ThemeMode = ThemeName | 'system';

type ThemeContextValue = {
  mode: ThemeMode;
  resolvedTheme: ThemeName;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
};

const STORAGE_KEY = '@kloudius_theme/mode_v1';

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export function ThemeProvider({children}: {children: React.ReactNode}) {
  const systemScheme: ColorSchemeName = useColorScheme();
  const [mode, setModeState] = React.useState<ThemeMode>('system');

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!mounted) {
          return;
        }
        if (stored === 'light' || stored === 'dark' || stored === 'system') {
          setModeState(stored);
        }
      } finally {
        // I will add error handling later if needed
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const resolvedTheme: ThemeName = React.useMemo(() => {
    if (mode === 'system') {
      return getThemeName(systemScheme);
    }
    return mode;
  }, [mode, systemScheme]);

  const setMode = React.useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    AsyncStorage.setItem(STORAGE_KEY, nextMode).catch(() => undefined);
  }, []);

  const toggle = React.useCallback(() => {
    setModeState(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem(STORAGE_KEY, next).catch(() => undefined);
      return next;
    });
  }, []);

  const value: ThemeContextValue = React.useMemo(
    () => ({
      mode,
      resolvedTheme,
      setMode,
      toggle,
    }),
    [mode, resolvedTheme, setMode, toggle],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeContext must be used within <ThemeProvider>.');
  }
  return ctx;
}
