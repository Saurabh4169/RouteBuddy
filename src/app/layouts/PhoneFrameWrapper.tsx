import { Battery, Signal, Smartphone, Wifi } from 'lucide-react';
import type { ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { cn } from '@/lib/utils';

interface PhoneFrameWrapperProps {
  children?: ReactNode;
}

/**
 * Renders the app natively edge-to-edge on mobile phones (< 640px),
 * and inside a sleek iPhone 16 Pro chassis on desktop viewports (>= 640px).
 */
export function PhoneFrameWrapper({ children }: PhoneFrameWrapperProps) {
  const { pathname } = useLocation();
  const isDarkHeroRoute = pathname === '/app' || pathname.startsWith('/auth');

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-background sm:flex sm:min-h-[100dvh] sm:items-center sm:justify-center sm:bg-[#ECEAE4] sm:p-4 sm:dark:bg-[#0B0F0E]">
      {/* Subtle desktop studio badge outside the phone */}
      <div className="fixed left-5 top-5 hidden items-center gap-2 rounded-full border border-border/80 bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-soft backdrop-blur-md lg:flex">
        <Smartphone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>RouteBuddy • iPhone 16 Pro View</span>
        <ThemeToggle />
      </div>

      {/* Desktop-only iPhone 16 Pro Outer Titanium Chassis */}
      <div
        className={cn(
          'relative flex h-full w-full flex-col overflow-hidden',
          'sm:h-[min(852px,calc(100dvh-2rem))] sm:w-[393px] sm:rounded-[54px] sm:bg-gradient-to-b sm:from-[#3A3A3D] sm:via-[#1C1C1E] sm:to-[#2C2C2E] sm:p-[11px] sm:shadow-[0_32px_90px_-18px_rgba(0,0,0,0.5)] sm:ring-1 sm:ring-white/25',
        )}
      >
        {/* Side Hardware Buttons (Desktop Frame Only) */}
        <span
          aria-hidden="true"
          className="hidden sm:block sm:absolute sm:-left-[3px] sm:top-[116px] sm:h-7 sm:w-[3px] sm:rounded-l-sm sm:bg-zinc-600"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block sm:absolute sm:-left-[3px] sm:top-[164px] sm:h-12 sm:w-[3px] sm:rounded-l-sm sm:bg-zinc-600"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block sm:absolute sm:-left-[3px] sm:top-[224px] sm:h-12 sm:w-[3px] sm:rounded-l-sm sm:bg-zinc-600"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block sm:absolute sm:-right-[3px] sm:top-[180px] sm:h-20 sm:w-[3px] sm:rounded-r-sm sm:bg-zinc-600"
        />

        {/* Inner OLED Display */}
        <div className="relative flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden bg-background sm:rounded-[44px] sm:ring-1 sm:ring-black/40">
          {/* iOS Status Bar + Dynamic Island (Desktop Frame Only) */}
          <div
            aria-hidden="true"
            className={cn(
              'hidden shrink-0 items-center justify-between px-7 pb-1.5 pt-3 text-[12px] font-semibold tracking-tight transition-colors sm:flex',
              isDarkHeroRoute
                ? 'bg-[#10231C] text-white'
                : 'bg-background text-foreground',
            )}
          >
            <span className="w-12 text-left">9:41</span>

            {/* Dynamic Island */}
            <div className="flex h-[26px] w-[104px] items-center justify-end rounded-full bg-black px-2.5 shadow-inner ring-1 ring-white/10">
              <span className="h-2.5 w-2.5 rounded-full bg-[#111927] ring-1 ring-white/15" />
            </div>

            <div className="flex w-12 items-center justify-end gap-1.5">
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <Battery className="h-4 w-4" />
            </div>
          </div>

          {/* App Viewport */}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            {children ?? <Outlet />}
          </div>

          {/* iOS Home Indicator (Desktop Frame Only) */}
          <div
            aria-hidden="true"
            className="hidden shrink-0 items-center justify-center bg-card pb-2 pt-1.5 sm:flex"
          >
            <span className="h-1 w-32 rounded-full bg-foreground/25" />
          </div>
        </div>
      </div>
    </div>
  );
}
