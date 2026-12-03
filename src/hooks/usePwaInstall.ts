import { useEffect, useState } from 'react';
import { useUiStore } from '@/stores/uiStore';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const dismissed = useUiStore((s) => s.pwaPromptDismissed);
  const dismissPrompt = useUiStore((s) => s.dismissPwaPrompt);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    if (outcome === 'dismissed') dismissPrompt();
    return outcome === 'accepted';
  };

  return {
    canInstall: Boolean(deferredPrompt) && !dismissed,
    install,
    dismiss: dismissPrompt,
  };
}
