import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import AuthForm from '@/components/auth/AuthForm';
import AuthLayout from '@/components/auth/AuthLayout';
import type { RootStackParamList } from '@/navigation/StackNavigator';

export default function Login({ navigation }: NativeStackScreenProps<RootStackParamList, 'Login'>) {
  const [forgot, setForgot] = useState(false);
  const goBack = () => setForgot(false);

  if (forgot) {
    return (
      <AuthLayout
        title="Recupera tu contraseña"
        description="Escribe tu correo para recibir un enlace y elegir una nueva contraseña."
        onBack={goBack} action="Volver a iniciar sesión" onAction={goBack}>
        <AuthForm key="forgot" mode="forgot" />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Bienvenido de vuelta"
      description="Ingresa para ver las rutinas, vacunas y paseos de tus mascotas."
      prompt="¿Aún no tienes cuenta?" action="Regístrate" onAction={() => navigation.navigate('Register')}>
      <AuthForm key="login" mode="login" onForgot={() => setForgot(true)} />
    </AuthLayout>
  );
}
