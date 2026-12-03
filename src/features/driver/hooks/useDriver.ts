import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { subscribeToDriverRequests } from '@/services/realtimeService';
import type { TripStage } from '@/types/global';
import { driverService } from '../services/driverService';

export function useDriverDocuments() {
  return useQuery({
    queryKey: ['driver', 'documents'],
    queryFn: driverService.listDocuments,
  });
}

export function useUploadDriverDoc() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ docId, file, expiryDate }: { docId: string; file: File; expiryDate: string }) =>
      driverService.uploadDocument(docId, file, expiryDate),
    onSuccess: (doc) => {
      toast.success(`${doc.label} compressed (${doc.sizeKb}KB WebP) & sent for review`);
      void qc.invalidateQueries({ queryKey: ['driver', 'documents'] });
    },
    onError: (err: Error) => toast.error(err.message),
  });
}

export function useDriverRouteSlots() {
  return useQuery({
    queryKey: ['driver', 'slots'],
    queryFn: driverService.listRouteSlots,
  });
}

export function useToggleRouteSlot() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ slotId, isActive }: { slotId: string; isActive: boolean }) =>
      driverService.toggleRouteSlot(slotId, isActive),
    onSuccess: (slot) => {
      toast.success(slot.isActive ? 'Route slot enabled' : 'Route slot paused');
      void qc.invalidateQueries({ queryKey: ['driver', 'slots'] });
    },
  });
}

export function useDriverRequests(driverId = 'usr-drv-1') {
  const qc = useQueryClient();

  useEffect(() => {
    const unsubscribe = subscribeToDriverRequests(driverId, (event) => {
      toast.info(`New seat request from ${event.passengerName} (${event.pickupZone})`);
      void qc.invalidateQueries({ queryKey: ['driver', 'requests'] });
    });
    return () => unsubscribe();
  }, [driverId, qc]);

  return useQuery({
    queryKey: ['driver', 'requests'],
    queryFn: driverService.listRequests,
  });
}

export function useRespondDriverRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ requestId, action }: { requestId: string; action: 'accepted' | 'rejected' }) =>
      driverService.respondToRequest(requestId, action),
    onSuccess: (req) => {
      toast.success(req.status === 'accepted' ? 'Booking request accepted!' : 'Request declined');
      void qc.invalidateQueries({ queryKey: ['driver', 'requests'] });
    },
  });
}

export function useDriverActiveTrip() {
  return useQuery({
    queryKey: ['driver', 'active-trip'],
    queryFn: driverService.getActiveTrip,
  });
}

export function useDriverTripActions() {
  const qc = useQueryClient();
  const updateStage = useMutation({
    mutationFn: ({ tripId, stage }: { tripId: string; stage: TripStage }) =>
      driverService.updateTripStage(tripId, stage),
    onSuccess: () => {
      toast.success('Trip status updated for commuters');
      void qc.invalidateQueries({ queryKey: ['driver', 'active-trip'] });
    },
  });

  const toggleBoarding = useMutation({
    mutationFn: ({ tripId, passengerId }: { tripId: string; passengerId: string }) =>
      driverService.togglePassengerBoarding(tripId, passengerId),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['driver', 'active-trip'] });
    },
  });

  return { updateStage, toggleBoarding };
}

export function useDriverEarnings() {
  return useQuery({
    queryKey: ['driver', 'earnings'],
    queryFn: driverService.getEarnings,
  });
}
