// Re-export the useAuth hook from the auth provider for convenience
export { useAuth } from '@/providers/auth-provider';

// Export the AuthContext type for advanced usage
export type { AuthContextType } from '@/providers/auth-provider';

// Additional authentication utilities can be added here in the future
// For example: useAuthGuard, useAdminGuard, etc.