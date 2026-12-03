import { DEFAULT_PAGE_SIZE, NOIDA_ZONES, PLATFORM_FEE_RATE } from '@/lib/constants';
import { sleep } from '@/lib/utils';
import type { ServiceAdapters } from '@/services/contracts';
import { uploadDriverDocument } from '@/services/storageService';
import { mockState } from './mockDb';

function paginate<T>(items: T[], page = 1, pageSize = DEFAULT_PAGE_SIZE) {
  const start = (page - 1) * pageSize;
  const slice = items.slice(start, start + pageSize);
  return {
    items: slice,
    total: items.length,
    page,
    pageSize,
    hasMore: start + slice.length < items.length,
  };
}

export const companyMockAdapter: ServiceAdapters['company'] = {
  async getOverview() {
    await sleep(200);
    const totalCapacity = mockState.company.routeShifts.reduce((acc, s) => acc + s.totalSeats, 0);
    const allocatedSeats = mockState.company.routeShifts.reduce((acc, s) => acc + s.allocatedSeats, 0);
    return {
      companyName: mockState.company.companyName,
      officeHub: mockState.company.officeHub,
      costSharingModel: mockState.company.costSharingModel,
      activeEmployees: mockState.company.employees.length,
      allocatedSeats,
      totalCapacity,
      onTimeRatePercent: 96,
      currentMonthEstimateInr: mockState.company.routeShifts.reduce((acc, s) => acc + s.monthlyCostInr, 0),
    };
  },

  async listEmployees({ page = 1, pageSize = DEFAULT_PAGE_SIZE, query }) {
    await sleep(220);
    const q = query?.trim().toLowerCase() ?? '';
    const filtered = q
      ? mockState.company.employees.filter((e) =>
          `${e.name} ${e.department} ${e.pickupZoneName}`.toLowerCase().includes(q),
        )
      : mockState.company.employees;
    return paginate(filtered, page, pageSize);
  },

  async addEmployee(input) {
    await sleep(250);
    const zoneName = NOIDA_ZONES.find((z) => z.id === input.pickupZoneId)?.name ?? input.pickupZoneName;
    const emp = {
      ...input,
      id: `emp-${Date.now()}`,
      pickupZoneName: zoneName,
      status: input.assignedRouteCode ? ('active' as const) : ('pending_allocation' as const),
    };
    mockState.company.employees.unshift(emp);
    return emp;
  },

  async removeEmployee(employeeId) {
    await sleep(180);
    mockState.company.employees = mockState.company.employees.filter((e) => e.id !== employeeId);
  },

  async listRouteShifts() {
    await sleep(200);
    return [...mockState.company.routeShifts];
  },

  async createRouteShift(input) {
    await sleep(250);
    const shift = {
      id: `cs-${Date.now()}`,
      corridorCode: `N-CORP-${Math.floor(10 + Math.random() * 89)}`,
      ...input,
      vehicleLabel: 'Pending RouteBuddy Fleet Match',
      driverName: 'Matching in progress',
      allocatedSeats: 0,
      monthlyCostInr: input.totalSeats * 3800,
      status: 'needs_driver' as const,
    };
    mockState.company.routeShifts.unshift(shift);
    return shift;
  },

  async allocateSeat(employeeId, routeCode, seatNumber) {
    await sleep(200);
    const emp = mockState.company.employees.find((e) => e.id === employeeId);
    if (!emp) throw new Error('Employee not found');
    emp.assignedRouteCode = routeCode;
    emp.seatNumber = seatNumber;
    emp.status = 'active';
    return { ...emp };
  },

  async listTripReports() {
    await sleep(200);
    return [...mockState.company.tripReports];
  },

  async listInvoices() {
    await sleep(200);
    return [...mockState.company.invoices];
  },
};

