import { AlertTriangle, Navigation, PhoneCall, RefreshCw, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { TripStatusTimeline } from '@/components/shared/TripStatusTimeline';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatPhoneIN } from '@/lib/formatters';
import { toast } from 'sonner';
import { useActiveTrip, useAdvanceTripStage } from '../hooks/useTrips';

export function TripTrackingPage() {
  const { data: trip, isLoading } = useActiveTrip();
  const advanceStage = useAdvanceTripStage();
  const [sosOpen, setSosOpen] = useState(false);

  if (isLoading) return <SkeletonCard lines={5} />;

  if (!trip) {
    return (
      <EmptyState
        icon={Navigation}
        title="No active trip right now"
        description="Your next scheduled commute will appear here 30 minutes before departure."
        action={
          <Button asChild>
            <Link to="/app">Browse Noida Routes</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Live Trip Tracking"
        description={trip.routeTitle}
        badge={
          <Badge variant="success">
            {trip.etaMinutes > 0 ? `ETA ${trip.etaMinutes} min` : 'Arrived'}
          </Badge>
        }
        action={
          <Button
            variant="outline"
            size="sm"
            onClick={() => advanceStage.mutate(trip.id)}
            disabled={advanceStage.isPending}
            className="gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Simulate Next Stage
          </Button>
        }
      />

      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Trip Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <TripStatusTimeline timeline={trip.timeline} currentStage={trip.stage} />
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-primary/25 bg-primary/5">
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Boarding PIN</p>
                <p className="text-2xl font-bold tracking-widest text-primary">{trip.boardingPin}</p>
                <p className="text-[11px] text-muted-foreground">Share with driver on pickup</p>
              </div>
              <ShieldCheck className="h-8 w-8 text-primary" aria-hidden="true" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Assigned Driver &amp; Vehicle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-foreground">{trip.driverName}</p>
                <p className="text-xs text-muted-foreground">
                  {trip.vehicleModel} • <strong>{trip.vehiclePlate}</strong>
                </p>
              </div>
              <div className="flex gap-2">
                <Button asChild variant="outline" className="min-w-0 flex-1 gap-1.5">
                  <a href={`tel:+91${trip.driverPhone}`} className="truncate">
                    <PhoneCall className="h-4 w-4 shrink-0" /> Call {formatPhoneIN(trip.driverPhone)}
                  </a>
                </Button>
              </div>
              <Button
                variant="destructive"
                className="w-full gap-1.5"
                onClick={() => setSosOpen(true)}
              >
                <AlertTriangle className="h-4 w-4" /> Emergency SOS &amp; Safety Desk
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={sosOpen}
        onOpenChange={setSosOpen}
        title="Trigger Noida Safety Desk Alert?"
        description="RouteBuddy Operations (24×7 Noida desk) will immediately receive your live GPS trip ID and call you within 30 seconds."
        confirmLabel="Alert Safety Desk"
        destructive
        onConfirm={() => {
          setSosOpen(false);
          toast.error('Safety alert logged. RouteBuddy Operations is calling your registered number.');
        }}
      />
    </div>
  );
}
