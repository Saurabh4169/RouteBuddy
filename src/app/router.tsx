import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { ProtectedRoute, PublicAuthRoute, RootRedirect } from './guards/ProtectedRoute';
import { AuthLayout } from './layouts/AuthLayout';
import { PhoneFrameWrapper } from './layouts/PhoneFrameWrapper';
import { AdminLayout, CompanyLayout, CustomerLayout, DriverLayout } from './layouts/RolePortals';

const AuthLoginPage = lazy(() =>
  import('@/features/auth/components/AuthLoginPage').then((m) => ({ default: m.AuthLoginPage })),
);
const AuthSignupPage = lazy(() =>
  import('@/features/auth/components/AuthSignupPage').then((m) => ({ default: m.AuthSignupPage })),
);
const AuthVerifyOtpPage = lazy(() =>
  import('@/features/auth/components/AuthVerifyOtpPage').then((m) => ({
    default: m.AuthVerifyOtpPage,
  })),
);
const AuthForgotPasswordPage = lazy(() =>
  import('@/features/auth/components/AuthForgotPasswordPage').then((m) => ({
    default: m.AuthForgotPasswordPage,
  })),
);
const AuthRoleSelectPage = lazy(() =>
  import('@/features/auth/components/AuthRoleSelectPage').then((m) => ({
    default: m.AuthRoleSelectPage,
  })),
);

const CustomerHomePage = lazy(() =>
  import('@/features/routes/components/CustomerHomePage').then((m) => ({
    default: m.CustomerHomePage,
  })),
);
const RouteDetailPage = lazy(() =>
  import('@/features/routes/components/RouteDetailPage').then((m) => ({
    default: m.RouteDetailPage,
  })),
);
const BookingFlowPage = lazy(() =>
  import('@/features/booking/components/BookingFlowPage').then((m) => ({
    default: m.BookingFlowPage,
  })),
);
const SubscriptionsPage = lazy(() =>
  import('@/features/subscriptions/components/SubscriptionsPage').then((m) => ({
    default: m.SubscriptionsPage,
  })),
);
const TripTrackingPage = lazy(() =>
  import('@/features/trips/components/TripTrackingPage').then((m) => ({
    default: m.TripTrackingPage,
  })),
);
const TripHistoryPage = lazy(() =>
  import('@/features/trips/components/TripHistoryPage').then((m) => ({
    default: m.TripHistoryPage,
  })),
);
const SupportPage = lazy(() =>
  import('@/features/support/components/SupportPage').then((m) => ({ default: m.SupportPage })),
);
const CustomerProfilePage = lazy(() =>
  import('@/features/support/components/CustomerProfilePage').then((m) => ({
    default: m.CustomerProfilePage,
  })),
);

const CompanyDashboardPage = lazy(() =>
  import('@/features/company/components/CompanyDashboardPage').then((m) => ({
    default: m.CompanyDashboardPage,
  })),
);
const CompanyEmployeesPage = lazy(() =>
  import('@/features/company/components/CompanyEmployeesPage').then((m) => ({
    default: m.CompanyEmployeesPage,
  })),
);
const CompanyRoutesPage = lazy(() =>
  import('@/features/company/components/CompanyRoutesPage').then((m) => ({
    default: m.CompanyRoutesPage,
  })),
);
const CompanySeatAllocationPage = lazy(() =>
  import('@/features/company/components/CompanySeatAllocationPage').then((m) => ({
    default: m.CompanySeatAllocationPage,
  })),
);
const CompanyReportsPage = lazy(() =>
  import('@/features/company/components/CompanyReportsPage').then((m) => ({
    default: m.CompanyReportsPage,
  })),
);
const CompanyInvoicesPage = lazy(() =>
  import('@/features/company/components/CompanyInvoicesPage').then((m) => ({
    default: m.CompanyInvoicesPage,
  })),
);

const DriverOnboardingPage = lazy(() =>
  import('@/features/driver/components/DriverOnboardingPage').then((m) => ({
    default: m.DriverOnboardingPage,
  })),
);
const DriverRoutesPage = lazy(() =>
  import('@/features/driver/components/DriverRoutesPage').then((m) => ({
    default: m.DriverRoutesPage,
  })),
);
const DriverRequestsPage = lazy(() =>
  import('@/features/driver/components/DriverRequestsPage').then((m) => ({
    default: m.DriverRequestsPage,
  })),
);
const DriverActiveTripPage = lazy(() =>
  import('@/features/driver/components/DriverActiveTripPage').then((m) => ({
    default: m.DriverActiveTripPage,
  })),
);
const DriverEarningsPage = lazy(() =>
  import('@/features/driver/components/DriverEarningsPage').then((m) => ({
    default: m.DriverEarningsPage,
  })),
);

