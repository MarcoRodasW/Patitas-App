import Eye from 'lucide-react-native/icons/eye';
import EyeOff from 'lucide-react-native/icons/eye-off';
import Lock from 'lucide-react-native/icons/lock-keyhole';
import Mail from 'lucide-react-native/icons/mail';
import { useRef, useState, type ComponentRef } from 'react';
import { Keyboard, Pressable, Text, TextInput, View } from 'react-native';

import Checkbox from '@/components/Checkbox';
import CustomButton from '@/components/CustomButton';
import CustomInput from '@/components/CustomInput';
import { recoveryUrl, useAuth } from '@/context/AuthContext';
import { typography, useColors } from '@/theme';
import { supabase } from '@/utils/supabase';

const labels = {
  login: 'Iniciar sesión',
  register: 'Crear cuenta',
  forgot: 'Enviar enlace',
  reset: 'Guardar contraseña',
};

const messages: Record<string, string> = {
  invalid_credentials: 'El correo o la contraseña son incorrectos.',
  email_not_confirmed: 'Confirma tu correo antes de iniciar sesión.',
  user_already_exists: 'Este correo ya tiene una cuenta. Inicia sesión para continuar.',
  email_exists: 'Este correo ya tiene una cuenta. Inicia sesión para continuar.',
  email_address_invalid: 'Revisa tu dirección de correo.',
  weak_password: 'Prueba una contraseña más larga y difícil de adivinar.',
  same_password: 'Elige una contraseña diferente de la anterior.',
  over_email_send_rate_limit: 'Espera unos minutos antes de pedir otro correo.',
  over_request_rate_limit: 'Espera unos minutos y vuelve a intentarlo.',
};

type Props = { mode: keyof typeof labels; onForgot?: () => void };

export default function AuthForm({ mode, onForgot }: Props) {
  const colors = useColors();
  const { finishRecovery } = useAuth();
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const newPassword = mode === 'register' || mode === 'reset';
  const VisibilityIcon = visible ? EyeOff : Eye;

  const emailError = mode !== 'reset' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? 'Escribe un correo válido.' : undefined;
  const passwordError = mode === 'forgot' ? undefined
    : !password ? 'Escribe tu contraseña.'
    : newPassword && (password.length < 8 || !/[a-záéíóúüñ]/i.test(password) || !/[0-9]/.test(password))
      ? 'Usa al menos 8 caracteres con letras y números.' : undefined;
  const missingConsent = mode === 'register' && !accepted;

  function clearFeedback() {
    setError('');
    setNotice('');
  }

  async function submit() {
    if (loading) return;
    Keyboard.dismiss();
    clearFeedback();
    setSubmitted(true);
    if (emailError || passwordError || missingConsent) return;
    setLoading(true);
    const credentials = { email: email.trim(), password };
    try {
      if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(credentials.email, { redirectTo: recoveryUrl() });
        if (error) throw error;
        setNotice('Si existe una cuenta, recibirás un enlace. Ábrelo en este mismo dispositivo y navegador.');
      } else if (mode === 'reset') {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        finishRecovery();
      } else if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp(credentials);
        if (error) throw error;
        if (!data.session) setNotice('Revisa tu correo para confirmar la cuenta y luego inicia sesión.');
      } else {
        const { error } = await supabase.auth.signInWithPassword(credentials);
        if (error) throw error;
      }
    } catch (cause) {
      const code = cause && typeof cause === 'object' && 'code' in cause ? String(cause.code) : '';
      setError(messages[code] ?? 'No pudimos completar la solicitud. Revisa tu conexión y vuelve a intentarlo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {mode !== 'reset' && (
        <CustomInput
          label="Correo electrónico" icon={Mail} placeholder="sofia@patitas.app"
          value={email} onChangeText={value => { setEmail(value); clearFeedback(); }}
          editable={!loading} error={submitted ? emailError : undefined}
          keyboardType="email-address" autoComplete="email" autoCapitalize="none" autoCorrect={false}
          returnKeyType={mode === 'forgot' ? 'send' : 'next'}
          onSubmitEditing={() => mode === 'forgot' ? submit() : passwordRef.current?.focus()}
        />
      )}
      {mode !== 'forgot' && (
        <View>
          <CustomInput
            ref={passwordRef} label={mode === 'reset' ? 'Nueva contraseña' : 'Contraseña'}
            icon={Lock} placeholder={newPassword ? 'Mínimo 8 caracteres' : '••••••••'}
            value={password} onChangeText={value => { setPassword(value); clearFeedback(); }}
            autoCapitalize="none" autoCorrect={false} editable={!loading}
            autoComplete={newPassword ? 'new-password' : 'current-password'}
            secureTextEntry={!visible} returnKeyType="done" onSubmitEditing={submit}
            hint={newPassword ? 'Usa al menos 8 caracteres con letras y números.' : undefined}
            error={submitted ? passwordError : undefined}
            trailing={
              <Pressable accessibilityRole="button" accessibilityLabel={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                style={{ width: 44, height: 44, justifyContent: 'center', alignItems: 'center' }}
                onPress={() => setVisible(!visible)}>
                <VisibilityIcon size={19} color={colors.muted} />
              </Pressable>
            }
          />
          {mode === 'login' && (
            <Pressable accessibilityRole="link" onPress={onForgot} disabled={loading}
              style={{ alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center', marginBottom: -10 }}>
              <Text style={[typography.bodySm, { color: colors.secondary }]}>¿Olvidaste tu contraseña?</Text>
            </Pressable>
          )}
        </View>
      )}
      {mode === 'register' && (
        <View>
          <Checkbox
            label="Acepto los términos de uso y la política de privacidad de Patitas"
            checked={accepted} onChange={setAccepted} disabled={loading} strikeThrough={false}
          />
          {submitted && missingConsent && (
            <Text accessibilityRole="alert" style={[typography.bodySm, { color: colors.error }]}>Acepta los términos para continuar.</Text>
          )}
        </View>
      )}
      {!!(error || notice) && (
        <Text accessibilityRole="alert" style={[typography.bodyMd, { color: error ? colors.error : colors.secondary }]}>
          {error || notice}
        </Text>
      )}
      <CustomButton showArrow label={labels[mode]} onPress={submit} loading={loading} />
    </>
  );
}
