import { ArrowLeft, Calendar, CheckCircle2, MapPin, ShieldCheck, Star, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '@/components/shared/EmptyState';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatINR, formatTimeIN } from '@/lib/formatters';
import { useRouteDetail } from '../hooks/useRoutes';

export function RouteDetailPage() {
  const { routeId } = useParams<{ routeId: string }>();
  const { data: route, isLoading, isError } = useRouteDetail(routeId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <SkeletonCard lines={4} />
        <SkeletonCard lines={3} />
      </div>
    );
  }

  if (isError || !route) {
    return (
      <EmptyState
        icon={MapPin}
        title="Route not found"
        description="This Noida route may have been paused by the vehicle owner."
        action={
          <Button asChild>
            <Link to="/app">Back to Route Search</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link to="/app" className="gap-1.5">
            <ArrowLeft className="h-4 w-4" /> All routes
          </Link>
        </Button>
        <Badge variant="outline">{route.corridorCode}</Badge>
      </div>

      <Card>
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {route.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
          <CardTitle className="text-xl">{route.title}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {route.vehicleModel} ({route.vehiclePlate}) • {route.distanceKm} km •{' '}
            {route.durationMinutes} min
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-3 rounded-xl bg-muted/50 p-4">
            <div>
              <p className="text-xs text-muted-foreground">Schedule</p>
              <p className="text-sm font-semibold">
                {formatTimeIN(route.departureTime)} – {formatTimeIN(route.arrivalTime)}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" /> {route.operatingDays.join(', ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Driver &amp; Trust</p>
              <p className="text-sm font-semibold">{route.driverName}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400">
                <Star className="h-3.5 w-3.5 fill-current" /> {route.driverRating.toFixed(1)} •{' '}
                {route.driverTripsCompleted} trips
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Capacity</p>
              <p className="text-sm font-semibold">
                {route.availableSeats} of {route.totalSeats} seats open
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" /> DL, RC &amp; Insurance verified
              </p>
            </div>
          </div>

          {/* Stops list */}
          <div>
            <h2 className="mb-3 text-sm font-semibold text-foreground">Pickup &amp; Drop Stops</h2>
            <ol className="space-y-3">
              {route.stops.map((stop, idx) => (
                <li key={stop.zoneId} className="flex items-start justify-between gap-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-bold text-primary">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{stop.zoneName}</p>
                      <p className="text-xs text-muted-foreground">{stop.landmark}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    +{stop.etaOffsetMin} min
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <Separator />

          {/* Pricing tiers */}
          <div>
            <h2 className="mb-3 text-sm font-semibold text-foreground">
              Transparent Plan Pricing (includes 15% RouteBuddy fee)
            </h2>
            <div className="grid gap-2.5">
              {route.pricingBreakdown.map((tier) => (
                <div
                  key={tier.cadence}
                  className="rounded-xl border border-border bg-card p-3.5 shadow-soft"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {tier.cadence} Pass
                  </p>
                  <p className="mt-1 text-xl font-bold text-foreground">{formatINR(tier.totalInr)}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Driver {formatINR(tier.baseFareInr)} + Fee {formatINR(tier.platformFeeInr)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900 dark:bg-emerald-950/40">
            <p className="mb-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Safety &amp; Handover Standards
            </p>
            <div className="flex flex-wrap gap-2">
              {route.safetyFeatures.map((feat) => (
                <span
                  key={feat}
                  className="inline-flex items-center gap-1 text-xs text-emerald-900 dark:text-emerald-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> {feat}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button asChild size="lg" className="flex-1 gap-2">
              <Link to={`/app/book/${route.id}`}>
                <Users className="h-4 w-4" /> Book Shared Seat or Private Vehicle
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
