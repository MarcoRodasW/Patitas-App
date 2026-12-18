import AuthForm from '@/components/auth/AuthForm';
import AuthLayout from '@/components/auth/AuthLayout';
import { useAuth } from '@/context/AuthContext';

export default function ResetPassword() {
  const { signOut } = useAuth();
  return (
    <AuthLayout title="Cambia tu contraseña" description="Elige una nueva contraseña para tu cuenta de Patitas."
      onBack={signOut} action="Cancelar y cerrar sesión" onAction={signOut}>
      <AuthForm mode="reset" />
    </AuthLayout>
  );
}
