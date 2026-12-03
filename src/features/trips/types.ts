import type { PaginationParams, TripStage } from '@/types/global';

export interface ActiveTripDetail {
  id: string;
  bookingId: string;
  routeTitle: string;
  pickupZoneName: string;
  dropZoneName: string;
  departureTime: string;
  stage: TripStage;
  etaMinutes: number;
  currentStop: string;
  nextStop: string;
  boardingPin: string;
  driverName: string;
  driverPhone: string;
  driverRating: number;
  vehicleModel: string;
  vehiclePlate: string;
  isSchoolTrip?: boolean;
  guardianHandoverCode?: string;
  timeline: {
    stage: TripStage;
    label: string;
    timeLabel: string;
    completed: boolean;
  }[];
}

export interface TripHistoryItem {
  id: string;
  routeTitle: string;
  date: string;
  pickupZoneName: string;
  dropZoneName: string;
  driverName: string;
  vehiclePlate: string;
  fareInr: number;
  status: 'completed' | 'cancelled' | 'missed';
  ratingGiven?: number;
}

export interface TripHistoryQuery extends PaginationParams {
  status?: TripHistoryItem['status'] | 'all';
}
