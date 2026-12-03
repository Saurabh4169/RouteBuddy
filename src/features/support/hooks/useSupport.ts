import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { supportService } from '../services/supportService';
import type { CreateSupportTicketInput } from '../types';

export function useSupportTickets() {
  return useQuery({
    queryKey: ['support', 'tickets'],
    queryFn: supportService.listTickets,
  });
}

export function useCreateSupportTicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateSupportTicketInput) => supportService.createTicket(input),
    onSuccess: (ticket) => {
      toast.success(`Support ticket ${ticket.ticketCode} created`);
      void qc.invalidateQueries({ queryKey: ['support', 'tickets'] });
    },
    onError: (err: Error) => toast.error(err.message),
  });
}
