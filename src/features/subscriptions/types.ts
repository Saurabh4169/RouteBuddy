import type { PlanCadence, RideMode, ServiceType } from '@/types/global';

export type SubscriptionStatus = 'active' | 'paused' | 'expiring_soon' | 'cancelled';

export type PassTierId = 'week_1' | 'month_3' | 'month_6' | 'year_1';

export type PassCardTheme = 'emerald' | 'yellow' | 'vip';

export interface PassCatalogTier {
  id: PassTierId;
  name: string;
  durationLabel: string;
  validityDays: number;
  totalRides: number;
  priceInr: number;
  originalPriceInr: number;
  dailyEffectiveInr: number;
  savingsBadge: string;
  ribbonLabel: string;
  cadence: PlanCadence;
  theme: PassCardTheme;
  artImage: string;
  features: string[];
}

export interface PurchasePassInput {
  tierId: PassTierId;
  routeId: string;
  paymentMethod: 'upi_autopay' | 'routebuddy_credits';
  autoRenew: boolean;
}

export interface CustomerSubscription {
  id: string;
  routeId: string;
  routeTitle: string;
  serviceType: ServiceType;
  rideMode: RideMode;
  cadence: PlanCadence;
  passName?: string;
  durationLabel?: string;
  perks?: string[];
  cardTheme?: PassCardTheme;
  seatLabel: string;
  pickupZoneName: string;
  dropZoneName: string;
  departureTime: string;
  driverName: string;
  vehiclePlate: string;
  monthlyFeeInr: number;
  platformFeeInr: number;
  nextBillingDate: string;
  ridesRemaining: number;
  totalRidesInPlan: number;
  autoRenew: boolean;
  status: SubscriptionStatus;
}
