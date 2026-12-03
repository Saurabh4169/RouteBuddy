import type { BookingStatus, PaginationParams, PlanCadence, RideMode, ServiceType } from '@/types/global';

export interface CreateBookingInput {
  routeId: string;
  rideMode: RideMode;
  cadence: PlanCadence;
  seatNumbers: number[];
  startDate: string;
  pickupStopId: string;
  dropStopId: string;
  paymentMethod: 'upi' | 'card' | 'company_bill';
  notes?: string;
}

export interface BookingSummary {
  id: string;
  routeId: string;
  routeTitle: string;
  corridorCode: string;
  serviceType: ServiceType;
  rideMode: RideMode;
  cadence: PlanCadence;
  seatNumbers: number[];
  pickupZoneName: string;
  dropZoneName: string;
  departureTime: string;
  startDate: string;
  driverName: string;
  driverPhone: string;
  vehicleLabel: string;
  subtotalInr: number;
  platformFeeInr: number;
  totalInr: number;
  status: BookingStatus;
  createdAt: string;
}

export interface BookingListQuery extends PaginationParams {
  status?: BookingStatus | 'all';
}
