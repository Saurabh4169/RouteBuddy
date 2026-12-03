import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { useSilentTokenRefresh } from '@/features/auth';
import { ROLE_HOME_PATH } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';
import type { UserRole } from '@/types/global';

interface ProtectedRouteProps {
  allowedRoles: UserRole[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  useSilentTokenRefresh();
  const session = useAuthStore((s) => s.session);
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const location = useLocation();

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <SkeletonCard lines={4} />
      </div>
    );
  }

  if (!session) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/auth/login?redirect=${redirect}`} replace />;
  }

  if (!session.user.isOnboarded) {
    return <Navigate to="/auth/role-selection" replace />;
  }

  if (!allowedRoles.includes(session.user.role)) {
    return <Navigate to={ROLE_HOME_PATH[session.user.role]} replace />;
  }

  return <Outlet />;
}

export function PublicAuthRoute() {
  const session = useAuthStore((s) => s.session);
  const location = useLocation();

  if (session?.user.isOnboarded && location.pathname !== '/auth/role-selection') {
    return <Navigate to={ROLE_HOME_PATH[session.user.role]} replace />;
  }

  return <Outlet />;
}

export function RootRedirect() {
  const session = useAuthStore((s) => s.session);
  if (!session) return <Navigate to="/auth/login" replace />;
  if (!session.user.isOnboarded) return <Navigate to="/auth/role-selection" replace />;
  return <Navigate to={ROLE_HOME_PATH[session.user.role]} replace />;
}
