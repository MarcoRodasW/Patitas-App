import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import PetForm from '@/components/PetForm';
import type { RootStackParamList } from '@/navigation/StackNavigator';

export default function AddPet({ navigation }: NativeStackScreenProps<RootStackParamList, 'AddPet'>) {
  return <PetForm onSaved={() => navigation.goBack()} />;
}
