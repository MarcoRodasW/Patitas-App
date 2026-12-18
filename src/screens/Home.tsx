import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '@/components/Card';
import Checkbox from '@/components/Checkbox';
import CustomButton from '@/components/CustomButton';
import CustomInput from '@/components/CustomInput';
import { accent, pastel, radius, spacing, typography, useColors } from '@/theme';

const initialTasks = [
  { label: 'Servir el desayuno', checked: true },
  { label: 'Cambiar el agua', checked: false },
  { label: 'Salir a pasear', checked: false },
];

export default function Home() {
  const colors = useColors();
  const [tasks, setTasks] = useState(initialTasks);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const completed = tasks.filter(task => task.checked).length;
  const tone = completed === tasks.length ? 'mint' : 'amber';
  const ink = pastel[tone].text;

  function addTask() {
    const label = name.trim();
    if (!label) {
      setError('Escribe el cuidado que quieres agregar.');
      return;
    }
    if (tasks.some(task => task.label.toLowerCase() === label.toLowerCase())) {
      setError('Este cuidado ya está en tu lista.');
      return;
    }
    setTasks([...tasks, { label, checked: false }]);
    setName('');
    Keyboard.dismiss();
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.fill}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.fill}>
        <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
          <View style={styles.row}>
            <Ionicons name="paw" size={30} color={accent} />
            <Text style={[typography.displayMobile, { color: colors.primary }]}>Patitas</Text>
          </View>

          <Card tone={tone} style={styles.banner}>
            <View style={styles.row}>
              <Text style={[typography.headlineMd, { color: ink, flex: 1 }]}>
                {completed === tasks.length ? '¡Todo listo por hoy!' : 'Cuidados de hoy'}
              </Text>
              <Text accessibilityLiveRegion="polite" style={[typography.monoSm, { color: ink }]}>
                {completed} de {tasks.length}
              </Text>
            </View>
            <View style={[styles.track, { backgroundColor: ink + '20' }]}>
              <View style={[styles.track, { backgroundColor: ink, width: `${completed / tasks.length * 100}%` }]} />
            </View>
          </Card>

          <Card style={{ gap: spacing.xs }}>
            <Text style={[typography.titleLg, { color: colors.text }]}>Mi rutina</Text>
            {tasks.map(task => (
              <Checkbox
                key={task.label}
                {...task}
                onChange={checked => setTasks(tasks.map(item => item === task ? { ...item, checked } : item))}
              />
            ))}
          </Card>

          <View style={{ gap: spacing.lg }}>
            <CustomInput
              label="Nuevo cuidado"
              icon="paw-outline"
              placeholder="Ej. Cepillar el pelaje"
              value={name}
              error={error}
              onChangeText={text => { setName(text); setError(''); }}
              onSubmitEditing={addTask}
              returnKeyType="done"
            />
            <CustomButton label="Agregar cuidado" icon="add" onPress={addTask} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  page: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: spacing.page, gap: spacing.xl },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  banner: { padding: spacing.xl, gap: spacing.lg },
  track: { height: 8, borderRadius: radius.full },
});
