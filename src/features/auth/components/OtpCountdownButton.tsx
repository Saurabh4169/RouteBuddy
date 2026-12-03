import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { OTP_RESEND_SECONDS } from '@/lib/constants';

interface OtpCountdownButtonProps {
  onResend: () => void;
  disabled?: boolean;
}

export function OtpCountdownButton({ onResend, disabled = false }: OtpCountdownButtonProps) {
  const [secondsLeft, setSecondsLeft] = useState(OTP_RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const handleClick = () => {
    onResend();
    setSecondsLeft(OTP_RESEND_SECONDS);
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      disabled={disabled || secondsLeft > 0}
      onClick={handleClick}
      className="px-2 text-xs text-primary"
    >
      {secondsLeft > 0 ? `Resend OTP in ${secondsLeft}s` : 'Resend OTP'}
    </Button>
  );
}
