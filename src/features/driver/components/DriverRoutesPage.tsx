import { Clock, Users } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { formatINR, formatTimeIN } from '@/lib/formatters';
import { useDriverRouteSlots, useToggleRouteSlot } from '../hooks/useDriver';

export function DriverRoutesPage() {
  const { data: slots, isLoading } = useDriverRouteSlots();
  const toggleSlot = useToggleRouteSlot();

  return (
    <div className="space-y-5">
      <PageHeader
        title="My Route Availability"
        description="Toggle morning and evening Noida corridors open for commuter seat bookings."
      />

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : (
        <div className="grid gap-3">
          {slots?.map((slot) => (
            <Card key={slot.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div>
                  <CardTitle className="text-base">{slot.title}</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">{slot.vehicleLabel}</p>
                </div>
                <StatusBadge status={slot.isActive ? 'active' : 'paused'} />
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-primary" />
                    {formatTimeIN(slot.departureTime)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-primary" />
                    {slot.bookedSeats} / {slot.totalSeats} seats filled
                  </span>
                  <span className="font-semibold text-foreground">
                    {formatINR(slot.pricePerSeatMonthlyInr)}/seat/mo
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-border/60 pt-3">
                  <span className="text-xs font-medium">Accepting new riders</span>
                  <Switch
                    checked={slot.isActive}
                    onCheckedChange={(checked) =>
                      toggleSlot.mutate({ slotId: slot.id, isActive: checked })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
