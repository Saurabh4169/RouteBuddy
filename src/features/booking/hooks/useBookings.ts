import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { DEFAULT_PAGE_SIZE } from '@/lib/constants';
import { bookingService } from '../services/bookingService';
import type { BookingListQuery, CreateBookingInput } from '../types';

export function useBookingsList(query: BookingListQuery = { page: 1, pageSize: DEFAULT_PAGE_SIZE }) {
  return useQuery({
    queryKey: ['bookings', 'list', query],
    queryFn: () => bookingService.listBookings(query),
  });
}

export function useCreateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateBookingInput) => bookingService.createBooking(input),
    onSuccess: () => {
      toast.success('Booking confirmed! Your boarding pass is ready.');
      void qc.invalidateQueries({ queryKey: ['bookings'] });
      void qc.invalidateQueries({ queryKey: ['subscriptions'] });
    },
    onError: (err: Error) => toast.error(err.message),
  });
}

export function useCancelBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (bookingId: string) => bookingService.cancelBooking(bookingId),
    onSuccess: () => {
      toast.success('Booking cancelled');
      void qc.invalidateQueries({ queryKey: ['bookings'] });
    },
    onError: (err: Error) => toast.error(err.message),
  });
}
