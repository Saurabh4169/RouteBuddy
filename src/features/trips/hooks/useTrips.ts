import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { DEFAULT_PAGE_SIZE } from '@/lib/constants';
import { subscribeToTripUpdates } from '@/services/realtimeService';
import { tripsService } from '../services/tripsService';
import type { ActiveTripDetail, TripHistoryQuery } from '../types';

export function useActiveTrip(tripId = 'trp-8821') {
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ['trips', 'active', tripId],
    queryFn: () => tripsService.getActiveTrip(tripId),
  });

  useEffect(() => {
    if (!tripId) return;
    const unsubscribe = subscribeToTripUpdates(tripId, (event) => {
      qc.setQueryData<ActiveTripDetail | null>(['trips', 'active', tripId], (prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          stage: event.stage,
          etaMinutes: event.etaMinutes,
          currentStop: event.currentStop,
        };
      });
    });
    return () => {
      unsubscribe();
    };
  }, [tripId, qc]);

  return query;
}

export function useAdvanceTripStage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (tripId: string) => tripsService.advanceMockTripStage(tripId),
    onSuccess: (updated) => {
      qc.setQueryData(['trips', 'active', updated.id], updated);
      toast.info(`Trip stage: ${updated.stage.replace(/_/g, ' ')}`);
    },
  });
}

export function useTripHistory(query: TripHistoryQuery = { page: 1, pageSize: DEFAULT_PAGE_SIZE }) {
  return useQuery({
    queryKey: ['trips', 'history', query],
    queryFn: () => tripsService.listTripHistory(query),
  });
}

export function useRateTrip() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ tripId, rating }: { tripId: string; rating: number }) =>
      tripsService.rateTrip(tripId, rating),
    onSuccess: () => {
      toast.success('Thanks for rating your ride!');
      void qc.invalidateQueries({ queryKey: ['trips', 'history'] });
    },
  });
}
