import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import Heart from 'lucide-react-native/icons/heart';
import PawPrint from 'lucide-react-native/icons/paw-print';
import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { pastel, radius, spacing, typography, useColors } from '@/theme';
import PetIllustration from './PetIllustration';

type Props = PropsWithChildren<{
  title: string;
  description: string;
  register?: boolean;
  onBack?: () => void;
  prompt?: string;
  action: string;
  onAction: () => void;
}>;

export default function AuthLayout({ title, description, register, onBack, prompt, action, onAction, children }: Props) {
  const colors = useColors();
  const { height } = useWindowDimensions();
  const compact = height < 750;

  return (
    <SafeAreaView style={styles.fill}>
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets={false}>
          <View style={[styles.row, { justifyContent: onBack ? 'center' : 'space-between', minHeight: 48 }]}>
            {onBack && (
              <Pressable accessibilityRole="button" accessibilityLabel="Volver" onPress={onBack}
                style={[styles.back, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                <ChevronLeft size={20} color={colors.text} />
              </Pressable>
            )}
            <View style={styles.row}>
              <View style={styles.brand}>
                <PawPrint size={18} color={pastel.amber.text} fill={pastel.amber.text} />
              </View>
              <Text style={[typography.titleLg, { color: colors.primary }]}>Patitas</Text>
            </View>
            {!onBack && (
              <View style={[styles.badge, { backgroundColor: pastel.pink.background, alignSelf: 'center' }]}>
                <Text style={[typography.labelMd, { color: pastel.pink.text }]}>Cuidado diario</Text>
              </View>
            )}
          </View>

          {!onBack && (
            <View style={[styles.hero, { marginTop: compact ? 16 : 40 }]}>
              <PetIllustration />
            </View>
          )}
          <View style={{ gap: spacing.sm, marginTop: onBack ? (compact ? 32 : 88) : spacing.xl }}>
            {register && (
              <View style={[styles.badge, { backgroundColor: pastel.mint.background }]}>
                <Heart size={13} color={pastel.mint.text} />
                <Text style={[typography.labelMd, { color: pastel.mint.text }]}>Únete a la comunidad</Text>
              </View>
            )}
            <Text accessibilityRole="header" style={[typography.displayMobile, { color: colors.primary }]}>{title}</Text>
            <Text style={[typography.bodyMd, { color: colors.muted }]}>{description}</Text>
          </View>

          <View style={{ marginTop: spacing.xl, gap: spacing.lg }}>{children}</View>
          <View style={styles.footer}>
            <Pressable accessibilityRole="link" onPress={onAction} style={styles.link}>
              <Text style={[typography.bodySm, { color: colors.text, textAlign: 'center' }]}>
                {prompt && prompt + ' '}<Text style={{ color: colors.secondary }}>{action}</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  page: { flexGrow: 1, width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.page, paddingVertical: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  back: { position: 'absolute', left: 0, width: 46, height: 46, borderWidth: 1, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  brand: { padding: 9, backgroundColor: pastel.amber.background, borderRadius: radius.full },
  badge: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full, flexDirection: 'row', gap: spacing.xs, alignItems: 'center', alignSelf: 'flex-start' },
  hero: { width: '100%', aspectRatio: 340 / 156, borderRadius: radius.xl, overflow: 'hidden' },
  footer: { flexGrow: 1, justifyContent: 'flex-end', paddingTop: spacing.xl },
  link: { minHeight: 44, justifyContent: 'center', alignItems: 'center' },
});
