import type { DocVerificationStatus, DriverDocType, TripStage } from '@/types/global';

export interface DriverDocumentItem {
  id: string;
  docType: DriverDocType;
  label: string;
  requiredFor: string;
  status: DocVerificationStatus;
  expiryDate?: string;
  fileName?: string;
  sizeKb?: number;
  rejectionReason?: string;
}

export interface DriverRouteSlot {
  id: string;
  title: string;
  pickupZoneName: string;
  dropZoneName: string;
  departureTime: string;
  vehicleLabel: string;
  totalSeats: number;
  bookedSeats: number;
  pricePerSeatMonthlyInr: number;
  isActive: boolean;
}

export interface DriverBookingRequest {
  id: string;
  passengerName: string;
  passengerPhone: string;
  routeTitle: string;
  pickupZoneName: string;
  dropZoneName: string;
  cadence: 'daily' | 'weekly' | 'monthly';
  seatsRequested: number;
  grossAmountInr: number;
  platformFeeInr: number;
  driverNetInr: number;
  requestedAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface DriverActiveTrip {
  id: string;
  routeTitle: string;
  departureTime: string;
  stage: TripStage;
  nextStop: string;
  passengers: {
    id: string;
    name: string;
    pickupZone: string;
    seatLabel: string;
    boarded: boolean;
  }[];
}

export interface DriverEarningsSummary {
  thisMonthGrossInr: number;
  platformFeeInr: number;
  netPayoutInr: number;
  pendingSettlementInr: number;
  completedTripsThisMonth: number;
  rating: number;
  payoutHistory: {
    id: string;
    periodLabel: string;
    grossInr: number;
    feeInr: number;
    netInr: number;
    paidOn: string;
    status: 'settled' | 'processing';
  }[];
}
