import { Building2, Car, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types/global';

interface RoleOption {
  role: Exclude<UserRole, 'admin'>;
  title: string;
  subtitle: string;
  icon: typeof UserCheck;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    role: 'customer',
    title: 'Commuter / Parent',
    subtitle: 'Book office commute seats, shared vans, school vans, or a personal driver.',
    icon: UserCheck,
  },
  {
    role: 'company',
    title: 'Company / HR',
    subtitle: 'Manage employee rosters, Noida office shifts, seat allocation & monthly billing.',
    icon: Building2,
  },
  {
    role: 'driver',
    title: 'Driver / Vehicle Owner',
    subtitle: 'List empty van or car seats, upload RC/DL, accept bookings & track payouts.',
    icon: Car,
  },
];

interface RoleSelectorCardsProps {
  value: Exclude<UserRole, 'admin'>;
  onChange: (role: Exclude<UserRole, 'admin'>) => void;
}

export function RoleSelectorCards({ value, onChange }: RoleSelectorCardsProps) {
  return (
    <div className="grid gap-3" role="radiogroup" aria-label="Choose account type">
      {ROLE_OPTIONS.map((item) => {
        const Icon = item.icon;
        const selected = value === item.role;

        return (
          <button
            key={item.role}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(item.role)}
            className={cn(
              'tap-target flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-150',
              selected
                ? 'border-primary bg-primary/5 ring-1 ring-primary'
                : 'border-border bg-card hover:border-primary/40',
            )}
          >
            <div
              className={cn(
                'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              <p className="text-xs leading-relaxed text-muted-foreground">{item.subtitle}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
