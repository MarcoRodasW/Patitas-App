import { useIsFocused, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import LogOut from 'lucide-react-native/icons/log-out';
import Moon from 'lucide-react-native/icons/moon';
import PawPrint from 'lucide-react-native/icons/paw-print';
import Plus from 'lucide-react-native/icons/plus';
import Search from 'lucide-react-native/icons/search';
import SlidersHorizontal from 'lucide-react-native/icons/sliders-horizontal';
import Sun from 'lucide-react-native/icons/sun';
import X from 'lucide-react-native/icons/x';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '@/components/Card';
import CustomButton from '@/components/CustomButton';
import CustomInput from '@/components/CustomInput';
import PetCard from '@/components/PetCard';
import PetPlaceholder from '@/components/PetPlaceholder';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useFavoritePets } from '@/hooks/useFavoritePets';
import type { RootStackParamList } from '@/navigation/StackNavigator';
import type { HomeStackParamList } from '@/navigation/HomeStack';
import { accent, pastel, radius, spacing, typography, useColors } from '@/theme';
import { getPets, type Pet } from '@/utils/pets';

const filters = ['Todas', 'Favoritas', 'Sin foto'] as const;
const backgrounds = [pastel.pink, pastel.amber, pastel.mint, pastel.sky, pastel.lavender];

