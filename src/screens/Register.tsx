import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import AuthForm from '@/components/auth/AuthForm';
import AuthLayout from '@/components/auth/AuthLayout';
import type { RootStackParamList } from '@/navigation/StackNavigator';

export default function Register({ navigation }: NativeStackScreenProps<RootStackParamList, 'Register'>) {
  return (
    <AuthLayout
      register
      title="Crea tu cuenta"
      description="Empieza a organizar las vacunas, citas y cuidados diarios de tu mascota."
      onBack={navigation.goBack}
      prompt="¿Ya tienes cuenta?" action="Inicia sesión" onAction={navigation.goBack}>
      <AuthForm mode="register" />
    </AuthLayout>
  );
}
