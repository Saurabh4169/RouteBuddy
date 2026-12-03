import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  badge?: ReactNode;
  className?: string;
}

export function PageHeader({ title, description, action, badge, className }: PageHeaderProps) {
  return (
    <div className={cn('space-y-1.5 border-b border-border/70 pb-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <h1 className="text-lg font-bold leading-snug tracking-tight text-foreground">{title}</h1>
          {badge}
        </div>
        {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
      </div>
      {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
    </div>
  );
}
