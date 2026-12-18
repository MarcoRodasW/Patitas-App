import type { Session } from '@supabase/supabase-js';
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { ActivityIndicator, Alert, AppState, Linking, Platform, View } from 'react-native';

import { useColors } from '@/theme';
import { supabase } from '@/utils/supabase';

const web = Platform.OS === 'web';
export function recoveryUrl() {
  return web ? window.location.origin + '/?recovery=1' : 'patitasapp://reset-password';
}

type AuthState = {
  session: Session | null;
  recovering: boolean;
  finishRecovery: () => void;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth requiere un AuthProvider.');
  return context;
}

function reportError(message: string) {
  if (web) window.alert(message);
  else Alert.alert('Patitas', message);
}

async function signOut() {
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) reportError('No pudimos cerrar tu sesión. Vuelve a intentarlo.');
}

export function AuthProvider({ children }: PropsWithChildren) {
  const colors = useColors();
  const [session, setSession] = useState<Session | null>();
  const [recovering, setRecovering] = useState(false);
  const [checkingLink, setCheckingLink] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, next) => {
      setSession(next);
      if (event === 'SIGNED_OUT') setRecovering(false);
    });

    let lastLink: string | undefined;
    async function handleLink(url?: string | null) {
      if (!url || url === lastLink || (!web && !url.startsWith(recoveryUrl()))) return;
      const link = new URL(url);
      const target = new URL(recoveryUrl());
      if (link.protocol !== target.protocol || link.host !== target.host ||
          link.pathname !== target.pathname || (web && link.searchParams.get('recovery') !== '1')) return;
      lastLink = url;
      setCheckingLink(true);
      if (web) window.history.replaceState(null, '', link.pathname);
      try {
        const code = link.searchParams.get('code');
        if (!code) throw new Error('Missing code');
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) throw error;
        setRecovering(true);
      } catch {
        reportError('El enlace no es válido. Solicita otro y ábrelo en este dispositivo.');
      } finally {
        setCheckingLink(false);
      }
    }

    const initial = web ? Promise.resolve(window.location.href) : Linking.getInitialURL();
    initial.then(handleLink)
      .catch(() => reportError('No pudimos abrir el enlace. Inténtalo de nuevo.'))
      .finally(() => setCheckingLink(false));
    const links = !web && Linking.addEventListener('url', ({ url }) => void handleLink(url));
    const appState = !web && AppState.addEventListener('change', state => {
      if (state === 'active') void supabase.auth.startAutoRefresh();
      else void supabase.auth.stopAutoRefresh();
    });

    return () => {
      subscription.unsubscribe();
      if (links) links.remove();
      if (appState) appState.remove();
    };
  }, []);

  if (session === undefined || checkingLink) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ session, recovering, finishRecovery: () => setRecovering(false), signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
