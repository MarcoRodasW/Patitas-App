import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '@/context/AuthContext';
import { FavoritePetsContext, useFavoritePetsState } from '@/hooks/useFavoritePets';
import Home from '@/screens/Home';
import PetDetail from '@/screens/PetDetail';
import type { Pet } from '@/utils/pets';

export type HomeStackParamList = {
  PetList: undefined;
  PetDetail: { pet: Pet; background: string };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  const { session } = useAuth();
  const favorites = useFavoritePetsState(session?.user.id);

  return (
    <FavoritePetsContext.Provider value={favorites}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="PetList" component={Home} options={{ title: 'Inicio' }} />
        <Stack.Screen name="PetDetail" component={PetDetail} options={{ title: 'Detalle de mascota' }} />
      </Stack.Navigator>
    </FavoritePetsContext.Provider>
  );
}
