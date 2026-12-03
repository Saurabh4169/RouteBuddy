import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { companyService } from '../services/companyService';

export function useCompanyOverview() {
  return useQuery({
    queryKey: ['company', 'overview'],
    queryFn: companyService.getOverview,
  });
}

export function useCompanyEmployees(query: string) {
  return useQuery({
    queryKey: ['company', 'employees', query],
    queryFn: () => companyService.listEmployees({ page: 1, pageSize: 20, query }),
  });
}

export function useAddEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: companyService.addEmployee,
    onSuccess: () => {
      toast.success('Employee added to transport roster');
      void qc.invalidateQueries({ queryKey: ['company'] });
    },
  });
}

export function useRemoveEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: companyService.removeEmployee,
    onSuccess: () => {
      toast.success('Employee removed from roster');
      void qc.invalidateQueries({ queryKey: ['company'] });
    },
  });
}

export function useCompanyRouteShifts() {
  return useQuery({
    queryKey: ['company', 'shifts'],
    queryFn: companyService.listRouteShifts,
  });
}

export function useCreateRouteShift() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: companyService.createRouteShift,
    onSuccess: () => {
      toast.success('New shift corridor created. RouteBuddy is matching a driver.');
      void qc.invalidateQueries({ queryKey: ['company'] });
    },
  });
}

export function useAllocateSeat() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      routeCode,
      seatNumber,
    }: {
      employeeId: string;
      routeCode: string;
      seatNumber: string;
    }) => companyService.allocateSeat(employeeId, routeCode, seatNumber),
    onSuccess: () => {
      toast.success('Seat allocated');
      void qc.invalidateQueries({ queryKey: ['company'] });
    },
  });
}

export function useCompanyTripReports() {
  return useQuery({
    queryKey: ['company', 'reports'],
    queryFn: companyService.listTripReports,
  });
}

export function useCompanyInvoices() {
  return useQuery({
    queryKey: ['company', 'invoices'],
    queryFn: companyService.listInvoices,
  });
}
