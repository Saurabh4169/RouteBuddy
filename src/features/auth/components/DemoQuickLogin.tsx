import { Zap } from 'lucide-react';
import { DEMO_PRESETS } from '@/services/mock/mockDb';
import { useAuthActions } from '../hooks/useAuthActions';

const SHORT_LABELS: Record<string, string> = {
  customer: 'Commuter',
  company: 'Company',
  driver: 'Driver',
  admin: 'Admin',
};

export function DemoQuickLogin() {
  const { verifyOtpMutation } = useAuthActions();

  return (
    <div className="rounded-xl border border-dashed border-primary/25 bg-primary/5 px-3 py-2">
      <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-primary">
        <span className="inline-flex items-center gap-1">
          <Zap className="h-3 w-3" aria-hidden="true" />
          Quick Demo (Temp)
        </span>
        <span className="font-normal text-muted-foreground">OTP: 123456</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {DEMO_PRESETS.map((preset) => (
          <button
            key={preset.role}
            type="button"
            disabled={verifyOtpMutation.isPending}
            onClick={() =>
              verifyOtpMutation.mutate({
                phone: preset.phone,
                otp: '123456',
                role: preset.role,
              })
            }
            className="min-h-[32px] truncate rounded-lg border border-border bg-card px-1.5 text-[11px] font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary disabled:opacity-50"
          >
            {SHORT_LABELS[preset.role] ?? preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
