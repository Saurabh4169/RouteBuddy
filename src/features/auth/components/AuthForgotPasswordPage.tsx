import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { forgotPasswordSchema, type ForgotPasswordForm } from '../schemas/authSchemas';

export function AuthForgotPasswordPage() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const form = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (data: ForgotPasswordForm) => {
    setSentTo(data.email);
  };

  return (
    <Card className="w-full shadow-elevated">
      <CardHeader>
        <CardTitle>Reset your password</CardTitle>
        <CardDescription>
          We will send a password reset link to your registered email, or you can sign in anytime with Phone OTP.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {sentTo ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="text-sm text-foreground">
              Reset instructions sent to <strong>{sentTo}</strong>.
            </p>
            <Button asChild className="w-full">
              <Link to="/auth/login">Return to Sign In</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="forgot-email">Email Address</Label>
              <Input id="forgot-email" type="email" placeholder="you@company.in" {...form.register('email')} />
              {form.formState.errors.email ? (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              ) : null}
            </div>
            <Button type="submit" className="w-full">
              Send Reset Link
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              <Link to="/auth/login" className="font-medium text-primary hover:underline">
                Back to Phone OTP Sign In
              </Link>
            </p>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
