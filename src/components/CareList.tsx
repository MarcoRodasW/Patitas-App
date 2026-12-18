import { useFocusEffect } from '@react-navigation/native';
import Archive from 'lucide-react-native/icons/archive';
import Plus from 'lucide-react-native/icons/plus';
import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, AppState, Pressable, StyleSheet, Text, View } from 'react-native';

import { pastel, radius, spacing, typography, useColors } from '@/theme';
import { addCare, frequencies, loadCare, localDay, markCare, periodFor, setArchived, type Frequency, type PetCare } from '@/utils/care';
import Card from './Card';
import Checkbox from './Checkbox';
import CustomButton from './CustomButton';
import CustomInput from './CustomInput';

type GroupProps = {
  group: PetCare;
  single: boolean;
  today: string;
  refresh: () => Promise<void>;
};

function CareGroup({ group, single, today, refresh }: GroupProps) {
  const Container = single ? View : Card;
  const colors = useColors();
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('daily');
  const [showArchived, setShowArchived] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const active = group.pet_cares.filter(item => !item.archived);
  const archived = group.pet_cares.filter(item => item.archived);
  const done = active.filter(item => periodFor(item, today).done).length;

  async function change(action: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await action();
      await refresh();
    } catch {
      setError('No pudimos guardar el cambio. Revisa tu conexión e inténtalo de nuevo.');
    } finally {
      setBusy(false);
    }
  }

  function save() {
    const name = title.trim();
    if (!name) return setError('Escribe el nombre del cuidado.');
    if (active.some(item => item.title.toLowerCase() === name.toLowerCase() && item.frequency === frequency)) {
      return setError('Este cuidado ya existe con esa frecuencia.');
    }
    void change(async () => {
      await addCare(group.id, name, frequency);
      setAdding(false);
      setTitle('');
      setFrequency('daily');
    });
  }

  const controls = (
    <>
      {!!error && <Text accessibilityRole="alert" style={[typography.bodySm, { color: colors.error }]}>{error}</Text>}
      {adding ? (
        <>
          <CustomInput label="Nuevo cuidado" placeholder="Ej. Dar la pastilla" maxLength={120}
            value={title} onChangeText={setTitle} editable={!busy} />
          <Text style={[typography.labelLg, { color: colors.text }]}>Frecuencia</Text>
          <View style={styles.options}>
            {(Object.keys(frequencies) as Frequency[]).map(key => (
              <Pressable key={key} accessibilityRole="radio" accessibilityState={{ checked: frequency === key }}
                onPress={() => setFrequency(key)} disabled={busy}
                style={[styles.choice, { backgroundColor: frequency === key ? pastel.amber.background : colors.background }]}>
                <Text style={[typography.labelMd, { color: frequency === key ? pastel.amber.text : colors.text }]}>{frequencies[key]}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={[typography.bodySm, { color: colors.muted }]}>La rutina empieza hoy.</Text>
          <CustomButton label="Guardar cuidado" onPress={save} loading={busy} />
          <Pressable accessibilityRole="button" disabled={busy} style={styles.link} onPress={() => { setAdding(false); setError(''); }}>
            <Text style={[typography.labelLg, { color: colors.muted }]}>Cancelar</Text>
          </Pressable>
        </>
      ) : !single && (
        <CustomButton icon={Plus} label="Agregar cuidado" accessibilityLabel={'Agregar cuidado para ' + group.name}
          onPress={() => setAdding(true)} disabled={busy} />
      )}
    </>
  );

  return (
    <Container style={styles.section}>
      <View style={styles.row}>
        <Text style={[typography.headlineMd, { flexShrink: 1, color: colors.text }]}>
          {single ? 'Cuidados' : group.name}
        </Text>
        {single && !adding && (
          <Pressable accessibilityRole="button" accessibilityLabel={'Agregar cuidado para ' + group.name}
            disabled={busy} hitSlop={7} onPress={() => setAdding(true)}
            style={({ pressed }) => [styles.add, { backgroundColor: colors.primary, opacity: pressed || busy ? 0.7 : 1 }]}>
            <Plus size={17} color={colors.onPrimary} />
          </Pressable>
        )}
        <View style={styles.fill} />
        <View style={[styles.count, { backgroundColor: done && done === active.length ? pastel.mint.background : pastel.amber.background }]}>
          <Text style={[typography.labelMd, { color: pastel.amber.text }]}>{done} de {active.length}</Text>
        </View>
      </View>
      {single && controls}
      {!active.length && !adding && (
        <Text style={[typography.bodyMd, { color: colors.muted }]}>Aún no hay cuidados activos.</Text>
      )}
      {active.map(care => {
        const period = periodFor(care, today);
        const date = period.next.split('-').reverse().join('/');
        return (
          <View key={care.id} style={[styles.task, { borderColor: colors.border }]}>
            <View style={styles.row}>
              <View style={styles.fill}>
                <Checkbox label={care.title} checked={period.done} disabled={busy}
                  onChange={checked => void change(() => markCare(care, today, checked))} />
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel={'Archivar ' + care.title} disabled={busy}
                style={styles.icon} onPress={() => void change(() => setArchived(care))}>
                <Archive size={17} color={colors.muted} />
              </Pressable>
            </View>
            <Text style={[typography.bodySm, { color: colors.muted, marginLeft: 36 }]}>
              {frequencies[care.frequency]} · {period.done ? 'Se renueva el ' + date : 'Pendiente'}
            </Text>
          </View>
        );
      })}
      {!!archived.length && (
        <View>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: showArchived }}
            onPress={() => setShowArchived(!showArchived)} style={styles.link}>
            <Text style={[typography.labelMd, { color: colors.secondary }]}>
              {showArchived ? 'Ocultar archivados' : 'Ver archivados'} ({archived.length})
            </Text>
          </Pressable>
          {showArchived && archived.map(care => (
            <View key={care.id} style={styles.row}>
              <Text style={[styles.fill, typography.bodySm, { color: colors.muted }]}>{care.title} · {frequencies[care.frequency]}</Text>
              <Pressable accessibilityRole="button" style={styles.link} disabled={busy} onPress={() => void change(() => setArchived(care))}>
                <Text style={[typography.labelMd, { color: colors.secondary }]}>Restaurar</Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}
      {!single && controls}
    </Container>
  );
}

export default function CareList({ petId }: { petId?: string }) {
  const colors = useColors();
  const [groups, setGroups] = useState<PetCare[]>();
  const [today, setToday] = useState(localDay);
  const [failed, setFailed] = useState(false);
  const request = useRef<AbortController | null>(null);

  const refresh = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setToday(localDay());
    try {
      const data = await loadCare(controller.signal, petId);
      if (controller.signal.aborted) return;
      setGroups(data);
      setFailed(false);
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    }
  }, [petId]);

  useFocusEffect(useCallback(() => {
    void refresh();
    const app = AppState.addEventListener('change', state => { if (state === 'active') void refresh(); });
    const midnight = new Date(today + 'T00:00:00');
    midnight.setHours(24, 0, 0, 0);
    const timer = setTimeout(() => setToday(localDay()), midnight.getTime() - Date.now());
    return () => {
      clearTimeout(timer);
      app.remove();
      request.current?.abort();
    };
  }, [refresh, today]));

  const Container = petId ? View : Card;
  if (failed) return (
    <Container style={styles.section}>
      <Text style={[typography.bodyMd, { color: colors.error }]}>No pudimos cargar los cuidados.</Text>
      <CustomButton label="Reintentar" onPress={refresh} />
    </Container>
  );
  if (!groups) return <ActivityIndicator color={colors.primary} />;
  if (!groups.length) return <Text style={[typography.bodyMd, { color: colors.muted }]}>
    {petId ? 'Perfil no disponible.' : 'Agrega una mascota en Inicio para crear su primera rutina.'}
  </Text>;
  return <>{groups.map(group => (
    <CareGroup key={group.id} group={group} single={!!petId} today={today} refresh={refresh} />
  ))}</>;
}

const styles = StyleSheet.create({
  section: { gap: spacing.md },
  add: { width: 30, height: 30, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  fill: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  count: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full },
  task: { borderTopWidth: 1, paddingBottom: spacing.xs },
  icon: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  link: { minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  options: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  choice: { flexGrow: 1, paddingHorizontal: spacing.sm, minHeight: 44, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
});
