import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface SkeletonCardProps {
  lines?: number;
}

export function SkeletonCard({ lines = 3 }: SkeletonCardProps) {
  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-44" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        {Array.from({ length: lines }).map((_, idx) => (
          <Skeleton key={idx} className={idx === lines - 1 ? 'h-4 w-2/3' : 'h-4 w-full'} />
        ))}
      </CardContent>
    </Card>
  );
}
