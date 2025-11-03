'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  fallbackPath?: string;
}

export function ProtectedRoute({ 
  children, 
  requireAdmin = false, 
  fallbackPath = '/auth/login' 
}: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated, isAdmin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Don't redirect while loading
    if (isLoading) return;

    // If not authenticated, redirect to login with return URL
    if (!isAuthenticated) {
      const loginUrl = `${fallbackPath}?redirect=${encodeURIComponent(pathname)}`;
      router.push(loginUrl);
      return;
    }

    // If admin access is required but user is not admin
    if (requireAdmin && !isAdmin) {
      // Redirect to a "no access" page or back to login
      router.push('/auth/login?error=insufficient_permissions');
      return;
    }
  }, [isLoading, isAuthenticated, isAdmin, requireAdmin, router, pathname, fallbackPath]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  // Don't render children if not authenticated or insufficient permissions
  if (!isAuthenticated || (requireAdmin && !isAdmin)) {
    return null;
  }

  return <>{children}</>;
}

// Higher-order component for admin-only routes
export function withAdminAuth<P extends object>(
  Component: React.ComponentType<P>
) {
  return function AdminProtectedComponent(props: P) {
    return (
      <ProtectedRoute requireAdmin={true}>
        <Component {...props} />
      </ProtectedRoute>
    );
  };
}

// Higher-order component for authenticated routes
export function withAuth<P extends object>(
  Component: React.ComponentType<P>
) {
  return function AuthProtectedComponent(props: P) {
    return (
      <ProtectedRoute>
        <Component {...props} />
      </ProtectedRoute>
    );
  };
}