function normalize(value: string) {
  return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export default function Home({ route }: NativeStackScreenProps<HomeStackParamList, 'PetList'>) {
  const colors = useColors();
  const { toggleTheme } = useTheme();
  const { signOut } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList & RootStackParamList>>();
  const focused = useIsFocused();
  const { favorites, storageError } = useFavoritePets();
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filter, setFilter] = useState<typeof filters[number]>('Todas');
  const [pets, setPets] = useState<Pet[]>([]);
  const [reload, setReload] = useState(0);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  function refreshPets() {
    setStatus('loading');
    setReload(value => value + 1);
  }

  useEffect(() => {
    if (!focused) return;
    const controller = new AbortController();
    getPets(controller.signal)
      .then(data => {
        if (controller.signal.aborted) return;
        setPets(data);
        setStatus('ready');
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error');
      });
    return () => controller.abort();
  }, [focused, reload]);

  const query = normalize(search);
  const visiblePets = pets.filter(pet => {
    if (pet.id === route.params?.deletedId) return false;
    if (filter === 'Favoritas' && !favorites.includes(pet.id)) return false;
    if (filter === 'Sin foto' && pet.image_path) return false;
    return normalize(pet.name + ' ' + (pet.breed ?? '')).includes(query);
  });

  function clearFilters() {
    setSearch('');
    setFilter('Todas');
    setShowFilters(false);
  }

  function addPet() {
    clearFilters();
    navigation.navigate('AddPet');
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.fill}>
      <FlatList
        contentContainerStyle={styles.page}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        data={visiblePets}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columns}
        refreshing={status === 'loading' && pets.length > 0}
        onRefresh={refreshPets}
        renderItem={({ item, index }) => {
          const { background } = backgrounds[index % backgrounds.length];
          return (
            <PetCard pet={item} background={background}
              onOpen={() => navigation.navigate('PetDetail', { pet: item, background })} />
          );
        }}
        ListHeaderComponent={
          <View style={{ gap: spacing.lg }}>
            <View style={styles.row}>
              <PawPrint size={30} color={accent} />
              <Text style={[typography.displayMobile, { color: colors.primary, flex: 1 }]}>Patitas</Text>
              <CustomButton
                iconOnly
                icon={colors.dark ? Sun : Moon}
                label={colors.dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
                onPress={toggleTheme}
              />
              <CustomButton iconOnly icon={LogOut} label="Cerrar sesión" onPress={signOut} />
            </View>
            <View style={styles.row}>
              <View style={styles.fill}>
                <CustomInput
                  label="Buscar por nombre o raza" hideLabel icon={Search}
                  placeholder="Nombre o raza…" returnKeyType="search"
                  autoCorrect={false} value={search} onChangeText={setSearch}
                  style={typography.bodySm}
                  trailing={search ? (
                    <Pressable accessibilityRole="button" accessibilityLabel="Borrar búsqueda"
                      onPress={() => setSearch('')} style={styles.clear}>
                      <X size={17} color={colors.muted} />
                    </Pressable>
                  ) : undefined}
                />
              </View>
              <Pressable
                accessibilityRole="button" accessibilityLabel="Filtrar mascotas"
                accessibilityState={{ expanded: showFilters }}
                onPress={() => setShowFilters(!showFilters)}
                style={({ pressed }) => [styles.filter, { opacity: pressed ? 0.75 : 1 }]}>
                <SlidersHorizontal size={20} color={pastel.amber.text} />
              </Pressable>
            </View>
            {showFilters ? (
              <View style={styles.options}>
                {filters.map(option => (
                  <Pressable key={option} accessibilityRole="button" accessibilityState={{ selected: filter === option }}
                    onPress={() => setFilter(option)}
                    style={[styles.chip, { backgroundColor: filter === option ? pastel.amber.background : colors.surface }]}>
                    <Text style={[typography.labelMd, { color: filter === option ? pastel.amber.text : colors.text }]}>{option}</Text>
                  </Pressable>
                ))}
              </View>
            ) : filter !== 'Todas' && (
              <Pressable accessibilityRole="button" accessibilityLabel="Quitar filtro" onPress={() => setFilter('Todas')}
                style={[styles.chip, { alignSelf: 'flex-start', backgroundColor: pastel.amber.background }]}>
                <Text style={[typography.labelMd, { color: pastel.amber.text }]}>{filter}</Text>
                <X size={14} color={pastel.amber.text} />
              </Pressable>
            )}
            <View style={styles.row}>
              <Text style={[typography.headlineMd, { color: colors.primary, flex: 1 }]}>Tus mascotas</Text>
              <CustomButton iconOnly icon={Plus} label="Agregar mascota" onPress={addPet} />
            </View>
            {route.params?.cleanupFailed && (
              <Text accessibilityRole="alert" style={[typography.bodySm, { color: colors.error }]}>
                Eliminamos el perfil, pero no pudimos borrar su foto del almacenamiento.
              </Text>
            )}
            {storageError && (
              <Text accessibilityRole="alert" style={[typography.bodySm, { color: colors.error }]}>
                No pudimos guardar tus favoritas en este dispositivo.
              </Text>
            )}
            {status === 'error' && (
              <Card>
                <Text style={[typography.bodyMd, { color: colors.error }]}>No pudimos cargar tus mascotas.</Text>
                <CustomButton label="Reintentar" onPress={refreshPets} />
              </Card>
            )}
          </View>
        }
        ListEmptyComponent={
          status === 'loading' ? (
            <ActivityIndicator accessibilityLabel="Cargando mascotas" color={colors.primary} />
          ) : status === 'ready' ? (
            <Card style={styles.empty}>
              <View style={styles.emptyArt}><PetPlaceholder background={pastel.amber.background} /></View>
              <Text style={[typography.titleLg, { color: colors.text, textAlign: 'center' }]}>
                {pets.length ? 'No encontramos coincidencias' : 'Agrega tu primera mascota'}
              </Text>
              <CustomButton label={pets.length ? 'Limpiar búsqueda y filtros' : 'Agregar mi mascota'}
                onPress={pets.length ? clearFilters : addPet} />
            </Card>
          ) : undefined
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  page: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: spacing.page, gap: spacing.md },
  columns: { justifyContent: 'space-between' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  clear: { width: 40, height: 44, justifyContent: 'center', alignItems: 'center' },
  filter: { backgroundColor: accent, width: 48, height: 48, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  options: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  chip: { minHeight: 44, paddingHorizontal: spacing.md, borderRadius: radius.full, flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  empty: { alignItems: 'center', gap: spacing.lg, padding: spacing.xl },
  emptyArt: { width: 136, height: 119, overflow: 'hidden', borderRadius: radius.xl },
});
