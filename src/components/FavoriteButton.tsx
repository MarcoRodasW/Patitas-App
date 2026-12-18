import Heart from 'lucide-react-native/icons/heart';
import { Pressable, StyleSheet, View } from 'react-native';

import { useFavoritePets } from '@/hooks/useFavoritePets';
import { radius } from '@/theme';
import type { Pet } from '@/utils/pets';

export default function FavoriteButton({ pet, compact = false }: { pet: Pet; compact?: boolean }) {
  const { favorites, toggleFavorite } = useFavoritePets();
  const favorite = favorites.includes(pet.id);
  const size = compact ? 32 : 44;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={favorite ? `Quitar a ${pet.name} de favoritas` : `Marcar a ${pet.name} como favorita`}
      accessibilityState={{ selected: favorite }}
      onPress={() => toggleFavorite(pet.id)}
      style={({ pressed }) => [styles.target, { opacity: pressed ? 0.7 : 1 }]}>
      <View style={[styles.circle, { width: size, height: size }]}>
        <Heart size={compact ? 16 : 20} color={favorite ? '#AE3958' : '#4E4D4A'} fill={favorite ? '#AE3958' : 'none'} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
  circle: { backgroundColor: '#FFFFFF', borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
});
