import {
  Award,
  Banknote,
  Bell,
  ChevronRight,
  Coins,
  Gift,
  HelpCircle,
  History,
  LogOut,
  MapPin,
  Shield,
  ShieldCheck,
  Ticket,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuthActions } from '@/features/auth';
import { useTripHistory } from '@/features/trips';
import { NOIDA_ZONES, ROLE_LABELS } from '@/lib/constants';
import { formatDateIN, formatINR, formatPhoneIN } from '@/lib/formatters';
import { getInitials } from '@/lib/utils';
import { useAuthStore } from '@/stores/authStore';
import { AccountFeatureSheet, type AccountSheetKind } from './AccountFeatureSheet';

export function CustomerProfilePage() {
  const user = useAuthStore((s) => s.session?.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const { signOut } = useAuthActions();
  const { data: pastRidesData } = useTripHistory({ page: 1, pageSize: 2 });
  const latestRide = pastRidesData?.items[0];
  const [activeSheet, setActiveSheet] = useState<AccountSheetKind>(null);

  if (!user) return null;

  return (
    <div className="space-y-4 pb-4">
      {/* Top About Profile Section */}
      <Card className="overflow-hidden rounded-2xl border-border/80">
        <div className="bg-gradient-to-r from-[#10231C] to-[#194635] px-4 py-4 text-white">
          <div className="flex items-center gap-3.5">
            <Avatar className="h-14 w-14 border-2 border-white/25 bg-white/10">
              <AvatarFallback className="bg-transparent text-base font-bold text-white">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-lg font-bold leading-tight">{user.name}</h1>
                <Badge className="border-emerald-400/30 bg-emerald-400/20 text-[10px] text-emerald-100">
                  <ShieldCheck className="h-3 w-3" /> Verified
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-white/80">{formatPhoneIN(user.phone)}</p>
              {user.email ? <p className="truncate text-[11px] text-white/70">{user.email}</p> : null}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] text-emerald-100/90">
            <span>{ROLE_LABELS[user.role]}</span>
            <span>{user.city} Pilot Member</span>
          </div>
        </div>

        <CardContent className="space-y-2 p-4">
          <label
            htmlFor="account-pickup-zone"
            className="flex items-center gap-1.5 text-xs font-semibold text-foreground"
          >
            <MapPin className="h-3.5 w-3.5 text-primary" /> Default Noida Pickup Sector
          </label>
          <select
            id="account-pickup-zone"
            value={user.homeZoneId ?? 'sec-52'}
            onChange={(e) => updateUser({ homeZoneId: e.target.value })}
            className="flex min-h-[42px] w-full rounded-xl border border-input bg-card px-3 text-xs font-medium"
          >
            {NOIDA_ZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.name} — {z.landmark}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {/* Account Options List */}
      <Card className="rounded-2xl border-border/80">
        <CardContent className="divide-y divide-border/70 p-0">
          <Link
            to="/app/support"
            className="flex min-h-[54px] items-center justify-between px-4 py-3 text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex items-center gap-3.5">
              <HelpCircle className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Help</span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>

          <button
            type="button"
            onClick={() => setActiveSheet('payment')}
            className="flex min-h-[54px] w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex items-center gap-3.5">
              <Banknote className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Payment</span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>

          <Link
            to="/app/history"
            className="flex min-h-[54px] items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex min-w-0 flex-1 items-center gap-3.5">
              <History className="h-5 w-5 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium text-foreground">Past Rides</span>
                {latestRide ? (
                  <span className="block truncate text-[11px] text-muted-foreground">
                    Last: {formatDateIN(latestRide.date)} • {formatINR(latestRide.fareInr)}
                  </span>
                ) : null}
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>

          <button
            type="button"
            onClick={() => setActiveSheet('safety')}
            className="flex min-h-[54px] w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex items-center gap-3.5">
              <ShieldCheck className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Safety</span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('refer')}
            className="flex min-h-[54px] w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex items-center gap-3.5">
              <Gift className="h-5 w-5 text-muted-foreground" />
              <span>
                <span className="block font-medium text-foreground">Refer and Earn</span>
                <span className="block text-xs text-muted-foreground">Get {formatINR(50)}</span>
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('rewards')}
            className="flex min-h-[54px] w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex items-center gap-3.5">
              <Award className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-foreground">My Rewards</span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>

          <Link
            to="/app/subscriptions"
            className="flex min-h-[54px] items-center justify-between px-4 py-3 text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex items-center gap-3.5">
              <Ticket className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-foreground">RouteBuddy Pass</span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>

          <button
            type="button"
            onClick={() => setActiveSheet('credits')}
            className="flex min-h-[54px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex min-w-0 flex-1 items-center gap-3.5">
              <Coins className="h-5 w-5 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium text-foreground">RouteBuddy Credits</span>
                <span className="block truncate text-[11px] text-muted-foreground">
                  {formatINR(150)} available
                </span>
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('notifications')}
            className="flex min-h-[54px] w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex items-center gap-3.5">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Notifications</span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('claims')}
            className="flex min-h-[54px] w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors hover:bg-muted/40"
          >
            <span className="flex items-center gap-3.5">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Claims</span>
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>

          <div className="flex min-h-[52px] items-center justify-between px-4 py-2.5 text-sm">
            <span className="font-medium text-foreground">App Theme</span>
            <ThemeToggle />
          </div>
        </CardContent>
      </Card>

      <Button variant="outline" className="w-full gap-2 rounded-xl" onClick={() => void signOut()}>
        <LogOut className="h-4 w-4" /> Sign Out
      </Button>

      <AccountFeatureSheet activeSheet={activeSheet} onClose={() => setActiveSheet(null)} />
    </div>
  );
}
