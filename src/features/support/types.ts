export interface SupportTicket {
  id: string;
  ticketCode: string;
  category: 'trip_delay' | 'billing_refund' | 'driver_feedback' | 'school_safety' | 'general';
  subject: string;
  description: string;
  relatedBookingId?: string;
  status: 'open' | 'in_review' | 'resolved';
  createdAt: string;
}

export interface CreateSupportTicketInput {
  category: SupportTicket['category'];
  subject: string;
  description: string;
  relatedBookingId?: string;
}
