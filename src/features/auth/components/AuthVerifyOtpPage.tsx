import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatPhoneIN } from '@/lib/formatters';
import { useAuthActions } from '../hooks/useAuthActions';
import { OtpCountdownButton } from './OtpCountdownButton';
import { OtpSixBoxInput } from './OtpSixBoxInput';

export function AuthVerifyOtpPage() {
  const [params] = useSearchParams();
  const phone = params.get('phone') ?? '9811045210';
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const { requestOtpMutation, verifyOtpMutation } = useAuthActions();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError('Enter all 6 digits.');
      return;
    }
    setError('');
    verifyOtpMutation.mutate(
      { phone, otp },
      { onError: (err: Error) => setError(err.message) },
    );
  };

  return (
    <Card className="w-full shadow-elevated">
      <CardHeader>
        <CardTitle>Verify your phone</CardTitle>
        <CardDescription>Enter the 6-digit code sent to {formatPhoneIN(phone)}.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <OtpSixBoxInput value={otp} onChange={setOtp} hasError={Boolean(error)} />
          {error ? <p className="text-xs text-destructive">{error}</p> : null}
          <div className="flex items-center justify-between">
            <OtpCountdownButton onResend={() => requestOtpMutation.mutate({ phone })} />
            <Button type="submit" disabled={verifyOtpMutation.isPending || otp.length !== 6}>
              {verifyOtpMutation.isPending ? 'Verifying...' : 'Verify OTP'}
            </Button>
          </div>
          <div className="text-center text-xs text-muted-foreground">
            <Link to="/auth/login" className="text-primary hover:underline">
              Back to sign in
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
