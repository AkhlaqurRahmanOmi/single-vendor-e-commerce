import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define protected routes that require authentication
const protectedRoutes = [
  '/admin',
  '/dashboard',
];

// Define admin-only routes
const adminRoutes = [
  '/admin',
];

// Define public routes that don't require authentication
const publicRoutes = [
  '/auth/login',
  '/auth/register',
  '/auth/verify-otp',
  '/',
  '/shop',
  '/products',
  '/wine',
  '/wine-lounge',
  '/spirits-and-beers',
  '/mixers',
  '/gifting',
  '/tastings',
  '/events',
  '/exclusive-offers',
  '/blog',
  '/cart',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Check if the route is public FIRST
  const isPublicRoute = publicRoutes.some(route =>
    pathname === route || pathname.startsWith(route)
  );

  // Get authentication cookies
  const authCookie = request.cookies.get('auth-token');
  const userCookie = request.cookies.get('user-data');

  // Parse user data to check roles
  let userRoles: string[] = [];
  if (userCookie) {
    try {
      const userData = JSON.parse(userCookie.value);
      userRoles = userData.roles || [];
    } catch (error) {
      // Invalid user data cookie
      console.error('Invalid user data cookie:', error);
    }
  }

  const isAuthenticated = !!authCookie;
  const isAdmin = userRoles.includes('ADMIN') || userRoles.includes('admin');

  // Allow public routes without authentication
  if (isPublicRoute) {
    // Only redirect authenticated users if they're on auth pages
    if (isAuthenticated && pathname.startsWith('/auth/')) {
      // Don't redirect from verify-otp as it might be needed for 2FA
      if (!pathname.startsWith('/auth/verify-otp')) {
        // Redirect admins to admin dashboard, users to home
        if (isAdmin) {
          return NextResponse.redirect(new URL('/admin', request.url));
        } else {
          return NextResponse.redirect(new URL('/', request.url));
        }
      }
    }
    return NextResponse.next();
  }

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );

  const isAdminRoute = adminRoutes.some(route =>
    pathname.startsWith(route)
  );

  // Handle protected routes
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Handle admin-only routes
  if (isAdminRoute && (!isAuthenticated || !isAdmin)) {
    const loginUrl = new URL('/auth/login', request.url);
    if (!isAuthenticated) {
      loginUrl.searchParams.set('redirect', pathname);
    } else {
      loginUrl.searchParams.set('error', 'insufficient_permissions');
    }
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};