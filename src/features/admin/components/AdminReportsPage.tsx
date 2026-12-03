import { IndianRupee, Repeat, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatINR } from '@/lib/formatters';
import { useAdminMetrics } from '../hooks/useAdmin';

export function AdminReportsPage() {
  const { data: metrics, isLoading } = useAdminMetrics();

  if (isLoading || !metrics) return <SkeletonCard lines={4} />;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Noida Pilot Health & Reports"
        description="Key metrics tracking Sector 52 ↔ Sector 62 demand, seat fill rate, and unit economics."
      />

      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4">
            <p className="flex items-center justify-between text-xs text-muted-foreground">
              Active Commuters <Users className="h-4 w-4 text-primary" />
            </p>
            <p className="mt-2 text-2xl font-bold">{metrics.activeCommuters}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {metrics.pendingApprovals} drivers awaiting verification
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="flex items-center justify-between text-xs text-muted-foreground">
              Repeat Subscription Rate <Repeat className="h-4 w-4 text-emerald-600" />
            </p>
            <p className="mt-2 text-2xl font-bold">{metrics.repeatSubscriptionRate}%</p>
            <Progress value={metrics.repeatSubscriptionRate} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="flex items-center justify-between text-xs text-muted-foreground">
              Avg Vehicle Seat Fill <TrendingUp className="h-4 w-4 text-primary" />
            </p>
            <p className="mt-2 text-2xl font-bold">{metrics.avgSeatFillRate}%</p>
            <Progress value={metrics.avgSeatFillRate} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="flex items-center justify-between text-xs text-muted-foreground">
              Monthly GMV / Fee (15%) <IndianRupee className="h-4 w-4 text-primary" />
            </p>
            <p className="mt-2 text-2xl font-bold">{formatINR(metrics.monthlyGmvInr, true)}</p>
            <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Platform Fee: {formatINR(metrics.platformRevenueInr)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-4 w-4 text-primary" /> Pilot Launch Scorecard
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-muted/50 p-3.5">
            <p className="text-xs text-muted-foreground">On-Time Pickup Punctuality</p>
            <p className="text-lg font-bold text-foreground">{metrics.onTimePickupsPercent}%</p>
          </div>
          <div className="rounded-xl bg-muted/50 p-3.5">
            <p className="text-xs text-muted-foreground">Open Support &amp; Refund Disputes</p>
            <p className="text-lg font-bold text-foreground">{metrics.openComplaints}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
