import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  GraduationCap,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { EmptyState } from '@/components/shared/EmptyState';
import { PwaInstallBanner } from '@/components/shared/PwaInstallBanner';
import { RouteCard } from '@/components/shared/RouteCard';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';
import { useDebounce } from '@/hooks/useDebounce';
import { NOIDA_ZONES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import type { RideMode, ServiceType } from '@/types/global';
import { useInfiniteRoutes } from '../hooks/useRoutes';
import { CorridorShowcaseCard } from './CorridorShowcaseCard';
import { HomeBrandFooter } from './HomeBrandFooter';
import { HomeQuickServices, type HomeServiceTile } from './HomeQuickServices';

type HeroModeTab = 'office' | 'driver' | 'school';

export function CustomerHomePage() {
  const [heroMode, setHeroMode] = useState<HeroModeTab>('office');
  const [activeTileId, setActiveTileId] = useState<string>('office');
  const [pickupZoneId, setPickupZoneId] = useState('all');
  const [dropZoneId, setDropZoneId] = useState('all');
  const [serviceType, setServiceType] = useState<ServiceType | 'all'>('all');
  const [rideMode, setRideMode] = useState<RideMode | 'all'>('all');
  const [searchText, setSearchText] = useState('');
  const [corporateSheetOpen, setCorporateSheetOpen] = useState(false);
  const [locationSheetOpen, setLocationSheetOpen] = useState(false);
  const [routesSheetOpen, setRoutesSheetOpen] = useState(false);

  const { locating, location: detectedLoc, error: locationError, detect } = useCurrentLocation();
  const debouncedQuery = useDebounce(searchText, 300);

  const routesQuery = useInfiniteRoutes({
    pickupZoneId,
    dropZoneId,
    serviceType,
    rideMode,
    query: debouncedQuery,
  });

  const popularQuery = useInfiniteRoutes({});
  const popularRoutes = popularQuery.data?.pages.flatMap((p) => p.items) ?? [];
  const filteredRoutes = routesQuery.data?.pages.flatMap((p) => p.items) ?? [];

  const handleUseCurrentLocation = async () => {
    const res = await detect();
    if (!res) {
      toast.error('Unable to read GPS location. Select your Noida sector manually.');
      return;
    }
    setPickupZoneId(res.nearestZone.id);
    setLocationSheetOpen(false);
    toast.success(`Pickup set to ${res.nearestZone.name} (${res.distanceKm} km away)`);
    setRoutesSheetOpen(true);
  };

  const activePickupName =
    pickupZoneId !== 'all'
      ? NOIDA_ZONES.find((z) => z.id === pickupZoneId)?.name ?? 'Noida'
      : detectedLoc?.nearestZone.name ?? 'Current location';

  const handleSelectTile = (tile: HomeServiceTile) => {
    setActiveTileId(tile.id);
    if (tile.action === 'corporate') {
      setCorporateSheetOpen(true);
      return;
    }
    if (tile.action === 'private') {
      setHeroMode('office');
      setServiceType('all');
      setRideMode('private_vehicle');
      setRoutesSheetOpen(true);
      return;
    }
    if (tile.id === 'driver') setHeroMode('driver');
    else if (tile.id === 'school') setHeroMode('school');
    else setHeroMode('office');
    setRideMode('all');
    setServiceType(tile.serviceType ?? 'all');
    setRoutesSheetOpen(true);
  };

  const handleRecentDestination = (zoneId: string) => {
    setDropZoneId(zoneId);
    setServiceType('all');
    setRideMode('all');
    setRoutesSheetOpen(true);
  };

  const handleModeTab = (tab: HeroModeTab) => {
    setHeroMode(tab);
    setRideMode('all');
    if (tab === 'office') {
      setActiveTileId('office');
      setServiceType('office_commute');
    } else if (tab === 'driver') {
      setActiveTileId('driver');
      setServiceType('personal_driver');
    } else {
      setActiveTileId('school');
      setServiceType('school_van');
    }
    setRoutesSheetOpen(true);
  };

  const resetFilters = () => {
    setHeroMode('office');
    setActiveTileId('office');
    setPickupZoneId('all');
    setDropZoneId('all');
    setServiceType('all');
    setRideMode('all');
    setSearchText('');
  };

  return (
    <div className="flex flex-col bg-background">
      {/* Clear Photo Hero */}
      <section className="relative overflow-hidden bg-zinc-900 px-4 pb-11 pt-3.5 text-white">
        <img
          src="/images/hero-noida.jpg"
          alt="Noida commute corridor"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/40"
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
              <Navigation className="h-5 w-5 text-emerald-300" aria-hidden="true" />
              <span className="text-base font-bold tracking-tight text-white">Route</span>
              <span className="-ml-2 text-base font-bold tracking-tight text-yellow-300">Buddy</span>
            </div>
            <button
              type="button"
              onClick={() => setLocationSheetOpen(true)}
              aria-label="Set current pickup location"
              className="inline-flex max-w-[165px] items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-emerald-100 backdrop-blur-md transition-colors hover:bg-black/50"
            >
              <MapPin className="h-3 w-3 shrink-0 text-emerald-300" />
              <span className="truncate">{activePickupName}</span>
              <ChevronDown className="h-3 w-3 shrink-0 opacity-80" />
            </button>
          </div>

          <div className="space-y-1.5">
            <h1 className="font-display text-[32px] font-bold leading-[1.08] tracking-tight [text-shadow:0_2px_12px_rgba(0,0,0,0.88)]">
              <span className="text-white">Commute </span>
              <span className="text-yellow-300">beyond</span>
              <br />
              <span className="text-white">the </span>
              <span className="text-emerald-300">traffic.</span>
            </h1>
            <p className="max-w-[265px] text-xs font-semibold leading-snug [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
              <span className="text-yellow-300">Daily vans</span>{' '}
              <span className="text-white">&amp; </span>
              <span className="text-emerald-300">verified seats</span>{' '}
              <span className="text-white">across Noida corridors.</span>
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRoutesSheetOpen(true);
            }}
            className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-4 shadow-elevated"
          >
            <Search className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
            <input
              type="text"
              aria-label="Search Noida sector or destination"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Where to in Noida?"
              className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-500 focus:outline-none"
            />
            <button
              type="button"
              disabled={locating}
              onClick={() => void handleUseCurrentLocation()}
              aria-label="Use current GPS location"
              title="Use current location"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-primary transition-colors hover:bg-emerald-50 disabled:opacity-50"
            >
              <LocateFixed className={cn('h-4 w-4', locating && 'animate-pulse')} />
            </button>
            <button
              type="submit"
              aria-label="Search routes"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>

      {/* Rounded Overlapping Sheet */}
      <div className="relative z-20 -mt-6 space-y-5 rounded-t-[28px] bg-background px-4 pb-0 pt-4">
        {/* Mode Switcher Bar (Office | Driver | School) */}
        <div className="grid grid-cols-3 border-b border-border/70">
          {[
            { id: 'office', label: 'Office', icon: Briefcase },
            { id: 'driver', label: 'Driver', icon: UserCheck },
            { id: 'school', label: 'School', icon: GraduationCap },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = heroMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleModeTab(tab.id as HeroModeTab)}
                className={cn(
                  'flex min-h-[42px] items-center justify-center gap-1.5 border-b-2 text-xs font-semibold transition-colors',
                  active
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <PwaInstallBanner />

        {/* Recent Stops + "For you" 3x2 Circular Service Grid */}
        <HomeQuickServices
          activeTileId={activeTileId}
          onSelectTile={handleSelectTile}
          onSelectRecentDestination={handleRecentDestination}
        />

        {/* Popular Corridors + #goRouteBuddy Watermark Footer */}
        <HomeBrandFooter>
          {popularRoutes.length > 0 ? (
            <section aria-label="Popular Noida corridors" className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-bold text-foreground">Popular corridors</h2>
                <button
                  type="button"
                  onClick={() => {
                    resetFilters();
                    setRoutesSheetOpen(true);
                  }}
                  className="text-xs font-medium text-muted-foreground hover:text-primary"
                >
                  View all
                </button>
              </div>

              <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 no-scrollbar">
                {popularRoutes.map((route, idx) => (
                  <CorridorShowcaseCard key={route.id} route={route} index={idx} />
                ))}
              </div>
            </section>
          ) : null}
        </HomeBrandFooter>
      </div>

      {/* Matched Noida Routes Sheet (opened on search, tile tap, or View all) */}
      <Sheet open={routesSheetOpen} onOpenChange={setRoutesSheetOpen}>
        <SheetContent
          side="bottom"
          className="rounded-t-3xl pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <SheetHeader>
            <div className="flex items-center justify-between">
              <SheetTitle>Noida Routes ({filteredRoutes.length})</SheetTitle>
              {(pickupZoneId !== 'all' ||
                dropZoneId !== 'all' ||
                serviceType !== 'all' ||
                rideMode !== 'all' ||
                searchText) ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-primary"
                >
                  Show all
                </button>
              ) : null}
            </div>
          </SheetHeader>

          <div className="mt-3 space-y-3">
            {routesQuery.isLoading ? (
              <SkeletonCard lines={3} />
            ) : filteredRoutes.length === 0 ? (
              <EmptyState
                icon={MapPin}
                title="No matching corridors"
                description="Try viewing all Noida routes or pick another service."
                action={
                  <Button size="sm" onClick={resetFilters}>
                    Show all routes
                  </Button>
                }
              />
            ) : (
              filteredRoutes.map((route) => <RouteCard key={route.id} route={route} />)
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Pickup / Current Location Sheet */}
      <Sheet open={locationSheetOpen} onOpenChange={setLocationSheetOpen}>
        <SheetContent
          side="bottom"
          className="rounded-t-3xl pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle>Set Pickup Location</SheetTitle>
            </SheetHeader>

            <Button
              className="w-full gap-2"
              disabled={locating}
              onClick={() => void handleUseCurrentLocation()}
            >
              <LocateFixed className={cn('h-4 w-4', locating && 'animate-pulse')} />
              {locating ? 'Detecting GPS location...' : 'Use Current Location (GPS)'}
            </Button>

            {detectedLoc ? (
              <p className="rounded-xl bg-primary/5 px-3 py-2 text-xs text-primary">
                Detected coordinates: {detectedLoc.lat.toFixed(4)}, {detectedLoc.lng.toFixed(4)} →
                Nearest hub: <strong>{detectedLoc.nearestZone.name}</strong> ({detectedLoc.distanceKm} km)
              </p>
            ) : null}

            {locationError ? (
              <p className="text-xs text-destructive" role="alert">
                {locationError}
              </p>
            ) : null}

            <div className="max-h-52 space-y-1 overflow-y-auto pr-1">
              {NOIDA_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => {
                    setPickupZoneId(z.id);
                    setLocationSheetOpen(false);
                    setRoutesSheetOpen(true);
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-colors',
                    pickupZoneId === z.id
                      ? 'bg-primary/10 font-semibold text-primary'
                      : 'hover:bg-muted',
                  )}
                >
                  <span>
                    <span className="block font-medium text-foreground">{z.name}</span>
                    <span className="text-[11px] text-muted-foreground">{z.landmark}</span>
                  </span>
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Corporate Transport Info Sheet */}
      <Sheet open={corporateSheetOpen} onOpenChange={setCorporateSheetOpen}>
        <SheetContent
          side="bottom"
          className="rounded-t-3xl pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <div className="space-y-4">
            <SheetHeader>
              <SheetTitle>Company Employee Transport</SheetTitle>
            </SheetHeader>
            <p className="text-sm text-muted-foreground">
              Set up fixed office shuttles for your Noida team with HR roster management, shift seat allocation, and consolidated monthly billing.
            </p>
            <Button asChild className="w-full" onClick={() => setCorporateSheetOpen(false)}>
              <Link to="/app/support">Request Corporate Demo</Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
