import {
  CalendarClock,
  CheckCircle2,
  Crown,
  Repeat,
  ShieldCheck,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { formatDateIN, formatINR, formatTimeIN } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import { PASS_CATALOG_TIERS } from '../data/passCatalog';
import {
  useSubscriptions,
  useToggleAutoRenew,
  useTogglePauseSubscription,
} from '../hooks/useSubscriptions';
import type { PassCatalogTier, PassTierId } from '../types';
import { PassPurchaseSheet } from './PassPurchaseSheet';

type PassesViewTab = 'explore' | 'my_passes';
type DurationFilter = 'all' | PassTierId;

export function SubscriptionsPage() {
  const { data: subscriptions, isLoading } = useSubscriptions();
  const toggleAutoRenew = useToggleAutoRenew();
  const togglePause = useTogglePauseSubscription();

  const [activeTab, setActiveTab] = useState<PassesViewTab>('explore');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [selectedTier, setSelectedTier] = useState<PassCatalogTier | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const purchasedCount = subscriptions?.length ?? 0;

  const visibleTiers = useMemo(
    () =>
      durationFilter === 'all'
        ? PASS_CATALOG_TIERS
        : PASS_CATALOG_TIERS.filter((tier) => tier.id === durationFilter),
    [durationFilter],
  );

  const handleSelectTier = (tier: PassCatalogTier) => {
    setSelectedTier(tier);
    setCheckoutOpen(true);
  };

  return (
    <div className="space-y-4 pb-2">
      <PageHeader
        title="Commute Passes"
        description="Unlock Flipkart/Prime-style daily commute passes or manage your active passes."
        action={
          <Button asChild size="sm">
            <Link to="/app">Add New Route</Link>
          </Button>
        }
      />

      {/* Segmented Control: Explore Passes vs My Passes */}
      <div
        role="tablist"
        aria-label="Pass sections"
        className="grid grid-cols-2 gap-1 rounded-2xl border border-border/80 bg-muted/60 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'explore'}
          onClick={() => setActiveTab('explore')}
          className={cn(
            'flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-all',
            activeTab === 'explore'
              ? 'bg-white text-primary shadow-sm dark:bg-card'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>Explore Passes</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'my_passes'}
          onClick={() => setActiveTab('my_passes')}
          className={cn(
            'flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-all',
            activeTab === 'my_passes'
              ? 'bg-white text-primary shadow-sm dark:bg-card'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <Ticket className="h-3.5 w-3.5 shrink-0" />
          <span>My Passes</span>
          <span
            className={cn(
              'rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none',
              activeTab === 'my_passes'
                ? 'bg-yellow-300 text-zinc-900'
                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
            )}
          >
            {purchasedCount}
          </span>
        </button>
      </div>

      {activeTab === 'explore' ? (
        <div className="space-y-4">
          {/* Flipkart/Amazon-Style Membership Hero Banner */}
          <div className="relative overflow-hidden rounded-3xl border border-emerald-700/20 bg-emerald-950 p-4 text-white shadow-elevated">
            <img
              src="/images/pass-vip-gold.jpg"
              alt="RouteBuddy VIP Pass visual"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-85"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#042f1e]/95 via-[#064e3b]/80 to-transparent"
            />

            <div className="relative z-10 max-w-[82%] space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-zinc-950">
                <Crown className="h-3 w-3" />
                RouteBuddy Pass
              </div>
              <h2 className="text-lg font-extrabold leading-tight tracking-tight text-white">
                One Pass. Every Noida Ride Covered.
              </h2>
              <p className="text-[11px] leading-relaxed text-emerald-100/90">
                Save up to 25% with zero peak surge, priority window seats &amp; instant leave pauses.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                  <ShieldCheck className="h-3 w-3 text-yellow-300" /> Verified AC Fleet
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('my_passes')}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-emerald-900 shadow-sm transition-transform active:scale-95"
                >
                  My Passes ({purchasedCount}) →
                </button>
              </div>
            </div>
          </div>

          {/* Duration Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-0.5 no-scrollbar">
            {[
              { id: 'all', label: 'All Plans' },
              { id: 'week_1', label: '1 Week' },
              { id: 'month_3', label: '3 Months' },
              { id: 'month_6', label: '6 Months' },
              { id: 'year_1', label: '1 Year VIP' },
            ].map((chip) => {
              const selected = durationFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setDurationFilter(chip.id as DurationFilter)}
                  className={cn(
                    'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-white text-muted-foreground hover:text-foreground dark:bg-card',
                  )}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Pass Membership Catalog Cards */}
          <div className="grid gap-4">
            {visibleTiers.map((tier) => {
              const isVip = tier.theme === 'vip';
              const isYellow = tier.theme === 'yellow';
              const alreadyOwned = subscriptions?.some(
                (s) => s.passName === tier.name && s.status === 'active',
              );

              return (
                <Card
                  key={tier.id}
                  className={cn(
                    'overflow-hidden border bg-white shadow-card dark:bg-card',
                    isVip
                      ? 'border-amber-300/80 ring-1 ring-amber-200/70 dark:border-amber-700'
                      : isYellow
                        ? 'border-yellow-300/90 dark:border-yellow-700'
                        : 'border-border/80',
                  )}
                >
                  {/* Flipkart/Amazon-Style Pass Card Visual Top */}
                  <div
                    className={cn(
                      'relative overflow-hidden px-4 py-3.5',
                      isVip
                        ? 'bg-emerald-950 text-white'
                        : isYellow
                          ? 'bg-gradient-to-br from-yellow-100 via-amber-50 to-white text-zinc-900 dark:from-amber-950 dark:to-card dark:text-white'
                          : 'bg-gradient-to-br from-emerald-50 via-emerald-50/40 to-white text-zinc-900 dark:from-emerald-950 dark:to-card dark:text-white',
                    )}
                  >
                    {isVip ? (
                      <>
                        <img
                          src={tier.artImage}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-85"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#042f1e]/95 via-[#064e3b]/85 to-transparent"
                        />
                      </>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-200/35 blur-xl dark:bg-emerald-800/20"
                      />
                    )}

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide',
                              isVip
                                ? 'bg-yellow-300 text-zinc-950'
                                : isYellow
                                  ? 'bg-yellow-300 text-zinc-900'
                                  : 'bg-primary text-primary-foreground',
                            )}
                          >
                            {tier.ribbonLabel}
                          </span>
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                              isVip
                                ? 'bg-white/15 text-emerald-100'
                                : 'bg-white/90 text-foreground shadow-xs dark:bg-card',
                            )}
                          >
                            {tier.durationLabel}
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold tracking-tight">{tier.name}</h3>
                        <p
                          className={cn(
                            'text-[11px] font-medium',
                            isVip ? 'text-emerald-100/90' : 'text-muted-foreground',
                          )}
                        >
                          {tier.totalRides} assured rides • ~{formatINR(tier.dailyEffectiveInr)}/day
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p
                          className={cn(
                            'text-xl font-extrabold leading-none',
                            isVip ? 'text-yellow-300' : 'text-primary',
                          )}
                        >
                          {formatINR(tier.priceInr)}
                        </p>
                        <p
                          className={cn(
                            'mt-1 text-[11px] line-through',
                            isVip ? 'text-emerald-200/75' : 'text-muted-foreground',
                          )}
                        >
                          {formatINR(tier.originalPriceInr)}
                        </p>
                        <span
                          className={cn(
                            'mt-1 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-bold',
                            isVip
                              ? 'bg-emerald-500/30 text-yellow-200'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
                          )}
                        >
                          {tier.savingsBadge}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Features & Buy Action */}
                  <div className="space-y-3.5 p-4">
                    <ul className="space-y-2">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-foreground/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      {alreadyOwned ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Active in My Passes
                        </span>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">
                          Instant activation • Noida AC Fleet
                        </span>
                      )}

                      <Button
                        size="sm"
                        className={cn(
                          'shrink-0 font-semibold',
                          isVip &&
                            'bg-emerald-800 text-white hover:bg-emerald-900 dark:bg-primary',
                        )}
                        onClick={() => handleSelectTier(tier)}
                      >
                        Buy Pass
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      ) : (
        /* My Passes Tab: Purchased Digital Passes */
        <div className="space-y-4">
          {isLoading ? (
            <div className="grid gap-4">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : !subscriptions || subscriptions.length === 0 ? (
            <EmptyState
              icon={Repeat}
              title="No purchased passes yet"
              description="Choose a 1 Week, 3 Months, 6 Months, or 1 Year RouteBuddy Pass to lock your daily seat."
              action={
                <Button onClick={() => setActiveTab('explore')}>Explore Commute Passes</Button>
              }
            />
          ) : (
            <div className="grid gap-4">
              {subscriptions.map((sub) => {
                const usedRides = sub.totalRidesInPlan - sub.ridesRemaining;
                const progressPct = Math.round((usedRides / sub.totalRidesInPlan) * 100);
                const passTitle =
                  sub.passName ?? (sub.cadence === 'weekly' ? 'Weekly Flex Pass' : 'Monthly Smart Pass');
                const validityBadge =
                  sub.durationLabel ?? (sub.cadence === 'weekly' ? '7 Days' : '30 Days');

                return (
                  <Card key={sub.id} className="overflow-hidden border border-border/80 bg-white shadow-card dark:bg-card">
                    {/* Flipkart/Amazon Digital Wallet Card Header */}
                    <div className="relative overflow-hidden bg-emerald-950 p-4 text-white">
                      <img
                        src="/images/pass-vip-gold.jpg"
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-75"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#042f1e]/95 via-[#064e3b]/85 to-transparent"
                      />

                      <div className="relative z-10 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-yellow-300 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-zinc-950">
                              {passTitle}
                            </span>
                            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white">
                              {validityBadge}
                            </span>
                            <StatusBadge status={sub.status} />
                          </div>
                          <p className="shrink-0 whitespace-nowrap text-right text-base font-extrabold text-yellow-300">
                            {formatINR(sub.monthlyFeeInr)}
                          </p>
                        </div>

                        <div>
                          <h3 className="text-sm font-bold leading-snug text-white">
                            {sub.routeTitle}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-emerald-100/90">
                            {sub.seatLabel} • {formatTimeIN(sub.departureTime)} • Driver{' '}
                            {sub.driverName} ({sub.vehiclePlate})
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Pass Usage & Renewal Controls */}
                    <div className="space-y-4 p-4">
                      {sub.perks && sub.perks.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {sub.perks.map((perk) => (
                            <span
                              key={perk}
                              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                            >
                              <CheckCircle2 className="h-3 w-3 shrink-0 text-primary" />
                              {perk}
                            </span>
                          ))}
                        </div>
                      ) : null}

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
                            <span>Valid till / Renewal</span>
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
                    </div>
                  </Card>
                );
              })}

              <Button
                variant="outline"
                className="w-full border-dashed"
                onClick={() => setActiveTab('explore')}
              >
                + Explore 1 Week to 1 Year Passes
              </Button>
            </div>
          )}
        </div>
      )}

      <PassPurchaseSheet
        tier={selectedTier}
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        onSuccess={() => setActiveTab('my_passes')}
      />
    </div>
  );
}
