import { Pressable, StyleSheet, Text, View } from 'react-native';

import { radius, spacing, typography, useColors } from '@/theme';
import { formatPetAge, type Pet } from '@/utils/pets';
import Card from './Card';
import FavoriteButton from './FavoriteButton';
import PetPhoto from './PetPhoto';

type Props = {
  pet: Pet;
  onOpen: () => void;
  background: string;
};

export default function PetCard({ pet, onOpen, background }: Props) {
  const colors = useColors();

  return (
    <Card style={styles.card}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Ver detalle de ${pet.name}`}
        onPress={onOpen} style={({ pressed }) => [styles.body, { opacity: pressed ? 0.8 : 1 }]}>
        <View style={[styles.frame, { backgroundColor: background }]}>
          <PetPhoto uri={pet.photoUrl} background={background} />
        </View>
        <View style={styles.caption}>
          <Text numberOfLines={2} style={[typography.titleLg, { color: colors.primary }]}>{pet.name}</Text>
          <Text style={[typography.bodySm, { color: colors.muted }]}>
            {pet.breed && pet.breed + ' · '}{formatPetAge(pet)}
          </Text>
        </View>
      </Pressable>
      <View style={styles.favorite}><FavoriteButton pet={pet} compact /></View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', padding: 0 },
  body: { flexGrow: 1, padding: spacing.sm, gap: spacing.sm },
  frame: { width: '100%', aspectRatio: 8 / 7, borderRadius: radius.md, overflow: 'hidden' },
  favorite: { position: 'absolute', top: spacing.sm, right: spacing.sm },
  caption: { paddingHorizontal: spacing.xs, paddingBottom: spacing.sm, gap: spacing.xs },
});
