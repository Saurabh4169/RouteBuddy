import { CalendarClock, Repeat } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { formatDateIN, formatINR, formatTimeIN } from '@/lib/formatters';
import {
  useSubscriptions,
  useToggleAutoRenew,
  useTogglePauseSubscription,
} from '../hooks/useSubscriptions';

export function SubscriptionsPage() {
  const { data: subscriptions, isLoading } = useSubscriptions();
  const toggleAutoRenew = useToggleAutoRenew();
  const togglePause = useTogglePauseSubscription();

  return (
    <div className="space-y-5">
      <PageHeader
        title="My Commute Passes"
        description="Manage recurring monthly & weekly seats, pause on leave days, or toggle auto-renewal."
        action={
          <Button asChild size="sm">
            <Link to="/app">Add New Route</Link>
          </Button>
        }
      />

      {isLoading ? (
        <div className="grid gap-4">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : !subscriptions || subscriptions.length === 0 ? (
        <EmptyState
          icon={Repeat}
          title="No active commute passes"
          description="Book a monthly or weekly Noida corridor pass to lock your daily seat."
          action={
            <Button asChild>
              <Link to="/app">Browse Noida Routes</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4">
          {subscriptions.map((sub) => {
            const usedRides = sub.totalRidesInPlan - sub.ridesRemaining;
            const progressPct = Math.round((usedRides / sub.totalRidesInPlan) * 100);

            return (
              <Card key={sub.id}>
                <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle>{sub.routeTitle}</CardTitle>
                      <StatusBadge status={sub.status} />
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {sub.seatLabel} • {formatTimeIN(sub.departureTime)} • Driver {sub.driverName} (
                      {sub.vehiclePlate})
                    </p>
                  </div>
                  <p className="shrink-0 whitespace-nowrap text-right text-lg font-bold text-primary">
                    {formatINR(sub.monthlyFeeInr)}
                    <span className="text-xs font-normal text-muted-foreground">/mo</span>
                  </p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Rides used this cycle</span>
                      <span className="font-medium">
                        {usedRides} / {sub.totalRidesInPlan} ({sub.ridesRemaining} left)
                      </span>
                    </div>
                    <Progress value={progressPct} />
                  </div>

                  <div className="flex flex-col gap-3 rounded-xl bg-muted/50 p-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-2">
                        <CalendarClock className="h-4 w-4 shrink-0 text-primary" />
                        <span>Next renewal</span>
                      </span>
                      <strong className="whitespace-nowrap text-foreground">
                        {formatDateIN(sub.nextBillingDate)}
                      </strong>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-xs font-medium">
                        <span>Auto-renew</span>
                        <Switch
                          checked={sub.autoRenew}
                          onCheckedChange={(checked) =>
                            toggleAutoRenew.mutate({ id: sub.id, autoRenew: checked })
                          }
                        />
                      </label>

                      <Button
                        variant="outline"
                        size="sm"
                        className="shrink-0"
                        onClick={() =>
                          togglePause.mutate({ id: sub.id, pause: sub.status !== 'paused' })
                        }
                      >
                        {sub.status === 'paused' ? 'Resume Pass' : 'Pause Pass'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
