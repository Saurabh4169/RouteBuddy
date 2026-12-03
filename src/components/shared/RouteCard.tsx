import { Clock, ShieldCheck, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatINR, formatTimeIN } from '@/lib/formatters';
import type { RoutePlanSummary } from '@/features/routes/types';

interface RouteCardProps {
  route: RoutePlanSummary;
}

const SERVICE_LABELS: Record<RoutePlanSummary['serviceType'], string> = {
  office_commute: 'Office Commute',
  group_van: 'Group Van',
  school_van: 'School Van',
  personal_driver: 'Personal Driver',
  company_shuttle: 'Company Shuttle',
};

export function RouteCard({ route }: RouteCardProps) {
  return (
    <Card className="rounded-2xl border-border/80 transition-shadow duration-150 active:scale-[0.995]">
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge>{SERVICE_LABELS[route.serviceType]}</Badge>
            {route.verifiedDocs ? (
              <Badge variant="success" className="gap-1">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" /> Verified Fleet
              </Badge>
            ) : null}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {route.driverRating.toFixed(1)}
          </span>
        </div>

        <div>
          <h3 className="text-[15px] font-bold leading-snug text-foreground">{route.title}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {route.vehicleModel} • {route.vehiclePlate}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {formatTimeIN(route.departureTime)} ({route.durationMinutes}m)
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {route.availableSeats}/{route.totalSeats} seats open
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-3">
          <div>
            <p className="text-base font-bold text-foreground">
              {formatINR(route.monthlyPriceInr)}
              <span className="text-xs font-normal text-muted-foreground">/mo</span>
            </p>
            <p className="text-[11px] text-muted-foreground">
              {formatINR(route.dailyPriceInr)}/day • {formatINR(route.weeklyPriceInr)}/wk
            </p>
          </div>
          <Button asChild size="sm" className="rounded-full px-5">
            <Link to={`/app/routes/${route.id}`}>Book</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