const AdminApprovalsPage = lazy(() =>
  import('@/features/admin/components/AdminApprovalsPage').then((m) => ({
    default: m.AdminApprovalsPage,
  })),
);
const AdminBookingsPage = lazy(() =>
  import('@/features/admin/components/AdminBookingsPage').then((m) => ({
    default: m.AdminBookingsPage,
  })),
);
const AdminComplaintsPage = lazy(() =>
  import('@/features/admin/components/AdminComplaintsPage').then((m) => ({
    default: m.AdminComplaintsPage,
  })),
);
const AdminReportsPage = lazy(() =>
  import('@/features/admin/components/AdminReportsPage').then((m) => ({
    default: m.AdminReportsPage,
  })),
);

function withSuspense(node: ReactNode) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <SkeletonCard lines={4} />
          <SkeletonCard lines={3} />
        </div>
      }
    >
      {node}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    element: <PhoneFrameWrapper />,
    children: [
      { path: '/', element: <RootRedirect /> },
      {
        path: '/auth',
        element: <PublicAuthRoute />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              { index: true, element: <Navigate to="login" replace /> },
              { path: 'login', element: withSuspense(<AuthLoginPage />) },
              { path: 'signup', element: withSuspense(<AuthSignupPage />) },
              { path: 'verify-otp', element: withSuspense(<AuthVerifyOtpPage />) },
              { path: 'forgot-password', element: withSuspense(<AuthForgotPasswordPage />) },
              { path: 'role-selection', element: withSuspense(<AuthRoleSelectPage />) },
            ],
          },
        ],
      },
      {
        path: '/app',
        element: <ProtectedRoute allowedRoles={['customer']} />,
        children: [
          {
            element: <CustomerLayout />,
            children: [
              { index: true, element: withSuspense(<CustomerHomePage />) },
              { path: 'routes/:routeId', element: withSuspense(<RouteDetailPage />) },
              { path: 'book/:routeId', element: withSuspense(<BookingFlowPage />) },
              { path: 'subscriptions', element: withSuspense(<SubscriptionsPage />) },
              { path: 'trips/active', element: withSuspense(<TripTrackingPage />) },
              { path: 'history', element: withSuspense(<TripHistoryPage />) },
              { path: 'profile', element: withSuspense(<CustomerProfilePage />) },
              { path: 'support', element: withSuspense(<SupportPage />) },
            ],
          },
        ],
      },
      {
        path: '/company',
        element: <ProtectedRoute allowedRoles={['company']} />,
        children: [
          {
            element: <CompanyLayout />,
            children: [
              { index: true, element: withSuspense(<CompanyDashboardPage />) },
              { path: 'employees', element: withSuspense(<CompanyEmployeesPage />) },
              { path: 'routes', element: withSuspense(<CompanyRoutesPage />) },
              { path: 'seats', element: withSuspense(<CompanySeatAllocationPage />) },
              { path: 'reports', element: withSuspense(<CompanyReportsPage />) },
              { path: 'invoices', element: withSuspense(<CompanyInvoicesPage />) },
            ],
          },
        ],
      },
      {
        path: '/driver',
        element: <ProtectedRoute allowedRoles={['driver']} />,
        children: [
          {
            element: <DriverLayout />,
            children: [
              { index: true, element: <Navigate to="requests" replace /> },
              { path: 'onboarding', element: withSuspense(<DriverOnboardingPage />) },
              { path: 'routes', element: withSuspense(<DriverRoutesPage />) },
              { path: 'requests', element: withSuspense(<DriverRequestsPage />) },
              { path: 'trip', element: withSuspense(<DriverActiveTripPage />) },
              { path: 'earnings', element: withSuspense(<DriverEarningsPage />) },
            ],
          },
        ],
      },
      {
        path: '/admin',
        element: <ProtectedRoute allowedRoles={['admin']} />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { index: true, element: <Navigate to="approvals" replace /> },
              { path: 'approvals', element: withSuspense(<AdminApprovalsPage />) },
              { path: 'bookings', element: withSuspense(<AdminBookingsPage />) },
              { path: 'complaints', element: withSuspense(<AdminComplaintsPage />) },
              { path: 'reports', element: withSuspense(<AdminReportsPage />) },
            ],
          },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
