import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import StackNavigator from '@/navigation/StackNavigator';
import { fontAssets, useColors } from '@/theme';

export default function App() {
  const [loaded, error] = useFonts(fontAssets);
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        {(loaded || error) && <AppNavigation />}
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function AppNavigation() {
  const colors = useColors();
  const base = colors.dark ? DarkTheme : DefaultTheme;
  return (
    <NavigationContainer theme={{
      ...base,
      colors: {
        ...base.colors,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        primary: colors.primary,
      },
    }}>
      <AuthProvider>
        <StackNavigator />
      </AuthProvider>
      <StatusBar style={colors.dark ? 'light' : 'dark'} />
    </NavigationContainer>
  );
}
