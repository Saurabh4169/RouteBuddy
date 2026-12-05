import { CheckCircle2, CreditCard, MapPin, Sparkles, Wallet } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';
import { useInfiniteRoutes } from '@/features/routes/hooks/useRoutes';
import { formatINR } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import { usePurchasePass } from '../hooks/useSubscriptions';
import type { PassCatalogTier } from '../types';

interface PassPurchaseSheetProps {
  tier: PassCatalogTier | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function PassPurchaseSheet({
  tier,
  open,
  onOpenChange,
  onSuccess,
}: PassPurchaseSheetProps) {
  const { data: routesPages } = useInfiniteRoutes({});
  const purchasePass = usePurchasePass();

  const routes = routesPages?.pages.flatMap((page) => page.items) ?? [];
  const [selectedRouteId, setSelectedRouteId] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'upi_autopay' | 'routebuddy_credits'>(
    'upi_autopay',
  );
  const [autoRenew, setAutoRenew] = useState(true);

  if (!tier) return null;

  const effectiveRouteId = selectedRouteId || routes[0]?.id || 'rt-52-62-m1';

  const handleConfirmPurchase = () => {
    purchasePass.mutate(
      {
        tierId: tier.id,
        routeId: effectiveRouteId,
        paymentMethod,
        autoRenew,
      },
      {
        onSuccess: () => {
          onOpenChange(false);
          onSuccess();
        },
      },
    );
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="rounded-t-3xl pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-primary" />
            Activate {tier.name}
          </SheetTitle>
        </SheetHeader>

        <div className="mt-4 space-y-4">
          {/* Summary Banner */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900 dark:bg-emerald-950/30">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-yellow-300 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-zinc-900">
                  {tier.durationLabel}
                </span>
                <span className="text-[11px] font-semibold text-primary">{tier.savingsBadge}</span>
              </div>
              <p className="mt-1 text-sm font-bold text-foreground">
                {tier.totalRides} Assured AC Rides
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-lg font-extrabold text-primary">{formatINR(tier.priceInr)}</p>
              <p className="text-[11px] text-muted-foreground line-through">
                {formatINR(tier.originalPriceInr)}
              </p>
            </div>
          </div>

          {/* Select Noida Corridor */}
          <div className="space-y-2">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Select your daily Noida corridor
            </p>
            <div className="space-y-2">
              {routes.slice(0, 4).map((route) => {
                const selected = effectiveRouteId === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => setSelectedRouteId(route.id)}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 rounded-xl border p-2.5 text-left text-xs transition-colors',
                      selected
                        ? 'border-primary bg-emerald-50/60 dark:bg-emerald-950/25'
                        : 'border-border bg-white hover:bg-muted/40 dark:bg-card',
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-foreground">{route.title}</p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {route.departureTime} • {route.vehicleModel}
                      </p>
                    </div>
                    {selected ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Option */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-foreground">Payment method</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi_autopay')}
                className={cn(
                  'flex items-center gap-2 rounded-xl border p-2.5 text-left text-xs font-medium transition-colors',
                  paymentMethod === 'upi_autopay'
                    ? 'border-primary bg-emerald-50/60 text-primary dark:bg-emerald-950/25'
                    : 'border-border bg-white text-foreground dark:bg-card',
                )}
              >
                <CreditCard className="h-4 w-4 shrink-0" />
                <span className="truncate">UPI AutoPay</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('routebuddy_credits')}
                className={cn(
                  'flex items-center gap-2 rounded-xl border p-2.5 text-left text-xs font-medium transition-colors',
                  paymentMethod === 'routebuddy_credits'
                    ? 'border-primary bg-emerald-50/60 text-primary dark:bg-emerald-950/25'
                    : 'border-border bg-white text-foreground dark:bg-card',
                )}
              >
                <Wallet className="h-4 w-4 shrink-0" />
                <span className="truncate">RB Credits</span>
              </button>
            </div>
          </div>

          {/* Auto Renew Row */}
          <div className="flex items-center justify-between rounded-xl bg-muted/50 px-3.5 py-2.5">
            <div>
              <p className="text-xs font-semibold text-foreground">Enable Auto-renew</p>
              <p className="text-[11px] text-muted-foreground">
                Lock your seat automatically on expiry
              </p>
            </div>
            <Switch checked={autoRenew} onCheckedChange={setAutoRenew} />
          </div>

          <Button
            className="w-full"
            size="lg"
            disabled={purchasePass.isPending}
            onClick={handleConfirmPurchase}
          >
            {purchasePass.isPending
              ? 'Activating Pass...'
              : `Pay ${formatINR(tier.priceInr)} & Activate Pass`}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
