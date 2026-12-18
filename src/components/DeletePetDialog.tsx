import Trash2 from 'lucide-react-native/icons/trash-2';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { radius, spacing, typography, useColors } from '@/theme';
import { deletePet, type Pet } from '@/utils/pets';
import CustomButton from './CustomButton';

type Props = {
  pet: Pet;
  onCancel: () => void;
  onDeleted: (cleanupFailed: boolean) => void;
};

export default function DeletePetDialog({ pet, onCancel, onDeleted }: Props) {
  const colors = useColors();
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  async function confirm() {
    if (deleting) return;
    setDeleting(true);
    setFailed(false);
    try {
      const { cleanupFailed } = await deletePet(pet.id);
      onDeleted(cleanupFailed);
    } catch {
      setFailed(true);
      setDeleting(false);
    }
  }

  return (
    <Modal transparent animationType="fade" onRequestClose={() => { if (!deleting) onCancel(); }}>
      <View style={styles.overlay}>
        <View style={[styles.panel, { backgroundColor: colors.background }]} accessibilityViewIsModal>
          <ScrollView contentContainerStyle={styles.content}>
            <Trash2 size={26} color={colors.error} />
            <Text accessibilityRole="header" style={[typography.headlineMd, { color: colors.primary }]}>
              ¿Eliminar a {pet.name}?
            </Text>
            <Text style={[typography.bodyMd, { color: colors.muted }]}>
              Se eliminarán su perfil, sus cuidados{pet.image_path ? ', su foto' : ''} y su historial. Esta acción no se puede deshacer.
            </Text>
            {failed && (
              <Text accessibilityRole="alert" style={[typography.bodySm, { color: colors.error }]}>
                No pudimos confirmar la eliminación. Revisa tu conexión e inténtalo de nuevo.
              </Text>
            )}
            <Pressable accessibilityRole="button" disabled={deleting} onPress={onCancel} style={styles.cancel}>
              <Text style={[typography.labelLg, { color: colors.primary }]}>Cancelar</Text>
            </Pressable>
            <CustomButton label="Sí, eliminar" loading={deleting} onPress={confirm} style={{ backgroundColor: colors.error }} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(20,18,16,0.5)', justifyContent: 'center', alignItems: 'center', padding: spacing.page },
  panel: { width: '100%', maxWidth: 400, maxHeight: '85%', borderRadius: radius.xl, overflow: 'hidden' },
  content: { padding: spacing.xl, gap: spacing.lg },
  cancel: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
