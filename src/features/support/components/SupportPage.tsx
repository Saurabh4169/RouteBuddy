import { zodResolver } from '@hookform/resolvers/zod';
import { LifeBuoy, PhoneCall } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { formatDateIN } from '@/lib/formatters';
import { useCreateSupportTicket, useSupportTickets } from '../hooks/useSupport';
import { supportTicketSchema, type SupportTicketFormValues } from '../schemas/supportSchema';

export function SupportPage() {
  const { data: tickets, isLoading } = useSupportTickets();
  const createTicket = useCreateSupportTicket();

  const form = useForm<SupportTicketFormValues>({
    resolver: zodResolver(supportTicketSchema),
    defaultValues: {
      category: 'trip_delay',
      subject: '',
      description: '',
      relatedBookingId: 'bk-1042',
    },
  });

  const onSubmit = (values: SupportTicketFormValues) => {
    createTicket.mutate(values, {
      onSuccess: () => form.reset({ category: 'trip_delay', subject: '', description: '' }),
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Help & Safety Support"
        description="Direct access to our Noida operations desk for delays, billing, or school safety."
        action={
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <a href="tel:+911204100200">
              <PhoneCall className="h-4 w-4" /> Noida Desk: +91 120 410 0200
            </a>
          </Button>
        }
      />

      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Raise a Support Ticket</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3.5">
              <div className="space-y-1.5">
                <Label htmlFor="sup-cat">Category</Label>
                <select
                  id="sup-cat"
                  className="flex min-h-[44px] w-full rounded-lg border border-input bg-card px-3 text-sm"
                  {...form.register('category')}
                >
                  <option value="trip_delay">Trip Delay / Pickup Point</option>
                  <option value="billing_refund">Billing / Refund Request</option>
                  <option value="driver_feedback">Driver or Vehicle Feedback</option>
                  <option value="school_safety">School Van Safety / Guardian Handover</option>
                  <option value="general">General Query</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="sup-sub">Subject</Label>
                <Input
                  id="sup-sub"
                  placeholder="e.g., Pickup delayed at Sector 52 Metro"
                  {...form.register('subject')}
                />
                {form.formState.errors.subject ? (
                  <p className="text-xs text-destructive">{form.formState.errors.subject.message}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="sup-desc">Details</Label>
                <Textarea
                  id="sup-desc"
                  placeholder="Share date, route, or booking reference..."
                  {...form.register('description')}
                />
                {form.formState.errors.description ? (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.description.message}
                  </p>
                ) : null}
              </div>

              <Button type="submit" className="w-full" disabled={createTicket.isPending}>
                {createTicket.isPending ? 'Submitting...' : 'Submit Ticket'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-foreground">Your Recent Tickets</h2>
          {isLoading ? (
            <SkeletonCard />
          ) : !tickets || tickets.length === 0 ? (
            <EmptyState
              icon={LifeBuoy}
              title="No open tickets"
              description="Any support requests you submit will be tracked here."
            />
          ) : (
            tickets.map((ticket) => (
              <Card key={ticket.id}>
                <CardContent className="space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-primary">{ticket.ticketCode}</span>
                    <StatusBadge status={ticket.status} />
                  </div>
                  <p className="text-sm font-semibold text-foreground">{ticket.subject}</p>
                  <p className="text-xs text-muted-foreground">{ticket.description}</p>
                  <p className="text-[11px] text-muted-foreground">
                    Logged {formatDateIN(ticket.createdAt)}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
