import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import PetForm from '@/components/PetForm';
import type { HomeStackParamList } from '@/navigation/HomeStack';

export default function EditPet({ navigation, route }: NativeStackScreenProps<HomeStackParamList, 'EditPet'>) {
  const { pet, background } = route.params;
  return (
    <PetForm pet={pet} onSaved={result => navigation.popTo('PetDetail', { ...result, background })} />
  );
}
