import {
  AlertCircle,
  Armchair,
  BarChart3,
  BookOpenCheck,
  CalendarClock,
  Car,
  ClipboardCheck,
  FileText,
  History,
  Home,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  Navigation,
  Receipt,
  ShieldCheck,
  Ticket,
  User,
  Users,
  Wallet,
} from 'lucide-react';
import { PortalShell, type PortalNavItem } from './PortalShell';

const CUSTOMER_NAV: PortalNavItem[] = [
  { to: '/app', label: 'Home', icon: Home, end: true },
  { to: '/app/subscriptions', label: 'Passes', icon: Ticket },
  { to: '/app/trips/active', label: 'Live Trip', icon: Navigation },
  { to: '/app/profile', label: 'Account', icon: User },
  { to: '/app/history', label: 'Past Rides', icon: History },
  { to: '/app/support', label: 'Support', icon: LifeBuoy },
];

const COMPANY_NAV: PortalNavItem[] = [
  { to: '/company', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/company/employees', label: 'Employees', icon: Users },
  { to: '/company/routes', label: 'Shifts', icon: CalendarClock },
  { to: '/company/seats', label: 'Seats', icon: Armchair },
  { to: '/company/reports', label: 'Reports', icon: BarChart3 },
  { to: '/company/invoices', label: 'Invoices', icon: Receipt },
];

const DRIVER_NAV: PortalNavItem[] = [
  { to: '/driver/requests', label: 'Requests', icon: Inbox },
  { to: '/driver/trip', label: 'Active Trip', icon: Navigation },
  { to: '/driver/routes', label: 'My Routes', icon: Car },
  { to: '/driver/earnings', label: 'Earnings', icon: Wallet },
  { to: '/driver/onboarding', label: 'Documents', icon: FileText },
];

const ADMIN_NAV: PortalNavItem[] = [
  { to: '/admin/approvals', label: 'Approvals', icon: ShieldCheck },
  { to: '/admin/bookings', label: 'Bookings', icon: BookOpenCheck },
  { to: '/admin/complaints', label: 'Complaints', icon: AlertCircle },
  { to: '/admin/reports', label: 'Pilot KPIs', icon: ClipboardCheck },
];

export function CustomerLayout() {
  return (
    <PortalShell
      portalTitle="Commuter Portal"
      navItems={CUSTOMER_NAV}
      bottomTabCount={4}
      showMenuButton={false}
    />
  );
}

export function CompanyLayout() {
  return <PortalShell portalTitle="Company / HR Portal" navItems={COMPANY_NAV} />;
}

export function DriverLayout() {
  return <PortalShell portalTitle="Driver Partner App" navItems={DRIVER_NAV} />;
}

export function AdminLayout() {
  return <PortalShell portalTitle="Operations & Admin" navItems={ADMIN_NAV} />;
}
