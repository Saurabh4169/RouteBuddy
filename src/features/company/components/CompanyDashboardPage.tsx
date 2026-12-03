import { Armchair, Building2, Clock, IndianRupee, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatINR } from '@/lib/formatters';
import { useCompanyOverview, useCompanyRouteShifts } from '../hooks/useCompany';

const SHARING_LABELS = {
  company_full: '100% Company Paid',
  shared_50_50: '50/50 Company-Employee Split',
  employee_self: 'Employee Self-Paid',
};

export function CompanyDashboardPage() {
  const { data: overview, isLoading } = useCompanyOverview();
  const { data: shifts } = useCompanyRouteShifts();

  if (isLoading || !overview) {
    return (
      <div className="grid grid-cols-2 gap-3">
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
      </div>
    );
  }

  const fillRate = Math.round((overview.allocatedSeats / Math.max(1, overview.totalCapacity)) * 100);

  return (
    <div className="space-y-6">
      <PageHeader
        title={overview.companyName}
        description={`Office Hub: ${overview.officeHub}`}
        badge={<Badge>{SHARING_LABELS[overview.costSharingModel]}</Badge>}
        action={
          <Button asChild size="sm">
            <Link to="/company/seats">Allocate Seats</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Active Employees</span>
              <Users className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold">{overview.activeEmployees}</p>
            <p className="mt-1 text-xs text-muted-foreground">Registered in Noida commute plan</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Seat Utilization</span>
              <Armchair className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold">
              {overview.allocatedSeats}/{overview.totalCapacity}
            </p>
            <Progress value={fillRate} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>On-Time Pickups</span>
              <Clock className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">{overview.onTimeRatePercent}%</p>
            <p className="mt-1 text-xs text-muted-foreground">Last 30 days across all shifts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Est. Monthly Spend</span>
              <IndianRupee className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold">{formatINR(overview.currentMonthEstimateInr)}</p>
            <p className="mt-1 text-xs text-muted-foreground">Before employee split credit</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Building2 className="h-4 w-4 text-primary" /> Active Morning Shuttles
          </CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link to="/company/routes">Manage All Shifts</Link>
          </Button>
        </CardHeader>
        <CardContent className="grid gap-3">
          {shifts?.map((shift) => (
            <div key={shift.id} className="rounded-xl border border-border p-3.5">
              <p className="text-xs font-semibold text-primary">{shift.corridorCode}</p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">{shift.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {shift.shiftTime} • {shift.allocatedSeats}/{shift.totalSeats} seats filled
              </p>
              <p className="mt-1 text-xs font-medium text-foreground">
                {formatINR(shift.monthlyCostInr)}/mo
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
