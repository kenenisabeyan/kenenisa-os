import React, { createContext, useState, useEffect, useCallback } from 'react';
import { apiClient } from '../../lib/api-client.js';
import type {
  PublicUserDto,
  AuthState,
  LoginInput,
  ChangePasswordInput,
  ForgotPasswordInput,
  ResetPasswordInput,
  ForgotEmailInput,
  RecoveredAccountDto,
  UpdateProfileInput,
} from '@kenenisa-os/shared';

export interface AuthContextValue {
  user: PublicUserDto | null;
  authState: AuthState;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginInput) => Promise<PublicUserDto>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  updateProfile: (payload: UpdateProfileInput) => Promise<PublicUserDto>;
  changePassword: (payload: ChangePasswordInput) => Promise<void>;
  forgotPassword: (
    payload: ForgotPasswordInput,
  ) => Promise<{ email: string; resetCode: string; expiresInMinutes: number }>;
  resetPassword: (payload: ResetPasswordInput) => Promise<void>;
  forgotEmail: (payload: ForgotEmailInput) => Promise<{ accounts: RecoveredAccountDto[] }>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<PublicUserDto | null>(null);
  const [authState, setAuthState] = useState<AuthState>('UNKNOWN');

  const checkAuth = useCallback(async () => {
    try {
      const data = await apiClient<{ user: PublicUserDto }>('/api/v1/auth/me');
      setUser(data.user);
      setAuthState('AUTHENTICATED');
    } catch {
      setUser(null);
      setAuthState('UNAUTHENTICATED');
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      void checkAuth();
      return;
    }

    const publicPaths = new Set(['/', '/about', '/capabilities', '/how-it-works']);
    const isPublicRoute = publicPaths.has(window.location.pathname);

    if (!isPublicRoute) {
      void checkAuth();
      return;
    }

    // Defer auth session probe on public landing routes so mobile hero paint and scroll stay uncontended
    const idleApi = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleApi.requestIdleCallback === 'function') {
      const idleId = idleApi.requestIdleCallback(() => {
        void checkAuth();
      }, { timeout: 1200 });
      return () => idleApi.cancelIdleCallback?.(idleId);
    }

    const timer = window.setTimeout(() => {
      void checkAuth();
    }, 650);
    return () => window.clearTimeout(timer);
  }, [checkAuth]);

  const login = useCallback(async (credentials: LoginInput): Promise<PublicUserDto> => {
    const data = await apiClient<{ user: PublicUserDto }>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    setUser(data.user);
    setAuthState('AUTHENTICATED');
    return data.user;
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    try {
      await apiClient('/api/v1/auth/logout', { method: 'POST' });
    } catch {
      // Safe fallback clear even if server logout errored
    } finally {
      setUser(null);
      setAuthState('UNAUTHENTICATED');
    }
  }, []);

  const updateProfile = useCallback(
    async (payload: UpdateProfileInput): Promise<PublicUserDto> => {
      const data = await apiClient<{ user: PublicUserDto }>('/api/v1/auth/profile', {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      setUser(data.user);
      return data.user;
    },
    [],
  );

  const changePassword = useCallback(async (payload: ChangePasswordInput): Promise<void> => {
    await apiClient('/api/v1/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }, []);

  const forgotPassword = useCallback(
    async (
      payload: ForgotPasswordInput,
    ): Promise<{ email: string; resetCode: string; expiresInMinutes: number }> => {
      const response = await apiClient<{
        email: string;
        resetCode: string;
        expiresInMinutes: number;
      }>('/api/v1/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      return response;
    },
    [],
  );

  const resetPassword = useCallback(async (payload: ResetPasswordInput): Promise<void> => {
    await apiClient('/api/v1/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }, []);

  const forgotEmail = useCallback(
    async (payload: ForgotEmailInput): Promise<{ accounts: RecoveredAccountDto[] }> => {
      const response = await apiClient<{ accounts: RecoveredAccountDto[] }>(
        '/api/v1/auth/forgot-email',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        },
      );
      return response;
    },
    [],
  );

  const value: AuthContextValue = {
    user,
    authState,
    isAuthenticated: authState === 'AUTHENTICATED',
    isLoading: authState === 'UNKNOWN',
    login,
    logout,
    checkAuth,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    forgotEmail,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

