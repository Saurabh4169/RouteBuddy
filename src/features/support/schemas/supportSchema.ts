import { z } from 'zod';

export const supportTicketSchema = z.object({
  category: z.enum(['trip_delay', 'billing_refund', 'driver_feedback', 'school_safety', 'general']),
  subject: z.string().trim().min(5, 'Enter a brief subject (at least 5 characters).'),
  description: z.string().trim().min(10, 'Describe what happened so our Noida ops team can help.'),
  relatedBookingId: z.string().optional(),
});

export type SupportTicketFormValues = z.infer<typeof supportTicketSchema>;
