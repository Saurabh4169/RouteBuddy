import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatPhoneIN } from '@/lib/formatters';
import { useAuthActions } from '../hooks/useAuthActions';
import {
  emailLoginSchema,
  phoneAuthSchema,
  type EmailLoginForm,
  type PhoneAuthForm,
} from '../schemas/authSchemas';
import { DemoQuickLogin } from './DemoQuickLogin';
import { OtpCountdownButton } from './OtpCountdownButton';
import { OtpSixBoxInput } from './OtpSixBoxInput';

export function AuthLoginPage() {
  const { requestOtpMutation, verifyOtpMutation, emailLoginMutation, googleLoginMutation } =
    useAuthActions();
  const [otpPhone, setOtpPhone] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [showOtherOptions, setShowOtherOptions] = useState(false);

  const phoneForm = useForm<PhoneAuthForm>({
    resolver: zodResolver(phoneAuthSchema),
    defaultValues: { phone: '' },
  });

  const emailForm = useForm<EmailLoginForm>({
    resolver: zodResolver(emailLoginSchema),
    defaultValues: { email: '', password: '' },
  });

  const phoneValue = phoneForm.watch('phone');
  const isPhoneReady = /^[6-9]\d{9}$/.test(phoneValue.trim());

  const handleSendOtp = (data: PhoneAuthForm) => {
    setOtpError('');
    requestOtpMutation.mutate(
      { phone: data.phone },
      {
        onSuccess: () => {
          setOtpPhone(data.phone);
          setOtpCode('');
        },
      },
    );
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpPhone) return;
    if (otpCode.length !== 6) {
      setOtpError('Please enter all 6 digits of your OTP.');
      return;
    }
    setOtpError('');
    verifyOtpMutation.mutate(
      { phone: otpPhone, otp: otpCode },
      { onError: (err: Error) => setOtpError(err.message) },
    );
  };

  if (otpPhone) {
    return (
      <form onSubmit={handleVerifyOtp} className="flex flex-1 flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h1 className="text-lg font-bold text-foreground">Enter verification code</h1>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Sent to <strong className="text-foreground">{formatPhoneIN(otpPhone)}</strong>
              </p>
            </div>
            <button
              type="button"
              className="text-xs font-semibold text-primary hover:underline"
              onClick={() => setOtpPhone(null)}
            >
              Change
            </button>
          </div>

          <OtpSixBoxInput
            value={otpCode}
            onChange={setOtpCode}
            hasError={Boolean(otpError)}
            disabled={verifyOtpMutation.isPending}
          />

          {otpError ? (
            <p className="text-xs text-destructive" role="alert">
              {otpError}
            </p>
          ) : (
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Pilot OTP hint: 123456</span>
              <OtpCountdownButton
                onResend={() => requestOtpMutation.mutate({ phone: otpPhone })}
                disabled={requestOtpMutation.isPending}
              />
            </div>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full rounded-full"
          disabled={verifyOtpMutation.isPending || otpCode.length !== 6}
        >
          {verifyOtpMutation.isPending ? 'Verifying...' : 'Verify & Continue'}
        </Button>
      </form>
    );
  }

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="space-y-4">
        <form
          id="login-phone-form"
          onSubmit={phoneForm.handleSubmit(handleSendOtp)}
          className="space-y-2.5"
        >
          <Label htmlFor="login-phone" className="text-lg font-bold text-foreground">
            What&apos;s your number?
          </Label>
          <div className="flex min-h-[50px] items-center gap-2 rounded-xl border border-input bg-background px-3.5 focus-within:ring-2 focus-within:ring-ring">
            <span className="text-sm font-semibold text-foreground">+91</span>
            <input
              id="login-phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="0000000000"
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              {...phoneForm.register('phone')}
            />
          </div>
          {phoneForm.formState.errors.phone ? (
            <p className="text-xs text-destructive" role="alert">
              {phoneForm.formState.errors.phone.message}
            </p>
          ) : null}
        </form>

        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            New here?{' '}
            <Link to="/auth/signup" className="font-semibold text-primary hover:underline">
              Create account (Sign up)
            </Link>
          </span>
          <button
            type="button"
            onClick={() => setShowOtherOptions((v) => !v)}
            className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground"
          >
            Email / Google
            {showOtherOptions ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {showOtherOptions ? (
          <div className="space-y-3 rounded-2xl border border-border/80 bg-muted/30 p-3.5">
            <form
              onSubmit={emailForm.handleSubmit((data) => emailLoginMutation.mutate(data))}
              className="space-y-2.5"
            >
              <Input
                type="email"
                placeholder="Work email (ananya.sharma@noida-tech.in)"
                {...emailForm.register('email')}
              />
              <Input type="password" placeholder="Password" {...emailForm.register('password')} />
              <div className="flex items-center justify-between gap-2">
                <Link
                  to="/auth/forgot-password"
                  className="text-[11px] font-medium text-primary hover:underline"
                >
                  Forgot password?
                </Link>
                <Button type="submit" size="sm" disabled={emailLoginMutation.isPending}>
                  {emailLoginMutation.isPending ? 'Signing in...' : 'Email Sign In'}
                </Button>
              </div>
            </form>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full"
              disabled={googleLoginMutation.isPending}
              onClick={() => googleLoginMutation.mutate('customer')}
            >
              Continue with Google
            </Button>
          </div>
        ) : null}

        {/* Compact temporary quick demo login */}
        <DemoQuickLogin />
      </div>

      {/* Bottom Legal + Full-width Next CTA */}
      <div className="space-y-3 pt-2">
        <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
          By continuing, you confirm that you are 18+ and agree to our{' '}
          <span className="font-medium text-primary">Terms &amp; Conditions</span> and{' '}
          <span className="font-medium text-primary">Privacy Policy</span>.
        </p>

        <Button
          type="submit"
          form="login-phone-form"
          size="lg"
          disabled={requestOtpMutation.isPending}
          className={`w-full rounded-full ${
            isPhoneReady
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          {requestOtpMutation.isPending ? 'Sending OTP...' : 'Next'}
        </Button>
      </div>
    </div>
  );
}
