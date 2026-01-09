import React from 'react';
import {AppState} from 'react-native';

import {
  type AuthContextValue,
  type AuthSession,
  type AuthStatus,
  AuthError,
} from '../types/auth';
import {
  clearSession,
  getSession,
  login as loginService,
  refreshSessionIfNeeded,
  signup as signupService,
} from '../services/authService';

const AuthContext = React.createContext<AuthContextValue | null>(null);

async function safeClearSession() {
  try {
    await clearSession();
  } catch {
  
  }
}

export function AuthProvider({children}: {children: React.ReactNode}) {
  const [status, setStatus] = React.useState<AuthStatus>('loading');
  const [session, setSession] = React.useState<AuthSession | null>(null);

  const hydrate = React.useCallback(async () => {
    setStatus('loading');
    const stored = await getSession();
    if (!stored) {
      setSession(null);
      setStatus('unauthenticated');
      return;
    }

    try {
      const refreshed = await refreshSessionIfNeeded(stored);
      setSession(refreshed);
      setStatus('authenticated');
    } catch (err) {
      await safeClearSession();
      setSession(null);
      setStatus('unauthenticated');

      if (err instanceof AuthError) {
        // keeping this for debugging; UI handles auth routes automatically
        return;
      }
    }
  }, []);

  React.useEffect(() => {
    hydrate();
  }, [hydrate]);

  React.useEffect(() => {
    const sub = AppState.addEventListener('change', nextState => {
      if (nextState === 'active') {
        hydrate();
      }
    });
    return () => sub.remove();
  }, [hydrate]);

  React.useEffect(() => {
    if (!session) {
      return;
    }

    const msUntilRefresh = Math.max(
      0,
      session.tokens.accessTokenExpiresAt - Date.now() - 10_000,
    );

    const timeoutId = setTimeout(async () => {
      try {
        const refreshed = await refreshSessionIfNeeded(session);
        setSession(refreshed);
        setStatus('authenticated');
      } catch {
        await safeClearSession();
        setSession(null);
        setStatus('unauthenticated');
      }
    }, msUntilRefresh);

    return () => clearTimeout(timeoutId);
  }, [session]);

  const login: AuthContextValue['login'] = React.useCallback(
    async ({email, password}) => {
      const next = await loginService({email, password});
      setSession(next);
      setStatus('authenticated');
    },
    [],
  );

  const signup: AuthContextValue['signup'] = React.useCallback(
    async ({name, email, password}) => {
      await signupService({name, email, password});
    },
    [],
  );

  const logout: AuthContextValue['logout'] = React.useCallback(async () => {
    await safeClearSession();
    setSession(null);
    setStatus('unauthenticated');
  }, []);

  const value: AuthContextValue = React.useMemo(
    () => ({
      status,
      isAuthenticated: status === 'authenticated',
      user: session?.user ?? null,
      login,
      signup,
      logout,
    }),
    [login, logout, session?.user, signup, status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within <AuthProvider>.');
  }
  return ctx;
}
