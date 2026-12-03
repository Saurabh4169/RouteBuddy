import { services } from '@/services';
import type { UserRole } from '@/types/global';
import type {
  EmailPasswordLoginPayload,
  OnboardingProfilePayload,
  OtpRequestPayload,
  OtpVerifyPayload,
} from '../types';

export const authService = {
  requestOtp: (payload: OtpRequestPayload) => services.auth.requestOtp(payload),
  verifyOtp: (payload: OtpVerifyPayload) => services.auth.verifyOtp(payload),
  loginWithEmail: (payload: EmailPasswordLoginPayload) => services.auth.loginWithEmail(payload),
  loginWithGoogle: (role?: UserRole) => services.auth.loginWithGoogle(role),
  completeOnboarding: (userId: string, payload: OnboardingProfilePayload) =>
    services.auth.completeOnboarding(userId, payload),
  refreshSession: (refreshToken: string) => services.auth.refreshSession(refreshToken),
  logout: () => services.auth.logout(),
};
