import type { AuthSession, UserProfile, UserRole } from '@/types/global';

export interface OtpRequestPayload {
  phone: string;
  role?: UserRole;
  isSignup?: boolean;
}

export interface OtpVerifyPayload {
  phone: string;
  otp: string;
  role?: UserRole;
}

export interface EmailPasswordLoginPayload {
  email: string;
  password: string;
}

export interface OnboardingProfilePayload {
  name: string;
  email?: string;
  homeZoneId?: string;
  companyName?: string;
  vehicleNumber?: string;
}

export interface AuthResponse {
  session: AuthSession;
  needsOnboarding: boolean;
}

export type DemoAccountPreset = {
  label: string;
  role: UserRole;
  phone: string;
  user: UserProfile;
};
