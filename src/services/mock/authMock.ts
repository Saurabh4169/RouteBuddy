import { sleep, sanitizePhoneIN } from '@/lib/utils';
import type { ServiceAdapters } from '@/services/contracts';
import type { UserProfile, UserRole } from '@/types/global';
import { DEMO_USERS } from './mockDb';

const pendingRolesByPhone = new Map<string, UserRole>();

function buildSession(user: UserProfile) {
  return {
    accessToken: `mock-jwt-${user.id}-${Date.now()}`,
    refreshToken: `mock-refresh-${user.id}`,
    expiresAt: Date.now() + 60 * 60 * 1000,
    user,
  };
}

export const authMockAdapter: ServiceAdapters['auth'] = {
  async requestOtp(payload) {
    await sleep(320);
    const phone = sanitizePhoneIN(payload.phone);
    if (payload.role) {
      pendingRolesByPhone.set(phone, payload.role);
    }
    return {
      expiresInSec: 30,
      demoOtpHint: '123456',
    };
  },

  async verifyOtp(payload) {
    await sleep(380);
    const phone = sanitizePhoneIN(payload.phone);
    if (payload.otp !== '123456') {
      throw new Error('Invalid OTP. For pilot demo, enter 123456.');
    }

    const existing = DEMO_USERS[phone];
    if (existing) {
      return {
        session: buildSession(existing),
        needsOnboarding: !existing.isOnboarded,
      };
    }

    const chosenRole = payload.role ?? pendingRolesByPhone.get(phone) ?? 'customer';
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: '',
      phone,
      role: chosenRole,
      city: 'Noida',
      isOnboarded: false,
      createdAt: new Date().toISOString(),
    };
    DEMO_USERS[phone] = newUser;

    return {
      session: buildSession(newUser),
      needsOnboarding: true,
    };
  },

  async loginWithEmail(payload) {
    await sleep(350);
    const match = Object.values(DEMO_USERS).find(
      (u) => u.email?.toLowerCase() === payload.email.toLowerCase(),
    );
    if (!match || payload.password.length < 6) {
      throw new Error('Invalid email or password. Try a demo preset or phone OTP.');
    }
    return {
      session: buildSession(match),
      needsOnboarding: !match.isOnboarded,
    };
  },

  async loginWithGoogle(role = 'customer') {
    await sleep(350);
    const match = Object.values(DEMO_USERS).find((u) => u.role === role) ?? DEMO_USERS['9811045210']!;
    return {
      session: buildSession(match),
      needsOnboarding: !match.isOnboarded,
    };
  },

  async completeOnboarding(userId, payload) {
    await sleep(320);
    const user = Object.values(DEMO_USERS).find((u) => u.id === userId);
    if (!user) {
      throw new Error('User session not found.');
    }
    const updated: UserProfile = {
      ...user,
      name: payload.name.trim(),
      email: payload.email?.trim() || user.email,
      homeZoneId: payload.homeZoneId || user.homeZoneId,
      companyName: payload.companyName?.trim() || user.companyName,
      vehicleNumber: payload.vehicleNumber?.trim().toUpperCase() || user.vehicleNumber,
      isOnboarded: true,
    };
    DEMO_USERS[updated.phone] = updated;
    return {
      session: buildSession(updated),
      needsOnboarding: false,
    };
  },

  async refreshSession(refreshToken) {
    await sleep(150);
    const userId = refreshToken.replace('mock-refresh-', '');
    const user = Object.values(DEMO_USERS).find((u) => u.id === userId) ?? DEMO_USERS['9811045210']!;
    return {
      session: buildSession(user),
      needsOnboarding: !user.isOnboarded,
    };
  },

  async logout() {
    await sleep(120);
  },
};
