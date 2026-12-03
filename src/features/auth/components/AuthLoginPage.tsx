import { zodResolver } from '@hookform/resolvers/zod';
import { Smartphone } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

  const phoneForm = useForm<PhoneAuthForm>({
    resolver: zodResolver(phoneAuthSchema),
    defaultValues: { phone: '' },
  });

  const emailForm = useForm<EmailLoginForm>({
    resolver: zodResolver(emailLoginSchema),
    defaultValues: { email: '', password: '' },
  });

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

  return (
    <div className="w-full space-y-5">
      <div>
        <h2 className="text-lg font-bold text-foreground">Sign in</h2>
        <p className="text-xs text-muted-foreground">
          Enter your mobile number for instant OTP access.
        </p>
      </div>
      <div className="space-y-4">
        <Tabs defaultValue="phone" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="phone">Phone + OTP</TabsTrigger>
            <TabsTrigger value="email">Email</TabsTrigger>
          </TabsList>

          <TabsContent value="phone" className="space-y-4 pt-1">
            {!otpPhone ? (
              <form onSubmit={phoneForm.handleSubmit(handleSendOtp)} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="login-phone">Mobile Number</Label>
                  <div className="flex items-center gap-2">
                    <span className="flex min-h-[44px] items-center rounded-lg border border-input bg-muted px-3 text-sm font-medium text-muted-foreground">
                      +91
                    </span>
                    <Input
                      id="login-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="9811045210"
                      {...phoneForm.register('phone')}
                    />
                  </div>
                  {phoneForm.formState.errors.phone ? (
                    <p className="text-xs text-destructive" role="alert">
                      {phoneForm.formState.errors.phone.message}
                    </p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={requestOtpMutation.isPending}
                >
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                  {requestOtpMutation.isPending ? 'Sending OTP...' : 'Continue with OTP'}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Code sent to <strong className="text-foreground">{formatPhoneIN(otpPhone)}</strong>
                  </span>
                  <button
                    type="button"
                    className="font-medium text-primary hover:underline"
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
                  <p className="text-xs text-muted-foreground">Pilot OTP hint: 123456</p>
                )}

                <div className="flex items-center justify-between">
                  <OtpCountdownButton
                    onResend={() => requestOtpMutation.mutate({ phone: otpPhone })}
                    disabled={requestOtpMutation.isPending}
                  />
                  <Button type="submit" disabled={verifyOtpMutation.isPending || otpCode.length !== 6}>
                    {verifyOtpMutation.isPending ? 'Verifying...' : 'Verify & Sign In'}
                  </Button>
                </div>
              </form>
            )}
          </TabsContent>

          <TabsContent value="email" className="space-y-4 pt-1">
            <form
              onSubmit={emailForm.handleSubmit((data) => emailLoginMutation.mutate(data))}
              className="space-y-3.5"
            >
              <div className="space-y-1.5">
                <Label htmlFor="login-email">Work or Personal Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="ananya.sharma@noida-tech.in"
                  {...emailForm.register('email')}
                />
                {emailForm.formState.errors.email ? (
                  <p className="text-xs text-destructive">{emailForm.formState.errors.email.message}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="login-password">Password</Label>
                  <Link
                    to="/auth/forgot-password"
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  {...emailForm.register('password')}
                />
                {emailForm.formState.errors.password ? (
                  <p className="text-xs text-destructive">
                    {emailForm.formState.errors.password.message}
                  </p>
                ) : null}
              </div>

              <Button type="submit" className="w-full" disabled={emailLoginMutation.isPending}>
                {emailLoginMutation.isPending ? 'Signing in...' : 'Sign in with Email'}
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="relative flex items-center py-1">
          <Separator className="flex-1" />
          <span className="px-3 text-xs uppercase text-muted-foreground">or</span>
          <Separator className="flex-1" />
        </div>

        <Button
          variant="outline"
          className="w-full"
          disabled={googleLoginMutation.isPending}
          onClick={() => googleLoginMutation.mutate('customer')}
        >
          Continue with Google
        </Button>

        <DemoQuickLogin />

        <p className="text-center text-sm text-muted-foreground">
          New to RouteBuddy?{' '}
          <Link to="/auth/signup" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
