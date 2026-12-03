import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateIN, formatINR } from '@/lib/formatters';
import { useAdminComplaints, useResolveComplaint } from '../hooks/useAdmin';

export function AdminComplaintsPage() {
  const { data: complaints, isLoading } = useAdminComplaints();
  const resolve = useResolveComplaint();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Complaints & Refunds"
        description="Investigate commuter delays, corporate billing queries, and issue refunds."
      />

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : (
        <div className="grid gap-4">
          {complaints?.map((cmp) => (
            <Card key={cmp.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-primary">{cmp.ticketCode}</span>
                    <StatusBadge status={cmp.status} />
                  </div>
                  <CardTitle className="mt-1 text-base">
                    {cmp.reporterName} ({cmp.reporterRole})
                  </CardTitle>
                </div>
                {cmp.refundRequestedInr ? (
                  <span className="text-sm font-bold text-foreground">
                    Claim: {formatINR(cmp.refundRequestedInr)}
                  </span>
                ) : null}
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="text-muted-foreground">{cmp.summary}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                  <span className="text-xs text-muted-foreground">
                    Logged {formatDateIN(cmp.createdAt)}
                    {cmp.bookingId ? ` • Booking ${cmp.bookingId}` : ''}
                  </span>

                  {cmp.status === 'open' || cmp.status === 'investigating' ? (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={resolve.isPending}
                        onClick={() => resolve.mutate({ complaintId: cmp.id, issueRefund: false })}
                      >
                        Mark Resolved
                      </Button>
                      {cmp.refundRequestedInr ? (
                        <Button
                          size="sm"
                          disabled={resolve.isPending}
                          onClick={() => resolve.mutate({ complaintId: cmp.id, issueRefund: true })}
                        >
                          Approve Refund {formatINR(cmp.refundRequestedInr)}
                        </Button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
