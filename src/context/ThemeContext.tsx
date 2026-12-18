import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';

export type Theme = 'light' | 'dark';

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const storageKey = '@patitas/theme';

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, updateTheme] = useState<Theme>('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey)
      .then(saved => {
        if (active && saved === 'dark') updateTheme('dark');
      })
      .catch(error => console.warn('No se pudo leer el tema guardado.', error))
      .finally(() => {
        if (active) setReady(true);
      });
    return () => { active = false; };
  }, []);

  function setTheme(next: Theme) {
    updateTheme(next);
    AsyncStorage.setItem(storageKey, next).catch(error => {
      console.warn('No se pudo guardar el tema.', error);
    });
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {ready && children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme requiere un ThemeProvider.');
  return context;
}
