import { HelpCircle, Navigation, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

export function AuthLayout() {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-background">
      {/* Top Brand Header with AI-generated 3D fleet visual & tagline */}
      <div className="relative shrink-0 overflow-hidden bg-[#10231C] px-5 pb-12 pt-4 text-white">
        <img
          src="/images/auth-fleet.jpg"
          alt="RouteBuddy commuter van and car fleet"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#10231C]/95 via-[#10231C]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#10231C]/80 to-transparent"
        />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Navigation className="h-5 w-5 text-emerald-300" aria-hidden="true" />
              <span className="text-xl font-bold tracking-tight">RouteBuddy</span>
            </div>
            <p className="max-w-[195px] text-xs font-medium leading-snug text-emerald-100/90">
              Your daily commute, sorted.
            </p>
            <p className="text-[11px] text-emerald-200/70">
              Verified vans &amp; drivers across Noida
            </p>
          </div>

          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-zinc-900 shadow-sm transition-transform active:scale-95"
          >
            <HelpCircle className="h-3.5 w-3.5 text-[#19533D]" />
            Help
          </button>
        </div>

        {/* Spacer preserving visual breathing room for the fleet artwork */}
        <div className="h-10" aria-hidden="true" />
      </div>

      {/* Rounded White Content Sheet */}
      <main className="relative z-20 -mt-5 flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar rounded-t-[26px] bg-card px-5 pb-6 pt-6">
        <Outlet />
      </main>

      {/* Help Sheet */}
      <Sheet open={helpOpen} onOpenChange={setHelpOpen}>
        <SheetContent
          side="bottom"
          className="rounded-t-3xl pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle>Login Help — RouteBuddy Noida</SheetTitle>
            </SheetHeader>
            <p className="text-sm text-muted-foreground">
              Enter any 10-digit Indian mobile number and use pilot OTP <strong>123456</strong>, or tap a temporary demo account on the login screen.
            </p>
            <Button asChild variant="outline" className="w-full gap-2">
              <a href="tel:+911204100200">
                <PhoneCall className="h-4 w-4 text-primary" /> Call Noida Desk (+91 120 410 0200)
              </a>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
