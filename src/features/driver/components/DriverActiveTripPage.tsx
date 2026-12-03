import { CheckCircle2, Navigation } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatTimeIN } from '@/lib/formatters';
import type { TripStage } from '@/types/global';
import { useDriverActiveTrip, useDriverTripActions } from '../hooks/useDriver';

const STAGES: { value: TripStage; label: string }[] = [
  { value: 'driver_en_route', label: 'En Route to Pickup' },
  { value: 'arrived_pickup', label: 'Arrived at Metro Stop' },
  { value: 'in_transit', label: 'Trip In Progress' },
  { value: 'completed', label: 'Completed Drop' },
];

export function DriverActiveTripPage() {
  const { data: trip, isLoading } = useDriverActiveTrip();
  const { updateStage, toggleBoarding } = useDriverTripActions();

  if (isLoading) return <SkeletonCard lines={4} />;

  if (!trip) {
    return (
      <EmptyState
        icon={Navigation}
        title="No active trip scheduled"
        description="Your next Noida departure slot will appear here."
      />
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Active Trip Console"
        description={`${trip.routeTitle} • Departs ${formatTimeIN(trip.departureTime)}`}
        badge={<Badge>{trip.stage.replace(/_/g, ' ')}</Badge>}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Update Live Trip Status</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2.5">
          {STAGES.map((st) => (
            <Button
              key={st.value}
              variant={trip.stage === st.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => updateStage.mutate({ tripId: trip.id, stage: st.value })}
            >
              {st.label}
            </Button>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Passenger Boarding Checklist</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2.5">
          {trip.passengers.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-xl border border-border p-3"
            >
              <div>
                <p className="text-sm font-semibold text-foreground">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.pickupZone} • {p.seatLabel}
                </p>
              </div>
              <Button
                size="sm"
                variant={p.boarded ? 'default' : 'outline'}
                onClick={() => toggleBoarding.mutate({ tripId: trip.id, passengerId: p.id })}
                className="gap-1.5"
              >
                <CheckCircle2 className="h-4 w-4" />
                {p.boarded ? 'Boarded' : 'Mark Boarded'}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
