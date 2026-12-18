import type { NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabsNavigator, { type TabsParamList } from './StackTabsNavigation';
import { useAuth } from '@/context/AuthContext';
import Login from '@/screens/Login';
import Register from '@/screens/Register';
import ResetPassword from '@/screens/ResetPassword';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ResetPassword: undefined;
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
        <Stack.Screen navigationKey={session.user.id} name="MainTabs" component={TabsNavigator} />
      ) : (
        <>
          <Stack.Screen name="Login" component={Login} options={{ title: 'Iniciar sesión' }} />
          <Stack.Screen name="Register" component={Register} options={{ title: 'Crear cuenta' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
