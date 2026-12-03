import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface DataColumn<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  hideOnMobile?: boolean;
  className?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: DataColumn<T>[];
  keyExtractor: (row: T) => string;
  mobileTitle?: (row: T) => ReactNode;
  mobileSubtitle?: (row: T) => ReactNode;
  onRowClick?: (row: T) => void;
  className?: string;
}

/**
 * Native mobile card-list layout tailored for the 393px phone-app viewport.
 */
export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  mobileTitle,
  mobileSubtitle,
  onRowClick,
  className,
}: DataTableProps<T>) {
  return (
    <div className={cn('grid gap-3', className)}>
      {data.map((row) => (
        <div
          key={keyExtractor(row)}
          onClick={onRowClick ? () => onRowClick(row) : undefined}
          className={cn(
            'rounded-2xl border border-border/80 bg-card p-4 shadow-soft transition-colors',
            onRowClick && 'cursor-pointer active:bg-muted/40',
          )}
        >
          {mobileTitle ? (
            <div className="mb-3 flex items-start justify-between gap-2 border-b border-border/60 pb-2.5">
              <div className="text-sm font-semibold text-foreground">{mobileTitle(row)}</div>
              {mobileSubtitle ? <div className="shrink-0">{mobileSubtitle(row)}</div> : null}
            </div>
          ) : null}
          <dl className="grid grid-cols-1 gap-2 text-xs">
            {columns
              .filter((col) => !col.hideOnMobile)
              .map((col) => (
                <div key={col.key} className="flex items-center justify-between gap-3">
                  <dt className="font-medium text-muted-foreground">{col.header}</dt>
                  <dd className="text-right font-medium text-foreground">{col.cell(row)}</dd>
                </div>
              ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