export const driverMockAdapter: ServiceAdapters['driver'] = {
  async listDocuments() {
    await sleep(200);
    return [...mockState.driver.documents];
  },

  async uploadDocument(docId, file, expiryDate) {
    const doc = mockState.driver.documents.find((d) => d.id === docId);
    if (!doc) throw new Error('Document slot not found');
    const uploaded = await uploadDriverDocument('usr-drv-1', doc.docType, file);
    doc.status = 'pending_review';
    doc.expiryDate = expiryDate;
    doc.fileName = uploaded.storagePath.split('/').pop() ?? file.name;
    doc.sizeKb = uploaded.sizeKb;
    return { ...doc };
  },

  async listRouteSlots() {
    await sleep(200);
    return [...mockState.driver.routeSlots];
  },

  async toggleRouteSlot(slotId, isActive) {
    await sleep(160);
    const slot = mockState.driver.routeSlots.find((s) => s.id === slotId);
    if (!slot) throw new Error('Route slot not found');
    slot.isActive = isActive;
    return { ...slot };
  },

  async createRouteSlot(input) {
    await sleep(240);
    const slot = {
      ...input,
      id: `slot-${Date.now()}`,
      bookedSeats: 0,
      isActive: true,
    };
    mockState.driver.routeSlots.unshift(slot);
    return slot;
  },

  async listRequests() {
    await sleep(200);
    return [...mockState.driver.requests];
  },

  async respondToRequest(requestId, action) {
    await sleep(240);
    const req = mockState.driver.requests.find((r) => r.id === requestId);
    if (!req) throw new Error('Booking request not found');
    req.status = action;
    return { ...req };
  },

  async getActiveTrip() {
    await sleep(200);
    return { ...mockState.driver.activeTrip, passengers: [...mockState.driver.activeTrip.passengers] };
  },

  async updateTripStage(_tripId, stage) {
    await sleep(180);
    mockState.driver.activeTrip.stage = stage;
    return { ...mockState.driver.activeTrip, passengers: [...mockState.driver.activeTrip.passengers] };
  },

  async togglePassengerBoarding(_tripId, passengerId) {
    await sleep(140);
    const p = mockState.driver.activeTrip.passengers.find((item) => item.id === passengerId);
    if (!p) throw new Error('Passenger not found');
    p.boarded = !p.boarded;
    return { ...mockState.driver.activeTrip, passengers: [...mockState.driver.activeTrip.passengers] };
  },

  async getEarnings() {
    await sleep(200);
    return { ...mockState.driver.earnings };
  },
};

export const adminMockAdapter: ServiceAdapters['admin'] = {
  async getMetrics() {
    await sleep(200);
    return {
      activeCommuters: 148,
      repeatSubscriptionRate: 84,
      avgSeatFillRate: 78,
      onTimePickupsPercent: 94,
      monthlyGmvInr: 592000,
      platformRevenueInr: Math.round(592000 * PLATFORM_FEE_RATE),
      openComplaints: mockState.admin.complaints.filter((c) => c.status !== 'resolved' && c.status !== 'refund_issued').length,
      pendingApprovals: mockState.admin.approvals.filter((a) => a.approvalStatus === 'pending_review').length,
    };
  },

  async listProviderApprovals(statusFilter) {
    await sleep(220);
    if (!statusFilter || statusFilter === 'all') return [...mockState.admin.approvals];
    return mockState.admin.approvals.filter((a) => a.approvalStatus === statusFilter);
  },

  // Fetched strictly on demand when admin opens document review drawer (egress optimization)
  async getProviderDocumentsForReview(providerId) {
    await sleep(260);
    return mockState.admin.providerDocsById[providerId] ?? mockState.admin.providerDocsById['prov-101'] ?? [];
  },

  async decideProvider(providerId, decision) {
    await sleep(240);
    const item = mockState.admin.approvals.find((a) => a.id === providerId);
    if (!item) throw new Error('Provider not found');
    item.approvalStatus = decision;
    return { ...item };
  },

  async listBookings(params) {
    await sleep(220);
    return paginate(mockState.admin.bookings, params.page, params.pageSize);
  },

  async listComplaints() {
    await sleep(200);
    return [...mockState.admin.complaints];
  },

  async resolveComplaint(complaintId, issueRefund) {
    await sleep(240);
    const item = mockState.admin.complaints.find((c) => c.id === complaintId);
    if (!item) throw new Error('Complaint not found');
    item.status = issueRefund ? 'refund_issued' : 'resolved';
    return { ...item };
  },
};
