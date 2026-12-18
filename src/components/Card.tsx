import { View, type ViewProps } from 'react-native';
import { pastel, radius, spacing, surfaceStyle, useColors } from '@/theme';

export type CardProps = ViewProps & { tone?: keyof typeof pastel };

export default function Card({ tone, style, ...props }: CardProps) {
  const colors = useColors();
  return (
    <View {...props} style={[
      { borderRadius: radius.xl, padding: spacing.lg, gap: spacing.md },
      tone
        ? { backgroundColor: pastel[tone].background }
        : { ...surfaceStyle, backgroundColor: colors.surface, borderColor: colors.border },
      style,
    ]} />
  );
}
