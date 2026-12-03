import { services } from '@/services';
import type { TripStage } from '@/types/global';
import type { DriverRouteSlot } from '../types';

export const driverService = {
  listDocuments: () => services.driver.listDocuments(),
  uploadDocument: (docId: string, file: File, expiryDate: string) =>
    services.driver.uploadDocument(docId, file, expiryDate),
  listRouteSlots: () => services.driver.listRouteSlots(),
  toggleRouteSlot: (slotId: string, isActive: boolean) =>
    services.driver.toggleRouteSlot(slotId, isActive),
  createRouteSlot: (input: Omit<DriverRouteSlot, 'id' | 'bookedSeats' | 'isActive'>) =>
    services.driver.createRouteSlot(input),
  listRequests: () => services.driver.listRequests(),
  respondToRequest: (requestId: string, action: 'accepted' | 'rejected') =>
    services.driver.respondToRequest(requestId, action),
  getActiveTrip: () => services.driver.getActiveTrip(),
  updateTripStage: (tripId: string, stage: TripStage) => services.driver.updateTripStage(tripId, stage),
  togglePassengerBoarding: (tripId: string, passengerId: string) =>
    services.driver.togglePassengerBoarding(tripId, passengerId),
  getEarnings: () => services.driver.getEarnings(),
};
