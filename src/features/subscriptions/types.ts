import type { PlanCadence, RideMode, ServiceType } from '@/types/global';

export type SubscriptionStatus = 'active' | 'paused' | 'expiring_soon' | 'cancelled';

export interface CustomerSubscription {
  id: string;
  routeId: string;
  routeTitle: string;
  serviceType: ServiceType;
  rideMode: RideMode;
  cadence: PlanCadence;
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
