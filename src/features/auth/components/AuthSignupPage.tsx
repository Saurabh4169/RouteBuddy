import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Stepper } from '@/components/shared/Stepper';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NOIDA_ZONES } from '@/lib/constants';
import { formatPhoneIN } from '@/lib/formatters';
import { useAuthStore } from '@/stores/authStore';
import type { UserRole } from '@/types/global';
import { useAuthActions } from '../hooks/useAuthActions';
import {
  onboardingSchema,
  phoneAuthSchema,
  type OnboardingForm,
  type PhoneAuthForm,
} from '../schemas/authSchemas';
import { OtpCountdownButton } from './OtpCountdownButton';
import { OtpSixBoxInput } from './OtpSixBoxInput';
import { RoleSelectorCards } from './RoleSelectorCards';

const SIGNUP_STEPS = [
  { id: 'role', label: 'Role' },
  { id: 'phone', label: 'Phone' },
  { id: 'otp', label: 'OTP' },
  { id: 'profile', label: 'Profile' },
];

export function AuthSignupPage() {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<Exclude<UserRole, 'admin'>>('customer');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');

  const session = useAuthStore((s) => s.session);
  const { requestOtpMutation, verifyOtpMutation, onboardingMutation } = useAuthActions();

  const phoneForm = useForm<PhoneAuthForm>({
    resolver: zodResolver(phoneAuthSchema),
    defaultValues: { phone: '' },
  });

  const profileForm = useForm<OnboardingForm>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: { name: '', homeZoneId: 'sec-52', companyName: '', vehicleNumber: '' },
  });

  const handleSendOtp = (data: PhoneAuthForm) => {
    requestOtpMutation.mutate(
      { phone: data.phone, role, isSignup: true },
      {
        onSuccess: () => {
          setPhone(data.phone);
          setOtp('');
          setOtpError('');
          setStep(2);
        },
      },
    );
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setOtpError('Enter the 6-digit OTP sent to your phone.');
      return;
    }
    setOtpError('');
    verifyOtpMutation.mutate(
      { phone, otp, role },
      {
        onSuccess: (res) => {
          if (res.needsOnboarding) setStep(3);
        },
        onError: (err: Error) => setOtpError(err.message),
      },
    );
  };

  const handleFinishOnboarding = (data: OnboardingForm) => {
    if (!session) return;
    onboardingMutation.mutate({ userId: session.user.id, payload: data });
  };

  return (
    <Card className="w-full border-border/80 shadow-elevated">
      <CardHeader className="space-y-3">
        <Stepper steps={SIGNUP_STEPS} currentStepIndex={step} />
        <div>
          <CardTitle className="text-xl">Join RouteBuddy Noida</CardTitle>
          <CardDescription>
            {step === 0 && 'Choose how you will use RouteBuddy.'}
            {step === 1 && 'Enter your mobile number for instant OTP verification.'}
            {step === 2 && `Enter the 6-digit code sent to ${formatPhoneIN(phone)}.`}
            {step === 3 && 'Just a few quick details to set up your portal.'}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {step === 0 ? (
          <>
            <RoleSelectorCards value={role} onChange={setRole} />
            <Button className="w-full" onClick={() => setStep(1)}>
              Continue
            </Button>
          </>
        ) : null}

        {step === 1 ? (
          <form onSubmit={phoneForm.handleSubmit(handleSendOtp)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="signup-phone">Indian Mobile Number</Label>
              <div className="flex items-center gap-2">
                <span className="flex min-h-[44px] items-center rounded-lg border border-input bg-muted px-3 text-sm font-medium text-muted-foreground">
                  +91
                </span>
                <Input
                  id="signup-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="9811045210"
                  {...phoneForm.register('phone')}
                />
              </div>
              {phoneForm.formState.errors.phone ? (
                <p className="text-xs text-destructive">{phoneForm.formState.errors.phone.message}</p>
              ) : null}
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setStep(0)}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              <Button type="submit" className="flex-1" disabled={requestOtpMutation.isPending}>
                {requestOtpMutation.isPending ? 'Sending OTP...' : 'Send 6-Digit OTP'}
              </Button>
            </div>
          </form>
        ) : null}

        {step === 2 ? (
          <form onSubmit={handleVerify} className="space-y-4">
            <OtpSixBoxInput
              value={otp}
              onChange={setOtp}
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
                onResend={() => requestOtpMutation.mutate({ phone, role, isSignup: true })}
              />
              <Button type="submit" disabled={verifyOtpMutation.isPending || otp.length !== 6}>
                {verifyOtpMutation.isPending ? 'Verifying...' : 'Verify OTP'}
              </Button>
            </div>
          </form>
        ) : null}

        {step === 3 ? (
          <form onSubmit={profileForm.handleSubmit(handleFinishOnboarding)} className="space-y-3.5">
            <div className="space-y-1.5">
              <Label htmlFor="onb-name">Full Name</Label>
              <Input id="onb-name" placeholder="e.g. Siddharth Verma" {...profileForm.register('name')} />
              {profileForm.formState.errors.name ? (
                <p className="text-xs text-destructive">{profileForm.formState.errors.name.message}</p>
              ) : null}
            </div>

            {role === 'customer' ? (
              <div className="space-y-1.5">
                <Label htmlFor="onb-zone">Primary Noida Pickup Sector</Label>
                <select
                  id="onb-zone"
                  className="flex min-h-[44px] w-full rounded-lg border border-input bg-card px-3 text-sm"
                  {...profileForm.register('homeZoneId')}
                >
                  {NOIDA_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name} ({z.landmark})
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            {role === 'company' ? (
              <div className="space-y-1.5">
                <Label htmlFor="onb-company">Company Name</Label>
                <Input
                  id="onb-company"
                  placeholder="e.g. Stellar Cloud Systems Pvt Ltd"
                  {...profileForm.register('companyName')}
                />
              </div>
            ) : null}

            {role === 'driver' ? (
              <div className="space-y-1.5">
                <Label htmlFor="onb-veh">Vehicle Registration Number</Label>
                <Input
                  id="onb-veh"
                  placeholder="e.g. UP 16 ET 4821"
                  {...profileForm.register('vehicleNumber')}
                />
                <p className="text-xs text-muted-foreground">
                  You can upload your DL, RC, and insurance right inside the Driver Portal checklist.
                </p>
              </div>
            ) : null}

            <Button type="submit" className="w-full" disabled={onboardingMutation.isPending}>
              {onboardingMutation.isPending ? 'Finishing setup...' : 'Launch My Portal'}
            </Button>
          </form>
        ) : null}

        <p className="pt-2 text-center text-sm text-muted-foreground">
          Already registered?{' '}
          <Link to="/auth/login" className="font-semibold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
