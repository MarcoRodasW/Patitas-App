import type { LucideIcon } from 'lucide-react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { ActivityIndicator, Pressable, Text, View, type PressableProps } from 'react-native';
import { useBubbles } from '@/hooks/useBubbles';
import { radius, spacing, typography, useColors } from '@/theme';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  loading?: boolean;
  showArrow?: boolean;
} & (
  | { iconOnly: true; icon: LucideIcon }
  | { iconOnly?: false; icon?: LucideIcon }
);

export default function CustomButton({
  label, icon: Icon, iconOnly, loading, disabled, showArrow, style, ...props
}: ButtonProps) {
  const colors = useColors();
  const { bubbles, addBubble, reduceMotion } = useBubbles(colors.onPrimary);
  const inactive = !!(disabled || loading);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      pointerEvents="box-only"
      {...props}
      onPressIn={event => {
        addBubble(event);
        props.onPressIn?.(event);
      }}
      disabled={inactive}
      accessibilityState={{ ...props.accessibilityState, disabled: inactive, busy: loading }}
      style={state => [
        {
          minHeight: 48, minWidth: 48, borderRadius: radius.full,
          paddingHorizontal: iconOnly ? 0 : spacing.xl, paddingVertical: spacing.md,
          alignSelf: iconOnly ? 'center' : 'stretch',
          flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm,
          overflow: 'hidden', backgroundColor: colors.primary,
          opacity: inactive ? 0.55 : state.pressed && reduceMotion ? 0.8 : 1,
        },
        showArrow && { minHeight: 54, paddingRight: spacing.sm, paddingVertical: spacing.sm, justifyContent: loading ? 'center' : 'space-between' },
        state.pressed && !reduceMotion && { transform: [{ scale: 0.97 }] },
        typeof style === 'function' ? style(state) : style,
      ]}>
      {bubbles}
      {loading ? <ActivityIndicator color={colors.onPrimary} /> : (
        <>
          {Icon && <Icon size={20} color={colors.onPrimary} />}
          {!iconOnly && <Text style={[typography.labelLg, { color: colors.onPrimary, flexShrink: 1 }]}>{label}</Text>}
          {showArrow && (
            <View style={{ backgroundColor: colors.onPrimary, borderRadius: radius.full, padding: 9 }}>
              <ChevronRight size={20} color={colors.primary} />
            </View>
          )}
        </>
      )}
    </Pressable>
  );
}
