import { services } from '@/services';
import type { PaginationParams } from '@/types/global';

export const companyService = {
  getOverview: () => services.company.getOverview(),
  listEmployees: (params: PaginationParams & { query?: string }) =>
    services.company.listEmployees(params),
  addEmployee: services.company.addEmployee,
  removeEmployee: services.company.removeEmployee,
  listRouteShifts: () => services.company.listRouteShifts(),
  createRouteShift: services.company.createRouteShift,
  allocateSeat: services.company.allocateSeat,
  listTripReports: () => services.company.listTripReports(),
  listInvoices: () => services.company.listInvoices(),
};
