import { IndianRupee, Star, Wallet } from 'lucide-react';
import { DataTable, type DataColumn } from '@/components/shared/DataTable';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Card, CardContent } from '@/components/ui/card';
import { formatDateIN, formatINR } from '@/lib/formatters';
import { useDriverEarnings } from '../hooks/useDriver';
import type { DriverEarningsSummary } from '../types';

export function DriverEarningsPage() {
  const { data: earnings, isLoading } = useDriverEarnings();

  if (isLoading || !earnings) return <SkeletonCard lines={4} />;

  const columns: DataColumn<DriverEarningsSummary['payoutHistory'][number]>[] = [
    { key: 'period', header: 'Cycle', cell: (r) => <span className="font-medium">{r.periodLabel}</span> },
    { key: 'gross', header: 'Collected', cell: (r) => formatINR(r.grossInr) },
    { key: 'fee', header: 'RouteBuddy Fee (15%)', cell: (r) => `−${formatINR(r.feeInr)}` },
    { key: 'net', header: 'Net Payout', cell: (r) => <strong className="text-primary">{formatINR(r.netInr)}</strong> },
    { key: 'paidOn', header: 'Settled On', cell: (r) => formatDateIN(r.paidOn) },
    { key: 'status', header: 'Status', cell: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Earnings & Payouts"
        description="Transparent 85% driver take-home across all completed Noida seat subscriptions."
      />

      <div className="grid gap-3">
        <Card>
          <CardContent className="p-4">
            <p className="flex items-center justify-between text-xs text-muted-foreground">
              This Month Gross (8 Seats) <IndianRupee className="h-4 w-4 text-primary" />
            </p>
            <p className="mt-2 text-2xl font-bold">{formatINR(earnings.thisMonthGrossInr)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              15% RouteBuddy fee: {formatINR(earnings.platformFeeInr)}
            </p>
          </CardContent>
        </Card>
        <Card className="border-primary/25 bg-primary/5">
          <CardContent className="p-4">
            <p className="flex items-center justify-between text-xs text-muted-foreground">
              Your Net Take-Home <Wallet className="h-4 w-4 text-primary" />
            </p>
            <p className="mt-2 text-2xl font-bold text-primary">{formatINR(earnings.netPayoutInr)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Pending settlement: {formatINR(earnings.pendingSettlementInr)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="flex items-center justify-between text-xs text-muted-foreground">
              Driver Rating <Star className="h-4 w-4 text-amber-500" />
            </p>
            <p className="mt-2 text-2xl font-bold">{earnings.rating.toFixed(1)} ★</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {earnings.completedTripsThisMonth} trips completed this month
            </p>
          </CardContent>
        </Card>
      </div>

      <DataTable
        data={earnings.payoutHistory}
        columns={columns}
        keyExtractor={(r) => r.id}
        mobileTitle={(r) => r.periodLabel}
        mobileSubtitle={(r) => <StatusBadge status={r.status} />}
      />
    </div>
  );
}
