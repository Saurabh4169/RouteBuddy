import { env } from '@/lib/env';
import { getSupabaseClient } from './supabaseClient';
import type { TripStage } from '@/types/global';

export interface TripRealtimeEvent {
  tripId: string;
  stage: TripStage;
  etaMinutes: number;
  currentStop: string;
  updatedAt: string;
}

export interface DriverRequestRealtimeEvent {
  requestId: string;
  passengerName: string;
  pickupZone: string;
  dropZone: string;
  seats: number;
  monthlyPayoutInr: number;
}

type Listener<T> = (event: T) => void;

const tripListeners = new Map<string, Set<Listener<TripRealtimeEvent>>>();
const driverReqListeners = new Set<Listener<DriverRequestRealtimeEvent>>();

export function emitMockTripUpdate(event: TripRealtimeEvent) {
  tripListeners.get(event.tripId)?.forEach((cb) => cb(event));
}

export function emitMockDriverRequest(event: DriverRequestRealtimeEvent) {
  driverReqListeners.forEach((cb) => cb(event));
}

/**
 * Subscribes only to a single active trip channel (never global polling)
 * and guarantees clean unsubscribe on component unmount.
 */
export function subscribeToTripUpdates(
  tripId: string,
  onEvent: Listener<TripRealtimeEvent>,
): () => void {
  if (!env.VITE_USE_MOCK_API) {
    let active = true;
    let cleanup: (() => void) | undefined;

    void getSupabaseClient().then((supabase) => {
      if (!active) return;
      const channel = supabase
        .channel(`trip:${tripId}`)
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'trips', filter: `id=eq.${tripId}` },
          (payload) => {
            const row = payload.new as Partial<TripRealtimeEvent>;
            if (row.stage) {
              onEvent({
                tripId,
                stage: row.stage,
                etaMinutes: row.etaMinutes ?? 0,
                currentStop: row.currentStop ?? '',
                updatedAt: row.updatedAt ?? new Date().toISOString(),
              });
            }
          },
        )
        .subscribe();

      cleanup = () => {
        void supabase.removeChannel(channel);
      };
    });

    return () => {
      active = false;
      cleanup?.();
    };
  }

  let set = tripListeners.get(tripId);
  if (!set) {
    set = new Set();
    tripListeners.set(tripId, set);
  }
  set.add(onEvent);

  return () => {
    tripListeners.get(tripId)?.delete(onEvent);
  };
}

export function subscribeToDriverRequests(
  driverId: string,
  onEvent: Listener<DriverRequestRealtimeEvent>,
): () => void {
  if (!env.VITE_USE_MOCK_API) {
    let active = true;
    let cleanup: (() => void) | undefined;

    void getSupabaseClient().then((supabase) => {
      if (!active) return;
      const channel = supabase
        .channel(`driver-requests:${driverId}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'booking_requests',
            filter: `driver_id=eq.${driverId}`,
          },
          (payload) => {
            const row = payload.new as DriverRequestRealtimeEvent;
            onEvent(row);
          },
        )
        .subscribe();

      cleanup = () => {
        void supabase.removeChannel(channel);
      };
    });

    return () => {
      active = false;
      cleanup?.();
    };
  }

  driverReqListeners.add(onEvent);
  return () => {
    driverReqListeners.delete(onEvent);
  };
}
