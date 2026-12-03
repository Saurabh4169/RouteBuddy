import { Check, Copy, Gift, PhoneCall, Shield, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';
import { formatINR } from '@/lib/formatters';

export type AccountSheetKind =
  | 'payment'
  | 'safety'
  | 'refer'
  | 'rewards'
  | 'credits'
  | 'notifications'
  | 'claims'
  | null;

interface AccountFeatureSheetProps {
  activeSheet: AccountSheetKind;
  onClose: () => void;
}

export function AccountFeatureSheet({ activeSheet, onClose }: AccountFeatureSheetProps) {
  const [copied, setCopied] = useState(false);
  const [notifyPickup, setNotifyPickup] = useState(true);
  const [notifyRenewal, setNotifyRenewal] = useState(true);
  const [upiAutoPay, setUpiAutoPay] = useState(true);

  const handleCopyReferral = () => {
    void navigator.clipboard?.writeText('ROUTEBUDDY50');
    setCopied(true);
    toast.success('Referral code ROUTEBUDDY50 copied!');
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Sheet open={Boolean(activeSheet)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="bottom"
        className="rounded-t-3xl pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      >
        {activeSheet === 'payment' ? (
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle>Payment Methods</SheetTitle>
            </SheetHeader>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border p-3.5">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">UPI AutoPay (GPay / PhonePe)</p>
                  <p className="text-xs text-muted-foreground">Used for monthly Noida passes</p>
                </div>
                <Switch checked={upiAutoPay} onCheckedChange={setUpiAutoPay} />
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border p-3.5">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">RouteBuddy Credits</p>
                  <p className="text-xs text-muted-foreground">Available balance: {formatINR(150)}</p>
                </div>
                <Badge variant="success" className="shrink-0">
                  Active
                </Badge>
              </div>
            </div>
          </div>
        ) : null}

        {activeSheet === 'safety' ? (
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle>Safety &amp; Emergency Support</SheetTitle>
            </SheetHeader>
            <div className="space-y-2.5 text-sm">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900 dark:bg-emerald-950/40">
                <p className="font-semibold text-emerald-900 dark:text-emerald-200">
                  Verified Drivers &amp; Boarding PIN
                </p>
                <p className="mt-1 text-xs text-emerald-800/80 dark:text-emerald-300/80">
                  Every trip uses a 4-digit boarding PIN, live GPS sharing, and verified DL/RC/Insurance records.
                </p>
              </div>
              <Button asChild variant="destructive" className="w-full gap-2 whitespace-normal text-center">
                <a href="tel:+911204100200">
                  <PhoneCall className="h-4 w-4 shrink-0" /> Call Noida Desk (+91 120 410 0200)
                </a>
              </Button>
            </div>
          </div>
        ) : null}

        {activeSheet === 'refer' ? (
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-primary" /> Refer &amp; Earn {formatINR(50)}
              </SheetTitle>
            </SheetHeader>
            <p className="text-sm text-muted-foreground">
              Invite a Noida colleague or neighbour. You both get {formatINR(50)} RouteBuddy Credits when they book their first weekly or monthly pass.
            </p>
            <div className="flex items-center justify-between rounded-xl border border-dashed border-primary/40 bg-primary/5 px-4 py-3">
              <span className="font-mono text-base font-bold tracking-wider text-primary">
                ROUTEBUDDY50
              </span>
              <Button size="sm" variant="outline" onClick={handleCopyReferral} className="gap-1.5">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
          </div>
        ) : null}

        {activeSheet === 'rewards' ? (
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" /> My Rewards
              </SheetTitle>
            </SheetHeader>
            <div className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="min-w-0 flex-1 text-sm font-semibold">
                  Zero-Surge Commuter Streak
                </span>
                <Badge variant="success" className="shrink-0">
                  Unlocked
                </Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatINR(200)} off on your next Sector 52 ↔ Sector 62 monthly renewal.
              </p>
            </div>
          </div>
        ) : null}

        {activeSheet === 'credits' ? (
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle>RouteBuddy Credits</SheetTitle>
            </SheetHeader>
            <div className="rounded-2xl bg-primary/10 p-4 text-center">
              <p className="text-xs font-medium text-muted-foreground">Available Balance</p>
              <p className="mt-1 text-3xl font-bold text-primary">{formatINR(150)}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Auto-applied on your next seat booking or pass renewal.
              </p>
            </div>
          </div>
        ) : null}

        {activeSheet === 'notifications' ? (
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle>Notifications</SheetTitle>
            </SheetHeader>
            <div className="space-y-3 text-sm">
              <label className="flex items-center justify-between gap-3 rounded-xl border border-border p-3.5">
                <span className="min-w-0 flex-1">Driver arrival &amp; boarding PIN alerts</span>
                <Switch checked={notifyPickup} onCheckedChange={setNotifyPickup} />
              </label>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-border p-3.5">
                <span className="min-w-0 flex-1">Monthly pass renewal reminders</span>
                <Switch checked={notifyRenewal} onCheckedChange={setNotifyRenewal} />
              </label>
            </div>
          </div>
        ) : null}

        {activeSheet === 'claims' ? (
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" /> Trip Insurance &amp; Claims
              </SheetTitle>
            </SheetHeader>
            <p className="text-sm text-muted-foreground">
              Every RouteBuddy trip includes passenger ride protection and instant billing dispute review.
            </p>
            <Button asChild className="w-full" onClick={onClose}>
              <Link to="/app/support">File a Claim or Refund Request</Link>
            </Button>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
