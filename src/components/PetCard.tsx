import Heart from 'lucide-react-native/icons/heart';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { radius, spacing, typography, useColors } from '@/theme';
import type { Pet } from '@/utils/pets';
import Card from './Card';
import PetPlaceholder from './PetPlaceholder';

type Props = {
  pet: Pet;
  favorite: boolean;
  onToggle: () => void;
  background: string;
};

export default function PetCard({ pet, favorite, onToggle, background }: Props) {
  const colors = useColors();
  const [failedUrl, setFailedUrl] = useState<string>();
  const age = pet.age === 0 ? 'Menos de un año' : pet.age === 1 ? '1 año' : pet.age + ' años';

  return (
    <Card style={styles.card}>
      <View style={[styles.frame, { backgroundColor: background }]}>
        {pet.photoUrl && pet.photoUrl !== failedUrl ? (
          <Image source={{ uri: pet.photoUrl }} style={StyleSheet.absoluteFill}
            onError={() => setFailedUrl(pet.photoUrl ?? undefined)} />
        ) : (
          <PetPlaceholder background={background} />
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={favorite ? `Quitar a ${pet.name} de favoritas` : `Marcar a ${pet.name} como favorita`}
          accessibilityState={{ selected: favorite }}
          onPress={onToggle}
          style={({ pressed }) => [styles.favorite, { opacity: pressed ? 0.7 : 1 }]}>
          <View style={styles.circle}>
            <Heart size={16} color={favorite ? '#AE3958' : '#4E4D4A'} fill={favorite ? '#AE3958' : 'none'} />
          </View>
        </Pressable>
      </View>
      <View style={styles.caption}>
        <Text numberOfLines={2} style={[typography.titleLg, { color: colors.primary }]}>{pet.name}</Text>
        <Text style={[typography.bodySm, { color: colors.muted }]}>
          {pet.breed && pet.breed + ' · '}{age}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', padding: spacing.sm, gap: spacing.sm },
  frame: { width: '100%', aspectRatio: 8 / 7, borderRadius: radius.md, overflow: 'hidden' },
  favorite: { position: 'absolute', top: 0, right: 0, width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
  circle: { backgroundColor: '#FFFFFF', padding: spacing.sm, borderRadius: radius.full },
  caption: { paddingHorizontal: spacing.xs, paddingBottom: spacing.sm, gap: spacing.xs },
});
