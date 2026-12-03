import { services } from '@/services';
import type { CreateSupportTicketInput } from '../types';

export const supportService = {
  listTickets: () => services.support.listTickets(),
  createTicket: (input: CreateSupportTicketInput) => services.support.createTicket(input),
};
