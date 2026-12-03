import { Navigation } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { ThemeToggle } from '@/components/shared/ThemeToggle';

export function AuthLayout() {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar bg-background">
      {/* Dark atmospheric app header matching phone app identity */}
      <div className="relative overflow-hidden bg-[#0E2019] px-5 pb-10 pt-4 text-white">
        <img
          src="/images/hero-noida.jpg"
          alt="Noida commute corridor"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091611]/75 via-[#0E221A]/60 to-[#091611]/90"
        />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <span className="text-base font-bold tracking-tight">RouteBuddy</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-100">
              Noida
            </span>
            <ThemeToggle />
          </div>
        </div>

        <div className="relative mt-5">
          <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight">
            Commute beyond
            <br />
            the rush.
          </h1>
          <p className="mt-1.5 text-xs text-emerald-100/85">
            Daily shared vans, school rides &amp; office shuttles.
          </p>
        </div>
      </div>

      {/* Rounded overlapping mobile sheet */}
      <main className="-mt-5 flex-1 rounded-t-[26px] bg-background px-4 pb-6 pt-5">
        <Outlet />
      </main>
    </div>
  );
}
