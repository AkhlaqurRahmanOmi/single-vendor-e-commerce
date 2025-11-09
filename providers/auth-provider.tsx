'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { tokenStorage } from '@/lib/token-storage';
import { LoginCredentials } from '@/lib/api-types';
import { debugJWTToken } from '@/lib/jwt-debug';

// Authentication Context Type
export interface AuthContextType {
  user: any | null;
  roles: any[];
  permissions: string[];
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  hasPermission: (permission: string) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
  hasRole: (roleName: string) => boolean;
}

// Create the authentication context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Authentication Provider Props
interface AuthProviderProps {
  children: React.ReactNode;
}

// Authentication Provider Component
export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const [user, setUser] = useState<any | null>(null);
  const [roles, setRoles] = useState<any[]>([]);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Computed properties
  const isAuthenticated = !!user && tokenStorage.isAuthenticated();
  const isAdmin = roles.some(r => r.name?.toLowerCase() === 'admin' || r.name === 'ADMIN');

  // Initialize authentication state on mount
  useEffect(() => {
    initializeAuth();
  }, []);

  // Initialize authentication by checking stored tokens
  const initializeAuth = () => {
    try {
      const storedUser = tokenStorage.getUser();
      const storedRoles = tokenStorage.getRoles();
      const storedPermissions = tokenStorage.getPermissions();
      const accessToken = tokenStorage.getAccessToken();

      if (storedUser && tokenStorage.isAuthenticated()) {
        setUser(storedUser);
        setRoles(storedRoles);
        setPermissions(storedPermissions);

        // Restore cookies for middleware if missing
        if (typeof document !== 'undefined' && accessToken) {
          const hasAuthCookie = document.cookie.includes('auth-token=');
          if (!hasAuthCookie) {
            document.cookie = `auth-token=${accessToken}; path=/; max-age=3600; samesite=strict`;
            document.cookie = `user-data=${JSON.stringify({ roles: storedRoles.map((r: any) => r.name) })}; path=/; max-age=3600; samesite=strict`;
          }
        }
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
      tokenStorage.clear();
    } finally {
      setIsLoading(false);
    }
  };

  // Login function
  const login = async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);

      // Only send email and password (strip rememberMe if present)
      const { email, password } = credentials;
      const response = await apiClient.post('/auth/sign-in', { email, password });

      if (response.success && response.data) {
        const { accessToken, refreshToken, user: userData, roles: userRoles } = response.data as any;

        // Debug: Log the roles received from backend
        console.log('🔐 Login successful - Roles received:', userRoles);
        console.log('🔑 Access Token (first 50 chars):', accessToken?.substring(0, 50));

        // Debug: Decode and inspect JWT token
        const tokenPayload = debugJWTToken(accessToken);
        if (tokenPayload && (!tokenPayload.roles && !tokenPayload.role)) {
          console.warn('⚠️ WARNING: JWT token does NOT contain roles! Backend may not be able to authorize requests.');
          console.warn('💡 The backend needs roles embedded in the JWT token for authorization.');
        }

        // Verify user has admin role (check both uppercase and lowercase)
        const hasAdminRole = userRoles.some((r: any) =>
          r.name?.toLowerCase() === 'admin' || r.name === 'ADMIN'
        );
        if (!hasAdminRole) {
          console.error('❌ No admin role found. Available roles:', userRoles.map((r: any) => r.name));
          throw new Error('Access denied. Admin privileges required.');
        }

        // Store tokens and user data in localStorage
        tokenStorage.setTokens(accessToken, refreshToken);
        tokenStorage.setUser(userData);
        tokenStorage.setRoles(userRoles);

        // Merge anonymous cart with user cart after login
        try {
          const sessionId = localStorage.getItem('cart-session-id');
          if (sessionId) {
            console.log('🛒 Merging anonymous cart with user cart...');
            await apiClient.post('/cart/merge', { sessionId });
            // Remove session ID after successful merge
            localStorage.removeItem('cart-session-id');
            console.log('✅ Cart merged successfully');
          }
        } catch (mergeError) {
          // Log error but don't fail login if merge fails
          console.error('⚠️ Cart merge failed (non-critical):', mergeError);
        }

        // Set cookies for middleware (server-side auth check)
        if (typeof document !== 'undefined') {
          document.cookie = `auth-token=${accessToken}; path=/; max-age=3600; samesite=strict`;
          document.cookie = `user-data=${JSON.stringify({ roles: userRoles.map((r: any) => r.name) })}; path=/; max-age=3600; samesite=strict`;
        }

        // Update state
        setUser(userData);
        setRoles(userRoles);
        setPermissions(tokenStorage.getPermissions());

        // Redirect to admin dashboard
        router.push('/admin');
      } else {
        throw new Error('Login failed. Please check your credentials.');
      }
    } catch (error: any) {
      // Clear state
      setUser(null);
      setRoles([]);
      setPermissions([]);
      tokenStorage.clear();

      // Enhanced error logging
      console.error('🚨 Login error:', error.response?.data || error.message);

      // Re-throw with user-friendly message
      const backendMessage = error.response?.data?.error?.message || error.response?.data?.message;
      throw new Error(backendMessage || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      // Call logout endpoint
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear everything
      tokenStorage.clear();
      setUser(null);
      setRoles([]);
      setPermissions([]);
      setIsLoading(false);

      // Clear cookies for middleware
      if (typeof document !== 'undefined') {
        document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        document.cookie = 'user-data=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
      }

      // Redirect to login
      router.push('/auth/login');
    }
  };

  // Permission checking methods
  const hasPermission = (permission: string): boolean => {
    return permissions.includes(permission);
  };

  const hasAnyPermission = (perms: string[]): boolean => {
    return perms.some(p => permissions.includes(p));
  };

  const hasRole = (roleName: string): boolean => {
    return roles.some(r => r.name === roleName);
  };

  // Context value
  const contextValue: AuthContextType = {
    user,
    roles,
    permissions,
    isLoading,
    isAuthenticated,
    isAdmin,
    login,
    logout,
    hasPermission,
    hasAnyPermission,
    hasRole,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use authentication context
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
}

// Export the context for advanced usage
export { AuthContext };