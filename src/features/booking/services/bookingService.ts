import { services } from '@/services';
import type { BookingListQuery, CreateBookingInput } from '../types';

export const bookingService = {
  createBooking: (input: CreateBookingInput) => services.bookings.createBooking(input),
  listBookings: (query: BookingListQuery) => services.bookings.listBookings(query),
  cancelBooking: (bookingId: string) => services.bookings.cancelBooking(bookingId),
};
