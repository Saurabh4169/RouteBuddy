import { Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DEMO_PRESETS } from '@/services/mock/mockDb';
import { useAuthActions } from '../hooks/useAuthActions';

export function DemoQuickLogin() {
  const { verifyOtpMutation } = useAuthActions();

  return (
    <div className="rounded-xl border border-dashed border-primary/30 bg-primary/5 p-3.5">
      <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
        <Zap className="h-3.5 w-3.5" aria-hidden="true" />
        Noida Pilot Quick Demo Login (OTP: 123456)
      </div>
      <div className="grid grid-cols-2 gap-2">
        {DEMO_PRESETS.map((preset) => (
          <Button
            key={preset.role}
            variant="outline"
            size="sm"
            disabled={verifyOtpMutation.isPending}
            onClick={() =>
              verifyOtpMutation.mutate({
                phone: preset.phone,
                otp: '123456',
                role: preset.role,
              })
            }
            className="justify-start text-xs"
          >
            {preset.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
