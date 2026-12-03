import { Download, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePwaInstall } from '@/hooks/usePwaInstall';

export function PwaInstallBanner() {
  const { canInstall, install, dismiss } = usePwaInstall();

  if (!canInstall) return null;

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm">
      <div className="min-w-0">
        <p className="font-semibold text-foreground">Install RouteBuddy App</p>
        <p className="truncate text-xs text-muted-foreground">
          Quick boarding PIN, live ETAs &amp; offline Noida pickup zones.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <Button size="sm" onClick={() => void install()} className="gap-1.5">
          <Download className="h-3.5 w-3.5" /> Install
        </Button>
        <Button size="icon" variant="ghost" aria-label="Dismiss install banner" onClick={dismiss}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
