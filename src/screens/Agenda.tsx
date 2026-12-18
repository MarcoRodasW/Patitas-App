import { useFocusEffect } from '@react-navigation/native';
import Check from 'lucide-react-native/icons/check';
import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '@/components/Card';
import CustomButton from '@/components/CustomButton';
import { pastel, radius, spacing, typography, useColors } from '@/theme';
import { supabase } from '@/utils/supabase';

const pageSize = 30;

async function history(offset: number, signal: AbortSignal) {
  const { data, error } = await supabase.from('care_completions')
    .select('care_id,period_start,completed_at,pet_cares!inner(title,pets!inner(name))')
    .order('completed_at', { ascending: false }).order('care_id')
    .range(offset, offset + pageSize).abortSignal(signal);
  if (error) throw error;
  return data as unknown as { care_id: string; period_start: string; completed_at: string; pet_cares: { title: string; pets: { name: string } } }[];
}

export default function Agenda() {
  const colors = useColors();
  const [items, setItems] = useState<Awaited<ReturnType<typeof history>>>([]);
  const [status, setStatus] = useState<'loading' | 'error' | 'more' | 'end'>('loading');
  const current = useRef<AbortController | null>(null);

  const load = useCallback(async (offset: number) => {
    current.current?.abort();
    const request = new AbortController();
    current.current = request;
    setStatus('loading');
    try {
      const rows = await history(offset, request.signal);
      if (request.signal.aborted) return;
      setItems(previous => [...(offset ? previous : []), ...rows.slice(0, pageSize)]);
      setStatus(rows.length > pageSize ? 'more' : 'end');
    } catch {
      if (!request.signal.aborted) setStatus('error');
    }
  }, []);

  useFocusEffect(useCallback(() => {
    void load(0);
    return () => current.current?.abort();
  }, [load]));

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1 }}>
      <FlatList
        contentContainerStyle={{ width: '100%', maxWidth: 560, alignSelf: 'center', padding: spacing.page, gap: spacing.lg }}
        ListHeaderComponent={<View style={{ gap: spacing.sm }}>
          <Text accessibilityRole="header" style={[typography.displayMobile, { color: colors.text }]}>Agenda</Text>
          <Text style={[typography.bodyLg, { color: colors.muted }]}>Historial de cuidados realizados</Text>
        </View>}
        data={items}
        keyExtractor={row => row.care_id + row.period_start}
        renderItem={({ item }) => (
          <Card style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ backgroundColor: pastel.mint.background, borderRadius: radius.full, padding: spacing.sm }}>
              <Check size={20} color={pastel.mint.text} />
            </View>
            <View style={{ flex: 1, gap: spacing.xs }}>
              <Text style={[typography.titleLg, { color: colors.text }]}>{item.pet_cares.title}</Text>
              <Text style={[typography.bodyMd, { color: colors.secondary }]}>{item.pet_cares.pets.name}</Text>
              <Text style={[typography.bodySm, { color: colors.muted }]}>
                {new Date(item.completed_at).toLocaleString('es-HN', { dateStyle: 'medium', timeStyle: 'short' })}
              </Text>
            </View>
          </Card>
        )}
        ListEmptyComponent={status === 'end' ? <Text style={[typography.bodyMd, { color: colors.muted }]}>
          Cuando marques un cuidado como realizado, aparecerá aquí.
        </Text> : undefined}
        ListFooterComponent={status === 'loading' ? <ActivityIndicator color={colors.primary} />
          : status === 'end' ? undefined : <CustomButton label={status === 'more' ? 'Ver más' : 'Reintentar'}
            onPress={() => load(status === 'more' ? items.length : 0)} />}
      />
    </SafeAreaView>
  );
}
