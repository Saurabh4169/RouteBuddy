import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Search, Trash2, Users } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { DataTable, type DataColumn } from '@/components/shared/DataTable';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useDebounce } from '@/hooks/useDebounce';
import { NOIDA_ZONES } from '@/lib/constants';
import { formatPhoneIN } from '@/lib/formatters';
import { useAddEmployee, useCompanyEmployees, useRemoveEmployee } from '../hooks/useCompany';
import { addEmployeeSchema, type AddEmployeeForm } from '../schemas/companySchemas';
import type { CompanyEmployee } from '../types';

export function CompanyEmployeesPage() {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(search, 300);
  const { data, isLoading } = useCompanyEmployees(debounced);
  const addEmployee = useAddEmployee();
  const removeEmployee = useRemoveEmployee();

  const form = useForm<AddEmployeeForm>({
    resolver: zodResolver(addEmployeeSchema),
    defaultValues: {
      name: '',
      department: '',
      phone: '',
      pickupZoneId: 'sec-52',
      shiftTime: '09:30 AM - 06:30 PM',
    },
  });

  const onSubmit = (values: AddEmployeeForm) => {
    addEmployee.mutate(
      { ...values, pickupZoneName: '' },
      {
        onSuccess: () => {
          form.reset();
          setOpen(false);
        },
      },
    );
  };

  const rows = data?.items ?? [];

  const columns: DataColumn<CompanyEmployee>[] = [
    {
      key: 'name',
      header: 'Employee',
      cell: (r) => (
        <div>
          <p className="font-semibold text-foreground">{r.name}</p>
          <p className="text-xs text-muted-foreground">
            {r.department} • {formatPhoneIN(r.phone)}
          </p>
        </div>
      ),
    },
    { key: 'pickup', header: 'Pickup Zone', cell: (r) => r.pickupZoneName },
    { key: 'shift', header: 'Shift', cell: (r) => r.shiftTime },
    {
      key: 'seat',
      header: 'Route & Seat',
      cell: (r) =>
        r.assignedRouteCode ? (
          <span className="font-medium">
            {r.assignedRouteCode} ({r.seatNumber})
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">Unassigned</span>
        ),
    },
    { key: 'status', header: 'Status', cell: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      header: '',
      cell: (r) => (
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Remove ${r.name}`}
          onClick={() => removeEmployee.mutate(r.id)}
        >
          <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Employees Roster"
        description="Add staff needing daily Noida transport and track their assigned shuttle seats."
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5">
                <Plus className="h-4 w-4" /> Add Employee
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Employee to Commute Roster</DialogTitle>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="emp-name">Full Name</Label>
                  <Input id="emp-name" {...form.register('name')} placeholder="Aarav Mehta" />
                  {form.formState.errors.name ? (
                    <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                  ) : null}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="emp-dept">Department</Label>
                    <Input id="emp-dept" {...form.register('department')} placeholder="Engineering" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="emp-phone">Mobile (10-digit)</Label>
                    <Input id="emp-phone" {...form.register('phone')} placeholder="9811223344" />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="emp-zone">Pickup Zone</Label>
                  <select
                    id="emp-zone"
                    className="flex min-h-[44px] w-full rounded-lg border border-input bg-card px-3 text-sm"
                    {...form.register('pickupZoneId')}
                  >
                    {NOIDA_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="emp-shift">Shift Window</Label>
                  <Input id="emp-shift" {...form.register('shiftTime')} />
                </div>
                <Button type="submit" className="w-full" disabled={addEmployee.isPending}>
                  Save Employee
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search employee, sector, or department..."
          className="pl-9"
        />
      </div>

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No matching employees"
          description="Add employees or clear your search filter."
        />
      ) : (
        <DataTable
          data={rows}
          columns={columns}
          keyExtractor={(r) => r.id}
          mobileTitle={(r) => r.name}
          mobileSubtitle={(r) => <StatusBadge status={r.status} />}
        />
      )}
    </div>
  );
}
