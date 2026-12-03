import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, CheckCircle2, CreditCard } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { EmptyState } from '@/components/shared/EmptyState';
import { SeatPicker } from '@/components/shared/SeatPicker';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useRouteDetail } from '@/features/routes';
import { PLATFORM_FEE_RATE } from '@/lib/constants';
import { formatINR } from '@/lib/formatters';
import { useCreateBooking } from '../hooks/useBookings';
import { bookingFormSchema, type BookingFormValues } from '../schemas/bookingSchema';

export function BookingFlowPage() {
  const { routeId } = useParams<{ routeId: string }>();
  const navigate = useNavigate();
  const { data: route, isLoading } = useRouteDetail(routeId);
  const createBooking = useCreateBooking();
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      rideMode: 'shared_seat',
      cadence: 'monthly',
      startDate: '2026-12-04',
      pickupStopId: 'sec-52',
      dropStopId: 'sec-62',
      paymentMethod: 'upi',
      notes: '',
    },
  });

  if (isLoading) return <SkeletonCard lines={5} />;

  if (!route) {
    return (
      <EmptyState
        icon={CreditCard}
        title="Route unavailable"
        description="Please pick another Noida route from search."
        action={
          <Button asChild>
            <Link to="/app">Back to Search</Link>
          </Button>
        }
      />
    );
  }

  const rideMode = form.watch('rideMode');
  const cadence = form.watch('cadence');

  const toggleSeat = (seatNumber: number) => {
    setSelectedSeats((prev) =>
      prev.includes(seatNumber) ? prev.filter((s) => s !== seatNumber) : [...prev, seatNumber],
    );
  };

  const seatMultiplier = rideMode === 'private_vehicle' ? 1 : Math.max(1, selectedSeats.length);
  const unitPrice =
    rideMode === 'private_vehicle'
      ? route.privateVehicleMonthlyInr
      : cadence === 'daily'
        ? route.dailyPriceInr
        : cadence === 'weekly'
          ? route.weeklyPriceInr
          : route.monthlyPriceInr;

  const totalInr = unitPrice * seatMultiplier;
  const platformFeeInr = Math.round(totalInr * PLATFORM_FEE_RATE);
  const driverShareInr = totalInr - platformFeeInr;

  const onSubmit = (values: BookingFormValues) => {
    if (values.rideMode === 'shared_seat' && selectedSeats.length === 0) {
      form.setError('root', { message: 'Please pick at least one seat from the cabin layout.' });
      return;
    }
    createBooking.mutate(
      {
        ...values,
        routeId: route.id,
        seatNumbers: values.rideMode === 'private_vehicle' ? [1, 2, 3, 4] : selectedSeats,
      },
      {
        onSuccess: () => {
          navigate(values.cadence === 'monthly' ? '/app/subscriptions' : '/app/trips/active');
        },
      },
    );
  };

  return (
    <div className="space-y-5">
      <Button asChild variant="ghost" size="sm">
        <Link to={`/app/routes/${route.id}`} className="gap-1.5">
          <ArrowLeft className="h-4 w-4" /> Back to route details
        </Link>
      </Button>

      <div className="grid gap-4">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configure Your Ride</CardTitle>
              <CardDescription>{route.title}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Ride Mode */}
              <div className="space-y-2">
                <Label>Booking Type</Label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'shared_seat', label: 'Shared Seat(s)', hint: `${formatINR(route.monthlyPriceInr)}/seat/mo` },
                    { value: 'private_vehicle', label: 'Full Private Vehicle', hint: `${formatINR(route.privateVehicleMonthlyInr)}/mo` },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => form.setValue('rideMode', opt.value as 'shared_seat' | 'private_vehicle')}
                      className={`tap-target rounded-xl border p-3.5 text-left transition-all ${
                        rideMode === opt.value
                          ? 'border-primary bg-primary/5 ring-1 ring-primary'
                          : 'border-border bg-card'
                      }`}
                    >
                      <p className="text-sm font-semibold">{opt.label}</p>
                      <p className="text-xs text-muted-foreground">{opt.hint}</p>
                    </button>
                  ))}
                </div>
              </div>

              {rideMode === 'shared_seat' ? (
                <div className="space-y-2">
                  <Label>Select Seat(s)</Label>
                  <SeatPicker
                    totalSeats={route.totalSeats}
                    availableSeats={route.availableSeats}
                    selectedSeats={selectedSeats}
                    onToggleSeat={toggleSeat}
                  />
                </div>
              ) : null}

              {/* Plan Cadence */}
              <div className="space-y-2">
                <Label>Plan Duration</Label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['daily', 'weekly', 'monthly'] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      disabled={rideMode === 'private_vehicle' && item !== 'monthly'}
                      onClick={() => form.setValue('cadence', item)}
                      className={`tap-target rounded-xl border px-3 py-2.5 text-sm font-medium capitalize transition-all disabled:opacity-40 ${
                        cadence === item
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-card text-foreground'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="bk-start">Start Date</Label>
                  <Input id="bk-start" type="date" {...form.register('startDate')} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="bk-pickup">Pickup Stop</Label>
                  <select
                    id="bk-pickup"
                    className="flex min-h-[44px] w-full rounded-lg border border-input bg-card px-3 text-sm"
                    {...form.register('pickupStopId')}
                  >
                    {route.stops.map((s) => (
                      <option key={s.zoneId} value={s.zoneId}>
                        {s.zoneName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="bk-drop">Drop Stop</Label>
                  <select
                    id="bk-drop"
                    className="flex min-h-[44px] w-full rounded-lg border border-input bg-card px-3 text-sm"
                    {...form.register('dropStopId')}
                  >
                    {route.stops.map((s) => (
                      <option key={s.zoneId} value={s.zoneId}>
                        {s.zoneName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bk-pay">Payment Method</Label>
                <select
                  id="bk-pay"
                  className="flex min-h-[44px] w-full rounded-lg border border-input bg-card px-3 text-sm"
                  {...form.register('paymentMethod')}
                >
                  <option value="upi">UPI (GPay / PhonePe / Paytm)</option>
                  <option value="card">Debit / Credit Card</option>
                  <option value="company_bill">Company Sponsored / HR Reimbursement</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bk-notes">Pickup Landmark Note (Optional)</Label>
                <Textarea
                  id="bk-notes"
                  placeholder="e.g., Waiting near Sector 52 Metro Gate 2 pillar 14"
                  {...form.register('notes')}
                />
              </div>

              {form.formState.errors.root ? (
                <p className="text-sm font-medium text-destructive" role="alert">
                  {form.formState.errors.root.message}
                </p>
              ) : null}

              <Button type="submit" size="lg" className="w-full gap-2" disabled={createBooking.isPending}>
                <CheckCircle2 className="h-4 w-4" />
                {createBooking.isPending
                  ? 'Confirming booking...'
                  : `Confirm & Pay ${formatINR(totalInr)}`}
              </Button>
            </CardContent>
          </Card>
        </form>

        {/* Fare Breakdown */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Transparent Fare Summary</CardTitle>
            <CardDescription>Zero hidden surge charges</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Driver Payout (85%)</span>
              <span className="font-medium">{formatINR(driverShareInr)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">RouteBuddy Service Fee (15%)</span>
              <span className="font-medium">{formatINR(platformFeeInr)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-bold">
              <span>Total Payable</span>
              <span className="text-primary">{formatINR(totalInr)}</span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Your seat is locked immediately for {route.departureTime} daily departure. Pause or renew anytime from Subscriptions.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
