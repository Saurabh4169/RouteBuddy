import { Receipt } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateIN, formatINR } from '@/lib/formatters';
import { useCompanyInvoices } from '../hooks/useCompany';

export function CompanyInvoicesPage() {
  const { data: invoices, isLoading } = useCompanyInvoices();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Monthly Corporate Invoices"
        description="Consolidated seat usage, RouteBuddy service fee breakdown, and payment status."
      />

      {isLoading ? (
        <SkeletonCard lines={4} />
      ) : (
        <div className="grid gap-4">
          {invoices?.map((inv) => (
            <Card key={inv.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base">{inv.monthLabel}</CardTitle>
                    <StatusBadge status={inv.status} />
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Invoice #{inv.invoiceNumber} • {inv.totalSeats} seats • {inv.tripsCompleted} trips
                  </p>
                </div>
                <p className="text-xl font-bold text-primary">{formatINR(inv.totalInr)}</p>
              </CardHeader>
              <CardContent className="flex flex-col justify-between gap-3 border-t border-border/60 pt-4 text-xs sm:flex-row sm:items-center">
                <div className="space-y-0.5 text-muted-foreground">
                  <p>
                    Fleet Subtotal: {formatINR(inv.subtotalInr)} + RouteBuddy Fee (15%):{' '}
                    {formatINR(inv.platformFeeInr)}
                  </p>
                  <p>Due Date: {formatDateIN(inv.dueDate)}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => toast.success(`Downloaded PDF summary for ${inv.invoiceNumber}`)}
                >
                  <Receipt className="h-4 w-4" /> Download Statement
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
