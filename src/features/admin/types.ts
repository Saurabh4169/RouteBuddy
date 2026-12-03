import type { DocVerificationStatus, DriverDocType } from '@/types/global';

export interface ProviderApprovalItem {
  id: string;
  driverName: string;
  phone: string;
  vehicleModel: string;
  vehiclePlate: string;
  corridor: string;
  submittedAt: string;
  docsCompleteCount: number;
  docsTotalCount: number;
  approvalStatus: 'pending_review' | 'approved' | 'rejected' | 'docs_expiring';
}

export interface ProviderDocumentDetail {
  id: string;
  docType: DriverDocType;
  label: string;
  status: DocVerificationStatus;
  expiryDate: string;
  previewImageUrl: string;
  documentNumber: string;
}

export interface AdminBookingRecord {
  id: string;
  customerName: string;
  corridor: string;
  providerName: string;
  amountInr: number;
  platformFeeInr: number;
  status: 'confirmed' | 'pending_driver' | 'disputed' | 'refunded';
  createdAt: string;
}

export interface AdminComplaintItem {
  id: string;
  ticketCode: string;
  reporterName: string;
  reporterRole: 'customer' | 'company' | 'driver';
  category: 'delay' | 'driver_conduct' | 'billing' | 'safety';
  summary: string;
  bookingId?: string;
  refundRequestedInr?: number;
  status: 'open' | 'investigating' | 'resolved' | 'refund_issued';
  createdAt: string;
}

export interface AdminPilotMetrics {
  activeCommuters: number;
  repeatSubscriptionRate: number;
  avgSeatFillRate: number;
  onTimePickupsPercent: number;
  monthlyGmvInr: number;
  platformRevenueInr: number;
  openComplaints: number;
  pendingApprovals: number;
}
