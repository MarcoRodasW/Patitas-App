import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import StackNavigator from '@/navigation/StackNavigator';
import { fontAssets, useColors } from '@/theme';

export default function App() {
  const [loaded, error] = useFonts(fontAssets);
  const colors = useColors();
  const base = colors.dark ? DarkTheme : DefaultTheme;

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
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
        <StackNavigator />
        <StatusBar style="auto" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
