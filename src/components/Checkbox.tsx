import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';
import { radius, spacing, typography, useColors } from '@/theme';

export type CheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
};

export default function Checkbox({ label, checked, onChange, disabled }: CheckboxProps) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      style={({ pressed }) => ({
        minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.md,
        opacity: disabled ? 0.5 : pressed ? 0.75 : 1,
      })}>
      <View style={{
        width: 24, height: 24, borderRadius: radius.sm, borderWidth: 1,
        alignItems: 'center', justifyContent: 'center',
        borderColor: checked ? colors.primary : colors.outline,
        backgroundColor: checked ? colors.primary : 'transparent',
      }}>
        {checked && <Ionicons name="checkmark" size={18} color={colors.onPrimary} />}
      </View>
      <Text style={[typography.bodyLg, {
        flex: 1, color: checked ? colors.muted : colors.text,
        textDecorationLine: checked ? 'line-through' : 'none',
      }]}>{label}</Text>
    </Pressable>
  );
}
