import * as Location from 'expo-location';
import LocateFixed from 'lucide-react-native/icons/locate-fixed';
import Navigation from 'lucide-react-native/icons/navigation';
import Phone from 'lucide-react-native/icons/phone';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, Linking, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '@/components/Card';
import CustomButton from '@/components/CustomButton';
import VetMap from '@/components/VetMap';
import vets from '@/data/vets.json';
import { pastel, spacing, typography, useColors } from '@/theme';
import { distanceKm, nearest, type Coords, type Vet } from '@/utils/vets';

const fallbackCenter: Coords = { lat: 14.08, lon: -87.21 }; // Tegucigalpa

async function currentPosition(): Promise<Coords | null> {
  try {
    const { granted } = await Location.requestForegroundPermissionsAsync();
    if (!granted) return null;
    const position = await Location.getLastKnownPositionAsync({ maxAge: 5 * 60_000 })
      ?? await Promise.race([
        Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
        new Promise<null>(resolve => setTimeout(resolve, 15_000, null)),
      ]);
    return position && { lat: position.coords.latitude, lon: position.coords.longitude };
  } catch {
    return null; // GPS apagado o no disponible
  }
}

const open = (url: string) => void Linking.openURL(url).catch(() => {});

export default function Vets() {
  const colors = useColors();
  const [user, setUser] = useState<Coords | null>(null);
  const [center, setCenter] = useState<Coords & { at?: number }>(fallbackCenter);
  const [moved, setMoved] = useState<Coords | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [locating, setLocating] = useState(true);
  const list = useRef<FlatList<Vet>>(null);

  const locate = useCallback(async () => {
    setLocating(true);
    const position = await currentPosition();
    setLocating(false);
    setUser(position);
    if (!position) return;
    setCenter({ ...position, at: Date.now() }); // recentra aunque las coordenadas no cambien
    setMoved(null);
    setSelectedId(null);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial
    void locate();
  }, [locate]);

  const select = (id: string) => {
    setSelectedId(id);
    list.current?.scrollToOffset({ offset: 0, animated: true });
  };

  // La seleccionada va primero para que se vea al tocar su marcador.
  const ordered = nearest(vets, moved ?? center)
    .sort((a, b) => Number(b.id === selectedId) - Number(a.id === selectedId));

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.page, paddingVertical: spacing.md }}>
        <Text accessibilityRole="header" style={[typography.displayMobile, { color: colors.text, flex: 1 }]}>Veterinarias</Text>
        <CustomButton iconOnly icon={LocateFixed} label="Buscar cerca de mí" loading={locating} onPress={locate} />
      </View>

      <View style={{ flex: 1 }}>
        <VetMap center={center} user={user} vets={vets} selectedId={selectedId} onSelect={select} onMove={setMoved} />
      </View>

      <FlatList
        ref={list}
        style={{ flex: 1 }}
        contentContainerStyle={{ width: '100%', maxWidth: 560, alignSelf: 'center', padding: spacing.lg, gap: spacing.md }}
        data={ordered}
        keyExtractor={vet => vet.id}
        ListHeaderComponent={
          <View style={{ gap: spacing.sm }}>
            {!user && !locating && <Text style={[typography.bodyMd, { color: colors.secondary }]}>
              No pudimos obtener tu ubicación. Mueve el mapa para ver las veterinarias de cada zona.
            </Text>}
            <Text style={[typography.bodySm, { color: colors.muted }]}>
              Solo Honduras. Llama para confirmar el horario antes de ir. Datos: Overture Maps Foundation y Meta.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const ink = item.id === selectedId ? pastel.amber.text : undefined;
          return (
            <Card tone={ink ? 'amber' : undefined} style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Pressable accessibilityRole="button" accessibilityState={{ selected: !!ink }}
                accessibilityHint="Muestra la veterinaria en el mapa" onPress={() => select(item.id)} style={{ flex: 1, gap: spacing.xs }}>
                <Text style={[typography.titleLg, { color: ink ?? colors.text }]}>{item.name}</Text>
                {!!item.address && <Text style={[typography.bodyMd, { color: ink ?? colors.muted }]}>{item.address}</Text>}
                {user && <Text style={[typography.bodySm, { color: ink ?? colors.secondary }]}>
                  A {distanceKm(user, item).toFixed(1)} km
                </Text>}
              </Pressable>
              {item.phone && <CustomButton iconOnly icon={Phone} label={`Llamar a ${item.name}`} onPress={() => open(`tel:${item.phone}`)} />}
              <CustomButton iconOnly icon={Navigation} label={`Cómo llegar a ${item.name}`}
                onPress={() => open(`https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`)} />
            </Card>
          );
        }}
      />
    </SafeAreaView>
  );
}
