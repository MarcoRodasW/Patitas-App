import type { LucideIcon } from 'lucide-react-native';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { Text, TextInput, View } from 'react-native';
import { radius, spacing, surfaceStyle, typography, useColors } from '@/theme';

export type InputProps = ComponentProps<typeof TextInput> & {
  label: string;
  hideLabel?: boolean;
  icon?: LucideIcon;
  error?: string;
  hint?: string;
  trailing?: ReactNode;
};

export default function CustomInput({
  label, hideLabel, icon: Icon, error, hint, trailing, style, onFocus, onBlur, ...props
}: InputProps) {
  const colors = useColors();
  const [focused, setFocused] = useState(false);
  const borderColor = error ? colors.error : focused ? colors.secondary : colors.border;
  return (
    <View style={{ gap: spacing.sm }}>
      {!hideLabel && <Text style={[typography.labelLg, { color: colors.text }]}>{label}</Text>}
      <View style={{
        ...surfaceStyle, borderColor, backgroundColor: colors.surface,
        borderRadius: props.multiline ? radius.md : radius.full,
        flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
        paddingLeft: spacing.lg, paddingRight: trailing ? spacing.xs : spacing.lg,
        opacity: props.editable === false || props.readOnly ? 0.6 : 1,
      }}>
        {Icon && <Icon color={colors.muted} size={20} />}
        <TextInput
          keyboardAppearance={colors.dark ? 'dark' : 'light'}
          accessibilityLabel={label}
          accessibilityHint={error || hint}
          placeholderTextColor={colors.outline}
          selectionColor={colors.secondary}
          {...props}
          onFocus={event => { setFocused(true); onFocus?.(event); }}
          onBlur={event => { setFocused(false); onBlur?.(event); }}
          style={[typography.bodyLg, {
            flex: 1, minHeight: props.multiline ? 96 : 48, color: colors.text,
            paddingVertical: spacing.md, textAlignVertical: props.multiline ? 'top' : 'center',
          }, style]}
        />
        {trailing}
      </View>
      {!!(error || hint) && (
        <Text accessibilityLiveRegion="polite" style={[typography.bodySm, { color: error ? colors.error : colors.muted }]}>
          {error || hint}
        </Text>
      )}
    </View>
  );
}
