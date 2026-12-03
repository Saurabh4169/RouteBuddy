import { Badge, type BadgeProps } from '@/components/ui/badge';

const STATUS_MAP: Record<string, { label: string; variant: BadgeProps['variant'] }> = {
  active: { label: 'Active', variant: 'success' },
  confirmed: { label: 'Confirmed', variant: 'success' },
  completed: { label: 'Completed', variant: 'success' },
  verified: { label: 'Verified', variant: 'success' },
  approved: { label: 'Approved', variant: 'success' },
  paid: { label: 'Paid', variant: 'success' },
  settled: { label: 'Settled', variant: 'success' },
  running: { label: 'Running', variant: 'success' },
  on_time: { label: 'On Time', variant: 'success' },
  resolved: { label: 'Resolved', variant: 'success' },
  accepted: { label: 'Accepted', variant: 'success' },

  pending: { label: 'Pending', variant: 'warning' },
  pending_driver: { label: 'Awaiting Driver', variant: 'warning' },
  pending_review: { label: 'Under Review', variant: 'warning' },
  pending_allocation: { label: 'Needs Seat', variant: 'warning' },
  expiring_soon: { label: 'Expiring Soon', variant: 'warning' },
  docs_expiring: { label: 'Docs Expiring', variant: 'warning' },
  needs_driver: { label: 'Matching Driver', variant: 'warning' },
  due: { label: 'Payment Due', variant: 'warning' },
  paused: { label: 'Paused', variant: 'secondary' },
  investigating: { label: 'Investigating', variant: 'warning' },
  delayed_5m: { label: 'Delayed 5m', variant: 'warning' },

  cancelled: { label: 'Cancelled', variant: 'destructive' },
  rejected: { label: 'Rejected', variant: 'destructive' },
  disputed: { label: 'Disputed', variant: 'destructive' },
  open: { label: 'Open', variant: 'destructive' },
  not_uploaded: { label: 'Missing', variant: 'secondary' },
  refund_issued: { label: 'Refund Issued', variant: 'default' },
  in_review: { label: 'In Review', variant: 'default' },
};

interface StatusBadgeProps {
  status: string;
  labelOverride?: string;
}

export function StatusBadge({ status, labelOverride }: StatusBadgeProps) {
  const entry = STATUS_MAP[status] ?? { label: status.replace(/_/g, ' '), variant: 'secondary' as const };
  return <Badge variant={entry.variant}>{labelOverride ?? entry.label}</Badge>;
}
