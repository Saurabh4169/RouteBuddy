import {
  CreditCard,
  LogOut,
  MapPin,
  Menu,
  Navigation,
  PhoneCall,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useAuthActions } from '@/features/auth';
import { ROLE_LABELS } from '@/lib/constants';
import { formatPhoneIN } from '@/lib/formatters';
import { cn, getInitials } from '@/lib/utils';
import { useAuthStore } from '@/stores/authStore';

export interface PortalNavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

interface PortalShellProps {
  portalTitle: string;
  navItems: PortalNavItem[];
  bottomTabCount?: number;
  showMenuButton?: boolean;
}

export function PortalShell({
  portalTitle,
  navItems,
  bottomTabCount = 5,
  showMenuButton = true,
}: PortalShellProps) {
  const user = useAuthStore((s) => s.session?.user);
  const { signOut } = useAuthActions();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isImmersiveHome = pathname === '/app';
  const bottomTabs = navItems.slice(0, bottomTabCount);

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-background">
      {/* Compact native app header (hidden on /app where the immersive hero supplies its own top bar) */}
      {!isImmersiveHome ? (
        <header className="flex shrink-0 items-center justify-between border-b border-border/70 bg-background/95 px-4 py-2.5 backdrop-blur-sm">
          <Link to={navItems[0]?.to ?? '/'} className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-primary" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold leading-none text-foreground">RouteBuddy</p>
              <p className="mt-0.5 text-[10px] font-medium text-muted-foreground">{portalTitle}</p>
            </div>
          </Link>

          {showMenuButton ? (
            <button
              type="button"
              aria-label="Open app menu"
              onClick={() => setMenuOpen(true)}
              className="tap-target inline-flex items-center justify-center rounded-full text-foreground hover:bg-muted"
            >
              <Menu className="h-5 w-5" />
            </button>
          ) : null}
        </header>
      ) : showMenuButton ? (
        /* Floating menu trigger on immersive dark hero */
        <button
          type="button"
          aria-label="Open app menu"
          onClick={() => setMenuOpen(true)}
          className="tap-target absolute right-3 top-2.5 z-30 inline-flex items-center justify-center rounded-full text-white/95 hover:bg-white/10"
        >
          <Menu className="h-5 w-5" />
        </button>
      ) : null}

      {/* Scrollable Mobile Viewport */}
      <main
        className={cn(
          'min-h-0 flex-1 overflow-x-hidden overflow-y-auto no-scrollbar',
          isImmersiveHome
            ? 'p-0'
            : 'px-4 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-6',
        )}
      >
        <Outlet />
      </main>

      {/* Floating Pill Mobile Bottom Navigation Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[max(0.65rem,env(safe-area-inset-bottom))] z-30 flex justify-center px-3.5">
        <nav
          aria-label="Bottom navigation"
          className="pointer-events-auto grid w-full rounded-full border border-border/70 bg-white/95 px-2 py-1.5 shadow-[0_10px_30px_-6px_rgba(15,23,42,0.14)] backdrop-blur-lg dark:bg-card/95"
          style={{ gridTemplateColumns: `repeat(${bottomTabs.length}, minmax(0, 1fr))` }}
        >
          {bottomTabs.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'tap-target flex flex-col items-center justify-center gap-0.5 rounded-full py-1 text-[10px] transition-all duration-150',
                    isActive
                      ? 'font-semibold text-primary'
                      : 'font-medium text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={cn(
                        'h-5 w-5 transition-transform duration-150',
                        isActive
                          ? 'scale-105 fill-primary/20 stroke-[2.25]'
                          : 'stroke-[1.75]',
                      )}
                      aria-hidden="true"
                    />
                    <span className="max-w-[64px] truncate">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Slide-over App Drawer Sheet */}
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="right" className="w-[300px] sm:max-w-[320px]">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-base">
              <Navigation className="h-4 w-4 text-primary" /> RouteBuddy Noida
            </SheetTitle>
          </SheetHeader>

          <div className="mt-4 space-y-5">
            {user ? (
              <div className="flex items-center gap-3 rounded-2xl bg-muted/60 p-3">
                <Avatar className="h-11 w-11">
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{formatPhoneIN(user.phone)}</p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-primary">
                    <ShieldCheck className="h-3 w-3" /> {ROLE_LABELS[user.role]}
                  </p>
                </div>
              </div>
            ) : null}

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm font-medium',
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-muted',
                      )
                    }
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="space-y-2 rounded-xl border border-border p-3 text-xs">
              <p className="font-semibold text-muted-foreground uppercase tracking-wide text-[10px]">
                Account &amp; Safety
              </p>
              <div className="flex items-center justify-between py-1">
                <span className="inline-flex items-center gap-2 font-medium text-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" /> City Corridor
                </span>
                <span className="text-muted-foreground">Noida Pilot</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="inline-flex items-center gap-2 font-medium text-foreground">
                  <CreditCard className="h-3.5 w-3.5 text-primary" /> UPI AutoPay
                </span>
                <span className="text-muted-foreground">Enabled</span>
              </div>
              <a
                href="tel:+911204100200"
                className="flex items-center justify-between py-1 text-emerald-700 dark:text-emerald-400"
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <PhoneCall className="h-3.5 w-3.5" /> 24×7 Safety Desk
                </span>
                <span>Call</span>
              </a>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2">
              <span className="text-xs font-medium text-muted-foreground">Appearance</span>
              <ThemeToggle />
            </div>

            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => {
                setMenuOpen(false);
                void signOut();
              }}
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
