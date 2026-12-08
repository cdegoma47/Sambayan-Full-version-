import { createContext, useContext, useState, type ReactNode } from 'react';

import { getSambayanTheme, type SambayanTheme, type ThemeMode } from '@/constants/theme';

interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  theme: SambayanTheme;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface SambayanThemeProviderProps {
  children: ReactNode;
  initialMode?: ThemeMode;
}

export function SambayanThemeProvider({
  children,
  initialMode = 'dark',
}: SambayanThemeProviderProps) {
  // Carbon Obsidian (dark) is the primary default per docs/design.md §3.1
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const theme = getSambayanTheme(mode);

  return (
    <ThemeContext.Provider value={{ mode, setMode, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): SambayanTheme {
  const context = useContext(ThemeContext);
  return context ? context.theme : getSambayanTheme('dark');
}

export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a SambayanThemeProvider');
  }
  return { mode: context.mode, setMode: context.setMode };
}
