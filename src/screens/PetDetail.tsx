import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import PawPrint from 'lucide-react-native/icons/paw-print';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FavoriteButton from '@/components/FavoriteButton';
import PetPhoto from '@/components/PetPhoto';
import { useFavoritePets } from '@/hooks/useFavoritePets';
import type { HomeStackParamList } from '@/navigation/HomeStack';
import { pastel, radius, spacing, typography, useColors } from '@/theme';
import { formatPetAge } from '@/utils/pets';

type Props = NativeStackScreenProps<HomeStackParamList, 'PetDetail'>;

export default function PetDetail({ navigation, route }: Props) {
  const { pet, background } = route.params;
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { storageError } = useFavoritePets();
  const traits = [
    { label: 'Raza', value: pet.breed || 'Sin dato', tone: pastel.pink },
    { label: 'Edad', value: formatPetAge(pet), tone: pastel.amber },
    { label: 'Peso', value: pet.weight_kg == null ? 'Sin dato' : pet.weight_kg + ' kg', tone: pastel.mint },
  ];

  return (
    <ScrollView contentContainerStyle={[styles.page, { paddingLeft: insets.left, paddingRight: insets.right }]}>
      <View style={[styles.hero, { backgroundColor: background }]}>
        <PetPhoto uri={pet.photoUrl} background={background} />
        <View style={[styles.actions, { top: insets.top + spacing.lg }]}>
          <Pressable
            accessibilityRole="button" accessibilityLabel="Volver" onPress={navigation.goBack}
            style={({ pressed }) => [styles.back, { opacity: pressed ? 0.7 : 1 }]}>
            <ChevronLeft size={21} color="#1E1E1E" />
          </Pressable>
          <FavoriteButton pet={pet} />
        </View>
      </View>
      <View style={[styles.panel, { backgroundColor: colors.background }]}>
        <View style={styles.heading}>
          <View style={styles.name}>
            <Text accessibilityRole="header" style={[typography.displayMobile, { color: colors.text, flexShrink: 1 }]}>
              {pet.name}
            </Text>
            <View style={styles.paw}>
              <PawPrint size={13} color={pastel.pink.text} fill={pastel.pink.text} />
            </View>
          </View>
          {!!pet.species && (
            <View style={styles.species}>
              <Text style={[typography.labelMd, { color: pastel.sky.text }]}>{pet.species}</Text>
            </View>
          )}
        </View>
        <View style={styles.traits}>
          {traits.map(({ label, value, tone }) => (
            <View key={label} style={[styles.trait, { backgroundColor: tone.background }]}>
              <Text style={[typography.labelMd, { color: tone.text }]}>{label}</Text>
              <Text style={[typography.titleLg, width < 360 && styles.compact, { color: tone.text }]}>{value}</Text>
            </View>
          ))}
        </View>
        {storageError && (
          <Text accessibilityRole="alert" style={[typography.bodySm, { color: colors.error }]}>
            No pudimos guardar tus favoritas en este dispositivo.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 560, alignSelf: 'center', flexGrow: 1 },
  hero: { width: '100%', aspectRatio: 1.32, overflow: 'hidden' },
  actions: { position: 'absolute', left: spacing.page, right: spacing.page, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  back: { width: 44, height: 44, borderRadius: radius.full, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  panel: { marginTop: -spacing.section, borderTopLeftRadius: radius.xxl, borderTopRightRadius: radius.xxl, padding: spacing.page, gap: spacing.xl, flexGrow: 1 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  name: { flexDirection: 'row', flexGrow: 1, flexShrink: 1, alignItems: 'center', gap: spacing.sm, maxWidth: '100%' },
  paw: { padding: 6, borderRadius: radius.full, backgroundColor: pastel.pink.background },
  species: { backgroundColor: pastel.sky.background, borderRadius: radius.full, paddingVertical: spacing.xs, paddingHorizontal: spacing.md, maxWidth: '100%' },
  traits: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  trait: { flexBasis: 82, flexGrow: 1, borderRadius: radius.xl, padding: spacing.md, gap: spacing.xs },
  compact: { fontSize: 16, lineHeight: 22 },
});
