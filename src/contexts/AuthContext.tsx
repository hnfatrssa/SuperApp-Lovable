import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockUser, mockAdminUser, type User, type AdminUser } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  adminUser: AdminUser | null;
  isAuthenticated: boolean;
  isAdminAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  adminLogout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  // Admin credentials mapping
  const adminCredentials = [
    { email: 'admin@superapp.com', password: 'admin123', role: 'Super Admin' },
    { email: 'banner@superapp.com', password: 'banner123', role: 'Banner & News Admin' },
    { email: 'features@superapp.com', password: 'features123', role: 'Features & Nav Admin' },
  ];

  const normalizeEmail = (email: string) => email.trim().toLowerCase();
  const userIdFromEmail = (email: string) => `user-${normalizeEmail(email)}`;
  const adminIdFromEmail = (email: string) => `admin-${normalizeEmail(email)}`;

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Demo credentials for user login
    const validCredentials = [
      { email: 'demo@superapp.com', password: 'demo123' },
      ...adminCredentials.map(c => ({ email: c.email, password: c.password })),
    ];

    const isValid = validCredentials.some(
      cred => cred.email === email && cred.password === password
    );

    if (isValid) {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Check if logging in with admin credentials
      const adminCred = adminCredentials.find(
        cred => cred.email === email && cred.password === password
      );
      
      // Set user with admin role if admin credentials, otherwise normal user
      setUser({ 
        ...mockUser, 
        id: userIdFromEmail(email), 
        email: normalizeEmail(email),
        role: adminCred ? 'admin' : mockUser.role 
      });

      // Also set admin user if logging in with admin credentials
      if (adminCred) {
        setAdminUser({
          ...mockAdminUser,
          id: adminIdFromEmail(adminCred.email),
          email: normalizeEmail(adminCred.email),
          role: adminCred.role,
        });
      }

      return true;
    }
    return false;
  }, []);

  const adminLogin = useCallback(async (email: string, password: string): Promise<boolean> => {
    const validAdmin = adminCredentials.find(
      cred => cred.email === email && cred.password === password
    );

    if (validAdmin) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setAdminUser({
        ...mockAdminUser,
        id: adminIdFromEmail(validAdmin.email),
        email: normalizeEmail(validAdmin.email),
        role: validAdmin.role,
      });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setAdminUser(null); // Also clear admin session on logout
  }, []);

  const adminLogout = useCallback(() => {
    setAdminUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        adminUser,
        isAuthenticated: !!user,
        isAdminAuthenticated: !!adminUser,
        login,
        adminLogin,
        logout,
        adminLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    // Return default values instead of throwing to handle hot-reload edge cases
    console.warn('useAuth called outside AuthProvider, returning default values');
    return {
      user: null,
      adminUser: null,
      isAuthenticated: false,
      isAdminAuthenticated: false,
      login: async () => false,
      adminLogin: async () => false,
      logout: () => {},
      adminLogout: () => {},
    };
  }
  return context;
}
