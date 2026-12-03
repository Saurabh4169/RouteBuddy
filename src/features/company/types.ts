export type CostSharingModel = 'company_full' | 'shared_50_50' | 'employee_self';

export interface CompanyEmployee {
  id: string;
  name: string;
  department: string;
  phone: string;
  pickupZoneId: string;
  pickupZoneName: string;
  shiftTime: string;
  assignedRouteCode?: string;
  seatNumber?: string;
  status: 'active' | 'pending_allocation' | 'on_leave';
}

export interface CompanyRouteShift {
  id: string;
  corridorCode: string;
  title: string;
  officeHub: string;
  shiftTime: string;
  workingDays: string;
  vehicleLabel: string;
  driverName: string;
  totalSeats: number;
  allocatedSeats: number;
  monthlyCostInr: number;
  status: 'running' | 'needs_driver' | 'scheduled';
}

export interface CompanyInvoice {
  id: string;
  monthLabel: string;
  invoiceNumber: string;
  totalSeats: number;
  tripsCompleted: number;
  subtotalInr: number;
  platformFeeInr: number;
  totalInr: number;
  costSharingModel: CostSharingModel;
  dueDate: string;
  status: 'paid' | 'due' | 'processing';
}

export interface CompanyTripReportRow {
  id: string;
  date: string;
  corridorCode: string;
  shiftTime: string;
  boardedCount: number;
  capacity: number;
  onTimeStatus: 'on_time' | 'delayed_5m' | 'delayed_12m';
  driverName: string;
}

export interface CompanyDashboardOverview {
  companyName: string;
  officeHub: string;
  costSharingModel: CostSharingModel;
  activeEmployees: number;
  allocatedSeats: number;
  totalCapacity: number;
  onTimeRatePercent: number;
  currentMonthEstimateInr: number;
}
