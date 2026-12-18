import type { NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabsNavigator, { type TabsParamList } from './StackTabsNavigation';
import { useAuth } from '@/context/AuthContext';
import Login from '@/screens/Login';
import Register from '@/screens/Register';
import ResetPassword from '@/screens/ResetPassword';
import AddPet from '@/screens/AddPet';
import Onboarding from '@/screens/Onboarding';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ResetPassword: undefined;
  AddPet: undefined;
  Onboarding: undefined;
  MainTabs: NavigatorScreenParams<TabsParamList> | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackNavigator() {
  const { session, recovering } = useAuth();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {session && recovering ? (
        <Stack.Screen name="ResetPassword" component={ResetPassword} />
      ) : session ? (
        <Stack.Group navigationKey={session.user.id}>
          <Stack.Screen name="Onboarding" component={Onboarding} options={{ title: 'Tu primera mascota', animation: 'none' }} />
          <Stack.Screen name="MainTabs" component={TabsNavigator} />
          <Stack.Screen name="AddPet" component={AddPet} options={{ title: 'Agregar mascota' }} />
        </Stack.Group>
      ) : (
        <>
          <Stack.Screen name="Login" component={Login} options={{ title: 'Iniciar sesión' }} />
          <Stack.Screen name="Register" component={Register} options={{ title: 'Crear cuenta' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
