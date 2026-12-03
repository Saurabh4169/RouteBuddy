import { CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ActiveTripDetail } from '@/features/trips/types';

interface TripStatusTimelineProps {
  timeline: ActiveTripDetail['timeline'];
  currentStage: ActiveTripDetail['stage'];
}

export function TripStatusTimeline({ timeline, currentStage }: TripStatusTimelineProps) {
  return (
    <ol className="space-y-4" aria-label="Trip status timeline">
      {timeline.map((item, idx) => {
        const isActive = item.stage === currentStage;
        const isLast = idx === timeline.length - 1;

        return (
          <li key={item.stage} className="relative flex gap-3.5">
            {!isLast ? (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-[11px] top-6 h-[calc(100%-4px)] w-[2px]',
                  item.completed ? 'bg-primary' : 'bg-border',
                )}
              />
            ) : null}

            <span className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-card">
              {item.completed ? (
                <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
              ) : (
                <Circle
                  className={cn(
                    'h-4 w-4',
                    isActive ? 'text-primary' : 'text-muted-foreground/40',
                  )}
                  aria-hidden="true"
                />
              )}
            </span>

            <div className="flex min-w-0 flex-1 items-baseline justify-between gap-3 pb-1">
              <p
                className={cn(
                  'min-w-0 flex-1 text-sm',
                  item.completed || isActive ? 'font-semibold text-foreground' : 'text-muted-foreground',
                )}
              >
                {item.label}
              </p>
              <span className="shrink-0 whitespace-nowrap text-right text-xs font-medium text-muted-foreground">
                {item.timeLabel}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
