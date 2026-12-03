import { useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ROLE_HOME_PATH } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';
import { authService } from '../services/authService';
import type { AuthResponse } from '../types';
import type { UserRole } from '@/types/global';

export function useAuthActions() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const setSession = useAuthStore((s) => s.setSession);
  const logoutStore = useAuthStore((s) => s.logout);
  const redirectTarget = searchParams.get('redirect');

  const handleAuthSuccess = (res: AuthResponse) => {
    setSession(res.session);
    if (res.needsOnboarding) {
      navigate('/auth/role-selection?step=profile', { replace: true });
      return;
    }
    const home = ROLE_HOME_PATH[res.session.user.role];
    const safeRedirect = redirectTarget && redirectTarget.startsWith('/') ? redirectTarget : home;
    navigate(safeRedirect, { replace: true });
  };

  const requestOtpMutation = useMutation({
    mutationFn: authService.requestOtp,
    onSuccess: (data) => {
      toast.success(`OTP sent. Pilot demo code: ${data.demoOtpHint}`);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const verifyOtpMutation = useMutation({
    mutationFn: authService.verifyOtp,
    onSuccess: (res) => {
      toast.success('Phone verified successfully');
      handleAuthSuccess(res);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const emailLoginMutation = useMutation({
    mutationFn: authService.loginWithEmail,
    onSuccess: (res) => {
      toast.success(`Welcome back, ${res.session.user.name}`);
      handleAuthSuccess(res);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const googleLoginMutation = useMutation({
    mutationFn: (role?: UserRole) => authService.loginWithGoogle(role),
    onSuccess: (res) => {
      toast.success('Signed in with Google');
      handleAuthSuccess(res);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const onboardingMutation = useMutation({
    mutationFn: ({
      userId,
      payload,
    }: {
      userId: string;
      payload: Parameters<typeof authService.completeOnboarding>[1];
    }) => authService.completeOnboarding(userId, payload),
    onSuccess: (res) => {
      toast.success('Profile ready! Welcome to RouteBuddy.');
      handleAuthSuccess(res);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const signOut = async () => {
    await authService.logout();
    logoutStore();
    toast.success('Signed out');
    navigate('/auth/login', { replace: true });
  };

  return {
    requestOtpMutation,
    verifyOtpMutation,
    emailLoginMutation,
    googleLoginMutation,
    onboardingMutation,
    signOut,
  };
}

/**
 * Performs silent token refresh when an active session approaches expiry.
 */
export function useSilentTokenRefresh() {
  const session = useAuthStore((s) => s.session);
  const setSession = useAuthStore((s) => s.setSession);

  useEffect(() => {
    if (!session) return;
    const msUntilRefresh = session.expiresAt - Date.now() - 5 * 60 * 1000;
    if (msUntilRefresh <= 0) {
      void authService
        .refreshSession(session.refreshToken)
        .then((res) => setSession(res.session))
        .catch(() => {});
      return;
    }
    const timer = window.setTimeout(() => {
      void authService
        .refreshSession(session.refreshToken)
        .then((res) => setSession(res.session))
        .catch(() => {});
    }, msUntilRefresh);

    return () => window.clearTimeout(timer);
  }, [session, setSession]);
}
