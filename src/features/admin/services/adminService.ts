import { services } from '@/services';
import type { PaginationParams } from '@/types/global';

export const adminService = {
  getMetrics: () => services.admin.getMetrics(),
  listProviderApprovals: (statusFilter?: string) => services.admin.listProviderApprovals(statusFilter),
  getProviderDocumentsForReview: (providerId: string) =>
    services.admin.getProviderDocumentsForReview(providerId),
  decideProvider: (providerId: string, decision: 'approved' | 'rejected') =>
    services.admin.decideProvider(providerId, decision),
  listBookings: (params: PaginationParams) => services.admin.listBookings(params),
  listComplaints: () => services.admin.listComplaints(),
  resolveComplaint: (complaintId: string, issueRefund: boolean) =>
    services.admin.resolveComplaint(complaintId, issueRefund),
};
