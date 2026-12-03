import { Check, Inbox, X } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatINR, formatPhoneIN } from '@/lib/formatters';
import { useDriverRequests, useRespondDriverRequest } from '../hooks/useDriver';

export function DriverRequestsPage() {
  const { data: requests, isLoading } = useDriverRequests();
  const respond = useRespondDriverRequest();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Passenger Requests"
        description="Accept or decline matched commuters along your Noida corridor."
      />

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : !requests || requests.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No pending requests"
          description="New commuter matches for your active corridors will appear here."
        />
      ) : (
        <div className="grid gap-3">
          {requests.map((req) => (
            <Card key={req.id}>
              <CardContent className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-foreground">{req.passengerName}</p>
                    <StatusBadge status={req.status} />
                    <span className="text-xs text-muted-foreground capitalize">
                      {req.cadence} • {req.seatsRequested} seat
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {req.pickupZoneName} → {req.dropZoneName} • {formatPhoneIN(req.passengerPhone)}
                  </p>
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    Your Net Payout: {formatINR(req.driverNetInr)} (Gross {formatINR(req.grossAmountInr)} −{' '}
                    {formatINR(req.platformFeeInr)} fee)
                  </p>
                </div>

                {req.status === 'pending' ? (
                  <div className="flex shrink-0 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={respond.isPending}
                      onClick={() => respond.mutate({ requestId: req.id, action: 'rejected' })}
                      className="gap-1"
                    >
                      <X className="h-4 w-4" /> Decline
                    </Button>
                    <Button
                      size="sm"
                      disabled={respond.isPending}
                      onClick={() => respond.mutate({ requestId: req.id, action: 'accepted' })}
                      className="gap-1"
                    >
                      <Check className="h-4 w-4" /> Accept
                    </Button>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
