import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Camera from 'lucide-react-native/icons/camera';
import PawPrint from 'lucide-react-native/icons/paw-print';
import Sparkles from 'lucide-react-native/icons/sparkles';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import Card from '@/components/Card';
import CustomButton from '@/components/CustomButton';
import CustomInput from '@/components/CustomInput';
import PetIllustration from '@/components/auth/PetIllustration';
import { useAuth } from '@/context/AuthContext';
import type { RootStackParamList } from '@/navigation/StackNavigator';
import { pastel, radius, spacing, typography, useColors } from '@/theme';
import { capturePet, classifyPet, savePet } from '@/utils/pets';
import { supabase } from '@/utils/supabase';

export default function Onboarding({ navigation }: NativeStackScreenProps<RootStackParamList, 'Onboarding'>) {
  const { session } = useAuth();
  const userId = session?.user.id;
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  const [checking, setChecking] = useState(true);
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [species, setSpecies] = useState('');
  const [breed, setBreed] = useState('');
  const [manual, setManual] = useState(false);
  const [edited, setEdited] = useState(false);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState<'picker' | 'scan' | null>(null);
  const locked = !!busy || saving;
  const validAge = /^\d{1,3}$/.test(age);
  const finish = () => navigation.replace('MainTabs');

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    async function checkPets() {
      const { data, error } = await supabase.from('pets').select('id')
        .eq('user_id', userId).limit(1).abortSignal(controller.signal);
      if (controller.signal.aborted) return;
      // Home already handles connection failures. Only offer onboarding on a confirmed empty list.
      if (error || data.length) navigation.replace('MainTabs');
      else setChecking(false);
    }
    void checkPets();
    return () => controller.abort();
  }, [navigation, userId]);

  async function scan(source: 'camera' | 'library') {
    if (locked) return;
    setBusy('picker');
    setMessage('');
    try {
      const result = await capturePet(source);
      if (!result) return;
      if (result === 'denied') {
        setMessage('Permite el acceso a la cámara en Ajustes o elige una foto de la galería.');
        return;
      }
      setPhoto(result.uri);
      setSpecies('');
      setBreed('');
      setManual(false);
      setEdited(false);
      setBusy('scan');
      const { data, error } = await classifyPet(result.base64);
      if (error || !data?.species) {
        setManual(true);
        setMessage(error ? 'No pudimos analizar la foto. Puedes completar los datos a mano.'
          : 'No distinguimos una mascota. Prueba otra foto o completa los datos a mano.');
        return;
      }
      setSpecies(data.species);
      setBreed(data.breed ?? '');
      if (!data.breed) setMessage('No pudimos identificar la raza. Puedes añadirla o dejarla vacía.');
    } catch {
      setMessage('No pudimos procesar la foto. Prueba otra o completa los datos a mano.');
      setManual(true);
    } finally {
      setBusy(null);
    }
  }

  async function save() {
    setSubmitted(true);
    if (!userId || !name.trim() || !validAge || locked) return;
    setSaving(true);
    try {
      await savePet(userId, {
        name: name.trim(), age: Number(age), age_months: null, weight_kg: null,
        species: species.trim() || null, breed: breed.trim() || null,
      }, photo);
      finish();
    } catch {
      setMessage('No pudimos guardar tu mascota. Revisa la conexión e inténtalo de nuevo.');
      setSaving(false);
    }
  }

  if (checking) return <ActivityIndicator style={styles.fill} color={colors.primary} />;
  const summary = [species.trim(), breed.trim()].filter(Boolean).join(' · ');

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.fill}>
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>
          <View style={styles.main}>
            <View style={styles.row}>
              <View style={styles.brand}><PawPrint size={18} color={pastel.amber.text} fill={pastel.amber.text} /></View>
              <Text style={[typography.titleLg, styles.fill, { color: colors.primary }]}>Patitas</Text>
              <Pressable accessibilityRole="button" onPress={finish} disabled={saving} style={styles.link}>
                <Text style={[typography.labelMd, styles.skip, { color: colors.text, backgroundColor: colors.surface }]}>Omitir</Text>
              </Pressable>
            </View>
            <View style={styles.intro}>
              <View style={styles.badge}>
                <Sparkles size={13} color={pastel.lavender.text} />
                <Text style={[typography.labelMd, { color: pastel.lavender.text }]}>Registro inteligente</Text>
              </View>
              <Text accessibilityRole="header" style={[typography.displayMobile, { color: colors.primary }]}>Agrega a tu mascota</Text>
              <Text style={[typography.bodyMd, { color: colors.muted }]}>
                Toma una foto y escribe su nombre y edad. Enviaremos la foto a Gemini para sugerir su especie y raza.
              </Text>
            </View>
            <Card style={{ padding: spacing.md }}>
              <View style={styles.hero}>
                {photo ? <Image source={{ uri: photo }} style={StyleSheet.absoluteFill} /> : <PetIllustration />}
                {!!summary && !manual && !edited && (
                  <View style={styles.result}>
                    <Text numberOfLines={1} style={[typography.labelMd, { color: pastel.mint.text }]}>IA · {summary}</Text>
                  </View>
                )}
                <Pressable accessibilityRole="button" onPress={() => scan('camera')} disabled={locked}
                  style={({ pressed }) => [styles.camera, { opacity: pressed ? 0.7 : 1 }]}>
                  <Camera size={17} color="white" />
                  <Text style={[typography.labelMd, { color: 'white' }]}>{photo ? 'Repetir foto' : 'Tomar foto'}</Text>
                </Pressable>
              </View>
              <View style={styles.links}>
                <Pressable accessibilityRole="button" onPress={() => scan('library')} disabled={locked} style={styles.link}>
                  <Text style={[typography.labelMd, { color: colors.secondary }]}>Elegir de galería</Text>
                </Pressable>
                <Pressable accessibilityRole="button" disabled={locked} onPress={() => setManual(!manual)} style={styles.link}>
                  <Text style={[typography.labelMd, { color: colors.secondary }]}>{manual ? 'Ocultar campos' : 'Editar datos'}</Text>
                </Pressable>
              </View>
              <CustomInput label="Nombre de tu mascota" placeholder="Ej. Toby" icon={PawPrint}
                value={name} onChangeText={setName} maxLength={80} editable={!saving}
                error={submitted && !name.trim() ? 'Escribe su nombre.' : undefined} />
              <CustomInput label="Edad en años" inputMode="numeric" placeholder="0 si tiene menos de un año"
                value={age} onChangeText={setAge} editable={!saving}
                error={submitted && !validAge ? 'Escribe su edad en años cumplidos.' : undefined} />
              {manual && (
                <>
                  <CustomInput label="Especie" value={species} onChangeText={value => { setSpecies(value); setEdited(true); }} maxLength={40} editable={!locked} />
                  <CustomInput label="Raza" value={breed} onChangeText={value => { setBreed(value); setEdited(true); }} maxLength={80} editable={!locked} />
                </>
              )}
              {!!message && <Text accessibilityRole="alert" style={[typography.bodySm, { color: colors.muted }]}>{message}</Text>}
            </Card>
          </View>
          <View style={[styles.footer, { paddingBottom: Math.max(bottom, spacing.xl) }]}>
            <View style={styles.row}>
              <View style={styles.fill}>
                <Text style={[typography.labelMd, { color: pastel.amber.text }]}>{edited ? 'Datos de tu mascota' : 'Clasificación sugerida'}</Text>
                <Text accessibilityLiveRegion="polite" style={[typography.titleLg, { color: pastel.amber.text }]}>
                  {busy === 'scan' ? 'Analizando la foto…' : summary || 'Especie y raza por identificar'}
                </Text>
              </View>
              <View style={styles.spark}>
                {busy ? <ActivityIndicator color={pastel.amber.text} /> : <Sparkles size={18} color={pastel.amber.text} />}
              </View>
            </View>
            <CustomButton label="Guardar mascota" showArrow loading={saving} disabled={!!busy} onPress={save} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  page: { flexGrow: 1, width: '100%', maxWidth: 520, alignSelf: 'center' },
  main: { flexGrow: 1, padding: spacing.page, paddingTop: spacing.md, gap: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  brand: { backgroundColor: pastel.amber.background, borderRadius: radius.full, padding: 9 },
  link: { minHeight: 44, justifyContent: 'center' },
  skip: { borderRadius: radius.full, overflow: 'hidden', paddingVertical: 6, paddingHorizontal: spacing.md },
  intro: { gap: spacing.sm, marginTop: spacing.lg },
  badge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    backgroundColor: pastel.lavender.background, borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  hero: { width: '100%', aspectRatio: 1.9, borderRadius: radius.md, overflow: 'hidden', backgroundColor: pastel.amber.background },
  result: { position: 'absolute', left: spacing.sm, top: spacing.sm, maxWidth: '90%', backgroundColor: pastel.mint.background,
    borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  camera: { position: 'absolute', bottom: spacing.sm, right: spacing.sm, paddingHorizontal: spacing.md, minHeight: 44,
    flexDirection: 'row', gap: spacing.xs, alignItems: 'center', borderRadius: radius.full, backgroundColor: '#1E1E1E' },
  links: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginVertical: -spacing.sm },
  footer: { backgroundColor: pastel.amber.background, borderTopLeftRadius: radius.xxl, borderTopRightRadius: radius.xxl,
    padding: spacing.xl, gap: spacing.lg },
  spark: { padding: spacing.md, borderRadius: radius.full, backgroundColor: 'white' },
});
