import type { PaginatedResult, PaginationParams, TripStage, UserRole } from '@/types/global';
import type {
  AuthResponse,
  EmailPasswordLoginPayload,
  OnboardingProfilePayload,
  OtpRequestPayload,
  OtpVerifyPayload,
} from '@/features/auth/types';
import type { RoutePlanDetail, RoutePlanSummary, RouteSearchFilters } from '@/features/routes/types';
import type { BookingListQuery, BookingSummary, CreateBookingInput } from '@/features/booking/types';
import type { CustomerSubscription, PurchasePassInput } from '@/features/subscriptions/types';
import type { ActiveTripDetail, TripHistoryItem, TripHistoryQuery } from '@/features/trips/types';
import type {
  CompanyDashboardOverview,
  CompanyEmployee,
  CompanyInvoice,
  CompanyRouteShift,
  CompanyTripReportRow,
} from '@/features/company/types';
import type {
  DriverActiveTrip,
  DriverBookingRequest,
  DriverDocumentItem,
  DriverEarningsSummary,
  DriverRouteSlot,
} from '@/features/driver/types';
import type {
  AdminBookingRecord,
  AdminComplaintItem,
  AdminPilotMetrics,
  ProviderApprovalItem,
  ProviderDocumentDetail,
} from '@/features/admin/types';
import type { CreateSupportTicketInput, SupportTicket } from '@/features/support/types';

export interface ServiceAdapters {
  auth: {
    requestOtp: (payload: OtpRequestPayload) => Promise<{ expiresInSec: number; demoOtpHint: string }>;
    verifyOtp: (payload: OtpVerifyPayload) => Promise<AuthResponse>;
    loginWithEmail: (payload: EmailPasswordLoginPayload) => Promise<AuthResponse>;
    loginWithGoogle: (role?: UserRole) => Promise<AuthResponse>;
    completeOnboarding: (userId: string, payload: OnboardingProfilePayload) => Promise<AuthResponse>;
    refreshSession: (refreshToken: string) => Promise<AuthResponse>;
    logout: () => Promise<void>;
  };
  routes: {
    searchRoutes: (filters: RouteSearchFilters) => Promise<PaginatedResult<RoutePlanSummary>>;
    getRouteDetail: (routeId: string) => Promise<RoutePlanDetail>;
  };
  bookings: {
    createBooking: (input: CreateBookingInput) => Promise<BookingSummary>;
    listBookings: (query: BookingListQuery) => Promise<PaginatedResult<BookingSummary>>;
    cancelBooking: (bookingId: string) => Promise<BookingSummary>;
  };
  subscriptions: {
    listSubscriptions: () => Promise<CustomerSubscription[]>;
    purchasePass: (input: PurchasePassInput) => Promise<CustomerSubscription>;
    toggleAutoRenew: (subscriptionId: string, autoRenew: boolean) => Promise<CustomerSubscription>;
    togglePause: (subscriptionId: string, pause: boolean) => Promise<CustomerSubscription>;
  };
  trips: {
    getActiveTrip: (tripId?: string) => Promise<ActiveTripDetail | null>;
    listTripHistory: (query: TripHistoryQuery) => Promise<PaginatedResult<TripHistoryItem>>;
    rateTrip: (tripId: string, rating: number) => Promise<TripHistoryItem>;
    advanceMockTripStage: (tripId: string) => Promise<ActiveTripDetail>;
  };
  company: {
    getOverview: () => Promise<CompanyDashboardOverview>;
    listEmployees: (params: PaginationParams & { query?: string }) => Promise<PaginatedResult<CompanyEmployee>>;
    addEmployee: (input: Omit<CompanyEmployee, 'id' | 'status'>) => Promise<CompanyEmployee>;
    removeEmployee: (employeeId: string) => Promise<void>;
    listRouteShifts: () => Promise<CompanyRouteShift[]>;
    createRouteShift: (
      input: Pick<CompanyRouteShift, 'title' | 'officeHub' | 'shiftTime' | 'workingDays' | 'totalSeats'>,
    ) => Promise<CompanyRouteShift>;
    allocateSeat: (employeeId: string, routeCode: string, seatNumber: string) => Promise<CompanyEmployee>;
    listTripReports: () => Promise<CompanyTripReportRow[]>;
    listInvoices: () => Promise<CompanyInvoice[]>;
  };
  driver: {
    listDocuments: () => Promise<DriverDocumentItem[]>;
    uploadDocument: (docId: string, file: File, expiryDate: string) => Promise<DriverDocumentItem>;
    listRouteSlots: () => Promise<DriverRouteSlot[]>;
    toggleRouteSlot: (slotId: string, isActive: boolean) => Promise<DriverRouteSlot>;
    createRouteSlot: (
      input: Omit<DriverRouteSlot, 'id' | 'bookedSeats' | 'isActive'>,
    ) => Promise<DriverRouteSlot>;
    listRequests: () => Promise<DriverBookingRequest[]>;
    respondToRequest: (requestId: string, action: 'accepted' | 'rejected') => Promise<DriverBookingRequest>;
    getActiveTrip: () => Promise<DriverActiveTrip | null>;
    updateTripStage: (tripId: string, stage: TripStage) => Promise<DriverActiveTrip>;
    togglePassengerBoarding: (tripId: string, passengerId: string) => Promise<DriverActiveTrip>;
    getEarnings: () => Promise<DriverEarningsSummary>;
  };
  admin: {
    getMetrics: () => Promise<AdminPilotMetrics>;
    listProviderApprovals: (statusFilter?: string) => Promise<ProviderApprovalItem[]>;
    getProviderDocumentsForReview: (providerId: string) => Promise<ProviderDocumentDetail[]>;
    decideProvider: (providerId: string, decision: 'approved' | 'rejected') => Promise<ProviderApprovalItem>;
    listBookings: (params: PaginationParams) => Promise<PaginatedResult<AdminBookingRecord>>;
    listComplaints: () => Promise<AdminComplaintItem[]>;
    resolveComplaint: (complaintId: string, issueRefund: boolean) => Promise<AdminComplaintItem>;
  };
  support: {
    listTickets: () => Promise<SupportTicket[]>;
    createTicket: (input: CreateSupportTicketInput) => Promise<SupportTicket>;
  };
}
