import { History, Star } from 'lucide-react';
import { useState } from 'react';
import { DataTable, type DataColumn } from '@/components/shared/DataTable';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { formatDateIN, formatINR } from '@/lib/formatters';
import { useRateTrip, useTripHistory } from '../hooks/useTrips';
import type { TripHistoryItem } from '../types';

export function TripHistoryPage() {
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'cancelled'>('all');
  const { data, isLoading } = useTripHistory({ page: 1, pageSize: 15, status: statusFilter });
  const rateTrip = useRateTrip();

  const rows = data?.items ?? [];

  const columns: DataColumn<TripHistoryItem>[] = [
    {
      key: 'date',
      header: 'Date',
      cell: (row) => <span className="font-medium">{formatDateIN(row.date)}</span>,
    },
    {
      key: 'route',
      header: 'Corridor',
      cell: (row) => (
        <div>
          <p className="font-medium text-foreground">{row.routeTitle}</p>
          <p className="text-xs text-muted-foreground">
            {row.driverName} • {row.vehiclePlate}
          </p>
        </div>
      ),
    },
    {
      key: 'fare',
      header: 'Fare',
      cell: (row) => <span className="font-semibold">{formatINR(row.fareInr)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'rating',
      header: 'Feedback',
      cell: (row) =>
        row.ratingGiven ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
            <Star className="h-3.5 w-3.5 fill-current" /> {row.ratingGiven}/5
          </span>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => rateTrip.mutate({ tripId: row.id, rating: 5 })}
          >
            Rate 5★
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Past Rides"
        description="Completed Noida commute trips, fares, and driver ratings."
        action={
          <div className="flex gap-1.5">
            {(['all', 'completed', 'cancelled'] as const).map((st) => (
              <Button
                key={st}
                size="sm"
                variant={statusFilter === st ? 'default' : 'outline'}
                onClick={() => setStatusFilter(st)}
                className="capitalize"
              >
                {st}
              </Button>
            ))}
          </div>
        }
      />

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={History}
          title="No trips found"
          description="Your completed and upcoming Noida rides will appear here."
        />
      ) : (
        <DataTable
          data={rows}
          columns={columns}
          keyExtractor={(r) => r.id}
          mobileTitle={(r) => r.routeTitle}
          mobileSubtitle={(r) => <StatusBadge status={r.status} />}
        />
      )}
    </div>
  );
}
