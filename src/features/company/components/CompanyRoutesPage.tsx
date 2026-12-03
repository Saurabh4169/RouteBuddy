import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatINR } from '@/lib/formatters';
import { useCompanyRouteShifts, useCreateRouteShift } from '../hooks/useCompany';
import { createShiftSchema, type CreateShiftForm } from '../schemas/companySchemas';

export function CompanyRoutesPage() {
  const [open, setOpen] = useState(false);
  const { data: shifts, isLoading } = useCompanyRouteShifts();
  const createShift = useCreateRouteShift();

  const form = useForm<CreateShiftForm>({
    resolver: zodResolver(createShiftSchema),
    defaultValues: {
      title: 'Sector 137 → Sector 62 Morning Shuttle',
      officeHub: 'Stellar IT Park, Sec 62',
      shiftTime: '08:45 AM',
      workingDays: 'Mon–Fri',
      totalSeats: 12,
    },
  });

  const onSubmit = (values: CreateShiftForm) => {
    createShift.mutate(values, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      },
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Routes & Shift Corridors"
        description="Configure office pickup clusters, shift timings, and required seat capacity."
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5">
                <Plus className="h-4 w-4" /> Request New Shift
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request Corporate Shuttle Shift</DialogTitle>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="sh-title">Corridor Title</Label>
                  <Input id="sh-title" {...form.register('title')} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="sh-hub">Office Drop Hub</Label>
                  <Input id="sh-hub" {...form.register('officeHub')} />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <Label htmlFor="sh-time">Time</Label>
                    <Input id="sh-time" {...form.register('shiftTime')} />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="sh-days">Days</Label>
                    <Input id="sh-days" {...form.register('workingDays')} />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="sh-seats">Seats</Label>
                    <Input id="sh-seats" type="number" {...form.register('totalSeats')} />
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={createShift.isPending}>
                  Create Shift Plan
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : (
        <div className="grid gap-3">
          {shifts?.map((shift) => (
            <Card key={shift.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
                <div>
                  <p className="text-xs font-semibold text-primary">{shift.corridorCode}</p>
                  <CardTitle className="mt-0.5 text-base">{shift.title}</CardTitle>
                </div>
                <StatusBadge status={shift.status} />
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-muted-foreground">
                  {shift.shiftTime} • {shift.workingDays} • {shift.officeHub}
                </p>
                <p className="text-xs text-muted-foreground">
                  Vehicle: <strong className="text-foreground">{shift.vehicleLabel}</strong> (Driver:{' '}
                  {shift.driverName})
                </p>
                <div className="flex items-center justify-between border-t border-border pt-2.5">
                  <span className="text-xs font-medium">
                    Seats: {shift.allocatedSeats} / {shift.totalSeats} allocated
                  </span>
                  <span className="font-bold text-foreground">
                    {formatINR(shift.monthlyCostInr)}/mo
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
