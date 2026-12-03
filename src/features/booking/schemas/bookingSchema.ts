import { z } from 'zod';

export const bookingFormSchema = z.object({
  rideMode: z.enum(['shared_seat', 'private_vehicle']),
  cadence: z.enum(['daily', 'weekly', 'monthly']),
  startDate: z.string().min(1, 'Select a start date.'),
  pickupStopId: z.string().min(1, 'Select a pickup stop.'),
  dropStopId: z.string().min(1, 'Select a drop stop.'),
  paymentMethod: z.enum(['upi', 'card', 'company_bill']),
  notes: z.string().max(240).optional(),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;
