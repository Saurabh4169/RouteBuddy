import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { adminService } from '../services/adminService';

export function useAdminMetrics() {
  return useQuery({
    queryKey: ['admin', 'metrics'],
    queryFn: adminService.getMetrics,
  });
}

export function useProviderApprovals(statusFilter = 'all') {
  return useQuery({
    queryKey: ['admin', 'approvals', statusFilter],
    queryFn: () => adminService.listProviderApprovals(statusFilter),
  });
}

export function useProviderReviewDocs(providerId: string | null) {
  return useQuery({
    queryKey: ['admin', 'provider-docs', providerId],
    queryFn: () => adminService.getProviderDocumentsForReview(providerId!),
    enabled: Boolean(providerId),
  });
}

export function useDecideProvider() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      providerId,
      decision,
    }: {
      providerId: string;
      decision: 'approved' | 'rejected';
    }) => adminService.decideProvider(providerId, decision),
    onSuccess: (prov) => {
      toast.success(`${prov.driverName} marked as ${prov.approvalStatus}`);
      void qc.invalidateQueries({ queryKey: ['admin'] });
    },
  });
}

export function useAdminBookings() {
  return useQuery({
    queryKey: ['admin', 'bookings'],
    queryFn: () => adminService.listBookings({ page: 1, pageSize: 20 }),
  });
}

export function useAdminComplaints() {
  return useQuery({
    queryKey: ['admin', 'complaints'],
    queryFn: adminService.listComplaints,
  });
}

export function useResolveComplaint() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ complaintId, issueRefund }: { complaintId: string; issueRefund: boolean }) =>
      adminService.resolveComplaint(complaintId, issueRefund),
    onSuccess: (cmp) => {
      toast.success(
        cmp.status === 'refund_issued'
          ? `Refund issued for ${cmp.ticketCode}`
          : `Ticket ${cmp.ticketCode} resolved`,
      );
      void qc.invalidateQueries({ queryKey: ['admin'] });
    },
  });
}
