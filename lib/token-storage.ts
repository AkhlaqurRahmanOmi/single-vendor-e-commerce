/**
 * Simple token storage service using localStorage
 * Reusable for both Admin and Customer frontends
 */

const KEYS = {
  ACCESS_TOKEN: 'auth-access-token',
  REFRESH_TOKEN: 'auth-refresh-token',
  USER: 'auth-user',
  ROLES: 'auth-roles',
} as const;

export const tokenStorage = {
  // Token management
  setTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem(KEYS.ACCESS_TOKEN, accessToken);
    localStorage.setItem(KEYS.REFRESH_TOKEN, refreshToken);
  },

  getAccessToken(): string | null {
    return localStorage.getItem(KEYS.ACCESS_TOKEN);
  },

  getRefreshToken(): string | null {
    return localStorage.getItem(KEYS.REFRESH_TOKEN);
  },

  // User data
  setUser(user: any) {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  },

  getUser(): any | null {
    const user = localStorage.getItem(KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  // Roles
  setRoles(roles: any[]) {
    localStorage.setItem(KEYS.ROLES, JSON.stringify(roles));
  },

  getRoles(): any[] {
    const roles = localStorage.getItem(KEYS.ROLES);
    return roles ? JSON.parse(roles) : [];
  },

  // Get all permissions flattened
  getPermissions(): string[] {
    const roles = this.getRoles();
    return roles.flatMap(role =>
      role.permissions?.map((p: any) => p.name) || []
    );
  },

  // Clear all
  clear() {
    Object.values(KEYS).forEach(key => localStorage.removeItem(key));
  },

  // Check auth
  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  },
};
