import { KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CareList from '@/components/CareList';
import { spacing, typography, useColors } from '@/theme';

export default function Care() {
  const colors = useColors();
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{
          width: '100%', maxWidth: 560, alignSelf: 'center', padding: spacing.page, gap: spacing.lg,
        }}>
          <Text accessibilityRole="header" style={[typography.displayMobile, { color: colors.text }]}>Cuidados</Text>
          <Text style={[typography.bodyMd, { color: colors.muted }]}>
            Marca lo que ya hiciste. En Agenda puedes consultar el historial.
          </Text>
          <CareList />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
