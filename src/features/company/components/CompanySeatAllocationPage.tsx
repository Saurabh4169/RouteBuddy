import { Armchair } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAllocateSeat, useCompanyEmployees, useCompanyRouteShifts } from '../hooks/useCompany';

export function CompanySeatAllocationPage() {
  const { data: empData, isLoading } = useCompanyEmployees('');
  const { data: shifts } = useCompanyRouteShifts();
  const allocate = useAllocateSeat();

  const employees = empData?.items ?? [];
  const defaultShift = shifts?.[0]?.corridorCode ?? 'N-5262-A';

  return (
    <div className="space-y-5">
      <PageHeader
        title="Seat Allocation"
        description="Assign pending employees to empty seats on active Noida shuttle corridors."
      />

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : employees.length === 0 ? (
        <EmptyState
          icon={Armchair}
          title="No employees to allocate"
          description="Add employees first to map them to shift seats."
        />
      ) : (
        <div className="grid gap-3">
          {employees.map((emp, idx) => (
            <Card key={emp.id}>
              <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">{emp.name}</p>
                    <StatusBadge status={emp.status} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {emp.pickupZoneName} • {emp.shiftTime}
                  </p>
                </div>

                {emp.assignedRouteCode ? (
                  <div className="text-sm font-medium text-primary">
                    Assigned: {emp.assignedRouteCode} • Seat {emp.seatNumber}
                  </div>
                ) : (
                  <Button
                    size="sm"
                    disabled={allocate.isPending}
                    onClick={() =>
                      allocate.mutate({
                        employeeId: emp.id,
                        routeCode: defaultShift,
                        seatNumber: `S-0${idx + 6}`,
                      })
                    }
                  >
                    Assign to {defaultShift}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
