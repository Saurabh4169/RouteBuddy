import type { PaginationParams, PlanCadence, RideMode, ServiceType } from '@/types/global';

export interface RouteSearchFilters extends PaginationParams {
  pickupZoneId?: string;
  dropZoneId?: string;
  departureTime?: string;
  serviceType?: ServiceType | 'all';
  rideMode?: RideMode | 'all';
  query?: string;
}

export interface RouteStop {
  zoneId: string;
  zoneName: string;
  etaOffsetMin: number;
  landmark: string;
}

export interface RoutePlanSummary {
  id: string;
  title: string;
  corridorCode: string;
  serviceType: ServiceType;
  pickupZoneId: string;
  pickupZoneName: string;
  dropZoneId: string;
  dropZoneName: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  distanceKm: number;
  vehicleModel: string;
  vehiclePlate: string;
  acAvailable: boolean;
  totalSeats: number;
  availableSeats: number;
  dailyPriceInr: number;
  weeklyPriceInr: number;
  monthlyPriceInr: number;
  privateVehicleMonthlyInr: number;
  driverId: string;
  driverName: string;
  driverRating: number;
  driverTripsCompleted: number;
  verifiedDocs: boolean;
  tags: string[];
}

export interface RoutePlanDetail extends RoutePlanSummary {
  stops: RouteStop[];
  operatingDays: string[];
  cancellationPolicy: string;
  safetyFeatures: string[];
  pickupWindowMin: number;
  pricingBreakdown: {
    cadence: PlanCadence;
    baseFareInr: number;
    platformFeeInr: number;
    totalInr: number;
  }[];
}
