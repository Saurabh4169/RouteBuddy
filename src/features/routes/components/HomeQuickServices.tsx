import {
  Building2,
  Car,
  CarFront,
  ChevronRight,
  Clock,
  GraduationCap,
  UserCheck,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ServiceType } from '@/types/global';

export interface HomeServiceTile {
  id: string;
  label: string;
  badge?: string;
  icon: typeof Car;
  serviceType?: ServiceType | 'all';
  action?: 'corporate' | 'private';
}

const SERVICE_TILES: HomeServiceTile[] = [
  { id: 'office', label: 'Office Van', badge: 'Pilot', icon: Car, serviceType: 'office_commute' },
  { id: 'group', label: 'Group Van', icon: Users, serviceType: 'group_van' },
  { id: 'school', label: 'School Van', badge: 'Safe', icon: GraduationCap, serviceType: 'school_van' },
  { id: 'driver', label: 'Personal Driver', icon: UserCheck, serviceType: 'personal_driver' },
  { id: 'company', label: 'Company', icon: Building2, action: 'corporate' },
  { id: 'private', label: 'Private Car/Van', icon: CarFront, action: 'private' },
];

const RECENT_NOIDA_STOPS = [
  {
    zoneId: 'sec-62',
    title: 'Sector 62 Electronic City',
    subtitle: 'Stellar IT Park, Noida • Morning shuttle',
  },
  {
    zoneId: 'sec-126',
    title: 'Sector 126 Expressway',
    subtitle: 'HCL / Amity Campus Gate, Noida',
  },
];

interface HomeQuickServicesProps {
  activeTileId: string;
  onSelectTile: (tile: HomeServiceTile) => void;
  onSelectRecentDestination: (zoneId: string) => void;
}

export function HomeQuickServices({
  activeTileId,
  onSelectTile,
  onSelectRecentDestination,
}: HomeQuickServicesProps) {
  return (
    <div className="space-y-4">
      {/* Recent / Saved Noida Destinations */}
      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft">
        {RECENT_NOIDA_STOPS.map((stop, idx) => (
          <button
            key={stop.zoneId}
            type="button"
            onClick={() => onSelectRecentDestination(stop.zoneId)}
            className={cn(
              'flex min-h-[58px] w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-muted/40 active:bg-muted/60',
              idx > 0 && 'border-t border-border/60',
            )}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
              <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold text-foreground">
                {stop.title}
              </span>
              <span className="block truncate text-[11px] text-muted-foreground">
                {stop.subtitle}
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </button>
        ))}
      </div>

      {/* "For you" 3x2 RouteBuddy Business Services Grid */}
      <section aria-label="RouteBuddy services" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-foreground">For you</h2>
          <span className="text-[11px] font-medium text-muted-foreground">Noida Pilot</span>
        </div>

        <div className="grid grid-cols-3 gap-x-2.5 gap-y-3.5">
          {SERVICE_TILES.map((tile) => {
            const Icon = tile.icon;
            const isActive = activeTileId === tile.id;

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => onSelectTile(tile)}
                className="group relative flex flex-col items-center gap-1.5 text-center focus-visible:outline-none"
              >
                {tile.badge ? (
                  <span className="absolute -top-1.5 z-10 rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-bold leading-none text-primary-foreground shadow-sm">
                    {tile.badge}
                  </span>
                ) : null}

                <span
                  className={cn(
                    'flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-150 group-active:scale-95',
                    isActive
                      ? 'border-primary bg-primary/15 text-primary ring-2 ring-primary/25'
                      : 'border-border/70 bg-muted/70 text-foreground group-hover:border-primary/40 group-hover:bg-accent/60',
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span
                  className={cn(
                    'line-clamp-1 text-[11px] font-medium leading-tight',
                    isActive ? 'font-semibold text-primary' : 'text-foreground',
                  )}
                >
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
