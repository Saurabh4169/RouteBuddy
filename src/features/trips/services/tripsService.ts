import { services } from '@/services';
import type { TripHistoryQuery } from '../types';

export const tripsService = {
  getActiveTrip: (tripId?: string) => services.trips.getActiveTrip(tripId),
  listTripHistory: (query: TripHistoryQuery) => services.trips.listTripHistory(query),
  rateTrip: (tripId: string, rating: number) => services.trips.rateTrip(tripId, rating),
  advanceMockTripStage: (tripId: string) => services.trips.advanceMockTripStage(tripId),
};
