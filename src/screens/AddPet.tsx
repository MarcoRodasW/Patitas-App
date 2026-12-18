import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ImagePlus from 'lucide-react-native/icons/image-plus';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomButton from '@/components/CustomButton';
import CustomInput from '@/components/CustomInput';
import { useAuth } from '@/context/AuthContext';
import type { RootStackParamList } from '@/navigation/StackNavigator';
import { pastel, radius, spacing, typography, useColors } from '@/theme';
import { createPet, pickPetPhoto } from '@/utils/pets';

export default function AddPet({ navigation }: NativeStackScreenProps<RootStackParamList, 'AddPet'>) {
  const colors = useColors();
  const { session } = useAuth();
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [months, setMonths] = useState('');
  const [species, setSpecies] = useState('');
  const [weight, setWeight] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [picking, setPicking] = useState(false);
  const busy = saving || picking;
  const validAge = /^\d{1,3}$/.test(age);
  const underOneYear = validAge && Number(age) === 0;
  const validMonths = !underOneYear || !months || (/^\d{1,2}$/.test(months) && Number(months) < 12);
  const kg = weight.trim().replace(',', '.');
  const validWeight = !kg || (/^\d{1,4}(\.\d{1,3})?$/.test(kg) && Number(kg) > 0);

  async function choosePhoto() {
    setError('');
    setPicking(true);
    try {
      const uri = await pickPetPhoto();
      if (uri) setPhoto(uri);
    } catch {
      setError('No pudimos abrir esa foto. Prueba con otra imagen.');
    } finally {
      setPicking(false);
    }
  }

  async function save() {
    setSubmitted(true);
    setError('');
    if (!session || !name.trim() || !validAge || !validMonths || !validWeight || busy) return;
    setSaving(true);
    try {
      await createPet(session.user.id, {
        name: name.trim(), breed: breed.trim() || null, age: Number(age),
        age_months: underOneYear && months ? Number(months) : null,
        species: species.trim() || null, weight_kg: kg ? Number(kg) : null,
      }, photo);
      if (navigation.isFocused()) navigation.goBack();
    } catch {
      setError('No pudimos guardar la mascota. Revisa tu conexión y vuelve a intentarlo.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.fill}>
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
          <View style={styles.row}>
            <Pressable accessibilityRole="button" accessibilityLabel="Volver" onPress={navigation.goBack}
              disabled={saving} style={[styles.back, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <ChevronLeft color={colors.text} size={22} />
            </Pressable>
            <Text accessibilityRole="header" style={[typography.headlineMd, { color: colors.primary, flex: 1 }]}>Agregar mascota</Text>
          </View>
          <View style={styles.center}>
            <Pressable accessibilityRole="button" disabled={busy} onPress={choosePhoto} style={styles.center}>
              {photo ? <Image style={styles.photo} source={{ uri: photo }} /> : (
                <View style={styles.photo}><ImagePlus color={pastel.amber.text} size={34} /></View>
              )}
              <Text style={[typography.labelLg, { color: colors.secondary }]}>
                {picking ? 'Preparando foto…' : photo ? 'Cambiar foto' : 'Agregar foto (opcional)'}
              </Text>
            </Pressable>
            {photo && <Pressable accessibilityRole="button" disabled={busy} onPress={() => setPhoto(null)} hitSlop={6}>
              <Text style={[typography.bodySm, { color: colors.muted }]}>Quitar foto</Text>
            </Pressable>}
          </View>
          <CustomInput label="Nombre" placeholder="Ej. Luna" value={name} onChangeText={setName}
            maxLength={80} editable={!saving} autoCapitalize="words"
            error={submitted && !name.trim() ? 'Escribe el nombre de tu mascota.' : undefined} />
          <CustomInput label="Especie (opcional)" placeholder="Ej. Gato" value={species}
            onChangeText={setSpecies} maxLength={40} editable={!saving} />
          <CustomInput label="Raza (opcional)" placeholder="Ej. Mestiza" value={breed}
            onChangeText={setBreed} maxLength={80} editable={!saving} />
          <CustomInput label="Edad en años" placeholder="Ej. 3" value={age} onChangeText={setAge}
            inputMode="numeric" editable={!saving} hint="Si tiene menos de un año, escribe 0."
            error={submitted && !validAge ? 'Escribe la edad en años cumplidos, sin decimales.' : undefined} />
          {underOneYear && (
            <CustomInput label="Meses cumplidos (opcional)" placeholder="Ej. 8" value={months}
              onChangeText={setMonths} inputMode="numeric" editable={!saving}
              error={submitted && !validMonths ? 'Escribe un número del 0 al 11.' : undefined} />
          )}
          <CustomInput label="Peso en kg (opcional)" placeholder="Ej. 3,4" value={weight}
            onChangeText={setWeight} inputMode="decimal" editable={!saving}
            error={submitted && !validWeight ? 'Escribe un peso positivo con hasta tres decimales.' : undefined} />
          {!!error && <Text accessibilityRole="alert" style={[typography.bodyMd, { color: colors.error }]}>{error}</Text>}
          <CustomButton label="Guardar mascota" loading={saving} disabled={picking} onPress={save} showArrow />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  page: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: spacing.page, gap: spacing.xl },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  back: { width: 46, height: 46, borderRadius: radius.full, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', gap: spacing.md },
  photo: { width: 112, height: 112, borderRadius: radius.full, backgroundColor: pastel.amber.background, alignItems: 'center', justifyContent: 'center' },
});
