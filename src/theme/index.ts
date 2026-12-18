import { Capriola_400Regular } from '@expo-google-fonts/capriola/400Regular';
import { DMMono_400Regular } from '@expo-google-fonts/dm-mono/400Regular';
import { Fredoka_600SemiBold } from '@expo-google-fonts/fredoka/600SemiBold';
import { Fredoka_700Bold } from '@expo-google-fonts/fredoka/700Bold';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColorScheme } from 'react-native';

export const fontAssets = {
  Fredoka: Fredoka_600SemiBold,
  FredokaBold: Fredoka_700Bold,
  Capriola: Capriola_400Regular,
  DMMono: DMMono_400Regular,
  ...Ionicons.font,
};

const light = {
  dark: false, background: '#FBF9F6', surface: '#FFFFFF', text: '#1B1C1A',
  primary: '#1E1E1E', onPrimary: '#FFFFFF', secondary: '#835500',
  muted: '#4E4D4A', border: '#DFDDD8', outline: '#747471', error: '#BA1A1A',
};
const dark = {
  dark: true, background: '#131412', surface: '#0E0E0D', text: '#E4E2DF',
  primary: '#E5E2E1', onPrimary: '#1B1B1C', secondary: '#FFB955',
  muted: '#C4C7C7', border: '#444748', outline: '#8E9192', error: '#FFB4AB',
};

export function useColors() {
  return useColorScheme() === 'dark' ? dark : light;
}

export const accent = '#F5A623';
export const pastel = {
  amber: { background: '#FFE8A3', text: '#452B00' },
  pink: { background: '#FCE2EC', text: '#5C1333' },
  mint: { background: '#E2F0D9', text: '#1E3A1E' },
  sky: { background: '#DCF0FA', text: '#00344A' },
  lavender: { background: '#E7E4F8', text: '#2A2456' },
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, section: 32, page: 24 };
export const radius = { sm: 8, md: 16, lg: 20, xl: 24, xxl: 32, full: 9999 };
export const surfaceStyle = { borderWidth: 1, boxShadow: '0 4px 16px rgba(27,28,26,0.04)' };

function type(fontFamily: keyof typeof fontAssets, fontSize: number, lineHeight: number, letterSpacing = 0) {
  return { fontFamily, fontSize, lineHeight, letterSpacing };
}

export const typography = {
  displayLg: type('FredokaBold', 40, 46, -0.5),
  displayMobile: type('FredokaBold', 30, 36, -0.25),
  headlineLg: type('Fredoka', 28, 34, -0.2),
  headlineMd: type('Fredoka', 22, 28),
  titleLg: type('Fredoka', 18, 24),
  titleMd: type('Capriola', 16, 22),
  bodyLg: type('Capriola', 15, 22),
  bodyMd: type('Capriola', 14, 20, 0.1),
  bodySm: type('Capriola', 12, 16, 0.2),
  labelLg: type('Capriola', 14, 20, 0.1),
  labelMd: type('Capriola', 12, 16, 0.2),
  labelSm: type('Capriola', 12, 14, 0.3),
  monoSm: type('DMMono', 12, 16),
};
