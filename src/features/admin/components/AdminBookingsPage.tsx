import { DataTable, type DataColumn } from '@/components/shared/DataTable';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { formatDateIN, formatINR } from '@/lib/formatters';
import { useAdminBookings } from '../hooks/useAdmin';
import type { AdminBookingRecord } from '../types';

export function AdminBookingsPage() {
  const { data, isLoading } = useAdminBookings();
  const rows = data?.items ?? [];

  const columns: DataColumn<AdminBookingRecord>[] = [
    { key: 'id', header: 'Booking ID', cell: (r) => <span className="font-mono text-xs">{r.id}</span> },
    { key: 'customer', header: 'Customer', cell: (r) => <span className="font-medium">{r.customerName}</span> },
    { key: 'corridor', header: 'Corridor', cell: (r) => r.corridor },
    { key: 'provider', header: 'Provider', cell: (r) => r.providerName },
    { key: 'amount', header: 'Gross', cell: (r) => formatINR(r.amountInr) },
    { key: 'fee', header: 'Fee (15%)', cell: (r) => formatINR(r.platformFeeInr) },
    { key: 'date', header: 'Created', cell: (r) => formatDateIN(r.createdAt) },
    { key: 'status', header: 'Status', cell: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Platform Bookings"
        description="Monitor commuter passes, pending driver matches, and disputed rides."
      />
      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : (
        <DataTable
          data={rows}
          columns={columns}
          keyExtractor={(r) => r.id}
          mobileTitle={(r) => `${r.customerName} (${r.id})`}
          mobileSubtitle={(r) => <StatusBadge status={r.status} />}
        />
      )}
    </div>
  );
}
