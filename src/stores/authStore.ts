import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthSession, UserProfile } from '@/types/global';

interface AuthState {
  session: AuthSession | null;
  isHydrated: boolean;
  setSession: (session: AuthSession | null) => void;
  updateUser: (patch: Partial<UserProfile>) => void;
  logout: () => void;
  setHydrated: (hydrated: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      isHydrated: false,
      setSession: (session) => set({ session }),
      updateUser: (patch) =>
        set((state) => {
          if (!state.session) return state;
          return {
            session: {
              ...state.session,
              user: { ...state.session.user, ...patch },
            },
          };
        }),
      logout: () => set({ session: null }),
      setHydrated: (isHydrated) => set({ isHydrated }),
    }),
    {
      name: 'routebuddy-auth-session',
      partialize: (state) => ({ session: state.session }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
