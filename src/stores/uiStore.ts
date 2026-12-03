import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'system';

interface UiState {
  theme: ThemeMode;
  sidebarCollapsed: boolean;
  pwaPromptDismissed: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleSidebar: () => void;
  dismissPwaPrompt: () => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: 'light',
      sidebarCollapsed: false,
      pwaPromptDismissed: false,
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      dismissPwaPrompt: () => set({ pwaPromptDismissed: true }),
    }),
    {
      name: 'routebuddy-ui-prefs',
    },
  ),
);
