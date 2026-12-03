import { Navigation } from 'lucide-react';
import { useEffect, useState } from 'react';

const SPLASH_STORAGE_KEY = 'rb-splash-seen';

interface LaunchSplashOverlayProps {
  onDone?: () => void;
}

/**
 * Displays once per fresh browser visit: RouteBuddy logo + small car driving
 * smoothly from left to right off-screen before revealing the login screen.
 */
export function LaunchSplashOverlay({ onDone }: LaunchSplashOverlayProps) {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(SPLASH_STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
      } catch {
        // Ignore storage errors in private contexts
      }
      setVisible(false);
      onDone?.();
    }, 2150);

    return () => window.clearTimeout(timer);
  }, [visible, onDone]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading RouteBuddy"
      onClick={() => {
        try {
          sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
        } catch {
          // Ignore
        }
        setVisible(false);
      }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#10231C] px-6 text-white"
    >
      {/* Centered RouteBuddy Logo */}
      <div className="flex flex-col items-center gap-3">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 shadow-elevated">
          <Navigation className="h-8 w-8 text-emerald-300" aria-hidden="true" />
        </span>
        <div className="text-center">
          <p className="text-2xl font-bold tracking-tight text-white">RouteBuddy</p>
          <p className="mt-0.5 text-xs text-emerald-200/80">Noida Commute &amp; Fleet</p>
        </div>
      </div>

      {/* Road track with small car driving left -> right and disappearing */}
      <div className="relative mt-10 h-10 w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-1 h-[2px] border-b border-dashed border-emerald-200/35"
        />
        <div className="animate-rb-drive absolute bottom-2 left-0">
          <svg
            width="52"
            height="24"
            viewBox="0 0 64 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M8 20V13C8 9.686 10.686 7 14 7H39C42.2 7 45 8.8 46.8 11.4L51 15H55C57.209 15 59 16.791 59 19V21C59 22.105 58.105 23 57 23H7C5.895 23 5 22.105 5 21V20H8Z"
              fill="#F8FAFC"
            />
            <path d="M14 10H38L43 15H14V10Z" fill="#10231C" fillOpacity="0.75" />
            <circle cx="17" cy="24" r="4.5" fill="#0F172A" stroke="#A7F3D0" strokeWidth="1.5" />
            <circle cx="47" cy="24" r="4.5" fill="#0F172A" stroke="#A7F3D0" strokeWidth="1.5" />
            <rect x="55" y="17" width="4" height="2.5" rx="1" fill="#FDE047" />
          </svg>
        </div>
      </div>
    </div>
  );
}
