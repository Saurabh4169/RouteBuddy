import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NOIDA_ZONES } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';
import type { UserRole } from '@/types/global';
import { useAuthActions } from '../hooks/useAuthActions';
import { onboardingSchema, type OnboardingForm } from '../schemas/authSchemas';
import { RoleSelectorCards } from './RoleSelectorCards';

export function AuthRoleSelectPage() {
  const session = useAuthStore((s) => s.session);
  const updateUser = useAuthStore((s) => s.updateUser);
  const { onboardingMutation } = useAuthActions();
  const [role, setRole] = useState<Exclude<UserRole, 'admin'>>(
    session?.user.role && session.user.role !== 'admin' ? session.user.role : 'customer',
  );

  const form = useForm<OnboardingForm>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      name: session?.user.name ?? '',
      homeZoneId: session?.user.homeZoneId ?? 'sec-52',
      companyName: session?.user.companyName ?? '',
      vehicleNumber: session?.user.vehicleNumber ?? '',
    },
  });

  const onSubmit = (data: OnboardingForm) => {
    if (!session) return;
    updateUser({ role });
    onboardingMutation.mutate({ userId: session.user.id, payload: data });
  };

  return (
    <Card className="w-full shadow-elevated">
      <CardHeader>
        <CardTitle>Complete your RouteBuddy profile</CardTitle>
        <CardDescription>Select your role and confirm your Noida base details.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <RoleSelectorCards value={role} onChange={setRole} />

          <div className="space-y-1.5">
            <Label htmlFor="role-name">Full Name</Label>
            <Input id="role-name" placeholder="Your full name" {...form.register('name')} />
            {form.formState.errors.name ? (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            ) : null}
          </div>

          {role === 'customer' ? (
            <div className="space-y-1.5">
              <Label htmlFor="role-zone">Home Sector in Noida</Label>
              <select
                id="role-zone"
                className="flex min-h-[44px] w-full rounded-lg border border-input bg-card px-3 text-sm"
                {...form.register('homeZoneId')}
              >
                {NOIDA_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          {role === 'company' ? (
            <div className="space-y-1.5">
              <Label htmlFor="role-comp">Company Name</Label>
              <Input id="role-comp" placeholder="Company Pvt Ltd" {...form.register('companyName')} />
            </div>
          ) : null}

          {role === 'driver' ? (
            <div className="space-y-1.5">
              <Label htmlFor="role-veh">Vehicle Plate Number</Label>
              <Input id="role-veh" placeholder="UP 16 ET 4821" {...form.register('vehicleNumber')} />
            </div>
          ) : null}

          <Button type="submit" className="w-full" disabled={onboardingMutation.isPending}>
            {onboardingMutation.isPending ? 'Saving...' : 'Continue to Portal'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
