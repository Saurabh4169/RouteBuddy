import { HelpCircle, Navigation, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

export function AuthLayout() {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-background">

      {/* Top Brand Header (Rapido-inspired layout in RouteBuddy emerald palette) */}
      <div className="relative shrink-0 overflow-hidden bg-[#10231C] px-5 pb-12 pt-4 text-white">
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <span className="text-xl font-bold tracking-tight">RouteBuddy</span>
          </div>

          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-zinc-900 shadow-sm transition-transform active:scale-95"
          >
            <HelpCircle className="h-3.5 w-3.5 text-[#19533D]" />
            Help
          </button>
        </div>

        {/* Fleet illustration sitting neatly at lower-right above the sheet */}
        <svg
          viewBox="0 0 210 74"
          className="pointer-events-none relative z-10 ml-auto mt-3 h-16 w-48"
          fill="none"
          aria-hidden="true"
        >
          {/* Commuter Van */}
          <rect x="86" y="14" width="110" height="46" rx="12" fill="#F8FAFC" />
          <path d="M168 14H184C191 14 196 19 196 26V36H168V14Z" fill="#D1FAE5" />
          <rect x="96" y="21" width="28" height="14" rx="3" fill="#133A2C" />
          <rect x="130" y="21" width="32" height="14" rx="3" fill="#133A2C" />
          <circle cx="114" cy="60" r="9" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2.5" />
          <circle cx="174" cy="60" r="9" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2.5" />

          {/* Office Cab */}
          <path
            d="M14 48V38C14 33 17 29 22 29H54C59 29 64 32 67 36L76 41C79 42 81 45 81 48V56C81 58 79 60 77 60H18C16 60 14 58 14 56V48Z"
            fill="#FBBF24"
          />
          <path d="M25 32H53L61 40H25V32Z" fill="#0F172A" fillOpacity="0.82" />
          <circle cx="29" cy="60" r="8" fill="#0F172A" stroke="#FEF3C7" strokeWidth="2.5" />
          <circle cx="67" cy="60" r="8" fill="#0F172A" stroke="#FEF3C7" strokeWidth="2.5" />
        </svg>
      </div>

      {/* Rounded White Content Sheet */}
      <main className="relative z-20 -mt-5 flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar rounded-t-[26px] bg-card px-5 pb-6 pt-6">
        <Outlet />
      </main>

      {/* Help Sheet */}
      <Sheet open={helpOpen} onOpenChange={setHelpOpen}>
        <SheetContent side="bottom" className="rounded-t-3xl pb-[max(1.5rem,env(safe-area-inset-bottom))]">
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
