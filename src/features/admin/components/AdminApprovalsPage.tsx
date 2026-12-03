import { FileCheck2, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { DataTable, type DataColumn } from '@/components/shared/DataTable';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { formatDateIN, formatPhoneIN } from '@/lib/formatters';
import {
  useDecideProvider,
  useProviderApprovals,
  useProviderReviewDocs,
} from '../hooks/useAdmin';
import type { ProviderApprovalItem } from '../types';

export function AdminApprovalsPage() {
  const [filter, setFilter] = useState('all');
  const [reviewId, setReviewId] = useState<string | null>(null);
  const { data: providers, isLoading } = useProviderApprovals(filter);
  const { data: docs, isLoading: docsLoading } = useProviderReviewDocs(reviewId);
  const decide = useDecideProvider();

  const selectedProvider = providers?.find((p) => p.id === reviewId);

  const columns: DataColumn<ProviderApprovalItem>[] = [
    {
      key: 'driver',
      header: 'Driver & Vehicle',
      cell: (r) => (
        <div>
          <p className="font-semibold text-foreground">{r.driverName}</p>
          <p className="text-xs text-muted-foreground">
            {r.vehicleModel} • {r.vehiclePlate} • {formatPhoneIN(r.phone)}
          </p>
        </div>
      ),
    },
    { key: 'corridor', header: 'Corridor', cell: (r) => r.corridor },
    {
      key: 'docs',
      header: 'Documents',
      cell: (r) => `${r.docsCompleteCount}/${r.docsTotalCount} uploaded`,
    },
    { key: 'status', header: 'Status', cell: (r) => <StatusBadge status={r.approvalStatus} /> },
    {
      key: 'action',
      header: '',
      cell: (r) => (
        <Button variant="outline" size="sm" onClick={() => setReviewId(r.id)} className="gap-1.5">
          <FileCheck2 className="h-4 w-4" /> Inspect Docs
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Provider Approvals & Document Checks"
        description="Verify DL, RC, insurance, fitness, and PUC before enabling Noida route slots."
        action={
          <div className="flex gap-1.5">
            {(['all', 'pending_review', 'docs_expiring'] as const).map((st) => (
              <Button
                key={st}
                size="sm"
                variant={filter === st ? 'default' : 'outline'}
                onClick={() => setFilter(st)}
              >
                {st === 'all' ? 'All' : st === 'pending_review' ? 'Pending' : 'Expiring'}
              </Button>
            ))}
          </div>
        }
      />

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : (
        <DataTable
          data={providers ?? []}
          columns={columns}
          keyExtractor={(r) => r.id}
          mobileTitle={(r) => r.driverName}
          mobileSubtitle={(r) => <StatusBadge status={r.approvalStatus} />}
        />
      )}

      {/* Documents fetched strictly when admin opens review drawer */}
      <Sheet open={Boolean(reviewId)} onOpenChange={(open) => !open && setReviewId(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Document Audit — {selectedProvider?.driverName}</SheetTitle>
            <p className="text-xs text-muted-foreground">
              {selectedProvider?.vehicleModel} ({selectedProvider?.vehiclePlate})
            </p>
          </SheetHeader>

          <div className="mt-4 space-y-3">
            {docsLoading ? (
              <SkeletonCard lines={3} />
            ) : (
              docs?.map((doc) => (
                <div key={doc.id} className="rounded-xl border border-border p-3.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">{doc.label}</p>
                    <StatusBadge status={doc.status} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Ref: {doc.documentNumber} • Expires {formatDateIN(doc.expiryDate)}
                  </p>
                </div>
              ))
            )}
          </div>

          {selectedProvider ? (
            <div className="mt-6 flex gap-2">
              <Button
                variant="destructive"
                className="flex-1 gap-1.5"
                onClick={() => {
                  decide.mutate({ providerId: selectedProvider.id, decision: 'rejected' });
                  setReviewId(null);
                }}
              >
                <ShieldAlert className="h-4 w-4" /> Reject
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  decide.mutate({ providerId: selectedProvider.id, decision: 'approved' });
                  setReviewId(null);
                }}
              >
                Approve Provider
              </Button>
            </div>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
