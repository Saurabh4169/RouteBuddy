import { DataTable, type DataColumn } from '@/components/shared/DataTable';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { formatDateIN } from '@/lib/formatters';
import { useCompanyTripReports } from '../hooks/useCompany';
import type { CompanyTripReportRow } from '../types';

export function CompanyReportsPage() {
  const { data: reports, isLoading } = useCompanyTripReports();

  const columns: DataColumn<CompanyTripReportRow>[] = [
    { key: 'date', header: 'Date', cell: (r) => formatDateIN(r.date) },
    { key: 'corridor', header: 'Corridor', cell: (r) => <span className="font-semibold">{r.corridorCode}</span> },
    { key: 'shift', header: 'Shift', cell: (r) => r.shiftTime },
    { key: 'boarded', header: 'Occupancy', cell: (r) => `${r.boardedCount} / ${r.capacity} boarded` },
    { key: 'driver', header: 'Driver', cell: (r) => r.driverName },
    { key: 'status', header: 'Punctuality', cell: (r) => <StatusBadge status={r.onTimeStatus} /> },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Daily Trip Reports"
        description="Track shuttle boarding attendance and pickup punctuality across office shifts."
      />
      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : (
        <DataTable
          data={reports ?? []}
          columns={columns}
          keyExtractor={(r) => r.id}
          mobileTitle={(r) => `${r.corridorCode} • ${formatDateIN(r.date)}`}
          mobileSubtitle={(r) => <StatusBadge status={r.onTimeStatus} />}
        />
      )}
    </div>
  );
}
