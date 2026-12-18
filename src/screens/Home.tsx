import Moon from 'lucide-react-native/icons/moon';
import LogOut from 'lucide-react-native/icons/log-out';
import PawPrint from 'lucide-react-native/icons/paw-print';
import Plus from 'lucide-react-native/icons/plus';
import Sun from 'lucide-react-native/icons/sun';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '@/components/Card';
import Checkbox from '@/components/Checkbox';
import CustomButton from '@/components/CustomButton';
import CustomInput from '@/components/CustomInput';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { accent, pastel, radius, spacing, typography, useColors } from '@/theme';
import { supabase } from '@/utils/supabase';

type Todo = { id: string | number; name: string };

const initialTasks = [
  { label: 'Servir el desayuno', checked: true },
  { label: 'Cambiar el agua', checked: false },
  { label: 'Salir a pasear', checked: false },
];

export default function Home() {
  const colors = useColors();
  const { toggleTheme } = useTheme();
  const { signOut } = useAuth();
  const [tasks, setTasks] = useState(initialTasks);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (status !== 'loading') return;
    const controller = new AbortController();

    async function getTodos() {
      try {
        const { data, error } = await supabase
          .from('todos')
          .select('id, name')
          .abortSignal(controller.signal);
        if (controller.signal.aborted) return;
        if (error) throw error;
        setTodos(data);
        setStatus('ready');
      } catch (error) {
        if (controller.signal.aborted) return;
        console.warn('Error al consultar todos en Supabase', error);
        setStatus('error');
      }
    }

    void getTodos();
    return () => controller.abort();
  }, [status]);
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
        <FlatList
          contentContainerStyle={styles.page}
          keyboardShouldPersistTaps="handled"
          data={todos}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <Card>
              <Text style={[typography.bodyLg, { color: colors.text }]}>{item.name}</Text>
            </Card>
          )}
          ListEmptyComponent={
            status === 'loading' ? (
              <ActivityIndicator accessibilityLabel="Cargando pendientes" color={colors.primary} />
            ) : status === 'error' ? (
              <Card>
                <Text style={[typography.bodyMd, { color: colors.error }]}>No pudimos cargar tus pendientes.</Text>
                <CustomButton label="Reintentar" onPress={() => setStatus('loading')} />
              </Card>
            ) : (
              <Text style={[typography.bodyMd, { color: colors.muted }]}>No tienes pendientes.</Text>
            )
          }
          ListHeaderComponent={
            <View style={{ gap: spacing.xl }}>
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
                  icon={PawPrint}
                  placeholder="Ej. Cepillar el pelaje"
                  value={name}
                  error={error}
                  onChangeText={text => { setName(text); setError(''); }}
                  onSubmitEditing={addTask}
                  returnKeyType="done"
                />
                <CustomButton label="Agregar cuidado" icon={Plus} onPress={addTask} />
              </View>
              <Text style={[typography.headlineMd, { color: colors.text }]}>Mis pendientes</Text>
            </View>
          }
        />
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
